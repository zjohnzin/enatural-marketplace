# PRODUCTION SPRINTS — GE Naturais Marketplace

> **Passo a passo do PRODUCTION_CHECKLIST organizado em sprints.**
> Gerado em: 2026-03-02
>
> **Legenda de status:** `[ ]` pendente | `[/]` em progresso | `[x]` concluído
>
> **Escopo:** Sprints 1–7 = landing page em produção. Sprints 8–11 = marketplace funcional (opcional).

---

## Visão Geral

| Sprint | Nome | Prioridade | Estimativa | Objetivo |
|--------|------|------------|------------|----------|
| 1 | Limpeza & Correções Rápidas | P0 | 1–2 dias | Remover lixo, corrigir bugs visuais e imagens |
| 2 | Segurança & LGPD | P0 | 2–3 dias | XSS, banner de cookies, páginas legais |
| 3 | SEO & Meta Tags | P0/P1 | 1–2 dias | Canonical, Open Graph, robots, sitemap |
| 4 | Acessibilidade (WCAG) | P0/P1 | 2–3 dias | Landmarks, skip link, ARIA, foco |
| 5 | Performance | P0/P1 | 2 dias | Defer, fontes, preload, lazy loading |
| 6 | Links & Infraestrutura | P1 | 2–3 dias | Placeholders, favicon, 404, deploy, analytics |
| 7 | Qualidade CSS & Assets | P1/P3 | 2–3 dias | Duplicatas, cores, Safari, imagens |
| 8 | Backend Mínimo | P2 | 2–4 semanas | Banco, API, autenticação |
| 9 | Carrinho & Checkout | P2 | 2–3 semanas | Carrinho real, checkout, pagamentos |
| 10 | Features Marketplace | P2 | 2–3 semanas | Páginas de produto, busca, frete, reviews |
| 11 | Melhorias & Polish | P3 | 1–2 semanas | PWA, CI/CD, dark mode, etc. |

---

## Sprint 1 — Limpeza & Correções Rápidas

**Objetivo:** Eliminar itens bloqueadores rápidos e bugs visuais.

| # | Item | Arquivo | Ação |
|---|------|---------|------|
| 120 | Deletar arquivo `nul` | raiz | Remover arquivo criado por comando Windows |
| 91 | Corrigir `hero-kits.png` corrompido | `img/` | Substituir PNG (29 bytes inválido) |
| 90 | Usar imagens corretas no hero | `index.html` L175, 199, 222 | Slide 2 → `hero-sellers.png`, Slide 3 → `hero-kits.png` |
| 112 | Substituir `hero-kits.png` | `img/` | Mesmo que #91 |

**Definição de pronto:** Hero exibe 3 imagens distintas; nenhum arquivo `nul`; `hero-kits.png` válido.

---

## Sprint 2 — Segurança & LGPD

**Objetivo:** Conformidade legal e proteção contra XSS.

| # | Item | Arquivo | Ação |
|---|------|---------|------|
| 62 | Corrigir XSS no newsletter | `scripts.js` L1193 | Criar `escapeHTML()` e sanitizar email antes de `innerHTML` |
| 66 | Banner de consentimento LGPD | `index.html` | Implementar banner cookies (aceitar/rejeitar), salvar em localStorage |
| 67 | Página de Política de Privacidade | novo `privacy.html` | Criar página e atualizar link no footer |
| 68 | Página de Termos de Uso | novo `terms.html` | Criar página e atualizar link no footer |
| 86 | WhatsApp com número real | `index.html` L875 | Substituir `5511999999999` por número real |

**Definição de pronto:** Newsletter seguro; banner LGPD funcional; 2 páginas legais publicadas; WhatsApp correto.

---

## Sprint 3 — SEO & Meta Tags

**Objetivo:** Indexação correta e compartilhamento em redes sociais.

| # | Item | Arquivo | Ação |
|---|------|---------|------|
| 3 | `<link rel="canonical">` | index, product, cart | Adicionar em todas as 3 páginas HTML |
| 4 | `<meta property="og:url">` | idem | Adicionar em todas as 3 páginas |
| 49 | Canonical (duplicado) | — | Mesmo que #3 |
| 50 | og:url (duplicado) | — | Mesmo que #4 |
| 1 | Criar `robots.txt` | raiz | `User-agent: *`, `Allow: /`, `Sitemap: https://genaturais.com.br/sitemap.xml` |
| 2 | Criar `sitemap.xml` | raiz | Listar index.html, product.html, cart.html |
| 51 | Completar JSON-LD ContactPoint | `index.html` L42–46 | Adicionar telefone, email, URL |
| 52 | Twitter Cards | `index.html` | Adicionar `twitter:site` e `twitter:creator` |
| 53 | Correção headings nos slides 2 e 3 do hero | `index.html` L209, 232 | Usar `<h2>` em vez de `<p class="hero__title">` |

**Definição de pronto:** Buscadores e redes sociais reconhecem URLs canônicas; sitemap válido; JSON-LD completo.

---

## Sprint 4 — Acessibilidade (WCAG)

**Objetivo:** Atender requisitos WCAG 2.1 Level A e melhorar usabilidade por teclado/tela.

| # | Item | Arquivo | Ação |
|---|------|---------|------|
| 39 | Adicionar `<main>` landmark | `index.html` | Envolver conteúdo principal em `<main>` |
| 40 | Skip navigation link | `index.html` | Adicionar link "Pular para conteúdo principal" no topo |
| 41 | `aria-hidden="true"` em SVGs decorativos | `index.html` | ~40 SVGs em top-bar, navbar, hero, footer, etc. |
| 42 | `aria-live="polite"` em regiões dinâmicas | `index.html` | Cart badge (L148), productsGrid (L469) |
| 43 | Corrigir `outline: none` | `styles.css` L1388, 1782 | Remover ou substituir por outline visível em `.newsletter__input:focus` e mobile search |
| 44 | Wishlist visível sem hover | `styles.css` L991–994 | Adicionar regra `:focus-within` para `.product-card__wishlist` |
| 48 | Gerenciamento de foco em modais | `index.html` / `scripts.js` | Focus trapping no mobile menu e popup WhatsApp |
| 69 | Checkbox consentimento no newsletter | `index.html` / `scripts.js` | Adicionar checkbox LGPD obrigatório |
| 45 | Corrigir hierarquia de headings | `index.html` | Trust-bar e footer: adicionar `<h3>` antes de `<h4>` |
| 46 | `role="search"` no input de busca | `index.html` | Envolver em `<form role="search">` |
| 47 | `<nav>` nas colunas do footer | `index.html` L721–747 | Envolver cada coluna de links em `<nav>` |

**Definição de pronto:** Leitores de tela navegam corretamente; foco visível em todos os controles; skip link funcional.

---

## Sprint 5 — Performance

**Objetivo:** Reduzir bloqueio de renderização e melhorar LCP/CLS.

| # | Item | Arquivo | Ação |
|---|------|---------|------|
| 54 | `defer` no script | `index.html` L895 | Alterar para `<script src="scripts.js" defer>` |
| 55 | Google Fonts via `<link>` | `styles.css` L8, `index.html` | Remover `@import` do CSS; usar `<link rel="stylesheet">` no HTML |
| 111 | Mesmo (duplicado) | — | Parte de #55 |
| 56 | `<link rel="preconnect">` | `index.html` | Adicionar para fonts.googleapis.com e fonts.gstatic.com |
| 57 | `<link rel="preload">` | `index.html` | Preload hero banner e CSS crítico |
| 58 | `loading="lazy"` nas imagens | `index.html` | Adicionar em todas as `<img>` abaixo da dobra |
| 59 | `srcset` / `<picture>` | `index.html` | Imagens responsivas para hero e cards |
| 61 | `width` e `height` no logo | `index.html` L111 | Evitar layout shift (CLS) |
| 118 | Minificar `styles.css` | `styles.css` | Gerar versão minificada (~40–50% menor) |
| 119 | Minificar `scripts.js` | `scripts.js` | Gerar versão minificada (~30–40% menor) |

**Nota:** Minificação (118, 119) pode ser feita via pipeline de build ou ferramentas CLI.

**Definição de pronto:** Lighthouse Performance > 80; sem render-blocking crítico; imagens lazyload.

---

## Sprint 6 — Links & Infraestrutura

**Objetivo:** Resolver placeholders, configurar deploy e analytics.

| # | Item | Arquivo | Ação |
|---|------|---------|------|
| 70 | Logo navbar | `index.html` L110 | Trocar `href="#"` por `href="/"` ou raiz |
| 71 | Breadcrumb "Início" | `index.html` L164 | Mesmo |
| 72–74 | "Ver todos" produtos/kits/artigos | `index.html` | Links para `/product.html`, `/product.html#kits`, `#blog-preview` ou páginas futuras |
| 75 | Footer logo | `index.html` L689 | `href="/"` |
| 76–78 | Redes sociais (Instagram, Facebook, YouTube) | `index.html` | URLs reais das contas |
| 79–81 | Links institucional, atendimento, categorias | `index.html` | Criar páginas ou links funcionais (ex: `privacy.html`, `terms.html`, `contact.html`) |
| 7 | Favicon físico | raiz | Criar `favicon.ico` (16x16, 32x32) |
| 8 | Apple touch icon | `index.html` | `<link rel="apple-touch-icon">` 180x180, 192x192, 512x512 |
| 9 | `theme-color` | `index.html` | `<meta name="theme-color" content="#1B4332">` |
| 10 | Página 404 | raiz | Criar `404.html` estilizado |
| 11 | Config deploy | raiz | Escolher plataforma: `netlify.toml`, `vercel.json` ou `CNAME` |
| 15 | Atualizar `.gitignore` | raiz | Adicionar: `nul`, `*.log`, `node_modules/`, `.env*`, `.vscode/`, `.idea/` |
| 16 | Analytics | `index.html` | Integrar Google Analytics, Plausible ou similar |
| 82–85 | Botões "Ver Loja", "Montar Meu Kit", etc. | `scripts.js` | Adicionar href ou click handler |

**Definição de pronto:** Nenhum link `href="#"` crítico; 404 amigável; deploy configurado; analytics ativo.

---

## Sprint 7 — Qualidade CSS & Assets

**Objetivo:** Compatibilidade Safari, padrões de design, otimização de imagens.

| # | Item | Arquivo | Ação |
|---|------|---------|------|
| 97 | `-webkit-backdrop-filter` | `styles.css` | Adicionar em 6 locais: hero tag, product card hover, wishlist, newsletter input, mobile overlay, newsletter social |
| 100–102 | Duplicatas `.testimonial-card__stars` | `styles.css` | Consolidar estilos; escolher uma estratégia (fill vs opacity) |
| 105 | Substituir cores hardcoded | `styles.css` | `white`/#fff, #F59E0B, #25D366, #128C7E, #B8865A → tokens |
| 106 | Tokens faltantes em `:root` | `styles.css` | `--amber-500`, `--whatsapp-green`, `--whatsapp-dark`, `--shadow-focus` |
| 107 | `@media print` | `styles.css` | Ocultar navbar sticky, WhatsApp float; ajustar backgrounds |
| 110 | Breakpoint 1440px | `styles.css` | Adicionar conforme spec |
| 113 | Otimizar hero-sellers.png | `img/` | Comprimir ou converter para WebP (~240 KB) |
| 114 | Otimizar logo | `img/` | Reduzir `ge-naturais-logo-white.png` (83 KB) |
| 116 | Usar imagens corretas hero | — | Já coberto na Sprint 1 |
| 121 | Remover inline styles com cores hardcoded | `index.html` L76, 369, etc. | Substituir por classes CSS |
| 103–104 | Consolidar duplicatas FAQ e category-card | `styles.css` | Opcional (P3) |
| 98–99 | Fallbacks `aspect-ratio` e `inset` | `styles.css` | Opcional (P3) |

**Definição de pronto:** Safari funcionando; cores via tokens; estilos de impressão; assets otimizados.

---

## Sprint 8 — Backend Mínimo *(opcional — marketplace)*

**Objetivo:** Base para dados dinâmicos e autenticação.

| # | Item | Ação |
|---|------|------|
| 23 | Banco de dados | Configurar Supabase/Postgres (já referenciado no .mcp); migrar produtos, vendedores, kits, depoimentos, blog |
| 24 | API REST ou GraphQL | Endpoints para CRUD de produtos, usuários, pedidos |
| 25 | CMS / painel admin | Interface para gerenciar produtos, blog, banners |
| 18 | Registro de usuário | Tela de cadastro + endpoint |
| 19 | Login/logout | Sessão, JWT ou cookies |
| 20 | Recuperação de senha | Fluxo por email |
| 21 | Perfil do usuário | Histórico de pedidos, endereços, preferências |
| 22 | Dashboard vendedor | Listar produtos, gerenciar estoque, ver vendas |

**Estimativa:** 2–4 semanas. Dependências: escolha de stack (Supabase recomendado).

---

## Sprint 9 — Carrinho & Checkout *(opcional — marketplace)*

**Objetivo:** Fluxo de compra real.

| # | Item | Ação |
|---|------|------|
| 26 | Carrinho funcional | IDs, preços, quantidades; incrementar/decrementar/remover |
| 27 | Página de carrinho funcional | Integrar `cart.html` com dados do backend |
| 28 | Fluxo de checkout | Endereço, frete, impostos, resumo, confirmação |
| 29 | Integração de pagamento | MercadoPago, PagSeguro, Stripe ou PIX API |
| 30 | Gestão de pedidos | Criação, rastreamento, emails de confirmação |
| 31 | Emails transacionais | Confirmação de pedido, atualização de envio, recuperação de senha |
| 32 | Newsletter real | Integrar Mailchimp, SendGrid ou ConvertKit |

**Estimativa:** 2–3 semanas.

---

## Sprint 10 — Features Marketplace *(opcional — marketplace)*

**Objetivo:** Funcionalidades completas de marketplace.

| # | Item | Ação |
|---|------|------|
| 33 | Páginas individuais de produto | Roteamento dinâmico (ex: `product.html?id=123`) |
| 34 | Sistema de avaliações/reviews | Usuários podem submeter e ver reviews |
| 35 | Busca real | Filtragem no grid, página de resultados, fuzzy matching |
| 36 | Controle de estoque | "Em estoque" / "Esgotado" / quantidade |
| 37 | Cálculo de frete | Integração com CEP, peso, transportadora |
| 38 | Sistema de cupons | Cupom 10% newsletter; cupons genéricos |

**Estimativa:** 2–3 semanas.

---

## Sprint 11 — Melhorias & Polish *(P3)*

**Objetivo:** Qualidade profissional e otimizações avançadas.

| # | Item | Ação |
|---|------|------|
| 5 | manifest.json | PWA "Adicionar à Tela Inicial" |
| 6 | service-worker.js | Cache offline |
| 12 | Headers de segurança no servidor | X-Content-Type-Options, X-Frame-Options, HSTS |
| 13 | `.github/workflows/ci.yml` | Validação HTML, syntax check JS, lint CSS |
| 14 | Lighthouse CI | Benchmark de performance automatizado |
| 17 | Rastreamento de eventos | data-* e eventos para CTAs, add-to-cart, newsletter |
| 60 | Critical CSS inline | ~350–400 linhas above-the-fold inline |
| 96 | Remover willChange acumulado | `scripts.js` L711 |
| 108 | `@media (prefers-color-scheme: dark)` | Dark mode |
| 109 | `@media (forced-colors: active)` | Windows High Contrast |
| 115–117 | WebP/AVIF, diversificar imagens produtos | Otimização adicional |

**Estimativa:** 1–2 semanas.

---

## Fluxo Recomendado

```
Landing page informativa:     Sprint 1 → 2 → 3 → 4 → 5 → 6 → 7
Marketplace funcional:        Sprint 1–7 → 8 → 9 → 10 → (opcional) 11
```

---

## Resumo de Entregas por Sprint

| Sprint | Itens | Entregável Principal |
|--------|-------|------------------------|
| 1 | 4 | Hero correto, nul removido |
| 2 | 5 | LGPD, XSS corrigido, páginas legais |
| 3 | 9 | SEO completo, sitemap |
| 4 | 11 | WCAG 2.1 Level A |
| 5 | 10 | Performance otimizada |
| 6 | 18 | Links funcionais, deploy, analytics |
| 7 | 12 | Safari, tokens, assets |
| 8 | 8 | Backend + auth |
| 9 | 7 | Checkout funcional |
| 10 | 6 | Marketplace completo |
| 11 | 11 | PWA, CI/CD, dark mode |

---

## Atualização do Checklist

Após concluir cada item, marque no `PRODUCTION_CHECKLIST.md`:
- `[/]` quando iniciar
- `[x]` quando concluir

Mantenha este arquivo em sincronia com o checklist original.
