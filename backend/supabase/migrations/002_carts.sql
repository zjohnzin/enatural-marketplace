-- Migration 002: Carts & Cart Items
-- Server-side cart management. Supports anonymous carts (session-based)
-- and logged-in carts (user_id). Anonymous carts merge on login.

CREATE TABLE IF NOT EXISTS public.carts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  session_id TEXT,                          -- For anonymous carts
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'merged', 'abandoned', 'converted')),
  expires_at TIMESTAMPTZ,                   -- For abandoned cart tracking
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Each user/session has at most one active cart
CREATE UNIQUE INDEX IF NOT EXISTS idx_carts_user_active
  ON public.carts(user_id) WHERE status = 'active' AND user_id IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_carts_session_active
  ON public.carts(session_id) WHERE status = 'active' AND session_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_carts_status ON public.carts(status);
CREATE INDEX IF NOT EXISTS idx_carts_expires ON public.carts(expires_at) WHERE status = 'active';

CREATE TRIGGER carts_updated_at
  BEFORE UPDATE ON public.carts
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ─── Cart Items ─────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.cart_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cart_id UUID NOT NULL REFERENCES public.carts(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL,                 -- Yampi product ID (external)
  sku_id TEXT,                              -- Yampi SKU ID (external)
  product_name TEXT NOT NULL,
  product_image TEXT,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0 AND quantity <= 99),
  unit_price NUMERIC(10,2) NOT NULL CHECK (unit_price >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Prevent duplicate product+sku in the same cart
CREATE UNIQUE INDEX IF NOT EXISTS idx_cart_items_unique_product
  ON public.cart_items(cart_id, product_id, sku_id);

CREATE INDEX IF NOT EXISTS idx_cart_items_cart_id ON public.cart_items(cart_id);

CREATE TRIGGER cart_items_updated_at
  BEFORE UPDATE ON public.cart_items
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
