# Phase 1: Foundation + Yampi SDK - Context

**Gathered:** 2026-03-14
**Status:** Ready for planning

<domain>
## Phase Boundary

Set up the Next.js project with Yampi API integration through a cached BFF proxy layer, typed SDK wrapper, and design system migrated from the current brand. Developers can fetch any Yampi data (products, prices, stock, categories) through the BFF, and the design system renders correctly across all breakpoints (375px, 640px, 768px, 1024px).

The current vanilla site (index.html, styles.css, scripts.js) stays untouched as visual reference. The new Next.js project lives in `./store/` subfolder.

</domain>

<decisions>
## Implementation Decisions

### Frontend Stack
- **Next.js App Router** with TypeScript in `./store/` subfolder
- Current site files remain untouched at repo root as visual reference only
- App Router chosen for Server Components (less JS shipped to mobile), SSR/SSG, streaming
- TypeScript for type safety — especially critical for the Yampi SDK wrapper (FOUND-02)

### Styling Approach
- **Tailwind CSS** for utility-first styling
- Map current CSS custom properties to Tailwind theme config (greens, terracotta, earth, cream)
- Fonts: DM Serif Display (display headings) + Outfit (body text) via Google Fonts
- Component libraries (shadcn/ui, etc.) as starting point but customized heavily
- **CRITICAL: Site must NOT look generic/AI-generated** — prioritize distinctive, handcrafted feel over template convenience. Use different libraries and custom components where needed to avoid the "100% AI" aesthetic

### Visual Identity
- **Same brand identity, evolved execution** — not pixel-perfect recreation, not fresh redesign
- Keep: color palette (greens, terracotta, cream), fonts, organic editorial minimalism feel, trust-first aesthetic, premium/clean look
- Evolve: modern component patterns, better mobile interactions, improved spacing/hierarchy, skeleton loading, micro-animations, glassmorphism where appropriate
- **Conversion-focused**: the new site should feel like a real e-commerce focused on sales, not just an aesthetic landing page
- Visual references: Claude's discretion to find premium nutraceutical store references

### Animations
- Subtle + purposeful — scroll reveals (fade-in), hover transitions (cards lift, buttons shift), skeleton shimmer, cart badge pulse, smooth page transitions, number counters
- No parallax (heavy for mobile), no complex page transitions (slow), no auto-playing videos (bandwidth)
- Always respect `prefers-reduced-motion`

### Yampi SDK Scope
- **Mock data first, real API later** — Yampi has no products registered yet
- Build typed interfaces from Yampi API documentation
- SDK returns mock data during development, swapped via env var when real products exist
- Phase 1 endpoints: Products (list, search, filter), Product detail + SKUs, Categories (list, hierarchy), Prices (De/Por), Product images
- Deferred to Phase 2: Cart (add/remove), Shipping (calculate), Checkout (create order), Stock (availability)
- **Mock data**: Create new realistic products focused on actual niche (emagrecimento, testosterona, naturais) — do NOT reuse current landing page's generic products

### BFF Caching
- **Next.js API Routes** as the BFF proxy layer
- In-memory cache with TTL (products ~5min, categories ~30min)
- Token bucket rate limiting to respect Yampi's 30 req/min limit
- No Redis or external cache services — simple Map<string, {data, expiry}>

### Hosting & Deployment
- **Vercel** free tier — Next.js creators, CDN with Sao Paulo PoP, automatic GitHub deploys
- Deploy to *.vercel.app for now (no custom domain yet)
- Domain to be configured later when ready for production

### Claude's Discretion
- Whether the current landing page eventually becomes a Next.js page or stays separate
- Component library mix — use shadcn/ui, other libraries, or custom as needed per component, prioritizing distinctive visual identity
- Visual references for premium nutraceutical store aesthetic
- Folder structure within `./store/src/`
- Exact Tailwind theme token values (map from current :root CSS vars)
- Testing strategy and tooling

</decisions>

<specifics>
## Specific Ideas

- "Quero rebuildar em Next.js mas quero que faca esse novo projeto em uma nova pasta e mantenha o site atual intacto. Apenas utilize como referencia visual."
- "A mesma identidade mas com um site mais focado em conversao e vendas reais."
- "Pode utilizar esses componentes, mas preze pela utilizacao de componentes mais diferentes usando se necessario outras bibliotecas. O site nao deve ficar muito generico com cara de 100% elaborado por IA."
- Mock products should represent actual niche: suplementos para emagrecimento, testosterona masculina, produtos naturais — not generic granola/honey

</specifics>

<code_context>
## Existing Code Insights

### Reusable Assets
- `styles.css` `:root` block: 90+ CSS custom properties defining the complete color palette, typography, spacing, shadows, and radii — source of truth for Tailwind theme migration
- `img/` directory: hero banners, product photos (WebP + PNG), logo variants — can be copied to `./store/public/`
- `scripts.js` data arrays: product/seller/kit/testimonial structure shows the data model the UI expects — useful for mock data shape
- `backend/lib/yampi-client.js`: existing Yampi API client with endpoint patterns — reference for the typed SDK

### Established Patterns
- BEM naming (`.block__element--modifier`): understanding the visual hierarchy but NOT carried over to Tailwind
- API client IIFE pattern in scripts.js: shows error handling, token refresh, graceful fallback — inform BFF error handling
- IntersectionObserver for scroll animations: same pattern applies in React with custom hooks
- localStorage keys (`ge_naturais_*`): cart, session, auth — maintain key naming for cross-compatibility

### Integration Points
- Yampi API base URL and auth headers from `backend/.env.example`
- Google Fonts: `DM Serif Display` and `Outfit` — same font imports in Next.js
- Image assets in `img/`: hero-banner, hero-sellers, hero-kits, product images, logo

</code_context>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 01-foundation-yampi-sdk*
*Context gathered: 2026-03-14*
