/**
 * Auth Middleware
 * Validates Supabase JWT tokens and attaches user info to req.
 * Uses Supabase's built-in auth.getUser() for token verification.
 */

const { createUserClient, supabaseAdmin } = require('./supabase');

/**
 * Require authentication — rejects with 401 if no valid token.
 * Attaches req.user and req.supabase (user-scoped client).
 */
const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'unauthorized',
        message: 'Token de autenticacao ausente ou invalido',
      });
    }

    const token = authHeader.split(' ')[1];

    // Verify the token with Supabase
    const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);

    if (error || !user) {
      return res.status(401).json({
        error: 'unauthorized',
        message: 'Token expirado ou invalido',
      });
    }

    // Attach user and a user-scoped Supabase client to the request
    req.user = user;
    req.supabase = createUserClient(token);

    next();
  } catch (err) {
    console.error('[requireAuth] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro interno de autenticacao',
    });
  }
};

/**
 * Optional authentication — does NOT reject if no token.
 * If a valid token exists, attaches req.user and req.supabase.
 * Otherwise, req.user is null.
 */
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      req.user = null;
      req.supabase = null;
      return next();
    }

    const token = authHeader.split(' ')[1];
    const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);

    if (error || !user) {
      req.user = null;
      req.supabase = null;
      return next();
    }

    req.user = user;
    req.supabase = createUserClient(token);

    next();
  } catch (err) {
    // Don't fail on optional auth — just continue without user
    console.warn('[optionalAuth] Token verification failed:', err.message);
    req.user = null;
    req.supabase = null;
    next();
  }
};

/**
 * Require admin role — must be used AFTER requireAuth.
 * Checks the user's profile in Supabase for role = 'admin'.
 */
const requireAdmin = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        error: 'unauthorized',
        message: 'Autenticacao necessaria',
      });
    }

    const { data: profile, error } = await supabaseAdmin
      .from('profiles')
      .select('role')
      .eq('id', req.user.id)
      .single();

    if (error || !profile || profile.role !== 'admin') {
      return res.status(403).json({
        error: 'forbidden',
        message: 'Acesso restrito a administradores',
      });
    }

    req.userRole = 'admin';
    next();
  } catch (err) {
    console.error('[requireAdmin] Error checking admin role:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao verificar permissoes',
    });
  }
};

/**
 * Require seller role — must be used AFTER requireAuth.
 * Checks the user's profile for role = 'seller' or 'admin'.
 */
const requireSeller = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        error: 'unauthorized',
        message: 'Autenticacao necessaria',
      });
    }

    const { data: profile, error } = await supabaseAdmin
      .from('profiles')
      .select('role')
      .eq('id', req.user.id)
      .single();

    if (error || !profile || !['seller', 'admin'].includes(profile.role)) {
      return res.status(403).json({
        error: 'forbidden',
        message: 'Acesso restrito a vendedores',
      });
    }

    req.userRole = profile.role;
    next();
  } catch (err) {
    console.error('[requireSeller] Error checking seller role:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao verificar permissoes',
    });
  }
};

module.exports = { requireAuth, optionalAuth, requireAdmin, requireSeller };
