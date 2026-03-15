# Phase 1: Foundation + Yampi SDK - Research

**Researched:** 2026-03-14
**Domain:** Next.js App Router + Yampi API integration + Tailwind CSS design system
**Confidence:** HIGH

## Summary

This phase sets up the new Next.js project in `./store/`, builds a typed Yampi SDK wrapper with mock-first data strategy, implements a BFF proxy with in-memory caching + rate limiting, and migrates the current brand's design system to Tailwind CSS v4. The existing vanilla site at the repo root stays untouched as visual reference.

Next.js 15 (latest stable 15.x) is recommended over Next.js 16 for this project -- Next.js 16 introduces breaking changes (fully removed synchronous request APIs, stabilized many experimental features requiring migration) that add unnecessary risk for a greenfield project that can start clean with 15.x patterns and upgrade later. The CONTEXT.md specifies "Next.js App Router" without mandating a version, and 15.x is the most battle-tested production choice as of March 2026.

**Primary recommendation:** Use `npx create-next-app@15 store --ts --tailwind --app --src-dir` to scaffold, add shadcn/ui for component primitives, configure Tailwind v4 with `@theme` directive mapping all current CSS custom properties, and build the Yampi SDK as a mock-first typed wrapper switchable via `YAMPI_USE_MOCKS` env var.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **Next.js App Router** with TypeScript in `./store/` subfolder
- Current site files remain untouched at repo root as visual reference only
- **Tailwind CSS** for utility-first styling
- Map current CSS custom properties to Tailwind theme config (greens, terracotta, earth, cream)
- Fonts: DM Serif Display (display headings) + Outfit (body text) via Google Fonts
- Component libraries (shadcn/ui, etc.) as starting point but customized heavily
- **CRITICAL: Site must NOT look generic/AI-generated** -- prioritize distinctive, handcrafted feel
- **Same brand identity, evolved execution** -- not pixel-perfect recreation, not fresh redesign
- Keep: color palette, fonts, organic editorial minimalism, trust-first aesthetic, premium/clean look
- Evolve: modern component patterns, better mobile interactions, improved spacing/hierarchy
- Animations: subtle + purposeful, no parallax, no complex transitions, respect prefers-reduced-motion
- **Mock data first, real API later** -- Yampi has no products registered yet
- SDK returns mock data during development, swapped via env var
- Phase 1 endpoints: Products (list, search, filter), Product detail + SKUs, Categories, Prices (De/Por), Product images
- Deferred to Phase 2: Cart, Shipping, Checkout, Stock
- **Mock data**: realistic products focused on actual niche (emagrecimento, testosterona, naturais)
- BFF: **Next.js API Routes** as proxy layer
- In-memory cache with TTL (products ~5min, categories ~30min)
- Token bucket rate limiting to respect Yampi's 30 req/min limit
- No Redis or external cache -- simple Map<string, {data, expiry}>
- **Vercel** free tier deployment to *.vercel.app
- **Conversion-focused**: site should feel like a real e-commerce, not just aesthetic landing page

### Claude's Discretion
- Whether current landing page eventually becomes a Next.js page or stays separate
- Component library mix -- use shadcn/ui, other libraries, or custom per component
- Visual references for premium nutraceutical store aesthetic
- Folder structure within `./store/src/`
- Exact Tailwind theme token values (map from current :root CSS vars)
- Testing strategy and tooling

### Deferred Ideas (OUT OF SCOPE)
None -- discussion stayed within phase scope
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| FOUND-01 | BFF proxy layer that caches Yampi API responses and respects 30 req/min rate limit | Yampi API rate limits documented (30 req/min for catalog/products). In-memory cache pattern with TTL + token bucket rate limiter pattern researched. Serverless caveats documented. |
| FOUND-02 | Custom Yampi API typed wrapper (SDK) for products, SKUs, prices, images, kits, categories, stock, shipping | Yampi API v2 endpoints documented from existing `backend/lib/yampi-client.js` and official docs. Response schemas partially documented (data/meta envelope). Mock-first strategy with env var switch. |
| FOUND-03 | Design system migrated from current brand (DM Serif Display + Outfit, green/terracotta/cream palette, BEM adapted) | All 90+ CSS custom properties extracted from `styles.css :root`. Tailwind v4 `@theme` directive maps these directly. `next/font/google` integration pattern documented. |
| FOUND-04 | Responsive layout system mobile-first (breakpoints: 375px, 640px, 768px, 1024px) | Tailwind v4 `@theme` supports custom breakpoints via `--breakpoint-*`. Current site breakpoints map directly. Mobile-first is Tailwind's default approach. |
</phase_requirements>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| next | ^15.5.x (latest 15.x) | React framework with App Router, SSR/SSG, Route Handlers | Most stable production-ready version. 16.x has breaking changes (sync API removal) |
| react / react-dom | ^19.x | UI library | Required by Next.js 15, supports Server Components |
| typescript | ^5.x | Type safety | Critical for typed Yampi SDK wrapper (FOUND-02) |
| tailwindcss | ^4.x | Utility-first CSS | Locked decision. v4 uses CSS-first `@theme` directive, no JS config needed |
| @tailwindcss/postcss | ^4.x | PostCSS integration | Required for Tailwind v4 with Next.js |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| shadcn/ui | latest (CLI) | Component primitives (Button, Card, etc.) | Starting point for UI, heavily customized per CONTEXT |
| next/font | built-in | Google Fonts self-hosting (DM Serif Display, Outfit) | Font optimization, no external requests |
| class-variance-authority | ^0.7.x | Component variant management | Installed by shadcn/ui, used for component APIs |
| clsx + tailwind-merge | latest | Conditional class merging | Installed by shadcn/ui, standard pattern |
| lucide-react | latest | Icon library | Installed by shadcn/ui |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| shadcn/ui only | Radix UI + custom styling | More control but more work. Mix both per CONTEXT discretion |
| Next.js 15 | Next.js 16 | 16 has breaking changes (sync API removal), adds migration risk. 15 is battle-tested. |
| Tailwind v4 | Tailwind v3 | v3 uses JS config. v4 is CSS-first, faster, better DX. v4 is current standard. |
| In-memory cache | Redis/Upstash | External dependency, cost. In-memory sufficient for single Vercel instance at current scale |

**Installation:**
```bash
# Scaffold Next.js project
npx create-next-app@15 store --ts --tailwind --app --src-dir --import-alias "@/*"

# Inside ./store/
cd store

# Initialize shadcn/ui
npx shadcn@latest init

# Add initial component primitives
npx shadcn@latest add button card badge skeleton
```

## Architecture Patterns

### Recommended Project Structure
```
store/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout (fonts, providers)
│   │   ├── page.tsx            # Homepage
│   │   ├── globals.css         # Tailwind imports + @theme
│   │   └── api/                # BFF Route Handlers
│   │       └── yampi/
│   │           ├── products/
│   │           │   └── route.ts       # GET /api/yampi/products
│   │           ├── products/[id]/
│   │           │   └── route.ts       # GET /api/yampi/products/:id
│   │           └── categories/
│   │               └── route.ts       # GET /api/yampi/categories
│   ├── components/
│   │   ├── ui/                 # shadcn/ui primitives (auto-generated)
│   │   ├── layout/             # Header, Footer, Nav, MobileMenu
│   │   └── product/            # ProductCard, ProductGrid, etc.
│   ├── lib/
│   │   ├── yampi/
│   │   │   ├── client.ts       # Typed Yampi API client
│   │   │   ├── types.ts        # TypeScript interfaces for all Yampi entities
│   │   │   ├── mock-data.ts    # Mock products, categories, etc.
│   │   │   └── index.ts        # Smart export (mock vs real based on env)
│   │   ├── cache.ts            # In-memory TTL cache
│   │   ├── rate-limiter.ts     # Token bucket rate limiter
│   │   └── utils.ts            # Shared utilities
│   ├── hooks/                  # Custom React hooks
│   └── types/                  # Global TypeScript types
├── public/                     # Static assets (images, logo)
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Minimal (v4 uses CSS @theme mostly)
└── tsconfig.json
```

### Pattern 1: Mock-First Yampi SDK
**What:** SDK that returns mock data by default, switchable to real API via environment variable
**When to use:** Development phase when Yampi has no products registered yet
**Example:**
```typescript
// Source: Project CONTEXT.md decision + Yampi API docs
// store/src/lib/yampi/index.ts

import { YampiClient } from './client'
import { getMockProducts, getMockCategories } from './mock-data'
import type { YampiProduct, YampiCategory, YampiPaginatedResponse } from './types'

const useMocks = process.env.YAMPI_USE_MOCKS !== 'false'

export async function getProducts(
  params?: { page?: number; limit?: number; search?: string; category_id?: number }
): Promise<YampiPaginatedResponse<YampiProduct>> {
  if (useMocks) return getMockProducts(params)
  return YampiClient.listProducts(params)
}

export async function getProduct(idOrSlug: string | number): Promise<YampiProduct> {
  if (useMocks) return getMockProduct(idOrSlug)
  return YampiClient.getProduct(idOrSlug)
}

export async function getCategories(): Promise<YampiPaginatedResponse<YampiCategory>> {
  if (useMocks) return getMockCategories()
  return YampiClient.listCategories()
}
```

### Pattern 2: BFF Route Handler with Cache + Rate Limit
**What:** Next.js Route Handler that proxies Yampi API with in-memory caching and rate limiting
**When to use:** All Yampi data requests from the frontend
**Example:**
```typescript
// Source: Next.js Route Handlers docs + project rate limit requirement
// store/src/app/api/yampi/products/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { getProducts } from '@/lib/yampi'
import { cache } from '@/lib/cache'
import { rateLimiter } from '@/lib/rate-limiter'

export async function GET(request: NextRequest) {
  // Rate limit check (protects Yampi's 30 req/min)
  if (!rateLimiter.tryConsume()) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      { status: 429 }
    )
  }

  const { searchParams } = request.nextUrl
  const cacheKey = `products:${searchParams.toString()}`

  // Check cache (5 min TTL for products)
  const cached = cache.get(cacheKey)
  if (cached) {
    return NextResponse.json(cached)
  }

  try {
    const data = await getProducts({
      page: Number(searchParams.get('page')) || 1,
      limit: Number(searchParams.get('limit')) || 20,
      search: searchParams.get('search') || undefined,
    })

    cache.set(cacheKey, data, 5 * 60 * 1000) // 5 min TTL
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 502 }
    )
  }
}
```

### Pattern 3: In-Memory TTL Cache
**What:** Simple Map-based cache with expiry timestamps
**When to use:** BFF layer to avoid hitting Yampi rate limits
**Example:**
```typescript
// Source: Project CONTEXT.md decision (no Redis)
// store/src/lib/cache.ts

interface CacheEntry<T> {
  data: T
  expiry: number
}

class TTLCache {
  private store = new Map<string, CacheEntry<unknown>>()

  get<T>(key: string): T | null {
    const entry = this.store.get(key) as CacheEntry<T> | undefined
    if (!entry) return null
    if (Date.now() > entry.expiry) {
      this.store.delete(key)
      return null
    }
    return entry.data
  }

  set<T>(key: string, data: T, ttlMs: number): void {
    this.store.set(key, { data, expiry: Date.now() + ttlMs })
  }

  invalidate(pattern?: string): void {
    if (!pattern) {
      this.store.clear()
      return
    }
    for (const key of this.store.keys()) {
      if (key.startsWith(pattern)) this.store.delete(key)
    }
  }
}

export const cache = new TTLCache()
```

### Pattern 4: Token Bucket Rate Limiter
**What:** Rate limiter that controls outbound requests to Yampi API
**When to use:** BFF proxy to ensure 30 req/min limit is never exceeded
**Example:**
```typescript
// Source: Token bucket algorithm pattern
// store/src/lib/rate-limiter.ts

class TokenBucket {
  private tokens: number
  private lastRefill: number

  constructor(
    private maxTokens: number = 25,  // Safety margin below 30
    private refillRate: number = 25, // tokens per interval
    private refillIntervalMs: number = 60_000 // 1 minute
  ) {
    this.tokens = maxTokens
    this.lastRefill = Date.now()
  }

  tryConsume(count: number = 1): boolean {
    this.refill()
    if (this.tokens >= count) {
      this.tokens -= count
      return true
    }
    return false
  }

  private refill(): void {
    const now = Date.now()
    const elapsed = now - this.lastRefill
    const tokensToAdd = Math.floor(
      (elapsed / this.refillIntervalMs) * this.refillRate
    )
    if (tokensToAdd > 0) {
      this.tokens = Math.min(this.maxTokens, this.tokens + tokensToAdd)
      this.lastRefill = now
    }
  }
}

export const rateLimiter = new TokenBucket(25, 25, 60_000)
```

### Pattern 5: Tailwind v4 Theme with @theme Directive
**What:** CSS-first theme configuration mapping current brand tokens
**When to use:** Design system foundation
**Example:**
```css
/* Source: Tailwind v4 docs + current styles.css :root block */
/* store/src/app/globals.css */

@import "tailwindcss";

@theme {
  /* Brand Colors - mapped from current :root */
  --color-green-50: #EDF7F0;
  --color-green-100: #D8F3DC;
  --color-green-200: #B7E4C7;
  --color-green-300: #95D5B2;
  --color-green-400: #74C69D;
  --color-green-500: #52B788;
  --color-green-600: #3E8A6E;
  --color-green-700: #2D6A4F;
  --color-green-800: #234E3E;
  --color-green-900: #1B4332;

  --color-earth-100: #F0DCC8;
  --color-earth-300: #D4A574;
  --color-earth-500: #B8865A;
  --color-earth-600: #A57548;
  --color-earth-700: #8B5E3C;
  --color-earth-800: #6B4226;

  --color-terracotta: #C1694F;
  --color-terracotta-light: #D98A72;

  --color-cream: #FEFDF5;
  --color-cream-dark: #F5F0E3;

  --color-whatsapp: #25D366;
  --color-whatsapp-dark: #128C7E;

  /* Fonts - referenced via next/font CSS variables */
  --font-display: var(--font-dm-serif-display);
  --font-body: var(--font-outfit);

  /* Shadows - mapped from current :root */
  --shadow-card: 0 2px 8px rgba(27, 67, 50, 0.06);
  --shadow-card-hover: 0 12px 32px rgba(27, 67, 50, 0.12);

  /* Radii - mapped from current :root */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 20px;
  --radius-2xl: 24px;

  /* Custom breakpoints matching current site */
  --breakpoint-xs: 375px;
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
}
```

### Pattern 6: Font Setup with next/font + Tailwind v4
**What:** Self-hosted Google Fonts with CSS variable integration
**When to use:** Root layout, available everywhere via Tailwind utilities
**Example:**
```typescript
// Source: Next.js Font docs + Tailwind v4 @theme integration
// store/src/app/layout.tsx

import { DM_Serif_Display, Outfit } from 'next/font/google'

const dmSerif = DM_Serif_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-dm-serif-display',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${dmSerif.variable} ${outfit.variable}`}>
      <body className="font-body antialiased bg-cream text-gray-900">
        {children}
      </body>
    </html>
  )
}
```

### Anti-Patterns to Avoid
- **Fetching Yampi directly from client components:** Always go through BFF Route Handlers. Never expose Yampi credentials to the browser.
- **Caching POST/PUT responses:** Only cache GET responses. Mutation results should not be cached.
- **Using `tailwind.config.js` for all theme config:** Tailwind v4 uses CSS `@theme` directive. JS config is minimal/optional.
- **Putting font variable classes on `<body>` instead of `<html>`:** CSS variables must be on `<html>` to cascade properly into Tailwind `@theme`.
- **Building components in `app/` directory:** Keep components in `src/components/`. Only route-specific files (page.tsx, layout.tsx, route.ts) go in `app/`.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Component primitives | Custom buttons, cards, inputs | shadcn/ui + heavy customization | Accessible, tested, but style them to avoid generic look |
| Font loading | Manual font-face declarations | next/font/google | Self-hosts, no layout shift, build-time optimization |
| CSS utility system | Custom utility classes | Tailwind CSS v4 | Design system in CSS, no runtime cost |
| Icon system | Custom SVG sprite | lucide-react (via shadcn) | Tree-shakeable, consistent, TypeScript |
| Class name merging | Manual string concatenation | clsx + tailwind-merge (cn util) | Handles Tailwind class conflicts correctly |
| Rate limiter for external APIs | npm package | Simple token bucket (50 lines) | Yampi's limit is simple (30/min), no need for complex library |
| In-memory cache | npm caching library | Simple TTL Map (30 lines) | Requirements explicitly say no Redis, simple Map suffices |

**Key insight:** The BFF cache and rate limiter are intentionally simple (Map + token bucket) per CONTEXT.md decision. Don't over-engineer with Redis, external services, or complex caching libraries at this scale.

## Common Pitfalls

### Pitfall 1: Serverless In-Memory Cache Eviction
**What goes wrong:** In-memory cache resets on cold starts. On Vercel serverless, each function instance has its own memory, and instances can be recycled.
**Why it happens:** Serverless functions are stateless by default. Vercel's Fluid compute helps (shared state within warm instances), but cold starts clear everything.
**How to avoid:** Accept this limitation. The cache is a performance optimization, not a correctness requirement. On cache miss, the BFF fetches from Yampi (or returns mock data). Keep TTLs reasonable (5min products, 30min categories) so re-fetching is inexpensive.
**Warning signs:** All requests suddenly hitting Yampi directly after deploy = expected behavior until cache warms.

### Pitfall 2: Yampi Rate Limit Exceeded (HTTP 429)
**What goes wrong:** Yampi returns 429 Too Many Requests, breaking the product listing.
**Why it happens:** Multiple concurrent requests exceed 30 req/min for catalog/products endpoint.
**How to avoid:** Token bucket rate limiter with 25 tokens/min (safety margin). Cache responses to minimize Yampi calls. During development with mocks, rate limiter is irrelevant but should still be wired up.
**Warning signs:** 429 errors in BFF logs.

### Pitfall 3: Font Variable Classes on Wrong Element
**What goes wrong:** Tailwind font utilities (`font-display`, `font-body`) don't apply.
**Why it happens:** next/font CSS variable classes placed on `<body>` instead of `<html>`. Tailwind `@theme` references `var(--font-dm-serif-display)` which needs to cascade from `<html>`.
**How to avoid:** Always apply font variable classNames to `<html>` element in root layout.
**Warning signs:** Font falls back to system fonts, Tailwind classes compile but have no visual effect.

### Pitfall 4: Tailwind v4 Migration Confusion
**What goes wrong:** Developer uses Tailwind v3 patterns (JS config, `extend`, `theme` in tailwind.config.js) that don't work in v4.
**Why it happens:** Most tutorials/knowledge are for v3. v4 is CSS-first with `@theme` directive.
**How to avoid:** Use `@theme` in `globals.css` for all token definitions. `tailwind.config.ts` is minimal or absent in v4.
**Warning signs:** Theme tokens not generating utility classes, build warnings about config format.

### Pitfall 5: Next.js 15 Async Request APIs
**What goes wrong:** Using `cookies()`, `headers()`, `params`, `searchParams` synchronously causes warnings/errors.
**Why it happens:** Next.js 15 made these APIs async (breaking change from 14).
**How to avoid:** Always `await` these: `const cookieStore = await cookies()`, `const { id } = await params`.
**Warning signs:** Runtime warnings about synchronous access to dynamic APIs.

### Pitfall 6: Vercel Root Directory for Subfolder Project
**What goes wrong:** Vercel builds from repo root instead of `./store/` subfolder.
**Why it happens:** Default Vercel config assumes Next.js at repo root.
**How to avoid:** In Vercel project settings, set Root Directory to `store`. Or use `vercel.json` in repo root with `{ "rootDirectory": "store" }`.
**Warning signs:** Build fails looking for `next.config.ts` at repo root.

### Pitfall 7: DM Serif Display Weight
**What goes wrong:** Font import fails or looks wrong.
**Why it happens:** DM Serif Display only has weight 400 (no variable font). Must specify `weight: '400'` explicitly in next/font.
**How to avoid:** Always set `weight: '400'` for DM_Serif_Display. Outfit IS a variable font, no weight needed.
**Warning signs:** Build error about missing font weight, or italic variant not available.

## Code Examples

Verified patterns from official sources:

### Yampi API Types (Phase 1 scope)
```typescript
// Source: Yampi API v2 docs + existing backend/lib/yampi-client.js
// store/src/lib/yampi/types.ts

export interface YampiPaginatedResponse<T> {
  data: T[]
  meta: {
    pagination: {
      total: number
      count: number
      per_page: number
      current_page: number
      total_pages: number
      links: {
        previous?: string
        next?: string
      }
    }
  }
}

export interface YampiProduct {
  id: number
  name: string
  slug: string
  active: boolean
  searchable: boolean
  brand_id: number | null
  description: string
  specifications: string
  video: string | null
  seo_title: string
  seo_description: string
  seo_keywords: string
  canonical_url: string | null
  rating: number
  // Includes (when requested)
  skus?: YampiSku[]
  images?: YampiImage[]
  categories?: YampiCategory[]
}

export interface YampiSku {
  id: number
  product_id: number
  sku: string
  erp_id: string | null
  barcode: string | null
  price_cost: number
  price_sale: number
  price_discount: number
  // Includes
  prices?: YampiPrice[]
  images?: YampiImage[]
}

export interface YampiPrice {
  id: number
  sku_id: number
  price_min: number
  price_max: number
  price_sale: number
  price_discount: number
  // Installments included via skus.prices.installments
  installments?: YampiInstallment[]
}

export interface YampiInstallment {
  quantity: number
  value: number
  total: number
}

export interface YampiImage {
  id: number
  product_id: number
  url: string
  order: number
  is_default: boolean
}

export interface YampiCategory {
  id: number
  name: string
  slug: string
  parent_id: number | null
  order: number
  active: boolean
  // Hierarchy
  children?: YampiCategory[]
}
```

### Yampi API Client (typed wrapper)
```typescript
// Source: Existing backend/lib/yampi-client.js + TypeScript adaptation
// store/src/lib/yampi/client.ts

const YAMPI_BASE = 'https://api.dooki.com.br/v2'

export class YampiClient {
  private baseUrl: string

  constructor() {
    const alias = process.env.YAMPI_MERCHANT_ALIAS
    const token = process.env.YAMPI_USER_TOKEN
    const secret = process.env.YAMPI_USER_SECRET_KEY

    if (!alias || !token || !secret) {
      console.warn('[YampiClient] Missing credentials -- use YAMPI_USE_MOCKS=true')
    }

    this.baseUrl = `${YAMPI_BASE}/${alias}`
  }

  private async request<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
    const queryString = params
      ? '?' + new URLSearchParams(params).toString()
      : ''

    const response = await fetch(`${this.baseUrl}${endpoint}${queryString}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'User-Token': process.env.YAMPI_USER_TOKEN!,
        'User-Secret-Key': process.env.YAMPI_USER_SECRET_KEY!,
      },
    })

    if (!response.ok) {
      throw new Error(`Yampi API error: ${response.status} ${response.statusText}`)
    }

    if (response.status === 204) return null as T

    return response.json()
  }

  // Phase 1 endpoints
  async listProducts(params?: {
    page?: number; limit?: number; search?: string; include?: string
  }) {
    const defaults = { include: 'skus,images', limit: '20' }
    const merged = { ...defaults, ...Object.fromEntries(
      Object.entries(params || {}).map(([k, v]) => [k, String(v)])
    )}
    return this.request<YampiPaginatedResponse<YampiProduct>>(
      '/catalog/products', merged
    )
  }

  async getProduct(idOrSlug: string | number) {
    return this.request<{ data: YampiProduct }>(
      `/catalog/products/${idOrSlug}`,
      { include: 'skus,images,skus.prices,categories' }
    )
  }

  async listCategories(params?: { page?: number; limit?: number }) {
    return this.request<YampiPaginatedResponse<YampiCategory>>(
      '/catalog/categories',
      params ? Object.fromEntries(
        Object.entries(params).map(([k, v]) => [k, String(v)])
      ) : undefined
    )
  }

  async getProductSkus(productId: number) {
    return this.request<YampiPaginatedResponse<YampiSku>>(
      `/catalog/products/${productId}/skus`,
      { include: 'prices,images' }
    )
  }
}
```

### Vercel Configuration for Subfolder
```json
// store/vercel.json -- OR set Root Directory to "store" in Vercel dashboard
{
  "framework": "nextjs"
}
```

```json
// Root vercel.json (if deploying from root)
{
  "rootDirectory": "store"
}
```

### Environment Variables
```bash
# store/.env.local
YAMPI_USE_MOCKS=true
YAMPI_MERCHANT_ALIAS=ge-naturais
YAMPI_USER_TOKEN=
YAMPI_USER_SECRET_KEY=
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| tailwind.config.js (JS) | @theme directive in CSS | Tailwind v4 (Jan 2025) | No JS config file needed, CSS-native theme |
| `fetch` cached by default | `fetch` NOT cached by default | Next.js 15 (Oct 2024) | Must opt-in to caching with `force-static` or `next: { revalidate }` |
| Route Handlers cached by default | GET Route Handlers NOT cached | Next.js 15 (Oct 2024) | BFF routes are dynamic by default (good for our use case) |
| Sync cookies/headers/params | Async cookies/headers/params | Next.js 15 (Oct 2024) | Must `await` all request APIs |
| Google Fonts via `<link>` | next/font self-hosting | Next.js 13+ (2023) | Zero layout shift, no external requests |
| pages/api/ directory | app/api/route.ts | Next.js 13+ (2023) | Web standard Request/Response, supports streaming |

**Deprecated/outdated:**
- `tailwind.config.js` with `theme.extend` -- replaced by `@theme` directive in v4
- Synchronous `cookies()`, `headers()`, `params` -- must be async in Next.js 15+
- `squoosh` for image optimization -- removed in Next.js 15, `sharp` is used automatically

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Playwright (already in project: `playwright.cro.config.cjs`) |
| Config file | `store/playwright.config.ts` (create in Wave 0) |
| Quick run command | `npx playwright test --project=chromium --grep "@smoke"` |
| Full suite command | `npx playwright test` |

### Phase Requirements to Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| FOUND-01 | BFF caches responses and respects rate limit | integration | `npx playwright test tests/bff-cache.spec.ts` | No -- Wave 0 |
| FOUND-02 | SDK returns typed data for products/SKUs/categories | unit | `npx tsx tests/yampi-sdk.test.ts` | No -- Wave 0 |
| FOUND-03 | Design system renders brand tokens correctly | e2e | `npx playwright test tests/design-system.spec.ts` | No -- Wave 0 |
| FOUND-04 | Responsive layout at 375/640/768/1024px | e2e | `npx playwright test tests/responsive.spec.ts` | No -- Wave 0 |

### Sampling Rate
- **Per task commit:** Quick smoke test
- **Per wave merge:** Full Playwright suite
- **Phase gate:** All 4 requirement tests green before verification

### Wave 0 Gaps
- [ ] `store/playwright.config.ts` -- Playwright config for store subfolder
- [ ] `store/tests/bff-cache.spec.ts` -- BFF caching + rate limit tests
- [ ] `store/tests/yampi-sdk.test.ts` -- SDK typed response tests
- [ ] `store/tests/design-system.spec.ts` -- Visual regression for brand tokens
- [ ] `store/tests/responsive.spec.ts` -- Breakpoint layout tests
- [ ] Framework install: `cd store && npm install -D playwright @playwright/test tsx`

## Open Questions

1. **Yampi API Response Schema Precision**
   - What we know: Envelope is `{ data: [...], meta: { pagination: {...} } }`. Fields include name, slug, active, rating, skus, images. Auth uses `User-Token` + `User-Secret-Key` headers.
   - What's unclear: Exact field names/types for some nested objects (prices, installments). Rate limit may vary by endpoint (orders GET = 120/min, catalog products = 30/min).
   - Recommendation: Build types from documented fields + existing `backend/lib/yampi-client.js`. Validate against real API when credentials become available. Mock data mirrors the typed interfaces.

2. **Next.js Version: 15 vs 16**
   - What we know: Next.js 16.1.6 is latest (Feb 2026). Next.js 15.5.x is latest 15 series. 16 has breaking changes (sync API fully removed, many experimental features stabilized).
   - What's unclear: Whether 16's `proxy.ts` BFF pattern would be better long-term.
   - Recommendation: Start with 15.x (battle-tested, most docs/examples). Upgrade to 16 after initial launch when breaking changes can be addressed systematically.

3. **Vercel Free Tier Sufficiency**
   - What we know: 150K function invocations/month, 100GB bandwidth, 10s function timeout, 6000 build minutes.
   - What's unclear: Whether ad traffic volume (80%+ mobile from paid ads) will exceed 150K invocations.
   - Recommendation: Start on Hobby (free). Monitor invocation counts. BFF caching reduces function calls significantly. Upgrade to Pro ($20/mo) if needed.

## Sources

### Primary (HIGH confidence)
- [Yampi API v2 Documentation](https://docs.yampi.com.br) - Authentication, endpoints, rate limits
- [Yampi API FAQ](https://docs.yampi.com.br/faq/introduction) - Rate limits: 30 req/min for catalog/products
- [Next.js 15 Blog Post](https://nextjs.org/blog/next-15) - Caching changes, async APIs, Route Handlers
- [Next.js Route Handlers Docs](https://nextjs.org/docs/app/getting-started/route-handlers) - Convention, caching, examples
- [Next.js Font Optimization](https://nextjs.org/docs/app/getting-started/fonts) - next/font/google setup
- [Tailwind CSS v4 Theme Docs](https://tailwindcss.com/docs/theme) - @theme directive, namespaces
- [shadcn/ui Installation](https://ui.shadcn.com/docs/installation/next) - Next.js setup steps
- [Vercel Limits](https://vercel.com/docs/limits) - Free tier quotas

### Secondary (MEDIUM confidence)
- [Tailwind v4 + next/font Integration](https://github.com/tailwindlabs/tailwindcss/discussions/15267) - Font variable on `<html>` fix
- [Vercel Fluid Compute](https://vercel.com/docs/fluid-compute) - Shared state in warm instances
- [Next.js 16 vs 15](https://www.descope.com/blog/post/nextjs15-vs-nextjs16) - Version comparison
- Existing `backend/lib/yampi-client.js` - Working Yampi API client patterns

### Tertiary (LOW confidence)
- Yampi product response exact field types -- partially documented, needs live validation
- DM Serif Display `next/font` import name (`DM_Serif_Display`) -- confirmed via Google Fonts but next/font font list may lag

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - All libraries are current stable releases, documented, widely used
- Architecture: HIGH - BFF pattern, Route Handlers, and caching are well-documented Next.js patterns
- Yampi SDK types: MEDIUM - Types built from partial docs + existing client code, need live validation
- Pitfalls: HIGH - All pitfalls verified against official docs or multiple sources

**Research date:** 2026-03-14
**Valid until:** 2026-04-14 (30 days -- stable ecosystem, no major releases expected)
