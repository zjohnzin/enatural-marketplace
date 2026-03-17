/**
 * Admin Routes
 * Dashboard overview, order management, seller moderation,
 * review moderation, and customer listing for admin users.
 *
 * Endpoints:
 *   GET    /dashboard              → Aggregate stats overview
 *   GET    /orders                 → List all orders (paginated, filterable)
 *   GET    /orders/:id             → Full order detail (no ownership restriction)
 *   GET    /sellers                → List all sellers (paginated, filterable)
 *   PUT    /sellers/:id/approve    → Approve or reject a seller
 *   PUT    /sellers/:id/suspend    → Suspend a seller
 *   GET    /reviews                → List reviews for moderation (paginated)
 *   PUT    /reviews/:id/moderate   → Approve or reject a review
 *   GET    /customers              → List customers (paginated, searchable)
 */

const express = require('express');
const router = express.Router();

const { supabaseAdmin } = require('../../lib/supabase');
const { requireAuth, requireAdmin } = require('../../lib/auth-middleware');
const { validate, schemas } = require('../../lib/validators');

// All admin routes require authentication + admin role
router.use(requireAuth, requireAdmin);

// ─── Helpers ────────────────────────────────────────────────

/**
 * Parse an integer from a query param, returning a default if invalid.
 * @param {*} value - Raw query param
 * @param {number} defaultVal
 * @returns {number}
 */
const parseIntOrDefault = (value, defaultVal) => {
  const parsed = parseInt(value, 10);
  return isNaN(parsed) ? defaultVal : parsed;
};

// ─── GET /dashboard ─────────────────────────────────────────
// Aggregate stats for the admin overview panel.

router.get('/dashboard', async (_req, res) => {
  try {
    // Run all aggregate queries in parallel
    const [
      ordersResult,
      revenueResult,
      customersResult,
      sellersResult,
      pendingReviewsResult,
      subscribersResult,
      recentOrdersResult,
    ] = await Promise.all([
      // Total orders + count by status
      supabaseAdmin
        .from('orders')
        .select('status', { count: 'exact' }),

      // Total revenue (sum of paid orders)
      supabaseAdmin
        .from('orders')
        .select('total')
        .eq('payment_status', 'paid'),

      // Total customers
      supabaseAdmin
        .from('profiles')
        .select('id', { count: 'exact', head: true })
        .eq('role', 'customer'),

      // All sellers (to count by status)
      supabaseAdmin
        .from('sellers')
        .select('status'),

      // Pending reviews count
      supabaseAdmin
        .from('reviews')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'pending'),

      // Active newsletter subscribers count
      supabaseAdmin
        .from('newsletter_subscribers')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'active'),

      // Recent 10 orders with user name
      supabaseAdmin
        .from('orders')
        .select(`
          id,
          order_number,
          status,
          payment_method,
          payment_status,
          total,
          created_at,
          profiles!inner ( full_name, email )
        `)
        .order('created_at', { ascending: false })
        .limit(10),
    ]);

    // Check for critical errors
    if (ordersResult.error) {
      console.error('[admin] Dashboard orders query error:', ordersResult.error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar dados do painel',
      });
    }

    // Calculate order status counts
    const allOrders = ordersResult.data || [];
    const ordersByStatus = {
      pending: 0,
      paid: 0,
      shipped: 0,
      delivered: 0,
      cancelled: 0,
    };
    for (const order of allOrders) {
      if (ordersByStatus[order.status] !== undefined) {
        ordersByStatus[order.status] += 1;
      }
    }

    // Calculate total revenue
    const paidOrders = revenueResult.data || [];
    const totalRevenue = paidOrders.reduce((sum, o) => sum + (o.total || 0), 0);

    // Calculate seller status counts
    const allSellers = sellersResult.data || [];
    const sellersByStatus = { pending: 0, approved: 0 };
    for (const seller of allSellers) {
      if (sellersByStatus[seller.status] !== undefined) {
        sellersByStatus[seller.status] += 1;
      }
    }

    // Format recent orders — flatten profile join
    const recentOrders = (recentOrdersResult.data || []).map((o) => ({
      id: o.id,
      order_number: o.order_number,
      status: o.status,
      payment_method: o.payment_method,
      payment_status: o.payment_status,
      total: o.total,
      created_at: o.created_at,
      customer_name: o.profiles?.full_name || 'N/A',
      customer_email: o.profiles?.email || 'N/A',
    }));

    return res.json({
      data: {
        orders: {
          total: allOrders.length,
          by_status: ordersByStatus,
        },
        revenue: {
          total: Math.round(totalRevenue * 100) / 100,
        },
        customers: {
          total: customersResult.count || 0,
        },
        sellers: {
          total: allSellers.length,
          by_status: sellersByStatus,
        },
        reviews: {
          pending: pendingReviewsResult.count || 0,
        },
        newsletter: {
          active_subscribers: subscribersResult.count || 0,
        },
        recent_orders: recentOrders,
      },
    });
  } catch (err) {
    console.error('[admin] Unexpected dashboard error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar dados do painel',
    });
  }
});

// ─── GET /orders ────────────────────────────────────────────
// List all orders with pagination, status/payment/date filters.

router.get('/orders', validate(schemas.pagination, 'query'), async (req, res) => {
  try {
    const { page, limit, order } = req.query;
    const statusFilter = req.query.status || null;
    const paymentFilter = req.query.payment_method || null;
    const dateFrom = req.query.from || null;
    const dateTo = req.query.to || null;

    const offset = (page - 1) * limit;
    const ascending = order === 'asc';

    // Build query with profile join
    let query = supabaseAdmin
      .from('orders')
      .select(`
        id,
        order_number,
        user_id,
        status,
        payment_method,
        payment_status,
        subtotal,
        shipping_cost,
        discount,
        total,
        seller_id,
        commission_amount,
        tracking_code,
        created_at,
        updated_at,
        profiles!inner ( full_name, email )
      `, { count: 'exact' })
      .order('created_at', { ascending })
      .range(offset, offset + limit - 1);

    // Apply optional filters
    if (statusFilter) {
      query = query.eq('status', statusFilter);
    }
    if (paymentFilter) {
      query = query.eq('payment_method', paymentFilter);
    }
    if (dateFrom) {
      query = query.gte('created_at', dateFrom);
    }
    if (dateTo) {
      query = query.lte('created_at', dateTo);
    }

    const { data: orders, error, count } = await query;

    if (error) {
      console.error('[admin] Orders list query error:', error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar pedidos',
      });
    }

    const totalPages = Math.ceil((count || 0) / limit);

    const transformed = (orders || []).map((o) => ({
      id: o.id,
      order_number: o.order_number,
      user_id: o.user_id,
      status: o.status,
      payment_method: o.payment_method,
      payment_status: o.payment_status,
      subtotal: o.subtotal,
      shipping_cost: o.shipping_cost,
      discount: o.discount,
      total: o.total,
      seller_id: o.seller_id,
      commission_amount: o.commission_amount,
      tracking_code: o.tracking_code || null,
      created_at: o.created_at,
      updated_at: o.updated_at,
      customer_name: o.profiles?.full_name || 'N/A',
      customer_email: o.profiles?.email || 'N/A',
    }));

    return res.json({
      data: transformed,
      pagination: {
        page,
        limit,
        total: count || 0,
        total_pages: totalPages,
      },
    });
  } catch (err) {
    console.error('[admin] Unexpected orders list error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar pedidos',
    });
  }
});

// ─── GET /orders/:id ────────────────────────────────────────
// Full order detail with items, user profile, and seller info.
// No ownership restriction — admin can view any order.

router.get('/orders/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Fetch the order with user profile
    const { data: order, error } = await supabaseAdmin
      .from('orders')
      .select(`
        *,
        profiles!inner ( id, full_name, email )
      `)
      .eq('id', id)
      .single();

    if (error || !order) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Pedido nao encontrado',
      });
    }

    // Fetch order items
    const { data: items, error: itemsError } = await supabaseAdmin
      .from('order_items')
      .select('*')
      .eq('order_id', order.id)
      .order('created_at', { ascending: true });

    if (itemsError) {
      console.error('[admin] Error fetching order items:', itemsError.message);
    }

    // Fetch seller info if the order has a seller
    let seller = null;
    if (order.seller_id) {
      const { data: sellerData, error: sellerError } = await supabaseAdmin
        .from('sellers')
        .select('id, company_name, cnpj, slug, status, commission_rate')
        .eq('id', order.seller_id)
        .single();

      if (sellerError) {
        console.error('[admin] Error fetching seller:', sellerError.message);
      } else {
        seller = sellerData;
      }
    }

    return res.json({
      data: {
        id: order.id,
        order_number: order.order_number,
        user_id: order.user_id,
        status: order.status,
        payment_method: order.payment_method,
        payment_status: order.payment_status,
        payment_data: order.payment_data,
        installments: order.installments,
        subtotal: order.subtotal,
        shipping_cost: order.shipping_cost,
        discount: order.discount,
        total: order.total,
        shipping_address: order.shipping_address,
        shipping_option: order.shipping_option,
        tracking_code: order.tracking_code || null,
        tracking_url: order.tracking_url || null,
        loyalty_points_earned: order.loyalty_points_earned,
        loyalty_points_used: order.loyalty_points_used,
        seller_id: order.seller_id,
        commission_rate: order.commission_rate,
        commission_amount: order.commission_amount,
        paid_at: order.paid_at,
        shipped_at: order.shipped_at,
        delivered_at: order.delivered_at,
        cancelled_at: order.cancelled_at,
        created_at: order.created_at,
        updated_at: order.updated_at,
        customer: {
          id: order.profiles?.id || null,
          full_name: order.profiles?.full_name || 'N/A',
          email: order.profiles?.email || 'N/A',
        },
        seller,
        items: (items || []).map((item) => ({
          id: item.id,
          product_id: item.product_id,
          sku_id: item.sku_id,
          product_name: item.product_name,
          product_image: item.product_image,
          quantity: item.quantity,
          unit_price: item.unit_price,
          total_price: item.total_price,
          seller_id: item.seller_id,
        })),
      },
    });
  } catch (err) {
    console.error('[admin] Unexpected order detail error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar detalhes do pedido',
    });
  }
});

// ─── GET /sellers ───────────────────────────────────────────
// List all sellers with pagination and status filter.

router.get('/sellers', validate(schemas.pagination, 'query'), async (req, res) => {
  try {
    const { page, limit, order } = req.query;
    const statusFilter = req.query.status || null;

    const offset = (page - 1) * limit;
    const ascending = order === 'asc';

    let query = supabaseAdmin
      .from('sellers')
      .select(`
        id,
        user_id,
        company_name,
        cnpj,
        slug,
        status,
        commission_rate,
        total_products,
        total_orders,
        total_revenue,
        approved_by,
        rejection_reason,
        created_at,
        profiles!inner ( full_name, email )
      `, { count: 'exact' })
      .order('created_at', { ascending })
      .range(offset, offset + limit - 1);

    if (statusFilter) {
      query = query.eq('status', statusFilter);
    }

    const { data: sellers, error, count } = await query;

    if (error) {
      console.error('[admin] Sellers list query error:', error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar vendedores',
      });
    }

    const totalPages = Math.ceil((count || 0) / limit);

    const transformed = (sellers || []).map((s) => ({
      id: s.id,
      user_id: s.user_id,
      company_name: s.company_name,
      cnpj: s.cnpj,
      slug: s.slug,
      status: s.status,
      commission_rate: s.commission_rate,
      total_products: s.total_products,
      total_orders: s.total_orders,
      total_revenue: s.total_revenue,
      approved_by: s.approved_by,
      rejection_reason: s.rejection_reason,
      created_at: s.created_at,
      user_name: s.profiles?.full_name || 'N/A',
      user_email: s.profiles?.email || 'N/A',
    }));

    return res.json({
      data: transformed,
      pagination: {
        page,
        limit,
        total: count || 0,
        total_pages: totalPages,
      },
    });
  } catch (err) {
    console.error('[admin] Unexpected sellers list error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar vendedores',
    });
  }
});

// ─── PUT /sellers/:id/approve ───────────────────────────────
// Approve or reject a seller application.
// Body: { action: 'approve' | 'reject', rejection_reason? }

router.put('/sellers/:id/approve', async (req, res) => {
  try {
    const { id } = req.params;
    const { action, rejection_reason } = req.body;

    // Validate action
    if (!action || !['approve', 'reject'].includes(action)) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Acao deve ser "approve" ou "reject"',
      });
    }

    // Verify the seller exists and is in a reviewable state
    const { data: seller, error: findError } = await supabaseAdmin
      .from('sellers')
      .select('id, status')
      .eq('id', id)
      .single();

    if (findError || !seller) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Vendedor nao encontrado',
      });
    }

    if (seller.status !== 'pending') {
      return res.status(400).json({
        error: 'invalid_status',
        message: `Vendedor com status "${seller.status}" nao pode ser aprovado/rejeitado. Apenas vendedores pendentes.`,
      });
    }

    // Build update payload
    const updateData = {};

    if (action === 'approve') {
      updateData.status = 'approved';
      updateData.approved_by = req.user.id;
    } else {
      // Reject — require a reason
      if (!rejection_reason || !rejection_reason.trim()) {
        return res.status(400).json({
          error: 'validation_error',
          message: 'Motivo da rejeicao e obrigatorio',
        });
      }
      updateData.status = 'rejected';
      updateData.rejection_reason = rejection_reason.trim();
    }

    const { data: updated, error: updateError } = await supabaseAdmin
      .from('sellers')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (updateError) {
      console.error('[admin] Seller approve/reject error:', updateError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao atualizar vendedor',
      });
    }

    const actionLabel = action === 'approve' ? 'aprovado' : 'rejeitado';

    return res.json({
      message: `Vendedor ${actionLabel} com sucesso`,
      data: updated,
    });
  } catch (err) {
    console.error('[admin] Unexpected seller approve error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao atualizar vendedor',
    });
  }
});

// ─── PUT /sellers/:id/suspend ───────────────────────────────
// Suspend an approved seller. DB trigger auto-updates role to 'customer'.

router.put('/sellers/:id/suspend', async (req, res) => {
  try {
    const { id } = req.params;

    // Verify the seller exists and is approved
    const { data: seller, error: findError } = await supabaseAdmin
      .from('sellers')
      .select('id, status')
      .eq('id', id)
      .single();

    if (findError || !seller) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Vendedor nao encontrado',
      });
    }

    if (seller.status !== 'approved') {
      return res.status(400).json({
        error: 'invalid_status',
        message: `Apenas vendedores aprovados podem ser suspensos. Status atual: "${seller.status}"`,
      });
    }

    const { data: updated, error: updateError } = await supabaseAdmin
      .from('sellers')
      .update({ status: 'suspended' })
      .eq('id', id)
      .select()
      .single();

    if (updateError) {
      console.error('[admin] Seller suspend error:', updateError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao suspender vendedor',
      });
    }

    return res.json({
      message: 'Vendedor suspenso com sucesso',
      data: updated,
    });
  } catch (err) {
    console.error('[admin] Unexpected seller suspend error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao suspender vendedor',
    });
  }
});

// ─── GET /reviews ───────────────────────────────────────────
// List all reviews for moderation with pagination and status filter.
// Defaults to showing pending reviews.

router.get('/reviews', validate(schemas.pagination, 'query'), async (req, res) => {
  try {
    const { page, limit, order } = req.query;
    const statusFilter = req.query.status || 'pending';

    const offset = (page - 1) * limit;
    const ascending = order === 'asc';

    let query = supabaseAdmin
      .from('reviews')
      .select(`
        id,
        user_id,
        product_id,
        rating,
        title,
        comment,
        status,
        helpful_count,
        moderated_by,
        moderated_at,
        rejection_reason,
        created_at,
        updated_at,
        profiles!inner ( full_name, email )
      `, { count: 'exact' })
      .order('created_at', { ascending })
      .range(offset, offset + limit - 1);

    // Allow "all" to bypass status filter
    if (statusFilter !== 'all') {
      query = query.eq('status', statusFilter);
    }

    const { data: reviews, error, count } = await query;

    if (error) {
      console.error('[admin] Reviews list query error:', error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar avaliacoes',
      });
    }

    const totalPages = Math.ceil((count || 0) / limit);

    const transformed = (reviews || []).map((r) => ({
      id: r.id,
      user_id: r.user_id,
      product_id: r.product_id,
      rating: r.rating,
      title: r.title,
      comment: r.comment,
      status: r.status,
      helpful_count: r.helpful_count,
      moderated_by: r.moderated_by,
      moderated_at: r.moderated_at,
      rejection_reason: r.rejection_reason,
      created_at: r.created_at,
      updated_at: r.updated_at,
      reviewer_name: r.profiles?.full_name || 'N/A',
      reviewer_email: r.profiles?.email || 'N/A',
    }));

    return res.json({
      data: transformed,
      pagination: {
        page,
        limit,
        total: count || 0,
        total_pages: totalPages,
      },
    });
  } catch (err) {
    console.error('[admin] Unexpected reviews list error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar avaliacoes',
    });
  }
});

// ─── PUT /reviews/:id/moderate ──────────────────────────────
// Approve or reject a review.
// Body: { action: 'approve' | 'reject', rejection_reason? }

router.put('/reviews/:id/moderate', async (req, res) => {
  try {
    const { id } = req.params;
    const { action, rejection_reason } = req.body;

    // Validate action
    if (!action || !['approve', 'reject'].includes(action)) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Acao deve ser "approve" ou "reject"',
      });
    }

    // Verify the review exists
    const { data: review, error: findError } = await supabaseAdmin
      .from('reviews')
      .select('id, status')
      .eq('id', id)
      .single();

    if (findError || !review) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Avaliacao nao encontrada',
      });
    }

    // Build update payload
    const now = new Date().toISOString();
    const updateData = {
      moderated_by: req.user.id,
      moderated_at: now,
    };

    if (action === 'approve') {
      updateData.status = 'approved';
    } else {
      if (!rejection_reason || !rejection_reason.trim()) {
        return res.status(400).json({
          error: 'validation_error',
          message: 'Motivo da rejeicao e obrigatorio',
        });
      }
      updateData.status = 'rejected';
      updateData.rejection_reason = rejection_reason.trim();
    }

    const { data: updated, error: updateError } = await supabaseAdmin
      .from('reviews')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (updateError) {
      console.error('[admin] Review moderate error:', updateError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao moderar avaliacao',
      });
    }

    const actionLabel = action === 'approve' ? 'aprovada' : 'rejeitada';

    return res.json({
      message: `Avaliacao ${actionLabel} com sucesso`,
      data: updated,
    });
  } catch (err) {
    console.error('[admin] Unexpected review moderate error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao moderar avaliacao',
    });
  }
});

// ─── GET /customers ─────────────────────────────────────────
// List all customers with pagination and name/email search.
// Includes order count per customer.

router.get('/customers', validate(schemas.pagination, 'query'), async (req, res) => {
  try {
    const { page, limit, order } = req.query;
    const search = req.query.search || null;

    const offset = (page - 1) * limit;
    const ascending = order === 'asc';

    // Build query for customer profiles
    let query = supabaseAdmin
      .from('profiles')
      .select('id, full_name, email, role, created_at', { count: 'exact' })
      .eq('role', 'customer')
      .order('created_at', { ascending })
      .range(offset, offset + limit - 1);

    // Apply search filter on name or email
    if (search) {
      const term = `%${search}%`;
      query = query.or(`full_name.ilike.${term},email.ilike.${term}`);
    }

    const { data: customers, error, count } = await query;

    if (error) {
      console.error('[admin] Customers list query error:', error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar clientes',
      });
    }

    // Fetch order counts for each customer in batch
    const customerIds = (customers || []).map((c) => c.id);
    let orderCountMap = {};

    if (customerIds.length > 0) {
      const { data: orderCounts, error: countError } = await supabaseAdmin
        .from('orders')
        .select('user_id')
        .in('user_id', customerIds);

      if (countError) {
        console.error('[admin] Customer order count error:', countError.message);
      } else {
        // Tally orders per user
        for (const row of (orderCounts || [])) {
          orderCountMap[row.user_id] = (orderCountMap[row.user_id] || 0) + 1;
        }
      }
    }

    const totalPages = Math.ceil((count || 0) / limit);

    const transformed = (customers || []).map((c) => ({
      id: c.id,
      full_name: c.full_name,
      email: c.email,
      role: c.role,
      created_at: c.created_at,
      order_count: orderCountMap[c.id] || 0,
    }));

    return res.json({
      data: transformed,
      pagination: {
        page,
        limit,
        total: count || 0,
        total_pages: totalPages,
      },
    });
  } catch (err) {
    console.error('[admin] Unexpected customers list error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar clientes',
    });
  }
});

module.exports = router;
