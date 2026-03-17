/**
 * Addresses Routes
 * Full CRUD for user shipping/billing addresses.
 * All endpoints require authentication.
 */

const express = require('express');
const router = express.Router();

const { supabaseAdmin } = require('../../lib/supabase');
const { requireAuth } = require('../../lib/auth-middleware');
const { validate, schemas } = require('../../lib/validators');

// All address routes require authentication
router.use(requireAuth);

// ─── GET /api/addresses ─────────────────────────────────────
// List all addresses for the current user.

router.get('/', async (req, res) => {
  try {
    const { data: addresses, error } = await supabaseAdmin
      .from('addresses')
      .select('*')
      .eq('user_id', req.user.id)
      .order('is_default', { ascending: false })
      .order('created_at', { ascending: false });

    if (error) {
      console.error('[addresses/list] Error:', error.message);
      return res.status(500).json({
        error: 'fetch_error',
        message: 'Erro ao buscar enderecos',
      });
    }

    return res.json({ data: addresses || [] });
  } catch (err) {
    console.error('[addresses/list] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar enderecos',
    });
  }
});

// ─── GET /api/addresses/:id ─────────────────────────────────
// Get a single address by ID.

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data: address, error } = await supabaseAdmin
      .from('addresses')
      .select('*')
      .eq('id', id)
      .eq('user_id', req.user.id)
      .single();

    if (error || !address) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Endereco nao encontrado',
      });
    }

    return res.json({ data: address });
  } catch (err) {
    console.error('[addresses/detail] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar endereco',
    });
  }
});

// ─── POST /api/addresses ────────────────────────────────────
// Create a new address.

router.post('/', validate(schemas.address), async (req, res) => {
  try {
    // Limit to 10 addresses per user
    const { count, error: countError } = await supabaseAdmin
      .from('addresses')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', req.user.id);

    if (!countError && count >= 10) {
      return res.status(400).json({
        error: 'limit_exceeded',
        message: 'Limite maximo de 10 enderecos atingido',
      });
    }

    const addressData = {
      ...req.body,
      user_id: req.user.id,
    };

    // If this is the user's first address, make it default
    if (count === 0) {
      addressData.is_default = true;
    }

    const { data: address, error } = await supabaseAdmin
      .from('addresses')
      .insert(addressData)
      .select()
      .single();

    if (error) {
      console.error('[addresses/create] Error:', error.message);
      return res.status(400).json({
        error: 'create_failed',
        message: 'Erro ao criar endereco',
      });
    }

    return res.status(201).json({
      message: 'Endereco criado com sucesso',
      data: address,
    });
  } catch (err) {
    console.error('[addresses/create] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao criar endereco',
    });
  }
});

// ─── PUT /api/addresses/:id ─────────────────────────────────
// Update an existing address.

router.put('/:id', validate(schemas.address), async (req, res) => {
  try {
    const { id } = req.params;

    // Verify ownership
    const { data: existing, error: findError } = await supabaseAdmin
      .from('addresses')
      .select('id')
      .eq('id', id)
      .eq('user_id', req.user.id)
      .single();

    if (findError || !existing) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Endereco nao encontrado',
      });
    }

    const { data: address, error } = await supabaseAdmin
      .from('addresses')
      .update(req.body)
      .eq('id', id)
      .eq('user_id', req.user.id)
      .select()
      .single();

    if (error) {
      console.error('[addresses/update] Error:', error.message);
      return res.status(400).json({
        error: 'update_failed',
        message: 'Erro ao atualizar endereco',
      });
    }

    return res.json({
      message: 'Endereco atualizado com sucesso',
      data: address,
    });
  } catch (err) {
    console.error('[addresses/update] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao atualizar endereco',
    });
  }
});

// ─── DELETE /api/addresses/:id ──────────────────────────────
// Delete an address. Cannot delete the default if it's the only one.

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Verify ownership and check if it's default
    const { data: address, error: findError } = await supabaseAdmin
      .from('addresses')
      .select('id, is_default')
      .eq('id', id)
      .eq('user_id', req.user.id)
      .single();

    if (findError || !address) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Endereco nao encontrado',
      });
    }

    // Delete the address
    const { error } = await supabaseAdmin
      .from('addresses')
      .delete()
      .eq('id', id)
      .eq('user_id', req.user.id);

    if (error) {
      console.error('[addresses/delete] Error:', error.message);
      return res.status(400).json({
        error: 'delete_failed',
        message: 'Erro ao remover endereco',
      });
    }

    // If deleted address was default, set another one as default
    if (address.is_default) {
      const { data: remaining } = await supabaseAdmin
        .from('addresses')
        .select('id')
        .eq('user_id', req.user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (remaining) {
        await supabaseAdmin
          .from('addresses')
          .update({ is_default: true })
          .eq('id', remaining.id);
      }
    }

    return res.json({ message: 'Endereco removido com sucesso' });
  } catch (err) {
    console.error('[addresses/delete] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao remover endereco',
    });
  }
});

// ─── PATCH /api/addresses/:id/default ───────────────────────
// Set an address as the default.

router.patch('/:id/default', async (req, res) => {
  try {
    const { id } = req.params;

    // Verify ownership
    const { data: address, error: findError } = await supabaseAdmin
      .from('addresses')
      .select('id')
      .eq('id', id)
      .eq('user_id', req.user.id)
      .single();

    if (findError || !address) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Endereco nao encontrado',
      });
    }

    // The DB trigger handles unsetting the previous default
    const { data: updated, error } = await supabaseAdmin
      .from('addresses')
      .update({ is_default: true })
      .eq('id', id)
      .eq('user_id', req.user.id)
      .select()
      .single();

    if (error) {
      console.error('[addresses/default] Error:', error.message);
      return res.status(400).json({
        error: 'update_failed',
        message: 'Erro ao definir endereco padrao',
      });
    }

    return res.json({
      message: 'Endereco padrao atualizado',
      data: updated,
    });
  } catch (err) {
    console.error('[addresses/default] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao definir endereco padrao',
    });
  }
});

module.exports = router;
