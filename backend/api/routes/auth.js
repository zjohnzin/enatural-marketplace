/**
 * Auth Routes
 * Handles registration, login, logout, profile, and password reset.
 * Uses Supabase Auth for all identity management.
 */

const express = require('express');
const router = express.Router();

const { supabaseAdmin } = require('../../lib/supabase');
const { requireAuth } = require('../../lib/auth-middleware');
const { validate, schemas } = require('../../lib/validators');

// ─── POST /api/auth/register ────────────────────────────────
// Create a new user account. Also creates a profile row via DB trigger.

router.post('/register', validate(schemas.register), async (req, res) => {
  try {
    const { email, password, full_name, cpf, phone } = req.body;

    // Check if CPF is already in use
    const { data: existingProfile } = await supabaseAdmin
      .from('profiles')
      .select('id')
      .eq('cpf', cpf)
      .maybeSingle();

    if (existingProfile) {
      return res.status(409).json({
        error: 'conflict',
        message: 'CPF ja cadastrado',
      });
    }

    // Create user in Supabase Auth
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Auto-confirm for now; switch to false for email verification
      user_metadata: { full_name, cpf, phone },
    });

    if (authError) {
      // Handle duplicate email
      if (authError.message.includes('already been registered') || authError.status === 422) {
        return res.status(409).json({
          error: 'conflict',
          message: 'Email ja cadastrado',
        });
      }
      console.error('[auth/register] Supabase auth error:', authError.message);
      return res.status(400).json({
        error: 'registration_failed',
        message: authError.message,
      });
    }

    // Update profile with CPF and phone (trigger creates the row, we fill extra fields)
    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .update({ full_name, cpf, phone })
      .eq('id', authData.user.id);

    if (profileError) {
      console.error('[auth/register] Profile update error:', profileError.message);
      // Non-fatal — profile was created by trigger, just missing extra fields
    }

    // Generate a session for the new user
    const { data: sessionData, error: sessionError } = await supabaseAdmin.auth.admin.generateLink({
      type: 'magiclink',
      email,
    });

    // Sign in the user to get tokens
    const { data: signInData, error: signInError } = await supabaseAdmin.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      // User created but couldn't auto-login — they can login manually
      return res.status(201).json({
        message: 'Conta criada com sucesso. Faca login para continuar.',
        user: {
          id: authData.user.id,
          email: authData.user.email,
          full_name,
        },
      });
    }

    return res.status(201).json({
      message: 'Conta criada com sucesso',
      user: {
        id: authData.user.id,
        email: authData.user.email,
        full_name,
      },
      session: {
        access_token: signInData.session.access_token,
        refresh_token: signInData.session.refresh_token,
        expires_at: signInData.session.expires_at,
      },
    });
  } catch (err) {
    console.error('[auth/register] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao criar conta',
    });
  }
});

// ─── POST /api/auth/login ───────────────────────────────────

router.post('/login', validate(schemas.login), async (req, res) => {
  try {
    const { email, password } = req.body;

    const { data, error } = await supabaseAdmin.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return res.status(401).json({
        error: 'invalid_credentials',
        message: 'Email ou senha incorretos',
      });
    }

    // Fetch profile data
    const { data: profile } = await supabaseAdmin
      .from('profiles')
      .select('full_name, cpf, phone, role, loyalty_points, avatar_url')
      .eq('id', data.user.id)
      .single();

    return res.json({
      user: {
        id: data.user.id,
        email: data.user.email,
        ...profile,
      },
      session: {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        expires_at: data.session.expires_at,
      },
    });
  } catch (err) {
    console.error('[auth/login] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao fazer login',
    });
  }
});

// ─── POST /api/auth/logout ──────────────────────────────────

router.post('/logout', requireAuth, async (req, res) => {
  try {
    // Revoke the user's session on Supabase
    await supabaseAdmin.auth.admin.signOut(req.user.id);

    return res.json({ message: 'Logout realizado com sucesso' });
  } catch (err) {
    console.error('[auth/logout] Error:', err.message);
    // Still return success — client should clear tokens regardless
    return res.json({ message: 'Logout realizado com sucesso' });
  }
});

// ─── POST /api/auth/refresh ─────────────────────────────────
// Refresh an expired access token using the refresh token.

router.post('/refresh', async (req, res) => {
  try {
    const { refresh_token } = req.body;

    if (!refresh_token) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'refresh_token e obrigatorio',
      });
    }

    const { data, error } = await supabaseAdmin.auth.refreshSession({
      refresh_token,
    });

    if (error) {
      return res.status(401).json({
        error: 'invalid_token',
        message: 'Refresh token invalido ou expirado',
      });
    }

    return res.json({
      session: {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        expires_at: data.session.expires_at,
      },
    });
  } catch (err) {
    console.error('[auth/refresh] Error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao renovar sessao',
    });
  }
});

// ─── POST /api/auth/forgot-password ─────────────────────────
// Send a password reset email.

router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Email e obrigatorio',
      });
    }

    const { error } = await supabaseAdmin.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.FRONTEND_URL || 'http://localhost:8000'}/reset-password`,
    });

    if (error) {
      console.error('[auth/forgot-password] Error:', error.message);
    }

    // Always return success to prevent email enumeration
    return res.json({
      message: 'Se o email estiver cadastrado, voce recebera um link para redefinir sua senha',
    });
  } catch (err) {
    console.error('[auth/forgot-password] Unexpected error:', err.message);
    return res.json({
      message: 'Se o email estiver cadastrado, voce recebera um link para redefinir sua senha',
    });
  }
});

// ─── POST /api/auth/reset-password ──────────────────────────
// Reset password using the token from the email link.

router.post('/reset-password', async (req, res) => {
  try {
    const { access_token, new_password } = req.body;

    if (!access_token || !new_password) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Token e nova senha sao obrigatorios',
      });
    }

    if (new_password.length < 8) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'A senha deve ter no minimo 8 caracteres',
      });
    }

    // Verify the token and update password
    const { data: { user }, error: verifyError } = await supabaseAdmin.auth.getUser(access_token);

    if (verifyError || !user) {
      return res.status(401).json({
        error: 'invalid_token',
        message: 'Token invalido ou expirado',
      });
    }

    const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(user.id, {
      password: new_password,
    });

    if (updateError) {
      console.error('[auth/reset-password] Update error:', updateError.message);
      return res.status(400).json({
        error: 'reset_failed',
        message: 'Erro ao redefinir senha',
      });
    }

    return res.json({ message: 'Senha redefinida com sucesso' });
  } catch (err) {
    console.error('[auth/reset-password] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao redefinir senha',
    });
  }
});

// ─── GET /api/auth/me ───────────────────────────────────────
// Get the current user's profile.

router.get('/me', requireAuth, async (req, res) => {
  try {
    const { data: profile, error } = await supabaseAdmin
      .from('profiles')
      .select('full_name, cpf, phone, role, loyalty_points, avatar_url, created_at')
      .eq('id', req.user.id)
      .single();

    if (error || !profile) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Perfil nao encontrado',
      });
    }

    // Also fetch the user's default address
    const { data: defaultAddress } = await supabaseAdmin
      .from('addresses')
      .select('*')
      .eq('user_id', req.user.id)
      .eq('is_default', true)
      .maybeSingle();

    return res.json({
      user: {
        id: req.user.id,
        email: req.user.email,
        ...profile,
        default_address: defaultAddress || null,
      },
    });
  } catch (err) {
    console.error('[auth/me] Error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar perfil',
    });
  }
});

// ─── PUT /api/auth/me ───────────────────────────────────────
// Update the current user's profile.

router.put('/me', requireAuth, async (req, res) => {
  try {
    const allowedFields = ['full_name', 'phone', 'avatar_url'];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Nenhum campo valido para atualizar',
      });
    }

    const { data: profile, error } = await supabaseAdmin
      .from('profiles')
      .update(updates)
      .eq('id', req.user.id)
      .select('full_name, cpf, phone, role, loyalty_points, avatar_url')
      .single();

    if (error) {
      console.error('[auth/me] Update error:', error.message);
      return res.status(400).json({
        error: 'update_failed',
        message: 'Erro ao atualizar perfil',
      });
    }

    return res.json({
      message: 'Perfil atualizado com sucesso',
      user: {
        id: req.user.id,
        email: req.user.email,
        ...profile,
      },
    });
  } catch (err) {
    console.error('[auth/me] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao atualizar perfil',
    });
  }
});

module.exports = router;
