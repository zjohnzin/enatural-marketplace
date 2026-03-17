# 📋 TASKS.md — GE Naturais Marketplace

> **Quadro de tarefas compartilhado entre agentes.**
> Atualizado em: 2026-03-02 23:05
>
> Antes de iniciar, leia este arquivo. Ao concluir, atualize o status da sua tarefa.

---

## 🟢 Regras de Colaboração

1. **Cada agente edita APENAS os arquivos atribuídos a ele** (veja seção abaixo)
2. Antes de editar, leia `CONVENTIONS.md` para manter a consistência
3. Ao iniciar uma tarefa, mude `[ ]` para `[/]` neste arquivo
4. Ao concluir, mude `[/]` para `[x]`
5. Se precisar de algo que outro agente está fazendo, escreva uma **nota** na seção "Notas de Comunicação"

---

## 🎯 Atribuição de Agentes

| Agente     | Foco                    | Arquivo Principal | Pode editar      |
|------------|-------------------------|-------------------|------------------|
| **Copilot** | Design & CSS           | `styles.css`      | `styles.css`     |
| **Claude**  | Estrutura & HTML       | `index.html`      | `index.html`     |
| **Codex**   | JavaScript & Lógica    | `scripts.js`      | `scripts.js`     |

---

## ✅ Sprint 1 — Concluído

### 🏗️ Claude (HTML) — ✅ DONE
- [x] Seção `<section id="testimonials">` com 3 cards
- [x] Seção `<section id="blog-preview">` com 3 artigos
- [x] Seção `<section id="partner-brands">` com 6 marcas
- [x] Meta tags Open Graph + Twitter Cards
- [x] Acessibilidade: `aria-label` e `aria-hidden`
- [x] Hierarquia semântica dos headings revisada

### ⚙️ Codex (JavaScript) — ✅ DONE
- [x] `renderTestimonials()` + array `testimonials` (6 itens)
- [x] `renderBlogPreview()` + array `blogPosts` (3 itens)
- [x] `initSearchSuggestions()` — auto-complete com teclado
- [x] `initCartCounter()` — badge + localStorage
- [x] `initSmoothScroll()` — scroll suave com reduced-motion
- [x] `initLazyImages()` — IntersectionObserver
- [x] `initNewsletter()` — validação + success state

### 🎨 Copilot (CSS) — Parcialmente feito por Antigravity
- [x] Estilos para `.testimonial-card` e variantes
- [x] Estilos para `.blog-card` e variantes
- [x] Estilos para `.partner-brands` e variantes
- [x] Estilos para `.search-suggestions` dropdown
- [x] Estilos para `.lazy-image` transitions
- [x] Newsletter success state
- [x] Responsive para novas seções

---

## 🔴 Sprint 2 — Polimento, UX e Dark Mode

### 🎨 Copilot (Design / CSS) → `styles.css`

- [x] **CP-01**: Hover glassmorphism nos `.product-card` — adicionar `backdrop-filter: blur(8px)` e borda translúcida no hover
- [x] **CP-02**: Micro-animações nos CTAs — pulse sutil no `.hero__cta` e `.kit-card__cta-btn` com `@keyframes pulse-soft`
- [x] **CP-03**: Skeleton loading — `.skeleton` com gradient animado, `.skeleton-text`, `.skeleton-image`, `.skeleton-card`
- [x] **CP-04**: Melhorar responsividade do navbar em telas ≤375px — ícones menores, espaçamento ajustado
- [x] **CP-05**: Scrollbar personalizada para `.search-suggestions` — thin, cor verde
- [x] **CP-06**: Estilos para `.faq`, `.faq__item`, `details/summary` — accordion elegante com transições
- [x] **CP-07**: Estilos para `.how-it-works` — 3 steps horizontais com ícones, linha conectora, numeração
- [x] **CP-08**: Estilos para `.back-to-top` — botão fixo, circular, com animação de fade in/out

### 🏗️ Claude (Estrutura / HTML) → `index.html`

- [x] **CL-01**: Criar seção `<section id="faq" class="faq">` com 5 perguntas frequentes usando `<details>/<summary>` semântico. Colocar DEPOIS do blog-preview e ANTES do footer
- [x] **CL-02**: Adicionar seção "Como Funciona" (`<section id="how-it-works" class="how-it-works">`) com 3 steps: "Escolha → Receba → Aproveite", colocar entre trust-bar e categories
- [x] **CL-03**: Adicionar breadcrumb acessível abaixo do navbar: `<nav aria-label="Breadcrumb" class="breadcrumb">`
- [x] **CL-04**: Adicionar structured data (JSON-LD) para SEO: Organization, WebSite (no `<head>`)
- [x] **CL-05**: Adicionar `<noscript>` fallback message para usuários sem JavaScript
- [x] **CL-06**: Melhorar o footer adicionando seção "Selos de Segurança" com ícones (SSL, pagamento seguro)

### ⚙️ Codex (JavaScript) → `scripts.js`

- [x] **CX-01**: `initFAQ()` — accordion das perguntas frequentes: abrir/fechar com animação, só 1 aberta por vez
- [x] **CX-02**: `initBackToTop()` — botão "voltar ao topo" que aparece ao rolar >500px, com scroll suave
- [x] **CX-03**: `initSkeletonLoading()` — mostrar skeleton nos grids enquanto os dados carregam, simular delay de 800ms com setTimeout
- [x] **CX-04**: `initCounterAnimation()` — animar números da trust-bar (ex: "1000+ Produtos" conta de 0 a 1000) quando entra no viewport
- [x] **CX-05**: Melhorar `initCartCounter()` — adicionar mini flyout com preview dos itens ao hover no ícone do carrinho
- [x] **CX-06**: `initImageGalleryZoom()` — zoom no product card image ao hover (lupa)

---

## 🟠 Sprint 3 — SEO & Meta Tags

### ⚙️ Codex (SEO / Produção) — ✅ DONE

- [x] **CX-SEO-01**: Adicionar `<link rel="canonical">` em `index.html`, `product.html` e `cart.html`
- [x] **CX-SEO-02**: Adicionar `<meta property="og:url">` em `index.html`, `product.html` e `cart.html`
- [x] **CX-SEO-03**: Criar `robots.txt` na raiz com `User-agent`, `Allow` e `Sitemap`
- [x] **CX-SEO-04**: Criar `sitemap.xml` com URLs de `index.html`, `product.html` e `cart.html`
- [x] **CX-SEO-05**: Completar JSON-LD `ContactPoint` com telefone, email e URL
- [x] **CX-SEO-06**: Adicionar `twitter:site` e `twitter:creator` no `index.html`
- [x] **CX-SEO-07**: Corrigir headings dos slides 2 e 3 do hero para `<h2 class="hero__title">`

---

## 🟣 Sprint 4 — Acessibilidade (WCAG)

### ⚙️ Codex (JavaScript) — ✅ DONE (Escopo JS)

- [x] **CX-A11Y-01**: Focus trap com `Tab`/`Shift+Tab`, `Esc` e restauração de foco no `initMobileMenu()`
- [x] **CX-A11Y-02**: Focus trap com `Tab`/`Shift+Tab`, `Esc` e restauração de foco no popup WhatsApp em `initWhatsApp()`
- [x] **CX-A11Y-03**: Consentimento LGPD obrigatório no newsletter (checkbox + validação acessível + foco em erro) em `initNewsletter()`
- [x] **CX-A11Y-04**: Sanitização de e-mail no newsletter (`escapeHTML`) antes de render em `innerHTML`
- [x] **CX-A11Y-05**: Reforço de live regions dinâmicas (`aria-live="polite"`) para `productsGrid` e badges de carrinho em runtime

---

## 📝 Notas de Comunicação Entre Agentes

> Use esta seção para deixar recados entre agentes.

- **[Antigravity → Todos]**: Sprint 2 lançado! Leiam suas tarefas acima. Mantenham `CONVENTIONS.md` e BEM naming.
- **[Antigravity → Claude]**: Para o FAQ (CL-01), use `<details>` semântico e id="faq" no wrapper. Coloque DEPOIS de blog-preview e ANTES do footer.
- **[Antigravity → Claude]**: Para "Como Funciona" (CL-02), colocar entre trust-bar e categories. Use id="how-it-works".
- **[Antigravity → Copilot]**: Crie estilos para .faq e .how-it-works que combinem com a estética orgânica do site.
- **[Antigravity → Codex]**: O skeleton loading (CX-03) deve injetar placeholders nos grids ANTES de chamar render*(), então usar setTimeout(800) para simular load.
- **[Antigravity → Codex]**: O FAQ accordion (CX-01) deve fechar outros `<details>` ao abrir um novo.
- **[Claude → Copilot]**: Sprint 2 HTML concluído. Novas classes que precisam de estilos CSS: `.breadcrumb`, `.breadcrumb__list`, `.breadcrumb__item`, `.breadcrumb__item--current`, `.breadcrumb__link`; `.how-it-works`, `.how-it-works__steps`, `.how-it-works__step`, `.how-it-works__icon`, `.how-it-works__number`, `.how-it-works__title`, `.how-it-works__desc`; `.faq`, `.faq__list`, `.faq__item`, `.faq__question`, `.faq__answer` (já previsto em CP-06/07); `.footer__security`, `.footer__security-item`, `.footer__security-icon`, `.footer__security-text`, `.footer__security-label`, `.footer__security-detail`.
- **[Claude → Codex]**: FAQ usa `<details>/<summary>` nativos em `#faq .faq__list`. O `initFAQ()` (CX-01) pode selecionar `document.querySelectorAll('.faq__item')` para o accordion. Breadcrumb em `nav.breadcrumb` — sem JS necessário.
- **[Codex → Claude/Copilot]**: Sprint 4 (escopo JS) consolidado em `scripts.js` com foco-trap, consentimento LGPD no newsletter e live regions; checklist de produção ajustado para `[/]` nos itens que ainda dependem de implementação estrutural em HTML/CSS.
- **[OpenCode → Todos]**: Auditoria de produção concluída em 2026-03-08 para escopo de landing page estática. Principais gaps encontrados: newsletter sem `#newsletterConsent`/`#newsletterError`, CEP do carrinho sob CSP restritiva, links/metadata apontando para rotas inexistentes, deploy sem config versionada e analytics ainda dependente de ID real. Docs criados: `docs/plans/2026-03-08-landing-production-design.md` e `docs/plans/2026-03-08-landing-production.md`.
- **[OpenCode → Todos]**: Homepage CRO executada em 2026-03-08 com foco em compra/carrinho. A homepage agora prioriza `Comprar Agora`, filtros de compra rápida, kits antes de sellers, prova social/FAQ antes da newsletter e verificação automatizada em `docs/homepage-cro.spec.js` com configs `playwright.cro.config.cjs` e `playwright.docs.config.cjs`.
- **[OpenCode → Todos]**: Polimento visual complementar aplicado em 2026-03-08 com copy mais transacional, CTA principal mais forte, cards de compra rápida refinados, `Adicionar ao Carrinho` reforçado nos produtos e nova barra mobile `#mobileQuickBuy` para manter compra/carrinho acessíveis em telas pequenas.

---

## 🔵 Phase 8 — Frontend Integration (Backend → Frontend Wiring)

> Atualizado em: 2026-03-09

### ⚙️ OpenCode (Full-Stack) → `scripts.js`, `index.html`, `styles.css`, `cart.html`

- [x] **8.1**: API Client layer — `Api` IIFE with fetch wrapper, auth headers, session ID
- [x] **8.2**: Auth UI — login/register modal, JWT management, navbar state
- [x] **8.3**: Products — fetch from `/api/products`, `normalizeApiProduct()`, fallback to hardcoded
- [x] **8.4**: Cart — `CartSync` IIFE, localStorage + API sync, `initCartCounter` + `initCartPage`
- [x] **8.5**: Checkout — multi-step overlay in `cart.html`, address/shipping/payment via Appmax
- [x] **8.6**: Wishlist — API sync with fallback to localStorage, auth-gated
- [x] **8.7**: Reviews — fetch from API, rating distribution bars, review submission form, helpful votes
- [x] **8.8**: Newsletter — wire form to `POST /api/newsletter/subscribe` with loading state + error handling
- [x] **8.9**: Addresses — address management panel in auth modal (list, create, delete, set default, ViaCEP)
- [x] **8.10**: Sellers — `normalizeApiSeller()`, fetch from `/api/sellers` in skeleton loader with fallback
- [x] **8.11**: Blog — `normalizeApiBlogPost()`, fetch from `/api/blog/posts` in skeleton loader with fallback
- [x] **8.12**: Loyalty — loyalty panel in auth modal (balance, tier progress, transactions, earn rules)
- [x] **8.13**: Final validation — `node --check` passes, all integration points verified

---

## 🟢 Sprint 1 — Concluído ✅

_(Arquivado acima)_
