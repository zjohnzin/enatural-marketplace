/**
 * Newsletter Routes
 * Subscribe and unsubscribe endpoints with LGPD consent tracking.
 * Supports both authenticated and anonymous users.
 */

const express = require('express');
const router = express.Router();

const { supabaseAdmin } = require('../../lib/supabase');
const { optionalAuth } = require('../../lib/auth-middleware');
const { validate, schemas } = require('../../lib/validators');

// ─── Helpers ────────────────────────────────────────────────

/**
 * Extract the client IP address from the request.
 * Checks x-forwarded-for first (for proxies/load balancers), then falls back to req.ip.
 * @param {object} req - Express request
 * @returns {string} Client IP address
 */
const getClientIp = (req) => {
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    // x-forwarded-for can be a comma-separated list; take the first (original client)
    return forwarded.split(',')[0].trim();
  }
  return req.ip || 'unknown';
};

// ─── POST /api/newsletter/subscribe ─────────────────────────
// Subscribe to newsletter. Public endpoint with optional auth.
// If user is logged in, links subscription to their profile.
// Records LGPD consent data (date, IP) for compliance.

router.post('/subscribe', optionalAuth, validate(schemas.newsletter), async (req, res) => {
  try {
    const { email, name } = req.body;
    const userId = req.user?.id || null;
    const consentIp = getClientIp(req);
    const now = new Date().toISOString();

    // Check if email already exists in newsletter_subscribers
    const { data: existing, error: findError } = await supabaseAdmin
      .from('newsletter_subscribers')
      .select('id, status')
      .eq('email', email)
      .maybeSingle();

    if (findError) {
      console.error('[newsletter/subscribe] Find error:', findError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao processar inscricao na newsletter',
      });
    }

    // Already subscribed and active — return 200 (idempotent)
    if (existing && existing.status === 'active') {
      return res.status(200).json({
        message: 'Voce ja esta inscrito na nossa newsletter!',
      });
    }

    // Previously unsubscribed or bounced — resubscribe
    if (existing) {
      const updateData = {
        status: 'active',
        lgpd_consent: true,
        consent_date: now,
        consent_ip: consentIp,
        unsubscribed_at: null,
        updated_at: now,
      };

      if (name) updateData.name = name;
      if (userId) updateData.user_id = userId;

      const { error: updateError } = await supabaseAdmin
        .from('newsletter_subscribers')
        .update(updateData)
        .eq('id', existing.id);

      if (updateError) {
        console.error('[newsletter/subscribe] Resubscribe error:', updateError.message);
        return res.status(500).json({
          error: 'internal_error',
          message: 'Erro ao processar inscricao na newsletter',
        });
      }

      return res.status(200).json({
        message: 'Inscricao reativada com sucesso! Bem-vindo(a) de volta.',
      });
    }

    // New subscription
    const insertData = {
      email,
      name: name || null,
      user_id: userId,
      lgpd_consent: true,
      consent_date: now,
      consent_ip: consentIp,
      status: 'active',
    };

    const { error: insertError } = await supabaseAdmin
      .from('newsletter_subscribers')
      .insert(insertData);

    if (insertError) {
      // Handle race condition: email uniqueness constraint
      if (insertError.code === '23505') {
        return res.status(200).json({
          message: 'Voce ja esta inscrito na nossa newsletter!',
        });
      }

      console.error('[newsletter/subscribe] Insert error:', insertError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao processar inscricao na newsletter',
      });
    }

    return res.status(201).json({
      message: 'Inscricao realizada com sucesso! Obrigado por se inscrever.',
    });
  } catch (err) {
    console.error('[newsletter/subscribe] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao processar inscricao na newsletter',
    });
  }
});

// ─── POST /api/newsletter/unsubscribe ───────────────────────
// Unsubscribe from newsletter. Public endpoint, no auth required.
// Always returns 200 regardless of whether email exists (don't leak info).

router.post('/unsubscribe', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'E-mail e obrigatorio',
      });
    }

    const now = new Date().toISOString();

    // Update status to unsubscribed if email exists and is active
    const { error } = await supabaseAdmin
      .from('newsletter_subscribers')
      .update({
        status: 'unsubscribed',
        unsubscribed_at: now,
        updated_at: now,
      })
      .eq('email', email)
      .eq('status', 'active');

    if (error) {
      console.error('[newsletter/unsubscribe] Update error:', error.message);
      // Don't expose the error — still return 200
    }

    // Always return 200 — don't reveal whether email was subscribed
    return res.status(200).json({
      message: 'Se este e-mail estava inscrito, a inscricao foi cancelada com sucesso.',
    });
  } catch (err) {
    console.error('[newsletter/unsubscribe] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao processar cancelamento da newsletter',
    });
  }
});

module.exports = router;
