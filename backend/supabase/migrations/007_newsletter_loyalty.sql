-- Migration 007: Newsletter Subscribers & Loyalty Transactions
-- Newsletter: LGPD-compliant with explicit consent tracking.
-- Loyalty: Points-based cashback system with transaction log.

-- ─── Newsletter Subscribers ─────────────────────────────────

CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,

  -- LGPD compliance
  lgpd_consent BOOLEAN NOT NULL DEFAULT false,
  consent_date TIMESTAMPTZ,
  consent_ip TEXT,

  -- Status
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed', 'bounced')),
  unsubscribed_at TIMESTAMPTZ,

  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_newsletter_email ON public.newsletter_subscribers(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_status ON public.newsletter_subscribers(status);

CREATE TRIGGER newsletter_updated_at
  BEFORE UPDATE ON public.newsletter_subscribers
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ─── Loyalty Transactions ───────────────────────────────────
-- Every points change is recorded as a transaction for auditing.

CREATE TABLE IF NOT EXISTS public.loyalty_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  order_id UUID REFERENCES public.orders(id) ON DELETE SET NULL,

  type TEXT NOT NULL CHECK (type IN (
    'earn_purchase',      -- Points earned from a purchase
    'earn_review',        -- Points earned for writing a review
    'earn_referral',      -- Points earned from referring a friend
    'earn_birthday',      -- Birthday bonus points
    'earn_signup',        -- Welcome bonus
    'redeem',             -- Points redeemed for discount
    'expire',             -- Points expired (TTL)
    'admin_adjust'        -- Manual admin adjustment
  )),

  points INTEGER NOT NULL,                  -- Positive = earned, negative = spent
  balance_after INTEGER NOT NULL,           -- Running balance after transaction
  description TEXT,

  -- For earn_purchase: how much of the order value was converted
  reference_amount NUMERIC(10,2),

  expires_at TIMESTAMPTZ,                   -- When these points expire (null = never)
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_loyalty_user_id ON public.loyalty_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_loyalty_type ON public.loyalty_transactions(type);
CREATE INDEX IF NOT EXISTS idx_loyalty_order_id ON public.loyalty_transactions(order_id);
CREATE INDEX IF NOT EXISTS idx_loyalty_expires ON public.loyalty_transactions(expires_at)
  WHERE expires_at IS NOT NULL;

-- Auto-update profile loyalty_points on new transaction
CREATE OR REPLACE FUNCTION public.update_loyalty_balance()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.profiles
  SET loyalty_points = NEW.balance_after
  WHERE id = NEW.user_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER loyalty_update_balance
  AFTER INSERT ON public.loyalty_transactions
  FOR EACH ROW EXECUTE FUNCTION public.update_loyalty_balance();
