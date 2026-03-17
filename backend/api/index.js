/**
 * GE Naturais Marketplace — API Entry Point
 * Express app running as a Vercel Serverless Function.
 *
 * All routes are mounted under /api/*
 * This file sets up: CORS, helmet, rate limiting, JSON parsing,
 * health check, and route modules for all endpoints.
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// Route modules (Phase 2)
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const categoryRoutes = require('./routes/categories');
const addressRoutes = require('./routes/addresses');

// Route modules (Phase 3)
const cartRoutes = require('./routes/cart');
const shippingRoutes = require('./routes/shipping');

// Route modules (Phase 4)
const checkoutRoutes = require('./routes/checkout');
const webhookRoutes = require('./routes/webhooks');

// Route modules (Phase 5)
const orderRoutes = require('./routes/orders');
const wishlistRoutes = require('./routes/wishlist');
const reviewRoutes = require('./routes/reviews');
const newsletterRoutes = require('./routes/newsletter');

// Route modules (Phase 6)
const sellerRoutes = require('./routes/sellers');
const adminRoutes = require('./routes/admin');

// Route modules (Phase 7)
const blogRoutes = require('./routes/blog');
const loyaltyRoutes = require('./routes/loyalty');

const app = express();

// ─── Environment ────────────────────────────────────────────

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:8000';
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// ─── Global Middleware ──────────────────────────────────────

// Security headers
app.use(helmet());

// CORS — allow frontend origin
app.use(cors({
  origin: IS_PRODUCTION
    ? [FRONTEND_URL]
    : [FRONTEND_URL, 'http://localhost:3000', 'http://localhost:8000'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Session-ID'],
  credentials: true,
  maxAge: 86400, // 24h preflight cache
}));

// JSON body parsing (with raw body preserved for webhook signature validation)
app.use(express.json({
  limit: '1mb',
  verify: (req, _res, buf) => {
    // Store raw body for HMAC validation in webhook endpoints
    req.rawBody = buf.toString();
  },
}));

// Rate limiting — global: 100 req/min per IP
const globalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'rate_limit',
    message: 'Muitas requisicoes. Tente novamente em 1 minuto.',
  },
});
app.use('/api/', globalLimiter);

// Stricter rate limit for auth endpoints: 10 req/min
const authLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: {
    error: 'rate_limit',
    message: 'Muitas tentativas de autenticacao. Tente novamente em 1 minuto.',
  },
});

// ─── Health Check ───────────────────────────────────────────

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'ge-naturais-api',
    timestamp: new Date().toISOString(),
    environment: IS_PRODUCTION ? 'production' : 'development',
  });
});

// ─── Route Modules (implemented) ────────────────────────────

// Auth — with stricter rate limiting on login/register/forgot-password
app.use('/api/auth', authLimiter, authRoutes);

// Products — proxied from Yampi
app.use('/api/products', productRoutes);

// Categories — proxied from Yampi
app.use('/api/categories', categoryRoutes);

// Addresses — CRUD with auth
app.use('/api/addresses', addressRoutes);

// Cart — anonymous + authenticated, merge on login
app.use('/api/cart', cartRoutes);

// Shipping — freight calculation via Yampi
app.use('/api/checkout/shipping', shippingRoutes);

// Checkout — payment processing via Appmax + order creation
app.use('/api/checkout', checkoutRoutes);

// Webhooks — Yampi + Appmax status update handlers
app.use('/api/webhooks', webhookRoutes);

// Orders — history, detail, cancel, tracking
app.use('/api/orders', orderRoutes);

// Wishlist — add/remove/check products
app.use('/api/wishlist', wishlistRoutes);

// Reviews — CRUD + helpful votes
app.use('/api/reviews', reviewRoutes);

// Newsletter — LGPD-compliant subscribe/unsubscribe
app.use('/api/newsletter', newsletterRoutes);

// ─── Route Modules (Phase 6 — Marketplace) ─────────────────

// Sellers — public listings, registration, seller dashboard, product CRUD
app.use('/api/sellers', sellerRoutes);

// Admin — dashboard, order/seller/review/customer management
app.use('/api/admin', adminRoutes);

// ─── Route Modules (Phase 7 — Content & Loyalty) ───────────

// Blog — public posts + admin CRUD
app.use('/api/blog', blogRoutes);

// Loyalty — balance, transactions, rules, admin adjust/leaderboard
app.use('/api/loyalty', loyaltyRoutes);

// ─── 404 Handler ────────────────────────────────────────────

app.use('/api/*', (_req, res) => {
  res.status(404).json({
    error: 'not_found',
    message: 'Endpoint nao encontrado',
  });
});

// ─── Global Error Handler ───────────────────────────────────

app.use((err, _req, res, _next) => {
  console.error('[API Error]', err.stack || err.message);

  const status = err.status || 500;
  res.status(status).json({
    error: status === 500 ? 'internal_error' : 'error',
    message: IS_PRODUCTION && status === 500
      ? 'Erro interno do servidor'
      : err.message,
  });
});

// ─── Export for Vercel ──────────────────────────────────────

module.exports = app;
