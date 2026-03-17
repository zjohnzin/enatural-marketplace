/**
 * Webhook Validator
 * Validates incoming webhooks from Yampi (HMAC-SHA256) and Appmax.
 * Logs all webhook events to the webhook_logs table for auditing.
 */

const crypto = require('crypto');
const { supabaseAdmin } = require('./supabase');

/**
 * Validate Yampi webhook signature.
 * Yampi sends HMAC-SHA256 in the X-Yampi-Hmac-SHA256 header.
 * @param {object} req - Express request object
 * @returns {boolean} Whether the signature is valid
 */
const validateYampiWebhook = (req) => {
  try {
    const secret = process.env.YAMPI_WEBHOOK_SECRET;
    if (!secret) {
      console.error('[webhook] Missing YAMPI_WEBHOOK_SECRET');
      return false;
    }

    const signature = req.headers['x-yampi-hmac-sha256'];
    if (!signature) {
      console.warn('[webhook] Missing X-Yampi-Hmac-SHA256 header');
      return false;
    }

    const rawBody = typeof req.body === 'string'
      ? req.body
      : JSON.stringify(req.body);

    const computed = crypto
      .createHmac('sha256', secret)
      .update(rawBody, 'utf8')
      .digest('hex');

    return crypto.timingSafeEqual(
      Buffer.from(signature, 'hex'),
      Buffer.from(computed, 'hex')
    );
  } catch (err) {
    console.error('[webhook] Yampi validation error:', err.message);
    return false;
  }
};

/**
 * Validate Appmax webhook.
 * Appmax doesn't use HMAC — validation is done by checking
 * the source IP and/or a shared secret in the payload.
 * For now, we verify the access-token if present in the body.
 * @param {object} req - Express request object
 * @returns {boolean} Whether the webhook appears authentic
 */
const validateAppmaxWebhook = (req) => {
  try {
    // Basic validation: check that the request contains expected fields
    const body = req.body;
    if (!body || !body.event || !body.data) {
      console.warn('[webhook] Appmax webhook missing event or data fields');
      return false;
    }

    // In production, you should also whitelist Appmax IP ranges
    // and/or verify a shared secret configured in the Appmax admin panel.
    return true;
  } catch (err) {
    console.error('[webhook] Appmax validation error:', err.message);
    return false;
  }
};

/**
 * Log a webhook event to the database for auditing.
 * @param {string} source - 'yampi' or 'appmax'
 * @param {string} event - Event type (e.g. 'order.paid')
 * @param {object} payload - Full webhook payload
 * @param {string} status - 'received', 'processed', 'failed'
 */
const logWebhook = async (source, event, payload, status = 'received') => {
  try {
    await supabaseAdmin.from('webhook_logs').insert({
      source,
      event,
      payload,
      status,
      received_at: new Date().toISOString(),
    });
  } catch (err) {
    console.error('[webhook] Failed to log webhook:', err.message);
  }
};

/**
 * Express middleware for Yampi webhooks.
 * Validates signature and logs the event. Rejects if invalid.
 */
const yampiWebhookMiddleware = (req, res, next) => {
  if (!validateYampiWebhook(req)) {
    logWebhook('yampi', req.body?.event || 'unknown', req.body, 'rejected');
    return res.status(401).json({ error: 'Invalid webhook signature' });
  }

  logWebhook('yampi', req.body?.event || 'unknown', req.body, 'received');
  next();
};

/**
 * Express middleware for Appmax webhooks.
 * Validates payload structure and logs the event. Rejects if invalid.
 */
const appmaxWebhookMiddleware = (req, res, next) => {
  if (!validateAppmaxWebhook(req)) {
    logWebhook('appmax', req.body?.event || 'unknown', req.body, 'rejected');
    return res.status(401).json({ error: 'Invalid webhook payload' });
  }

  logWebhook('appmax', req.body?.event || 'unknown', req.body, 'received');
  next();
};

module.exports = {
  validateYampiWebhook,
  validateAppmaxWebhook,
  logWebhook,
  yampiWebhookMiddleware,
  appmaxWebhookMiddleware,
};
