-- Migration 008: Webhook Logs & Row Level Security (RLS) Policies
-- Webhook logs for auditing all incoming webhooks from Yampi and Appmax.
-- RLS policies to secure all tables.

-- ─── Webhook Logs ───────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.webhook_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source TEXT NOT NULL CHECK (source IN ('yampi', 'appmax')),
  event TEXT NOT NULL,
  payload JSONB,
  status TEXT NOT NULL DEFAULT 'received' CHECK (status IN ('received', 'processed', 'failed', 'rejected')),
  error_message TEXT,
  received_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  processed_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_webhook_logs_source ON public.webhook_logs(source);
CREATE INDEX IF NOT EXISTS idx_webhook_logs_event ON public.webhook_logs(event);
CREATE INDEX IF NOT EXISTS idx_webhook_logs_status ON public.webhook_logs(status);
CREATE INDEX IF NOT EXISTS idx_webhook_logs_received ON public.webhook_logs(received_at DESC);


-- ═══════════════════════════════════════════════════════════
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ═══════════════════════════════════════════════════════════

-- Enable RLS on all public tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.review_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sellers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seller_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.loyalty_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.webhook_logs ENABLE ROW LEVEL SECURITY;


-- ─── Profiles ───────────────────────────────────────────────

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- ─── Addresses ──────────────────────────────────────────────

CREATE POLICY "Users can manage own addresses"
  ON public.addresses FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ─── Carts ──────────────────────────────────────────────────

CREATE POLICY "Users can manage own carts"
  ON public.carts FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ─── Cart Items ─────────────────────────────────────────────

CREATE POLICY "Users can manage own cart items"
  ON public.cart_items FOR ALL
  USING (
    cart_id IN (SELECT id FROM public.carts WHERE user_id = auth.uid())
  );

-- ─── Orders ─────────────────────────────────────────────────

CREATE POLICY "Users can view own orders"
  ON public.orders FOR SELECT
  USING (auth.uid() = user_id);

-- ─── Order Items ────────────────────────────────────────────

CREATE POLICY "Users can view own order items"
  ON public.order_items FOR SELECT
  USING (
    order_id IN (SELECT id FROM public.orders WHERE user_id = auth.uid())
  );

-- ─── Wishlists ──────────────────────────────────────────────

CREATE POLICY "Users can manage own wishlists"
  ON public.wishlists FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ─── Reviews ────────────────────────────────────────────────

CREATE POLICY "Anyone can view approved reviews"
  ON public.reviews FOR SELECT
  USING (status = 'approved');

CREATE POLICY "Users can create reviews"
  ON public.reviews FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reviews"
  ON public.reviews FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own reviews"
  ON public.reviews FOR DELETE
  USING (auth.uid() = user_id);

-- ─── Review Votes ───────────────────────────────────────────

CREATE POLICY "Users can manage own review votes"
  ON public.review_votes FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ─── Sellers ────────────────────────────────────────────────

CREATE POLICY "Anyone can view approved sellers"
  ON public.sellers FOR SELECT
  USING (status = 'approved');

CREATE POLICY "Users can view own seller profile"
  ON public.sellers FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own seller profile"
  ON public.sellers FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ─── Seller Products ───────────────────────────────────────

CREATE POLICY "Anyone can view active seller products"
  ON public.seller_products FOR SELECT
  USING (status = 'active');

CREATE POLICY "Sellers can manage own products"
  ON public.seller_products FOR ALL
  USING (
    seller_id IN (SELECT id FROM public.sellers WHERE user_id = auth.uid())
  );

-- ─── Blog Posts ─────────────────────────────────────────────

CREATE POLICY "Anyone can view published blog posts"
  ON public.blog_posts FOR SELECT
  USING (status = 'published');

CREATE POLICY "Authors can manage own blog posts"
  ON public.blog_posts FOR ALL
  USING (auth.uid() = author_id)
  WITH CHECK (auth.uid() = author_id);

-- ─── Blog Categories ───────────────────────────────────────

CREATE POLICY "Anyone can view blog categories"
  ON public.blog_categories FOR SELECT
  USING (true);

-- ─── Newsletter ─────────────────────────────────────────────

CREATE POLICY "Users can view own subscription"
  ON public.newsletter_subscribers FOR SELECT
  USING (auth.uid() = user_id);

-- Newsletter inserts are handled server-side (no user_id required)

-- ─── Loyalty Transactions ───────────────────────────────────

CREATE POLICY "Users can view own loyalty transactions"
  ON public.loyalty_transactions FOR SELECT
  USING (auth.uid() = user_id);

-- ─── Webhook Logs ───────────────────────────────────────────
-- Only accessible via service_role (server-side). No user access.

CREATE POLICY "No direct user access to webhook logs"
  ON public.webhook_logs FOR ALL
  USING (false);
