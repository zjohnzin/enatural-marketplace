/**
 * Webhook Routes
 * Handles incoming webhook events from Yampi (order status) and Appmax (payment status).
 *
 * CRITICAL: Always respond 200 quickly. Webhook providers retry on non-2xx responses,
 * which can cause duplicate processing and retry storms. Log errors instead of failing.
 *
 * Yampi events:  order.paid, order.shipped, order.delivered, order.cancelled
 * Appmax events: payment.approved, payment.refused, payment.refunded,
 *                payment.chargeback, pix.generated, boleto.generated,
 *                order.approved, order.refused
 */

const express = require('express');
const router = express.Router();

const { supabaseAdmin } = require('../../lib/supabase');
const {
  yampiWebhookMiddleware,
  appmaxWebhookMiddleware,
  logWebhook,
} = require('../../lib/webhook-validator');
const { yampiClient } = require('../../lib/yampi-client');

// ─── Helpers ────────────────────────────────────────────────

/**
 * Find a local order by Yampi order ID.
 * @param {string} yampiOrderId
 * @returns {Promise<object|null>}
 */
const findOrderByYampiId = async (yampiOrderId) => {
  try {
    const { data, error } = await supabaseAdmin
      .from('orders')
      .select('*')
      .eq('yampi_order_id', String(yampiOrderId))
      .maybeSingle();

    if (error) {
      console.error('[webhook:yampi] DB lookup error:', error.message);
      return null;
    }
    return data;
  } catch (err) {
    console.error('[webhook:yampi] findOrderByYampiId error:', err.message);
    return null;
  }
};

/**
 * Find a local order by Appmax order ID.
 * @param {string} appmaxOrderId
 * @returns {Promise<object|null>}
 */
const findOrderByAppmaxId = async (appmaxOrderId) => {
  try {
    const { data, error } = await supabaseAdmin
      .from('orders')
      .select('*')
      .eq('appmax_order_id', String(appmaxOrderId))
      .maybeSingle();

    if (error) {
      console.error('[webhook:appmax] DB lookup error:', error.message);
      return null;
    }
    return data;
  } catch (err) {
    console.error('[webhook:appmax] findOrderByAppmaxId error:', err.message);
    return null;
  }
};

/**
 * Update an order's fields in the database.
 * @param {string} orderId - Local UUID
 * @param {object} updates - Column/value pairs to update
 * @returns {Promise<boolean>} Whether the update succeeded
 */
const updateOrder = async (orderId, updates) => {
  try {
    const { error } = await supabaseAdmin
      .from('orders')
      .update(updates)
      .eq('id', orderId);

    if (error) {
      console.error('[webhook] updateOrder error:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error('[webhook] updateOrder exception:', err.message);
    return false;
  }
};

/**
 * Update the webhook_logs entry status after processing.
 * Uses a best-effort approach — failure here should never break processing.
 * @param {string} source - 'yampi' or 'appmax'
 * @param {string} event - Event type
 * @param {string} status - 'processed', 'failed', or 'ignored'
 */
const updateWebhookLogStatus = async (source, event, status) => {
  try {
    // Update the most recent log entry for this source+event
    const { error } = await supabaseAdmin
      .from('webhook_logs')
      .update({ status })
      .eq('source', source)
      .eq('event', event)
      .eq('status', 'received')
      .order('received_at', { ascending: false })
      .limit(1);

    if (error) {
      console.error(`[webhook:${source}] Failed to update log status:`, error.message);
    }
  } catch (err) {
    console.error(`[webhook:${source}] updateWebhookLogStatus error:`, err.message);
  }
};

/**
 * Extract tracking info from a Yampi webhook payload.
 * Yampi may nest tracking data in different locations depending on the event.
 * @param {object} payload - Full webhook payload
 * @returns {{ tracking_code: string|null, tracking_url: string|null }}
 */
const extractTrackingInfo = (payload) => {
  const order = payload?.resource || payload?.data || payload;

  const trackingCode = order?.tracking_code
    || order?.tracking?.code
    || order?.shipment?.tracking_code
    || null;

  const trackingUrl = order?.tracking_url
    || order?.tracking?.url
    || order?.shipment?.tracking_url
    || null;

  return { tracking_code: trackingCode, tracking_url: trackingUrl };
};

/**
 * Extract the Yampi order ID from the webhook payload.
 * Yampi can nest it under resource.id, data.id, or directly as order_id.
 * @param {object} payload
 * @returns {string|null}
 */
const extractYampiOrderId = (payload) => {
  const id = payload?.resource?.id
    || payload?.data?.id
    || payload?.order_id
    || payload?.resource?.order_id
    || null;

  return id ? String(id) : null;
};

// ─── POST /api/webhooks/yampi ───────────────────────────────
// Yampi order status webhooks.
// Must respond within 5 seconds (Yampi requirement).

router.post('/yampi', yampiWebhookMiddleware, async (req, res) => {
  // Respond immediately — Yampi requires 2xx within 5 seconds
  res.status(200).json({ received: true });

  const payload = req.body;
  const event = payload?.event || 'unknown';

  try {
    const yampiOrderId = extractYampiOrderId(payload);

    if (!yampiOrderId) {
      console.warn('[webhook:yampi] Could not extract order ID from payload');
      await updateWebhookLogStatus('yampi', event, 'failed');
      return;
    }

    const order = await findOrderByYampiId(yampiOrderId);

    if (!order) {
      console.info(`[webhook:yampi] Order not found locally for yampi_order_id=${yampiOrderId}, ignoring`);
      await updateWebhookLogStatus('yampi', event, 'ignored');
      return;
    }

    let updates = null;

    switch (event) {
      case 'order.paid': {
        updates = {
          status: 'paid',
          payment_status: 'paid',
          paid_at: new Date().toISOString(),
        };
        break;
      }

      case 'order.shipped': {
        const { tracking_code, tracking_url } = extractTrackingInfo(payload);
        updates = {
          status: 'shipped',
          shipped_at: new Date().toISOString(),
        };
        if (tracking_code) updates.tracking_code = tracking_code;
        if (tracking_url) updates.tracking_url = tracking_url;
        break;
      }

      case 'order.delivered': {
        updates = {
          status: 'delivered',
          delivered_at: new Date().toISOString(),
        };
        break;
      }

      case 'order.cancelled': {
        updates = {
          status: 'cancelled',
          cancelled_at: new Date().toISOString(),
        };
        break;
      }

      default: {
        console.info(`[webhook:yampi] Unhandled event: ${event}`);
        await updateWebhookLogStatus('yampi', event, 'ignored');
        return;
      }
    }

    const success = await updateOrder(order.id, updates);
    await updateWebhookLogStatus('yampi', event, success ? 'processed' : 'failed');

    if (success) {
      console.info(`[webhook:yampi] ${event} → order ${order.order_number} updated`);
    }
  } catch (err) {
    console.error(`[webhook:yampi] Unhandled error processing ${event}:`, err.message);
    await updateWebhookLogStatus('yampi', event, 'failed');
  }
});

// ─── POST /api/webhooks/appmax ──────────────────────────────
// Appmax payment status webhooks.
// Payload: { event: "string", data: { order_id, status, ... } }

router.post('/appmax', appmaxWebhookMiddleware, async (req, res) => {
  // Respond immediately to prevent retry storms
  res.status(200).json({ received: true });

  const payload = req.body;
  const event = payload?.event || 'unknown';
  const data = payload?.data || {};

  try {
    const appmaxOrderId = data?.order_id || data?.id;

    if (!appmaxOrderId) {
      console.warn('[webhook:appmax] Missing order_id in payload data');
      await updateWebhookLogStatus('appmax', event, 'failed');
      return;
    }

    const order = await findOrderByAppmaxId(String(appmaxOrderId));

    if (!order) {
      console.info(`[webhook:appmax] Order not found locally for appmax_order_id=${appmaxOrderId}, ignoring`);
      await updateWebhookLogStatus('appmax', event, 'ignored');
      return;
    }

    let updates = null;

    switch (event) {
      case 'payment.approved':
      case 'order.approved': {
        updates = {
          status: 'paid',
          payment_status: 'paid',
          paid_at: new Date().toISOString(),
        };

        // Fire-and-forget: sync status to Yampi if linked
        if (order.yampi_order_id) {
          syncYampiOrderStatus(order.yampi_order_id, 'paid');
        }
        break;
      }

      case 'payment.refused':
      case 'order.refused': {
        updates = {
          status: 'cancelled',
          payment_status: 'refused',
          cancelled_at: new Date().toISOString(),
        };
        break;
      }

      case 'payment.refunded': {
        updates = {
          status: 'refunded',
          payment_status: 'refunded',
        };
        break;
      }

      case 'payment.chargeback': {
        updates = {
          status: 'refunded',
          payment_status: 'chargeback',
        };
        break;
      }

      case 'pix.generated': {
        // Merge PIX info into existing payment_data
        const pixData = {
          pix_qr_code: data.qr_code || data.pix_qr_code || null,
          pix_qr_code_url: data.qr_code_url || data.pix_qr_code_url || null,
          pix_expiration: data.expiration || data.pix_expiration || null,
          pix_copy_paste: data.copy_paste || data.pix_copy_and_paste || null,
        };

        updates = {
          payment_data: {
            ...(order.payment_data || {}),
            ...pixData,
          },
        };
        break;
      }

      case 'boleto.generated': {
        // Merge boleto info into existing payment_data
        const boletoData = {
          boleto_url: data.boleto_url || data.url || null,
          boleto_barcode: data.barcode || data.boleto_barcode || null,
          boleto_due_date: data.due_date || data.boleto_due_date || null,
        };

        updates = {
          payment_data: {
            ...(order.payment_data || {}),
            ...boletoData,
          },
        };
        break;
      }

      default: {
        console.info(`[webhook:appmax] Unhandled event: ${event}`);
        await updateWebhookLogStatus('appmax', event, 'ignored');
        return;
      }
    }

    const success = await updateOrder(order.id, updates);
    await updateWebhookLogStatus('appmax', event, success ? 'processed' : 'failed');

    if (success) {
      console.info(`[webhook:appmax] ${event} → order ${order.order_number} updated`);
    }
  } catch (err) {
    console.error(`[webhook:appmax] Unhandled error processing ${event}:`, err.message);
    await updateWebhookLogStatus('appmax', event, 'failed');
  }
});

// ─── Background Helpers ─────────────────────────────────────

/**
 * Sync order status to Yampi. Fire-and-forget — never throws.
 * Yampi status IDs (common mapping):
 *   2 = paid/approved, 3 = shipped, 4 = delivered, 5 = cancelled
 * @param {string} yampiOrderId
 * @param {string} status - Local status string
 */
const syncYampiOrderStatus = async (yampiOrderId, status) => {
  const statusMap = {
    paid: 2,
    shipped: 3,
    delivered: 4,
    cancelled: 5,
  };

  const statusId = statusMap[status];
  if (!statusId) return;

  try {
    await yampiClient.updateOrderStatus(yampiOrderId, statusId);
    console.info(`[webhook:appmax] Synced status '${status}' to Yampi order ${yampiOrderId}`);
  } catch (err) {
    // Fire-and-forget: don't fail the webhook because of a Yampi sync issue
    console.warn(`[webhook:appmax] Failed to sync Yampi order ${yampiOrderId}:`, err.message);
  }
};

module.exports = router;
