/**
 * Orders Routes
 * User-facing order management: list, detail, cancel, tracking.
 *
 * Endpoints:
 *   GET    /                → List user's orders (paginated, filterable)
 *   GET    /:id             → Get order details with items
 *   POST   /:id/cancel      → Cancel a pending/paid order
 *   GET    /:id/tracking    → Get tracking info for an order
 */

const express = require('express');
const router = express.Router();

const { supabaseAdmin } = require('../../lib/supabase');
const { yampiClient } = require('../../lib/yampi-client');
const { appmaxClient } = require('../../lib/appmax-client');
const { requireAuth } = require('../../lib/auth-middleware');
const { validate, schemas } = require('../../lib/validators');

// All order routes require authentication
router.use(requireAuth);

// ─── Constants ──────────────────────────────────────────────

/** Statuses that allow cancellation */
const CANCELLABLE_STATUSES = ['pending', 'paid'];

/** Yampi status ID for "cancelled" — check Yampi docs for exact value */
const YAMPI_STATUS_CANCELLED = 10;

// ─── Helpers ────────────────────────────────────────────────

/**
 * Build order summary (without items) for list responses.
 * @param {object} order - Raw order row from Supabase
 * @returns {object}
 */
const toOrderSummary = (order) => ({
  id: order.id,
  order_number: order.order_number,
  status: order.status,
  payment_method: order.payment_method,
  payment_status: order.payment_status,
  subtotal: order.subtotal,
  shipping_cost: order.shipping_cost,
  discount: order.discount,
  total: order.total,
  tracking_code: order.tracking_code || null,
  created_at: order.created_at,
  updated_at: order.updated_at,
});

// ─── GET / ──────────────────────────────────────────────────
// List the authenticated user's orders with pagination and optional
// status filter. Returns order summaries (no items).

router.get('/', validate(schemas.pagination, 'query'), async (req, res) => {
  try {
    const userId = req.user.id;
    const { page, limit, sort, order } = req.query;
    const statusFilter = req.query.status || null;

    // Calculate offset
    const offset = (page - 1) * limit;

    // Sort column — only allow known columns, default to created_at
    const allowedSortColumns = [
      'created_at', 'updated_at', 'total', 'order_number', 'status',
    ];
    const sortColumn = allowedSortColumns.includes(sort) ? sort : 'created_at';
    const ascending = order === 'asc';

    // Build query for data
    let query = supabaseAdmin
      .from('orders')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order(sortColumn, { ascending })
      .range(offset, offset + limit - 1);

    // Apply optional status filter
    if (statusFilter) {
      query = query.eq('status', statusFilter);
    }

    const { data: orders, error, count } = await query;

    if (error) {
      console.error('[orders] List query error:', error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar pedidos',
      });
    }

    const totalPages = Math.ceil((count || 0) / limit);

    return res.json({
      data: (orders || []).map(toOrderSummary),
      pagination: {
        page,
        limit,
        total: count || 0,
        total_pages: totalPages,
      },
    });
  } catch (err) {
    console.error('[orders] Unexpected list error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar pedidos',
    });
  }
});

// ─── GET /:id ───────────────────────────────────────────────
// Get full order details including items.
// Only the order owner can access their own orders.

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Fetch order scoped to the authenticated user
    const { data: order, error } = await supabaseAdmin
      .from('orders')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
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
      console.error('[orders] Error fetching order items:', itemsError.message);
      // Non-fatal — return order without items rather than failing
    }

    return res.json({
      data: {
        id: order.id,
        order_number: order.order_number,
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
    console.error('[orders] Unexpected detail error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar detalhes do pedido',
    });
  }
});

// ─── POST /:id/cancel ───────────────────────────────────────
// Cancel an order. Only allowed when status is 'pending' or 'paid'.
// If the order was paid, attempts a refund on Appmax (fire and forget).
// Also attempts to update Yampi status (fire and forget).

router.post('/:id/cancel', async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Fetch order scoped to the authenticated user
    const { data: order, error } = await supabaseAdmin
      .from('orders')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error || !order) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Pedido nao encontrado',
      });
    }

    // Guard: only cancellable statuses
    if (!CANCELLABLE_STATUSES.includes(order.status)) {
      return res.status(400).json({
        error: 'not_cancellable',
        message: 'Este pedido nao pode ser cancelado. Apenas pedidos pendentes ou pagos podem ser cancelados.',
      });
    }

    // Update local order status
    const now = new Date().toISOString();
    const { data: updatedOrder, error: updateError } = await supabaseAdmin
      .from('orders')
      .update({
        status: 'cancelled',
        cancelled_at: now,
        updated_at: now,
      })
      .eq('id', id)
      .select()
      .single();

    if (updateError) {
      console.error('[orders] Cancel update error:', updateError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao cancelar pedido',
      });
    }

    // Fire-and-forget: refund on Appmax if order was paid
    if (order.status === 'paid' && order.appmax_order_id) {
      appmaxClient.refund({
        order_id: order.appmax_order_id,
        refund_type: 'total',
      }).catch((err) => {
        console.error('[orders] Appmax refund failed (non-blocking):', err.message);
      });
    }

    // Fire-and-forget: update Yampi status to cancelled
    if (order.yampi_order_id) {
      yampiClient.updateOrderStatus(order.yampi_order_id, YAMPI_STATUS_CANCELLED)
        .catch((err) => {
          console.error('[orders] Yampi cancel failed (non-blocking):', err.message);
        });
    }

    return res.json({
      message: 'Pedido cancelado com sucesso',
      data: toOrderSummary(updatedOrder),
    });
  } catch (err) {
    console.error('[orders] Unexpected cancel error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao cancelar pedido',
    });
  }
});

// ─── GET /:id/tracking ──────────────────────────────────────
// Get tracking information for an order.
// Returns tracking code, URL, shipping option, and delivery timestamps.

router.get('/:id/tracking', async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Fetch only tracking-related columns, scoped to the user
    const { data: order, error } = await supabaseAdmin
      .from('orders')
      .select('id, order_number, tracking_code, tracking_url, shipping_option, shipped_at, delivered_at, status')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error || !order) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Pedido nao encontrado',
      });
    }

    // If no tracking info is available yet
    if (!order.tracking_code && !order.tracking_url) {
      return res.json({
        data: {
          order_id: order.id,
          order_number: order.order_number,
          status: order.status,
          tracking_code: null,
          tracking_url: null,
          shipping_option: order.shipping_option || null,
          shipped_at: order.shipped_at || null,
          delivered_at: order.delivered_at || null,
        },
        message: 'Informacoes de rastreamento ainda nao disponiveis para este pedido',
      });
    }

    return res.json({
      data: {
        order_id: order.id,
        order_number: order.order_number,
        status: order.status,
        tracking_code: order.tracking_code,
        tracking_url: order.tracking_url,
        shipping_option: order.shipping_option || null,
        shipped_at: order.shipped_at || null,
        delivered_at: order.delivered_at || null,
      },
    });
  } catch (err) {
    console.error('[orders] Unexpected tracking error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar informacoes de rastreamento',
    });
  }
});

module.exports = router;
