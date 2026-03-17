/**
 * Reviews Routes
 * CRUD for product reviews with moderation workflow,
 * helpful vote toggle, and aggregate rating stats.
 *
 * Reviews start as 'pending' and require moderation before
 * being visible. Editing a review resets it to pending.
 */

const express = require('express');
const router = express.Router();

const { supabaseAdmin } = require('../../lib/supabase');
const { requireAuth, optionalAuth } = require('../../lib/auth-middleware');
const { validate, schemas } = require('../../lib/validators');

// ─── Helpers ────────────────────────────────────────────────

/**
 * Allowed sort columns for review listing.
 * Maps query param values to actual DB columns.
 */
const SORT_COLUMNS = {
  created_at: 'created_at',
  rating: 'rating',
  helpful_count: 'helpful_count',
};

/**
 * Fetch aggregate rating stats for a product.
 * Returns average, total count, and per-star distribution.
 * @param {string} productId
 * @returns {{ average: number, total: number, distribution: object }}
 */
const getProductRatingStats = async (productId) => {
  const { data, error } = await supabaseAdmin
    .from('reviews')
    .select('rating')
    .eq('product_id', productId)
    .eq('status', 'approved');

  if (error) {
    console.error('[reviews] getProductRatingStats error:', error.message);
    return { average: 0, total: 0, distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } };
  }

  const reviews = data || [];
  const total = reviews.length;

  if (total === 0) {
    return { average: 0, total: 0, distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } };
  }

  const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let sum = 0;

  for (const review of reviews) {
    sum += review.rating;
    distribution[review.rating] = (distribution[review.rating] || 0) + 1;
  }

  const average = Math.round((sum / total) * 10) / 10;

  return { average, total, distribution };
};

// ─── GET /api/reviews/product/:productId ────────────────────
// List approved reviews for a product with pagination and stats.

router.get('/product/:productId', optionalAuth, async (req, res) => {
  try {
    const { productId } = req.params;
    const {
      page = 1,
      limit = 10,
      sort = 'created_at',
      order = 'desc',
    } = req.query;

    // Validate pagination params
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(Math.max(1, parseInt(limit) || 10), 100);
    const sortCol = SORT_COLUMNS[sort] || 'created_at';
    const ascending = order === 'asc';
    const offset = (pageNum - 1) * limitNum;

    // Fetch approved reviews with reviewer profile name
    const { data: reviews, error, count } = await supabaseAdmin
      .from('reviews')
      .select(`
        id,
        user_id,
        product_id,
        rating,
        title,
        comment,
        helpful_count,
        created_at,
        updated_at,
        profiles!inner ( full_name )
      `, { count: 'exact' })
      .eq('product_id', productId)
      .eq('status', 'approved')
      .order(sortCol, { ascending })
      .range(offset, offset + limitNum - 1);

    if (error) {
      console.error('[reviews/list] Query error:', error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar avaliacoes',
      });
    }

    // If the user is logged in, check which reviews they've voted on
    let votedReviewIds = new Set();

    if (req.user && reviews && reviews.length > 0) {
      const reviewIds = reviews.map((r) => r.id);
      const { data: votes } = await supabaseAdmin
        .from('review_votes')
        .select('review_id')
        .eq('user_id', req.user.id)
        .in('review_id', reviewIds);

      if (votes) {
        votedReviewIds = new Set(votes.map((v) => v.review_id));
      }
    }

    // Transform response — flatten profile join
    const transformed = (reviews || []).map((r) => ({
      id: r.id,
      user_id: r.user_id,
      product_id: r.product_id,
      rating: r.rating,
      title: r.title,
      comment: r.comment,
      helpful_count: r.helpful_count,
      created_at: r.created_at,
      updated_at: r.updated_at,
      reviewer_name: r.profiles?.full_name || 'Usuario',
      user_voted: votedReviewIds.has(r.id),
    }));

    // Aggregate stats
    const stats = await getProductRatingStats(productId);

    const totalCount = count || 0;

    res.set('Cache-Control', 'public, s-maxage=60, max-age=30');

    return res.json({
      data: transformed,
      stats,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total: totalCount,
        total_pages: Math.ceil(totalCount / limitNum) || 1,
      },
    });
  } catch (err) {
    console.error('[reviews/list] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar avaliacoes',
    });
  }
});

// ─── POST /api/reviews ──────────────────────────────────────
// Create a new review (requires auth). Starts as pending.

router.post('/', requireAuth, validate(schemas.review), async (req, res) => {
  try {
    const { product_id, rating, title, comment } = req.body;
    const userId = req.user.id;

    // Insert review — unique constraint (user_id, product_id) handles duplicates
    const { data: review, error } = await supabaseAdmin
      .from('reviews')
      .insert({
        user_id: userId,
        product_id,
        rating,
        title: title || null,
        comment: comment || null,
        status: 'pending',
      })
      .select()
      .single();

    if (error) {
      // Unique constraint violation — user already reviewed this product
      if (error.code === '23505') {
        return res.status(409).json({
          error: 'duplicate_review',
          message: 'Voce ja avaliou este produto',
        });
      }

      console.error('[reviews/create] Insert error:', error.message);
      return res.status(400).json({
        error: 'create_error',
        message: 'Erro ao criar avaliacao',
      });
    }

    return res.status(201).json({
      message: 'Avaliacao enviada para moderacao',
      data: review,
    });
  } catch (err) {
    console.error('[reviews/create] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao criar avaliacao',
    });
  }
});

// ─── PUT /api/reviews/:id ───────────────────────────────────
// Update own review. Resets status to pending for re-moderation.

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Find the review and verify ownership
    const { data: existing, error: findError } = await supabaseAdmin
      .from('reviews')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .maybeSingle();

    if (findError) {
      console.error('[reviews/update] Find error:', findError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar avaliacao',
      });
    }

    if (!existing) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Avaliacao nao encontrada',
      });
    }

    // Build update payload — only allow rating, title, comment
    const { rating, title, comment } = req.body;
    const updateData = { status: 'pending' };

    if (rating !== undefined) {
      const ratingNum = parseInt(rating);
      if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
        return res.status(400).json({
          error: 'validation_error',
          message: 'Nota deve ser entre 1 e 5',
        });
      }
      updateData.rating = ratingNum;
    }
    if (title !== undefined) updateData.title = title;
    if (comment !== undefined) updateData.comment = comment;

    const { data: updated, error: updateError } = await supabaseAdmin
      .from('reviews')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (updateError) {
      console.error('[reviews/update] Update error:', updateError.message);
      return res.status(400).json({
        error: 'update_error',
        message: 'Erro ao atualizar avaliacao',
      });
    }

    return res.json({
      message: 'Avaliacao atualizada e reenviada para moderacao',
      data: updated,
    });
  } catch (err) {
    console.error('[reviews/update] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao atualizar avaliacao',
    });
  }
});

// ─── DELETE /api/reviews/:id ────────────────────────────────
// Delete own review.

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Find and verify ownership before deleting
    const { data: existing, error: findError } = await supabaseAdmin
      .from('reviews')
      .select('id')
      .eq('id', id)
      .eq('user_id', userId)
      .maybeSingle();

    if (findError) {
      console.error('[reviews/delete] Find error:', findError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar avaliacao',
      });
    }

    if (!existing) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Avaliacao nao encontrada',
      });
    }

    const { error: deleteError } = await supabaseAdmin
      .from('reviews')
      .delete()
      .eq('id', id);

    if (deleteError) {
      console.error('[reviews/delete] Delete error:', deleteError.message);
      return res.status(500).json({
        error: 'delete_error',
        message: 'Erro ao excluir avaliacao',
      });
    }

    return res.status(204).send();
  } catch (err) {
    console.error('[reviews/delete] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao excluir avaliacao',
    });
  }
});

// ─── POST /api/reviews/:id/vote ─────────────────────────────
// Toggle helpful vote on a review. DB trigger manages helpful_count.

router.post('/:id/vote', requireAuth, async (req, res) => {
  try {
    const { id: reviewId } = req.params;
    const userId = req.user.id;

    // Verify the review exists and is approved
    const { data: review, error: reviewError } = await supabaseAdmin
      .from('reviews')
      .select('id, helpful_count, user_id')
      .eq('id', reviewId)
      .eq('status', 'approved')
      .maybeSingle();

    if (reviewError) {
      console.error('[reviews/vote] Find review error:', reviewError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar avaliacao',
      });
    }

    if (!review) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Avaliacao nao encontrada',
      });
    }

    // Prevent self-voting
    if (review.user_id === userId) {
      return res.status(400).json({
        error: 'self_vote',
        message: 'Voce nao pode votar na propria avaliacao',
      });
    }

    // Check if user already voted
    const { data: existingVote, error: voteCheckError } = await supabaseAdmin
      .from('review_votes')
      .select('id')
      .eq('review_id', reviewId)
      .eq('user_id', userId)
      .maybeSingle();

    if (voteCheckError) {
      console.error('[reviews/vote] Vote check error:', voteCheckError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao verificar voto',
      });
    }

    let voted;

    if (existingVote) {
      // Remove existing vote (un-vote)
      const { error: deleteError } = await supabaseAdmin
        .from('review_votes')
        .delete()
        .eq('id', existingVote.id);

      if (deleteError) {
        console.error('[reviews/vote] Delete vote error:', deleteError.message);
        return res.status(500).json({
          error: 'vote_error',
          message: 'Erro ao remover voto',
        });
      }

      voted = false;
    } else {
      // Create new vote
      const { error: insertError } = await supabaseAdmin
        .from('review_votes')
        .insert({ review_id: reviewId, user_id: userId });

      if (insertError) {
        // Handle race condition — unique constraint
        if (insertError.code === '23505') {
          voted = true;
        } else {
          console.error('[reviews/vote] Insert vote error:', insertError.message);
          return res.status(500).json({
            error: 'vote_error',
            message: 'Erro ao registrar voto',
          });
        }
      } else {
        voted = true;
      }
    }

    // Re-fetch the review to get the updated helpful_count (set by DB trigger)
    const { data: updatedReview, error: refetchError } = await supabaseAdmin
      .from('reviews')
      .select('helpful_count')
      .eq('id', reviewId)
      .single();

    if (refetchError) {
      console.error('[reviews/vote] Refetch error:', refetchError.message);
    }

    return res.json({
      voted,
      helpful_count: updatedReview?.helpful_count ?? review.helpful_count,
    });
  } catch (err) {
    console.error('[reviews/vote] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao processar voto',
    });
  }
});

module.exports = router;
