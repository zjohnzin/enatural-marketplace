/**
 * Checkout & Payment Routes
 * Orchestrates the full checkout flow:
 *   validate cart → snapshot address → Appmax customer → Appmax order
 *   → process payment → Yampi order (non-blocking) → local order → mark cart converted
 *
 * Endpoints:
 *   POST   /                        → Full checkout + payment
 *   GET    /payment/:orderId/status  → Check payment status
 *   POST   /tokenize-card            → Tokenize credit card via Appmax
 */

const express = require('express');
const router = express.Router();

const { supabaseAdmin } = require('../../lib/supabase');
const { appmaxClient } = require('../../lib/appmax-client');
const { yampiClient } = require('../../lib/yampi-client');
const { requireAuth } = require('../../lib/auth-middleware');
const { validate, schemas } = require('../../lib/validators');

// All checkout routes require authentication
router.use(requireAuth);

// ─── Helpers ────────────────────────────────────────────────

/**
 * Backup order number generator.
 * The DB has a trigger (GEN-YYYYMMDD-XXXX) that handles this,
 * so we return null and let the trigger do its job.
 * @returns {null}
 */
const generateOrderNumber = () => null;

/**
 * Split a full name into firstname and lastname.
 * Handles single-word names by using the full name as firstname.
 * @param {string} fullName
 * @returns {{ firstname: string, lastname: string }}
 */
const splitName = (fullName) => {
  if (!fullName) return { firstname: '', lastname: '' };
  const parts = fullName.trim().split(/\s+/);
  const firstname = parts[0];
  const lastname = parts.length > 1 ? parts.slice(1).join(' ') : firstname;
  return { firstname, lastname };
};

/**
 * Fetch user's active cart with items.
 * @param {string} userId
 * @returns {Promise<{ cart: object, items: object[] } | null>}
 */
const getActiveCartWithItems = async (userId) => {
  const { data: cart, error: cartError } = await supabaseAdmin
    .from('carts')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'active')
    .maybeSingle();

  if (cartError) {
    console.error('[checkout] Error fetching cart:', cartError.message);
    return null;
  }
  if (!cart) return null;

  const { data: items, error: itemsError } = await supabaseAdmin
    .from('cart_items')
    .select('*')
    .eq('cart_id', cart.id)
    .order('created_at', { ascending: true });

  if (itemsError) {
    console.error('[checkout] Error fetching cart items:', itemsError.message);
    return null;
  }

  if (!items || items.length === 0) return null;

  return { cart, items };
};

/**
 * Calculate subtotal from cart items (cents-safe rounding).
 * @param {object[]} items
 * @returns {number}
 */
const calculateSubtotal = (items) => {
  const raw = items.reduce(
    (sum, item) => sum + item.quantity * parseFloat(item.unit_price),
    0
  );
  return Math.round(raw * 100) / 100;
};

/**
 * Map cart items to Appmax product format.
 * @param {object[]} items
 * @returns {object[]}
 */
const toAppmaxProducts = (items) => {
  return items.map((item) => ({
    sku: item.sku_id || item.product_id,
    name: item.product_name,
    qty: item.quantity,
    price: parseFloat(item.unit_price),
  }));
};

/**
 * Map cart items to Supabase order_items format.
 * @param {string} orderId
 * @param {object[]} items
 * @returns {object[]}
 */
const toOrderItems = (orderId, items) => {
  return items.map((item) => ({
    order_id: orderId,
    product_id: item.product_id,
    sku_id: item.sku_id || null,
    product_name: item.product_name,
    product_image: item.product_image || null,
    quantity: item.quantity,
    unit_price: parseFloat(item.unit_price),
    total_price: Math.round(item.quantity * parseFloat(item.unit_price) * 100) / 100,
    seller_id: item.seller_id || null,
  }));
};

/**
 * Snapshot an address as a plain JSON object (decoupled from the address table).
 * @param {object} address - Address row from Supabase
 * @returns {object}
 */
const snapshotAddress = (address) => ({
  street: address.street,
  number: address.number,
  complement: address.complement || '',
  neighborhood: address.neighborhood,
  city: address.city,
  state: address.state,
  zipcode: address.zipcode,
});

/**
 * Determine the initial payment_status based on payment method and response.
 * @param {string} method - 'credit_card' | 'pix' | 'boleto'
 * @param {object} paymentResult - Response from Appmax
 * @returns {string}
 */
const resolvePaymentStatus = (method, paymentResult) => {
  if (method === 'credit_card') {
    // Appmax may return the transaction status
    const status = paymentResult?.data?.status || paymentResult?.status;
    if (status === 'approved' || status === 'captured') return 'paid';
    if (status === 'refused' || status === 'declined') return 'failed';
    return 'processing';
  }
  // PIX and boleto are always pending until webhook confirms
  return 'pending';
};

/**
 * Determine the initial order status based on payment status.
 * @param {string} paymentStatus
 * @returns {string}
 */
const resolveOrderStatus = (paymentStatus) => {
  if (paymentStatus === 'paid') return 'confirmed';
  if (paymentStatus === 'failed') return 'payment_failed';
  return 'pending_payment';
};

// ─── POST / ─────────────────────────────────────────────────
// Full checkout flow: validate → create Appmax customer/order
// → process payment → create Yampi order → create local order → convert cart.

router.post('/payment', validate(schemas.checkoutPayment), async (req, res) => {
  const userId = req.user.id;
  const {
    payment_method,
    address_id,
    shipping_option_id,
    card_token,
    installments,
  } = req.body;

  // Accept shipping_cost from body (not in Joi schema — read manually)
  const shippingCost = Math.max(0, parseFloat(req.body.shipping_cost) || 0);

  try {
    // ── Step 1: Fetch active cart + items ──────────────────
    const cartData = await getActiveCartWithItems(userId);

    if (!cartData) {
      return res.status(400).json({
        error: 'empty_cart',
        message: 'Carrinho vazio ou nao encontrado',
      });
    }

    const { cart, items } = cartData;

    // ── Step 2: Fetch user profile ────────────────────────
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('profiles')
      .select('full_name, cpf, phone')
      .eq('id', userId)
      .single();

    if (profileError || !profile) {
      console.error('[checkout] Profile not found:', profileError?.message);
      return res.status(400).json({
        error: 'profile_incomplete',
        message: 'Perfil do usuario nao encontrado. Complete seu cadastro antes de finalizar a compra.',
      });
    }

    if (!profile.cpf) {
      return res.status(400).json({
        error: 'profile_incomplete',
        message: 'CPF e obrigatorio para finalizar a compra. Atualize seu perfil.',
      });
    }

    // ── Step 3: Fetch and snapshot address ─────────────────
    const { data: address, error: addressError } = await supabaseAdmin
      .from('addresses')
      .select('*')
      .eq('id', address_id)
      .eq('user_id', userId)
      .single();

    if (addressError || !address) {
      console.error('[checkout] Address not found:', addressError?.message);
      return res.status(400).json({
        error: 'invalid_address',
        message: 'Endereco nao encontrado ou nao pertence ao usuario',
      });
    }

    const shippingAddress = snapshotAddress(address);

    // ── Step 4: Calculate totals ──────────────────────────
    const subtotal = calculateSubtotal(items);
    const discount = 0; // TODO: coupon/loyalty integration
    const total = Math.round((subtotal + shippingCost - discount) * 100) / 100;

    if (total <= 0) {
      return res.status(400).json({
        error: 'invalid_total',
        message: 'O valor total do pedido deve ser maior que zero',
      });
    }

    // ── Step 5: Create Appmax customer ────────────────────
    const { firstname, lastname } = splitName(profile.full_name);

    let appmaxCustomer;
    try {
      appmaxCustomer = await appmaxClient.createCustomer({
        firstname,
        lastname,
        email: req.user.email,
        telephone: profile.phone || '',
        cpf: profile.cpf,
      });
    } catch (err) {
      console.error('[checkout] Appmax createCustomer failed:', err.message);
      return res.status(502).json({
        error: 'payment_gateway_error',
        message: 'Erro ao registrar cliente no gateway de pagamento. Tente novamente.',
      });
    }

    const appmaxCustomerId = appmaxCustomer?.data?.id;
    if (!appmaxCustomerId) {
      console.error('[checkout] Appmax returned no customer ID:', JSON.stringify(appmaxCustomer));
      return res.status(502).json({
        error: 'payment_gateway_error',
        message: 'Resposta inesperada do gateway de pagamento ao criar cliente',
      });
    }

    // ── Step 6: Create Appmax order ───────────────────────
    let appmaxOrder;
    try {
      appmaxOrder = await appmaxClient.createOrder({
        customer_id: appmaxCustomerId,
        products: toAppmaxProducts(items),
        shipping: shippingCost,
      });
    } catch (err) {
      console.error('[checkout] Appmax createOrder failed:', err.message);
      return res.status(502).json({
        error: 'payment_gateway_error',
        message: 'Erro ao criar pedido no gateway de pagamento. Tente novamente.',
      });
    }

    const appmaxOrderId = appmaxOrder?.data?.id;
    if (!appmaxOrderId) {
      console.error('[checkout] Appmax returned no order ID:', JSON.stringify(appmaxOrder));
      return res.status(502).json({
        error: 'payment_gateway_error',
        message: 'Resposta inesperada do gateway de pagamento ao criar pedido',
      });
    }

    // ── Step 7: Process payment ───────────────────────────
    let paymentResult;
    try {
      switch (payment_method) {
        case 'credit_card':
          paymentResult = await appmaxClient.payWithCreditCard({
            order_id: appmaxOrderId,
            card_token,
            installments: installments || 1,
          });
          break;

        case 'pix':
          paymentResult = await appmaxClient.payWithPix({
            order_id: appmaxOrderId,
          });
          break;

        case 'boleto':
          paymentResult = await appmaxClient.payWithBoleto({
            order_id: appmaxOrderId,
          });
          break;

        default:
          return res.status(400).json({
            error: 'invalid_payment_method',
            message: 'Metodo de pagamento invalido',
          });
      }
    } catch (err) {
      console.error(`[checkout] Appmax payment (${payment_method}) failed:`, err.message);

      // Extract a user-friendly message if Appmax provides one
      const gatewayMessage = err.data?.message || err.message || '';

      return res.status(402).json({
        error: 'payment_failed',
        message: 'Pagamento recusado ou erro no processamento',
        details: gatewayMessage,
      });
    }

    const paymentStatus = resolvePaymentStatus(payment_method, paymentResult);
    const orderStatus = resolveOrderStatus(paymentStatus);

    // If credit card was explicitly declined, don't create the order
    if (paymentStatus === 'failed') {
      return res.status(402).json({
        error: 'payment_declined',
        message: 'Pagamento recusado pela operadora do cartao',
        data: {
          appmax_order_id: appmaxOrderId,
          payment_status: paymentStatus,
        },
      });
    }

    // ── Step 8: Create Yampi order (non-blocking) ─────────
    let yampiOrderId = null;
    try {
      const yampiOrder = await yampiClient.createOrder({
        customer: {
          name: profile.full_name,
          email: req.user.email,
          cpf: profile.cpf,
          phone: profile.phone || '',
        },
        shipping_address: shippingAddress,
        items: items.map((item) => ({
          product_id: item.product_id,
          sku_id: item.sku_id || null,
          quantity: item.quantity,
          price: parseFloat(item.unit_price),
        })),
        shipping_cost: shippingCost,
        shipping_option_id,
        payment_method,
        total,
      });
      yampiOrderId = yampiOrder?.data?.id || null;
    } catch (err) {
      // Yampi failure is non-blocking — log and continue
      console.error('[checkout] Yampi createOrder failed (non-blocking):', err.message);
    }

    // ── Step 9: Create local order in Supabase ────────────
    const orderPayload = {
      user_id: userId,
      order_number: generateOrderNumber(), // null — DB trigger generates it
      status: orderStatus,
      yampi_order_id: yampiOrderId,
      appmax_order_id: String(appmaxOrderId),
      payment_method,
      payment_status: paymentStatus,
      payment_data: paymentResult?.data || paymentResult || {},
      installments: payment_method === 'credit_card' ? (installments || 1) : null,
      subtotal,
      shipping_cost: shippingCost,
      discount,
      total,
      shipping_address: shippingAddress,
      shipping_option: shipping_option_id,
      paid_at: paymentStatus === 'paid' ? new Date().toISOString() : null,
    };

    const { data: order, error: orderError } = await supabaseAdmin
      .from('orders')
      .insert(orderPayload)
      .select()
      .single();

    if (orderError) {
      console.error('[checkout] Failed to create order in Supabase:', orderError.message);
      // Payment was already processed — critical state. Log for manual reconciliation.
      console.error('[checkout] CRITICAL: Payment processed but order not saved.', {
        appmax_order_id: appmaxOrderId,
        yampi_order_id: yampiOrderId,
        user_id: userId,
        total,
      });
      return res.status(500).json({
        error: 'order_creation_failed',
        message: 'Pagamento processado, mas erro ao registrar pedido. Entre em contato com o suporte.',
        data: {
          appmax_order_id: appmaxOrderId,
          payment_status: paymentStatus,
        },
      });
    }

    // ── Step 10: Insert order items ───────────────────────
    const orderItems = toOrderItems(order.id, items);

    const { error: itemsInsertError } = await supabaseAdmin
      .from('order_items')
      .insert(orderItems);

    if (itemsInsertError) {
      console.error('[checkout] Failed to insert order_items:', itemsInsertError.message);
      // Order exists but items are missing — log for reconciliation
      console.error('[checkout] WARNING: Order created without items.', {
        order_id: order.id,
        item_count: orderItems.length,
      });
    }

    // ── Step 11: Mark cart as converted ───────────────────
    const { error: cartUpdateError } = await supabaseAdmin
      .from('carts')
      .update({ status: 'converted' })
      .eq('id', cart.id);

    if (cartUpdateError) {
      console.error('[checkout] Failed to mark cart as converted:', cartUpdateError.message);
      // Non-critical — order is already created
    }

    // ── Step 12: Build response ──────────────────────────
    const responseData = {
      order: {
        id: order.id,
        order_number: order.order_number,
        status: order.status,
        payment_method,
        payment_status: paymentStatus,
        subtotal,
        shipping_cost: shippingCost,
        discount,
        total,
        installments: payment_method === 'credit_card' ? (installments || 1) : null,
        items: orderItems.map((oi) => ({
          product_name: oi.product_name,
          quantity: oi.quantity,
          unit_price: oi.unit_price,
          total_price: oi.total_price,
        })),
        shipping_address: shippingAddress,
        created_at: order.created_at,
      },
      payment: {},
    };

    // Attach payment-method-specific data
    if (payment_method === 'pix') {
      const pixData = paymentResult?.data || paymentResult || {};
      responseData.payment = {
        method: 'pix',
        qr_code: pixData.qr_code || pixData.qrcode || null,
        qr_code_url: pixData.qr_code_url || pixData.qrcode_url || null,
        qr_code_text: pixData.qr_code_text || pixData.pix_code || pixData.copy_paste || null,
        expires_at: pixData.expires_at || pixData.expiration_date || null,
      };
    } else if (payment_method === 'boleto') {
      const boletoData = paymentResult?.data || paymentResult || {};
      responseData.payment = {
        method: 'boleto',
        boleto_url: boletoData.boleto_url || boletoData.url || null,
        boleto_barcode: boletoData.barcode || boletoData.digitable_line || null,
        expires_at: boletoData.expires_at || boletoData.due_date || null,
      };
    } else {
      responseData.payment = {
        method: 'credit_card',
        status: paymentStatus,
        installments: installments || 1,
      };
    }

    const httpStatus = paymentStatus === 'paid' ? 201 : 202;

    return res.status(httpStatus).json({
      message: paymentStatus === 'paid'
        ? 'Pedido confirmado com sucesso!'
        : 'Pedido criado. Aguardando confirmacao do pagamento.',
      data: responseData,
    });
  } catch (err) {
    console.error('[checkout] Unexpected error:', err.message, err.stack);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro interno ao processar o checkout. Tente novamente.',
    });
  }
});

// ─── GET /payment/:orderId/status ───────────────────────────
// Check payment status for an order. User can only see their own orders.

router.get('/payment/:orderId/status', async (req, res) => {
  try {
    const { orderId } = req.params;
    const userId = req.user.id;

    const { data: order, error } = await supabaseAdmin
      .from('orders')
      .select('id, order_number, status, payment_method, payment_status, payment_data, total, created_at, paid_at')
      .eq('id', orderId)
      .eq('user_id', userId)
      .single();

    if (error || !order) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Pedido nao encontrado',
      });
    }

    return res.json({
      data: {
        id: order.id,
        order_number: order.order_number,
        status: order.status,
        payment_method: order.payment_method,
        payment_status: order.payment_status,
        payment_data: order.payment_data,
        total: order.total,
        created_at: order.created_at,
        paid_at: order.paid_at,
      },
    });
  } catch (err) {
    console.error('[checkout/status] Error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao consultar status do pagamento',
    });
  }
});

// ─── POST /tokenize-card ────────────────────────────────────
// Tokenize a credit card via Appmax. Returns a single-use token
// that the frontend submits in the checkout payment request.

router.post('/tokenize-card', async (req, res) => {
  try {
    const { card_number, card_cvv, card_month, card_year, card_holder } = req.body;

    // Basic validation
    if (!card_number || !card_cvv || !card_month || !card_year || !card_holder) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Todos os dados do cartao sao obrigatorios: card_number, card_cvv, card_month, card_year, card_holder',
      });
    }

    const result = await appmaxClient.tokenizeCard({
      card_number,
      card_cvv,
      card_month,
      card_year,
      card_holder,
    });

    const token = result?.data?.token || result?.token;

    if (!token) {
      console.error('[checkout/tokenize] Appmax returned no token:', JSON.stringify(result));
      return res.status(502).json({
        error: 'tokenization_failed',
        message: 'Erro ao tokenizar cartao. Verifique os dados e tente novamente.',
      });
    }

    return res.json({
      data: { token },
    });
  } catch (err) {
    console.error('[checkout/tokenize] Error:', err.message);

    // Appmax may return 422 for invalid card data
    if (err.status === 422 || err.status === 400) {
      return res.status(400).json({
        error: 'invalid_card',
        message: 'Dados do cartao invalidos. Verifique e tente novamente.',
      });
    }

    return res.status(502).json({
      error: 'tokenization_failed',
      message: 'Erro ao comunicar com o gateway de pagamento',
    });
  }
});

module.exports = router;
