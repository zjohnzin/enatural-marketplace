# Homepage Redesign — Rich Visual Experience

**Date:** 2026-03-15
**Status:** Approved
**Approach:** B — High-Impact CRO Sections + Visual Polish

## Context

Current Next.js store has only 3 sections (header, hero, product grid, footer) vs the original site's 15+ rich sections. The design feels generic and stripped of brand identity. User wants the marketplace to feel premium, rich in visual elements, and carry all the brand DNA from the original static site.

## Brand DNA (from original site)

- **Aesthetic:** "Organic Editorial Minimalism" — clean, premium, nature-inspired
- **Fonts:** DM Serif Display (headings/display), Outfit (body)
- **Color palette:** Green scale (#1B4332 to #EDF7F0), earth tones (#6B4226 to #F0DCC8), terracotta (#C1694F), cream (#FEFDF5)
- **Design tokens:** 6 shadow scales, 6 radii, 4 transition timings, 10 spacing units
- **SVG icons:** Custom stroke-based icons throughout (truck, card, leaf, padlock, search, etc.)
- **Copy voice:** CRO-focused, benefit-driven, Portuguese pt-BR, persuasive but authentic

## Sections to Build (in order)

### 1. Top Bar (announcement strip)
Port from original: "Frete gratis acima de R$150", "5% OFF no PIX", "100% Produtos Naturais". Scrolling on mobile. SVG icons inline.

### 2. Hero Carousel (3 slides)
Port full hero from original with 3 slides:
- Slide 1: "Compra Natural Simplificada" — product showcase with benefits list
- Slide 2: "Curadoria Verificada" — seller/trust focus
- Slide 3: "Ofertas Especiais" — kits/bundles
Each slide: hero tag badge with SVG icon, h1/h2 title, subtitle, CTA buttons, benefits list. Full-width background images. Dot navigation.

**Images:** Generate 3 hero composition images with Gemini 3.1 — natural products on rustic surfaces, botanical elements, premium lifestyle photography.

### 3. Trust Bar (4 benefit cards)
Port from original: Entrega Rapida, 5% OFF no PIX, 100% Natural, Produtores Verificados. SVG icons, staggered fade-in animation.

### 4. Purchase Path / Quick Shortcuts
Port from original: 3 shortcut cards (Comece aqui, Entrada rapida, Economia inteligente) + 8 filter pills (Mais Vendidos, Ate R$50, Vegano, Sem Gluten, Zero Lactose, Imunidade, Energia, Relaxamento).

### 5. Product Grid (enhanced)
Keep existing grid but add:
- Section kicker eyebrow ("Mais Vendidos")
- Richer section header with subtitle
- "Ver Kits que Economizam Mais" CTA link after grid
- Enhanced card hover effects
- Add-to-cart button on cards

### 6. Testimonials Section
3-4 customer testimonial cards with:
- Star rating, quote text, author name, purchase context
- Section kicker "Prova Social", heading "Clientes que compram, aprovam e voltam"
- Social proof counter "12.000+ clientes satisfeitos"

### 7. FAQ Accordion
5 questions from original site with native details/summary elements. Section kicker "Objecoes Respondidas".

### 8. How It Works (3 steps)
Port from original: Escolha por objetivo, Adicione ao carrinho, Receba com confianca. Numbered steps with SVG icons.

### 9. Newsletter Section
"Ganhe 10% OFF na proxima compra" with email input, consent checkbox, social proof "12.000+ amantes de produtos naturais".

### 10. WhatsApp Float
Green floating button with tooltip, real number 5561982306759.

### 11. Footer Upgrade
Add: security seals (SSL, Pagamento Protegido, LGPD), payment method icons (PIX, Visa, Mastercard, Elo), social media links (Instagram), richer column layout.

## Image Generation Plan (Gemini 3.1)

1. **Hero Slide 1:** Natural supplements arrangement on rustic wood surface with botanical elements, green leaves, warm lighting — 1280x549px
2. **Hero Slide 2:** Artisanal producer/seller environment with natural products, handcrafted feel — 1280x549px
3. **Hero Slide 3:** Product bundles/kits arranged elegantly with discount tags, gift-ready presentation — 1280x549px
4. **Newsletter background:** Botanical pattern or subtle leaf arrangement — 1280x400px
5. **Trust/How-it-works decorative:** Subtle botanical line art elements

## Technical Approach

- All new sections as React Server Components in `store/src/components/sections/`
- SVG icons as inline components (not external icon library) to match original brand
- Tailwind v4 utilities for all styling, extending the existing @theme tokens
- CSS animations: fade-in on scroll via IntersectionObserver, staggered delays, pulse on CTAs
- Mobile-first responsive: 375px -> 640px -> 768px -> 1024px -> 1280px
- All copy in Portuguese pt-BR, ported directly from original site

## Success Criteria

- Homepage has 10+ rich content sections (vs current 3)
- Visual quality matches or exceeds original static site
- All brand elements (colors, fonts, icons, copy) faithfully ported
- Responsive at all breakpoints with no overflow
- Feels premium "Organic Editorial Minimalism" — NOT generic template
- `npm run build` passes
