-- Migration 003: Orders & Order Items
-- Tracks the full order lifecycle. Created after successful payment.
-- Links to both Yampi (fulfillment) and Appmax (payment) order IDs.

CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  order_number TEXT UNIQUE NOT NULL,        -- Human-readable: GEN-20240101-XXXX
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN (
    'pending',          -- Awaiting payment
    'paid',             -- Payment confirmed
    'processing',       -- Being prepared
    'shipped',          -- In transit
    'delivered',        -- Delivered
    'cancelled',        -- Cancelled
    'refunded',         -- Full refund
    'partial_refund'    -- Partial refund
  )),

  -- External IDs
  yampi_order_id TEXT,
  appmax_order_id TEXT,

  -- Payment details
  payment_method TEXT NOT NULL CHECK (payment_method IN ('credit_card', 'pix', 'boleto')),
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN (
    'pending', 'authorized', 'paid', 'refused', 'refunded', 'chargeback'
  )),
  payment_data JSONB,                       -- PIX QR code, boleto URL, card last4, etc.
  installments INTEGER DEFAULT 1,

  -- Money
  subtotal NUMERIC(10,2) NOT NULL CHECK (subtotal >= 0),
  shipping_cost NUMERIC(10,2) NOT NULL DEFAULT 0 CHECK (shipping_cost >= 0),
  discount NUMERIC(10,2) NOT NULL DEFAULT 0 CHECK (discount >= 0),
  total NUMERIC(10,2) NOT NULL CHECK (total >= 0),

  -- Shipping
  shipping_address JSONB NOT NULL,          -- Snapshot of address at time of order
  shipping_option TEXT,                     -- Chosen shipping method name
  tracking_code TEXT,
  tracking_url TEXT,

  -- Loyalty
  loyalty_points_earned INTEGER NOT NULL DEFAULT 0,
  loyalty_points_used INTEGER NOT NULL DEFAULT 0,

  -- Seller (for marketplace orders)
  seller_id UUID REFERENCES public.profiles(id),
  commission_rate NUMERIC(5,4),             -- e.g. 0.1500 = 15%
  commission_amount NUMERIC(10,2),

  -- Timestamps
  paid_at TIMESTAMPTZ,
  shipped_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  cancelled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_orders_user_id ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_seller_id ON public.orders(seller_id);
CREATE INDEX IF NOT EXISTS idx_orders_yampi_id ON public.orders(yampi_order_id);
CREATE INDEX IF NOT EXISTS idx_orders_appmax_id ON public.orders(appmax_order_id);
CREATE INDEX IF NOT EXISTS idx_orders_created ON public.orders(created_at DESC);

CREATE TRIGGER orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ─── Order Items ────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL,                 -- Yampi product ID
  sku_id TEXT,                              -- Yampi SKU ID
  product_name TEXT NOT NULL,
  product_image TEXT,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price NUMERIC(10,2) NOT NULL CHECK (unit_price >= 0),
  total_price NUMERIC(10,2) NOT NULL CHECK (total_price >= 0),
  seller_id UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON public.order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_seller_id ON public.order_items(seller_id);

-- ─── Generate order number ──────────────────────────────────

CREATE OR REPLACE FUNCTION public.generate_order_number()
RETURNS TRIGGER AS $$
DECLARE
  seq_val INTEGER;
BEGIN
  -- Get next value for today's orders
  SELECT COUNT(*) + 1 INTO seq_val
  FROM public.orders
  WHERE DATE(created_at) = CURRENT_DATE;

  NEW.order_number := 'GEN-' || TO_CHAR(CURRENT_DATE, 'YYYYMMDD') || '-' || LPAD(seq_val::TEXT, 4, '0');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER orders_generate_number
  BEFORE INSERT ON public.orders
  FOR EACH ROW
  WHEN (NEW.order_number IS NULL OR NEW.order_number = '')
  EXECUTE FUNCTION public.generate_order_number();
