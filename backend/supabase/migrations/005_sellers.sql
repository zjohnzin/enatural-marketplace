-- Migration 005: Sellers & Seller Products
-- Marketplace multi-seller support.
-- Sellers go through an approval flow before listing products.

-- ─── Sellers ────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.sellers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,

  -- Business info
  company_name TEXT NOT NULL,
  cnpj TEXT UNIQUE NOT NULL,
  description TEXT,
  logo_url TEXT,
  banner_url TEXT,
  slug TEXT UNIQUE,                         -- URL-friendly store name

  -- Contact
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  website TEXT,

  -- Address
  street TEXT,
  number TEXT,
  complement TEXT,
  neighborhood TEXT,
  city TEXT,
  state CHAR(2),
  zipcode CHAR(8),

  -- Status & moderation
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'suspended')),
  approved_by UUID REFERENCES public.profiles(id),
  approved_at TIMESTAMPTZ,
  rejection_reason TEXT,

  -- Commission
  commission_rate NUMERIC(5,4) NOT NULL DEFAULT 0.1500,  -- 15% default

  -- Stats (denormalized for performance)
  total_products INTEGER NOT NULL DEFAULT 0,
  total_orders INTEGER NOT NULL DEFAULT 0,
  total_revenue NUMERIC(12,2) NOT NULL DEFAULT 0,
  average_rating NUMERIC(3,2),

  -- Yampi integration
  yampi_seller_id TEXT,

  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_sellers_user_id ON public.sellers(user_id);
CREATE INDEX IF NOT EXISTS idx_sellers_status ON public.sellers(status);
CREATE INDEX IF NOT EXISTS idx_sellers_slug ON public.sellers(slug);
CREATE INDEX IF NOT EXISTS idx_sellers_cnpj ON public.sellers(cnpj);

CREATE TRIGGER sellers_updated_at
  BEFORE UPDATE ON public.sellers
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Auto-generate slug from company name
CREATE OR REPLACE FUNCTION public.generate_seller_slug()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.slug IS NULL OR NEW.slug = '' THEN
    NEW.slug := LOWER(REGEXP_REPLACE(
      REGEXP_REPLACE(NEW.company_name, '[^a-zA-Z0-9\s-]', '', 'g'),
      '\s+', '-', 'g'
    ));
    -- Append random suffix to avoid collisions
    NEW.slug := NEW.slug || '-' || SUBSTRING(gen_random_uuid()::TEXT, 1, 6);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER sellers_generate_slug
  BEFORE INSERT ON public.sellers
  FOR EACH ROW EXECUTE FUNCTION public.generate_seller_slug();

-- When seller is approved, update user role to 'seller'
CREATE OR REPLACE FUNCTION public.handle_seller_approval()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'approved' AND OLD.status != 'approved' THEN
    UPDATE public.profiles SET role = 'seller' WHERE id = NEW.user_id;
    NEW.approved_at := now();
  ELSIF NEW.status = 'suspended' AND OLD.status = 'approved' THEN
    UPDATE public.profiles SET role = 'customer' WHERE id = NEW.user_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER sellers_approval_handler
  BEFORE UPDATE ON public.sellers
  FOR EACH ROW EXECUTE FUNCTION public.handle_seller_approval();

-- ─── Seller Products ────────────────────────────────────────
-- Maps sellers to their products on Yampi.
-- A product can belong to one seller (marketplace model).

CREATE TABLE IF NOT EXISTS public.seller_products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id UUID NOT NULL REFERENCES public.sellers(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL,                 -- Yampi product ID
  yampi_product_id TEXT,                    -- Yampi's internal product ID (if different)
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'out_of_stock')),
  commission_override NUMERIC(5,4),         -- Per-product commission override (nullable)
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Each product belongs to at most one seller
CREATE UNIQUE INDEX IF NOT EXISTS idx_seller_products_product
  ON public.seller_products(product_id);

CREATE INDEX IF NOT EXISTS idx_seller_products_seller_id ON public.seller_products(seller_id);
CREATE INDEX IF NOT EXISTS idx_seller_products_status ON public.seller_products(status);

CREATE TRIGGER seller_products_updated_at
  BEFORE UPDATE ON public.seller_products
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
