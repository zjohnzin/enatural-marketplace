/**
 * Loyalty / Cashback Routes
 * Points-based loyalty program: balance check, transaction history,
 * program rules, admin adjustments, and leaderboard.
 *
 * Points flow:
 *   earn_purchase  → automatic on order completion
 *   earn_review    → automatic on approved review
 *   earn_referral  → automatic on referred user's first order
 *   earn_birthday  → scheduled job
 *   earn_signup    → on registration
 *   redeem         → at checkout
 *   expire         → scheduled job
 *   admin_adjust   → manual via POST /adjust
 *
 * A DB trigger on loyalty_transactions INSERT keeps
 * profiles.loyalty_points in sync with balance_after.
 */

const express = require('express');
const router = express.Router();

const { supabaseAdmin } = require('../../lib/supabase');
const { requireAuth, requireAdmin } = require('../../lib/auth-middleware');
const { validate, schemas } = require('../../lib/validators');

// ─── Loyalty Program Configuration ──────────────────────────

const LOYALTY_CONFIG = {
  // Earning rates
  points_per_brl: 10,           // Points earned per R$1 spent
  points_review: 50,            // Points for writing a review
  points_referral: 200,         // Points for a successful referral
  points_welcome: 100,          // Welcome bonus on signup
  points_birthday: 150,         // Birthday bonus

  // Redemption rules
  min_redeem_points: 500,       // Minimum points to redeem
  point_value_brl: 0.01,        // Each point is worth R$0.01

  // Expiration
  expiration_months: 12,        // Points expire after 12 months

  // Tiers (future use — informational for now)
  tiers: [
    { name: 'Semente',   min_points: 0,     multiplier: 1.0 },
    { name: 'Broto',     min_points: 1000,  multiplier: 1.2 },
    { name: 'Folha',     min_points: 5000,  multiplier: 1.5 },
    { name: 'Arvore',    min_points: 15000, multiplier: 2.0 },
  ],
};

// ─── Helpers ────────────────────────────────────────────────

/**
 * Determine the user's loyalty tier based on total points.
 * @param {number} points - Current loyalty balance
 * @returns {{ name: string, multiplier: number }}
 */
const getTier = (points) => {
  const tiers = LOYALTY_CONFIG.tiers;
  let current = tiers[0];

  for (const tier of tiers) {
    if (points >= tier.min_points) {
      current = tier;
    }
  }

  return { name: current.name, multiplier: current.multiplier };
};

// ─── GET /api/loyalty/balance ───────────────────────────────
// Return the authenticated user's loyalty points balance,
// estimated monetary value, and current tier.

router.get('/balance', requireAuth, async (req, res) => {
  try {
    const userId = req.user.id;

    const { data: profile, error } = await supabaseAdmin
      .from('profiles')
      .select('loyalty_points')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('[loyalty] Balance query error:', error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar saldo de pontos',
      });
    }

    if (!profile) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Perfil nao encontrado',
      });
    }

    const points = profile.loyalty_points || 0;
    const monetaryValue = (points * LOYALTY_CONFIG.point_value_brl).toFixed(2);
    const tier = getTier(points);

    return res.json({
      data: {
        points,
        monetary_value: parseFloat(monetaryValue),
        currency: 'BRL',
        tier: tier.name,
        tier_multiplier: tier.multiplier,
        min_redeem_points: LOYALTY_CONFIG.min_redeem_points,
        can_redeem: points >= LOYALTY_CONFIG.min_redeem_points,
      },
    });
  } catch (err) {
    console.error('[loyalty] Unexpected balance error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar saldo de pontos',
    });
  }
});

// ─── GET /api/loyalty/transactions ──────────────────────────
// List the authenticated user's loyalty transaction history.
// Paginated, sorted by created_at DESC.

router.get('/transactions', requireAuth, validate(schemas.pagination, 'query'), async (req, res) => {
  try {
    const userId = req.user.id;
    const { page, limit } = req.query;
    const offset = (page - 1) * limit;

    const { data: transactions, error, count } = await supabaseAdmin
      .from('loyalty_transactions')
      .select('id, type, points, balance_after, description, reference_amount, expires_at, created_at', { count: 'exact' })
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) {
      console.error('[loyalty] Transactions query error:', error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar historico de pontos',
      });
    }

    const totalCount = count || 0;

    return res.json({
      data: transactions || [],
      pagination: {
        page,
        limit,
        total: totalCount,
        total_pages: Math.ceil(totalCount / limit) || 1,
      },
    });
  } catch (err) {
    console.error('[loyalty] Unexpected transactions error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar historico de pontos',
    });
  }
});

// ─── GET /api/loyalty/rules ─────────────────────────────────
// Return the loyalty program rules and rates (static config).

router.get('/rules', requireAuth, async (_req, res) => {
  try {
    return res.json({
      data: {
        earning: {
          points_per_brl: LOYALTY_CONFIG.points_per_brl,
          points_review: LOYALTY_CONFIG.points_review,
          points_referral: LOYALTY_CONFIG.points_referral,
          points_welcome: LOYALTY_CONFIG.points_welcome,
          points_birthday: LOYALTY_CONFIG.points_birthday,
        },
        redemption: {
          min_redeem_points: LOYALTY_CONFIG.min_redeem_points,
          point_value_brl: LOYALTY_CONFIG.point_value_brl,
        },
        expiration: {
          months: LOYALTY_CONFIG.expiration_months,
        },
        tiers: LOYALTY_CONFIG.tiers,
      },
    });
  } catch (err) {
    console.error('[loyalty] Unexpected rules error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar regras do programa',
    });
  }
});

// ─── POST /api/loyalty/adjust (Admin) ───────────────────────
// Manual admin adjustment of a user's points balance.
// Body: { user_id, points, description }

router.post('/adjust', requireAuth, requireAdmin, async (req, res) => {
  try {
    const { user_id, points, description } = req.body;

    // Validate required fields
    if (!user_id || typeof user_id !== 'string') {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Campo user_id e obrigatorio',
      });
    }

    if (points === undefined || points === null || typeof points !== 'number' || !Number.isInteger(points) || points === 0) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Campo points deve ser um numero inteiro diferente de zero',
      });
    }

    if (!description || typeof description !== 'string' || description.trim().length === 0) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Campo description e obrigatorio',
      });
    }

    // Fetch the target user's current balance
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('profiles')
      .select('id, loyalty_points, full_name')
      .eq('id', user_id)
      .single();

    if (profileError || !profile) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Usuario nao encontrado',
      });
    }

    const currentBalance = profile.loyalty_points || 0;
    const newBalance = currentBalance + points;

    // Prevent negative balance
    if (newBalance < 0) {
      return res.status(400).json({
        error: 'insufficient_points',
        message: `Saldo insuficiente. O usuario possui ${currentBalance} pontos, nao e possivel debitar ${Math.abs(points)}.`,
      });
    }

    // Insert the admin adjustment transaction
    const { data: transaction, error: txError } = await supabaseAdmin
      .from('loyalty_transactions')
      .insert({
        user_id,
        type: 'admin_adjust',
        points,
        balance_after: newBalance,
        description: description.trim(),
      })
      .select()
      .single();

    if (txError) {
      console.error('[loyalty] Admin adjust insert error:', txError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao registrar ajuste de pontos',
      });
    }

    return res.status(201).json({
      message: points > 0
        ? `${points} pontos adicionados com sucesso`
        : `${Math.abs(points)} pontos removidos com sucesso`,
      data: {
        transaction_id: transaction.id,
        user_id,
        user_name: profile.full_name,
        previous_balance: currentBalance,
        adjustment: points,
        new_balance: newBalance,
      },
    });
  } catch (err) {
    console.error('[loyalty] Unexpected adjust error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao registrar ajuste de pontos',
    });
  }
});

// ─── GET /api/loyalty/leaderboard (Admin) ───────────────────
// Return the top 20 users ranked by loyalty points.

router.get('/leaderboard', requireAuth, requireAdmin, async (_req, res) => {
  try {
    const { data: users, error } = await supabaseAdmin
      .from('profiles')
      .select('id, full_name, loyalty_points')
      .gt('loyalty_points', 0)
      .order('loyalty_points', { ascending: false })
      .limit(20);

    if (error) {
      console.error('[loyalty] Leaderboard query error:', error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar ranking de pontos',
      });
    }

    const leaderboard = (users || []).map((user, index) => ({
      rank: index + 1,
      user_id: user.id,
      name: user.full_name || 'Usuario',
      points: user.loyalty_points || 0,
      tier: getTier(user.loyalty_points || 0).name,
    }));

    return res.json({ data: leaderboard });
  } catch (err) {
    console.error('[loyalty] Unexpected leaderboard error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar ranking de pontos',
    });
  }
});

module.exports = router;
