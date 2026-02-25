# 📐 CONVENTIONS.md — Padrões do Projeto GE Naturais

> **Leia este arquivo antes de fazer qualquer alteração no projeto.**

---

## 🎨 Design System

### Cores (usar variáveis CSS)
```
--green-900: #1B4332   (primária escura)
--green-700: #2D6A4F   (primária)
--green-500: #52B788   (accent)
--green-300: #95D5B2   (destaque suave)
--green-100: #D8F3DC   (fundo leve)
--green-50:  #EDF7F0   (fundo muito leve)
--cream:     #FEFDF5   (background geral)
--terracotta: #C1694F  (accent quente, badges de oferta)
```

### Tipografia
- **Títulos display**: `var(--font-display)` → DM Serif Display
- **Corpo e UI**: `var(--font-body)` → Outfit
- Tamanhos responsivos com `clamp()`

### Espaçamento
- Usar variáveis `var(--space-N)`: 1=4px, 2=8px, 3=12px, 4=16px, 6=24px, 8=32px, 12=48px, 16=64px

### Bordas & Sombras
- Bordas arredondadas: `var(--radius-sm)` a `var(--radius-full)`
- Sombras: `var(--shadow-sm)` → `var(--shadow-xl)`

### Animações
- `@keyframes pulse-soft` — pulsação suave nos CTAs
- `@keyframes shimmer` — loading skeleton
- `@keyframes fadeIn` — aparecimento suave
- Classe `.fade-in` + `.visible` — fade scroll-triggered (JS IntersectionObserver)

---

## 🏗️ HTML — Convenções

- Tags semânticas: `<section>`, `<nav>`, `<footer>`, `<article>`, `<details>/<summary>`
- Cada seção principal deve ter um `id` para navegação
- Acessibilidade: `aria-label` em botões sem texto, `alt` em imagens, `aria-hidden` em decorações
- IDs para containers JS: `id="testimonialGrid"`, `id="blogGrid"`, `id="productsGrid"`, `id="sellersGrid"`, `id="kitsGrid"`, `id="faq"`
- SEO: Open Graph meta tags, JSON-LD structured data, breadcrumb
- Idioma: Português (pt-BR) em todo conteúdo visível

---

## 🎯 CSS — Convenções

- **Nomenclatura BEM**: `.bloco__elemento--modificador`
  - Exemplos: `.testimonial-card__author-name`, `.how-it-works__step`, `.faq__item`, `.blog-card__excerpt`
- **Indentação**: 2 espaços
- **Custom properties**: SEMPRE usar variáveis CSS do `:root`, nunca cores hard-coded
- **Não usar !important** a menos que absolutamente necessário
- **Animações**: usar classes `.fade-in` + `.visible` (controlled by JS IntersectionObserver)
- **Responsivo**: breakpoints em 1024px (tablet), 768px (mobile), 640px (small), 375px (xs)
- **Glassmorphism**: backdrop-filter + rgba backgrounds nos hovers
- **Skeleton**: usar `.skeleton`, `.skeleton-text`, `.skeleton-image`, `.skeleton-card`

---

## ⚙️ JavaScript — Convenções

- **ES6+**: arrow functions, const/let, template literals
- **Naming**:
  - Dados: `const nomeNoPlural = [...]` (ex: `testimonials`, `blogPosts`, `products`)
  - Render: `renderNome()` (ex: `renderTestimonials()`, `renderBlogPreview()`)
  - Init: `initNome()` (ex: `initCartCounter()`, `initFAQ()`, `initBackToTop()`)
- **Rendering**: gerar HTML via template literals, injetar com `innerHTML`
- **Eventos**: usar delegação de eventos quando possível
- **Storage**: `localStorage` para persistência de dados do carrinho e preferências
- **Observers**: `IntersectionObserver` para lazy loading, scroll animations, counter animations
- **Init**: registrar no `DOMContentLoaded` no final do arquivo
- **Skeleton loading**: injetar skeletons ANTES de render, usar `setTimeout` para simular load
- **Indentação**: 2 espaços
- **Validação**: `node --check scripts.js` para verificar sintaxe

---

## 📁 Estrutura de Arquivos

```
ENATURAL_MARKERPLACE/
├── index.html          (~976 lines)
├── styles.css          (~2730 lines)
├── scripts.js          (~1333 lines)
├── img/                (assets)
├── AGENTS.md           (guidelines para agentes)
├── CLAUDE.md           (architecture para Claude Code)
├── CONVENTIONS.md      (este arquivo)
└── TASKS.md            (quadro de tarefas)
```

---

## ⚠️ Regras Importantes

1. **NUNCA editar arquivo de outro agente** — Copilot = CSS, Claude = HTML, Codex = JS
2. **Sempre testar** após alterações — abrir no navegador, verificar console
3. **Manter consistência** — usar os patterns e variáveis que já existem
4. **Atualizar TASKS.md** — marcar `[/]` ao iniciar, `[x]` ao concluir
5. **Validar JS** — `node --check scripts.js` antes de marcar como concluído
