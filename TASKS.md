# 📋 TASKS.md — GE Naturais Marketplace

> **Quadro de tarefas compartilhado entre agentes.**
> Atualizado em: 2026-02-25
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

---

## 🟢 Sprint 1 — Concluído ✅

_(Arquivado acima)_

---

## 🛒 Sprint 3 — Página de Carrinho (`cart.html`)

### 🎨 Copilot (CSS) → `styles.css` — ✅ DONE

- [x] **CP-S3-01**: Estilos para `.cart-page`, `.cart-page__header`, `.cart-page__count`
- [x] **CP-S3-02**: Layout 2 colunas (`.cart-page__layout`) — desktop grid, tablet/mobile stack
- [x] **CP-S3-03**: `.cart-page__items`, `.cart-page__items-header`, `.cart-page__clear-btn`
- [x] **CP-S3-04**: `.cart-item` — grid imagem/info/preço, hover, zoom de imagem
- [x] **CP-S3-05**: `.cart-qty-stepper`, `.cart-qty-stepper__btn`, `.cart-qty-stepper__count`
- [x] **CP-S3-06**: `.cart-item__price-col`, `.cart-item__subtotal`, `.cart-item__remove`
- [x] **CP-S3-07**: `.cart-summary` — título, linhas de valor, total
- [x] **CP-S3-08**: `.cart-summary__value` variantes: `--free`, `--pending`, `--discount`
- [x] **CP-S3-09**: `.cart-cep` — label, row, input, botão, resultado (`--error`, `--loading`)
- [x] **CP-S3-10**: `.cart-pix` — toggle com checkbox visual, badge 5% OFF, estado `--active`
- [x] **CP-S3-11**: `.cart-trust` — lista de selos de confiança
- [x] **CP-S3-12**: `.cart-empty` — ícone, título, texto, CTA
- [x] **CP-S3-13**: `.cart-recommendations`, `.cart-recommendations__header`, `.cart-recommendations__grid`
- [x] **CP-S3-14**: `.cart-modal-overlay`, `.cart-modal` — modal "Em Breve!" com botão WhatsApp
- [x] **CP-S3-15**: `.cart-item--skeleton` com animação shimmer
- [x] **CP-S3-16**: `@keyframes scaleIn` para entrada do modal
- [x] **CP-S3-17**: Breakpoints responsivos: 1024px, 768px, 640px

### 🏗️ Claude (HTML) → `cart.html` (novo arquivo) — ✅ DONE

- [x] **CL-S3-01**: Criar `cart.html` com navbar, top-bar, breadcrumb, footer e WhatsApp float idênticos ao `index.html`
- [x] **CL-S3-02**: `<main id="cartRoot">` como guard para `initCartPage()` (só roda na página do carrinho)
- [x] **CL-S3-03**: Layout 2 colunas: `<section>` itens (esquerda) + `<aside>` resumo (direita)
- [x] **CL-S3-04**: Header do carrinho com `#cartPageCount` (aria-live)
- [x] **CL-S3-05**: `#cartItemsList` com skeletons de placeholder iniciais
- [x] **CL-S3-06**: `#cartItemsHeader` com botão `#clearCartBtn`
- [x] **CL-S3-07**: Resumo: `#summarySubtotal`, `#summaryShipping`, `#summaryPixRow`, `#summaryPix`, `#summaryTotal`
- [x] **CL-S3-08**: Calculadora de frete: `#cepInput`, `#cepBtn`, `#cepResult`
- [x] **CL-S3-09**: Toggle PIX: `#pixToggle` (button.cart-pix), `#pixToggleRow` (wrapper)
- [x] **CL-S3-10**: Botão `#checkoutBtn` + link `.cart-summary__continue`
- [x] **CL-S3-11**: Selos de confiança (`.cart-trust`)
- [x] **CL-S3-12**: Seção `#cartRecommendationsGrid` para produtos recomendados
- [x] **CL-S3-13**: Modal `#cartModalOverlay` com `#modalWhatsapp` e `#modalClose`
- [x] **CL-S3-14**: Breadcrumb "Início → Carrinho" com `aria-current="page"`
- [x] **CL-S3-15**: Navbar com cart icon como `<a href="cart.html">` e `aria-current="page"`

### ⚙️ Codex (JavaScript) → `scripts.js` — ✅ DONE

- [x] **CX-S3-01**: `getShippingInfo(uf)` — tabela de frete por região (27 estados + DF)
- [x] **CX-S3-02**: `initCartPage()` — função principal da página do carrinho (guard: `#cartRoot`)
- [x] **CX-S3-03**: `readStoredItems()` / `writeStoredItems()` — leitura/escrita do formato rico `{id, name, seller, price, image, quantity, badges}`; detecta e limpa formato antigo (`string[]`)
- [x] **CX-S3-04**: `renderCartItems()` — renderiza itens ou estado vazio; atualiza `#cartPageCount`
- [x] **CX-S3-05**: `renderSummary()` — calcula subtotal, frete (livre/grátis/pendente), desconto PIX 5%, total
- [x] **CX-S3-06**: `renderRecommendations()` — escolhe até 4 produtos não presentes no carrinho
- [x] **CX-S3-07**: Event delegation em `#cartItemsList` para increase / decrease / remove
- [x] **CX-S3-08**: Sincronização do badge global `.navbar__cart-count` após alterações no carrinho
- [x] **CX-S3-09**: `#clearCartBtn` — limpa carrinho com confirmação; reseta frete e PIX
- [x] **CX-S3-10**: `calculateShipping()` — fetch na API ViaCEP, tratamento de erro, aplicação da tabela regional, exibe cidade/UF e prazo estimado
- [x] **CX-S3-11**: Auto-formatação do input CEP (`XXXXX-XXX`) e acionamento via Enter
- [x] **CX-S3-12**: `#pixToggle` — alterna `pixEnabled`, aplica classe `cart-pix--active`, re-renderiza resumo
- [x] **CX-S3-13**: `#checkoutBtn` — monta mensagem WhatsApp com itens, totais e desconto; abre modal
- [x] **CX-S3-14**: Fechar modal via botão, clique fora e tecla Escape
- [x] **CX-S3-15**: Fix em `updateCartBadge()` — oculta badge quando contagem é 0
- [x] **CX-S3-16**: Adicionado `badges` ao objeto persistido por `initCartCounter()` ao adicionar produto

### 🔗 Alterações em arquivos existentes

- [x] **IDX-01** (`index.html`): Cart `<button>` convertido para `<a href="cart.html">` — navegação real para a página do carrinho
- [x] **IDX-02** (`index.html`): `navbar__cart-count` inicializado vazio (populado por JS via localStorage)

---

## 📝 Notas de Comunicação Entre Agentes
