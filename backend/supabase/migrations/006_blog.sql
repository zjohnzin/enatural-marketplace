-- Migration 006: Blog Posts & Blog Categories
-- Simple CMS for the marketplace blog.
-- Supports drafts, publishing, and category tagging.

-- ─── Blog Categories ────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.blog_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Seed default categories for natural products blog
INSERT INTO public.blog_categories (name, slug, description) VALUES
  ('Saude e Bem-Estar', 'saude-bem-estar', 'Dicas de saude e estilo de vida natural'),
  ('Receitas Naturais', 'receitas-naturais', 'Receitas com ingredientes naturais e organicos'),
  ('Sustentabilidade', 'sustentabilidade', 'Praticas sustentaveis e meio ambiente'),
  ('Produtos Naturais', 'produtos-naturais', 'Novidades e reviews de produtos'),
  ('Dicas de Beleza', 'dicas-beleza', 'Beleza natural e cosmeticos organicos')
ON CONFLICT (slug) DO NOTHING;

-- ─── Blog Posts ─────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  category_id UUID REFERENCES public.blog_categories(id) ON DELETE SET NULL,

  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT NOT NULL,                    -- HTML or Markdown content
  cover_image TEXT,

  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  tags TEXT[] DEFAULT '{}',                 -- Array of tag strings

  -- SEO
  meta_title TEXT,
  meta_description TEXT,

  -- Stats (denormalized)
  view_count INTEGER NOT NULL DEFAULT 0,

  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON public.blog_posts(status);
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON public.blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_author ON public.blog_posts(author_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON public.blog_posts(category_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON public.blog_posts(published_at DESC)
  WHERE status = 'published';
CREATE INDEX IF NOT EXISTS idx_blog_posts_tags ON public.blog_posts USING GIN(tags);

CREATE TRIGGER blog_posts_updated_at
  BEFORE UPDATE ON public.blog_posts
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Auto-set published_at when status changes to 'published'
CREATE OR REPLACE FUNCTION public.handle_blog_publish()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'published' AND (OLD.status IS NULL OR OLD.status != 'published') THEN
    NEW.published_at := COALESCE(NEW.published_at, now());
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER blog_posts_publish_handler
  BEFORE INSERT OR UPDATE ON public.blog_posts
  FOR EACH ROW EXECUTE FUNCTION public.handle_blog_publish();
