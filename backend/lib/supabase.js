/**
 * Supabase Client
 * Provides both public (anon) and admin (service_role) clients.
 * - Use `supabase` for user-scoped queries (respects RLS)
 * - Use `supabaseAdmin` for server-side operations (bypasses RLS)
 */

const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('[supabase] Missing SUPABASE_URL or SUPABASE_ANON_KEY');
}

/**
 * Public client — respects Row Level Security.
 * Use for operations where the user's JWT is passed via auth header.
 */
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false,
  },
});

/**
 * Admin client — bypasses RLS.
 * Use for server-side operations: webhooks, background jobs, admin endpoints.
 */
const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false,
  },
});

/**
 * Create a user-scoped Supabase client from a JWT token.
 * This ensures RLS policies are applied for the specific user.
 * @param {string} accessToken - The user's Supabase access token
 * @returns {import('@supabase/supabase-js').SupabaseClient}
 */
const createUserClient = (accessToken) => {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
};

module.exports = { supabase, supabaseAdmin, createUserClient };
