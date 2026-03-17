/**
 * Wishlist Routes
 * Manage user's product wishlist (favorites).
 * All endpoints require authentication.
 *
 * Unique constraint on (user_id, product_id) prevents duplicates.
 * Delete uses product_id (not row UUID) for frontend convenience.
 */

const express = require('express');
const router = express.Router();
const Joi = require('joi');

const { supabaseAdmin } = require('../../lib/supabase');
const { requireAuth } = require('../../lib/auth-middleware');
const { validate, schemas } = require('../../lib/validators');

// All wishlist routes require authentication
router.use(requireAuth);

// ─── Validation Schemas ─────────────────────────────────────

const addToWishlistSchema = Joi.object({
  product_id: Joi.string().required(),
  product_name: Joi.string().max(300).required(),
  product_image: Joi.string().uri().allow('', null).optional(),
  product_price: Joi.number().positive().allow(null).optional(),
});

// ─── GET /api/wishlist ──────────────────────────────────────
// List all wishlist items for the authenticated user.
// Supports pagination via query params: ?page=1&limit=20&order=desc

router.get('/', validate(schemas.pagination, 'query'), async (req, res) => {
  try {
    const { page, limit, order } = req.query;
    const offset = (page - 1) * limit;

    // Get total count for pagination metadata
    const { count, error: countError } = await supabaseAdmin
      .from('wishlists')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', req.user.id);

    if (countError) {
      console.error('[wishlist/list] Count error:', countError.message);
      return res.status(500).json({
        error: 'fetch_error',
        message: 'Erro ao buscar lista de desejos',
      });
    }

    // Fetch paginated items
    const { data: items, error } = await supabaseAdmin
      .from('wishlists')
      .select('*')
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: order === 'asc' })
      .range(offset, offset + limit - 1);

    if (error) {
      console.error('[wishlist/list] Fetch error:', error.message);
      return res.status(500).json({
        error: 'fetch_error',
        message: 'Erro ao buscar lista de desejos',
      });
    }

    const totalPages = Math.ceil((count || 0) / limit);

    return res.json({
      data: items || [],
      pagination: {
        page,
        limit,
        total: count || 0,
        total_pages: totalPages,
      },
    });
  } catch (err) {
    console.error('[wishlist/list] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar lista de desejos',
    });
  }
});

// ─── POST /api/wishlist ─────────────────────────────────────
// Add a product to the user's wishlist.
// Returns 409 if the product is already wishlisted.

router.post('/', validate(addToWishlistSchema), async (req, res) => {
  try {
    const { product_id, product_name, product_image, product_price } = req.body;

    const { data: item, error } = await supabaseAdmin
      .from('wishlists')
      .insert({
        user_id: req.user.id,
        product_id,
        product_name,
        product_image: product_image || null,
        product_price: product_price || null,
      })
      .select()
      .single();

    if (error) {
      // Unique constraint violation — product already in wishlist
      if (error.code === '23505') {
        return res.status(409).json({
          error: 'already_exists',
          message: 'Este produto ja esta na sua lista de desejos',
        });
      }

      console.error('[wishlist/add] Insert error:', error.message);
      return res.status(400).json({
        error: 'create_failed',
        message: 'Erro ao adicionar produto a lista de desejos',
      });
    }

    return res.status(201).json({
      message: 'Produto adicionado a lista de desejos',
      data: item,
    });
  } catch (err) {
    console.error('[wishlist/add] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao adicionar produto a lista de desejos',
    });
  }
});

// ─── DELETE /api/wishlist/:productId ────────────────────────
// Remove a product from the wishlist by product_id.
// Uses product_id (not row UUID) for frontend convenience.

router.delete('/:productId', async (req, res) => {
  try {
    const { productId } = req.params;

    // Only delete the user's own wishlist item
    const { data: deleted, error } = await supabaseAdmin
      .from('wishlists')
      .delete()
      .eq('user_id', req.user.id)
      .eq('product_id', productId)
      .select()
      .single();

    if (error || !deleted) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Produto nao encontrado na lista de desejos',
      });
    }

    return res.json({
      message: 'Produto removido da lista de desejos',
    });
  } catch (err) {
    console.error('[wishlist/remove] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao remover produto da lista de desejos',
    });
  }
});

// ─── GET /api/wishlist/check/:productId ─────────────────────
// Check if a specific product is in the user's wishlist.
// Returns { in_wishlist: true/false } — useful for toggling heart icons.

router.get('/check/:productId', async (req, res) => {
  try {
    const { productId } = req.params;

    const { data, error } = await supabaseAdmin
      .from('wishlists')
      .select('id')
      .eq('user_id', req.user.id)
      .eq('product_id', productId)
      .maybeSingle();

    if (error) {
      console.error('[wishlist/check] Error:', error.message);
      return res.status(500).json({
        error: 'fetch_error',
        message: 'Erro ao verificar lista de desejos',
      });
    }

    return res.json({ in_wishlist: !!data });
  } catch (err) {
    console.error('[wishlist/check] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao verificar lista de desejos',
    });
  }
});

module.exports = router;
