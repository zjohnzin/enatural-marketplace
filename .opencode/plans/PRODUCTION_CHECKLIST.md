# PRODUCTION CHECKLIST — GE Naturais Marketplace

> **Auditoria completa de prodution-readiness.**
> Gerado em: 2026-03-01
>
> Legenda de status: `[ ]` pendente | `[/]` em progresso | `[x]` concluido | `[-]` cancelado
>
> Legenda de severidade: `P0` bloqueador | `P1` essencial | `P2` backend/marketplace | `P3` melhoria

---

## Indice

1. [Infraestrutura & Arquivos Faltantes](#1-infraestrutura--arquivos-faltantes)
2. [Backend & E-commerce (Ausente)](#2-backend--e-commerce-ausente)
3. [Frontend — Problemas Criticos](#3-frontend--problemas-criticos)
4. [Frontend — Funcionalidades Incompletas](#4-frontend--funcionalidades-incompletas)
5. [CSS — Issues de Qualidade](#5-css--issues-de-qualidade)
6. [Assets & Arquivos](#6-assets--arquivos)
7. [Resumo de Prioridades](#7-resumo-de-prioridades)

---

## 1. Infraestrutura & Arquivos Faltantes

### 1.1 SEO & Crawling

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 1 | P1 | [x] Criar `robots.txt` | Crawlers nao tem diretivas. Criar na raiz com `User-agent: *`, `Allow: /`, `Sitemap: https://genaturais.com.br/sitemap.xml` |
| 2 | P1 | [x] Criar `sitemap.xml` | 3 paginas existem (`index.html`, `product.html`, `cart.html`) mas nao ha sitemap para indexacao |
| 3 | P0 | [x] Adicionar `<link rel="canonical">` em todas as 3 paginas HTML | Risco de conteudo duplicado nos buscadores |
| 4 | P0 | [x] Adicionar `<meta property="og:url">` em todas as 3 paginas HTML | Open Graph incompleto — compartilhamentos sociais podem resolver para URL errada |

### 1.2 PWA & Mobile

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 5 | P3 | [x] Criar `manifest.json` | Criado com icons (192/512 PNG+WebP), SVG maskable, theme/background colors, lang pt-BR, categories |
| 6 | P3 | [x] Criar `service-worker.js` | Cache-first images, stale-while-revalidate CSS/JS, network-first HTML; SW registration em todas as paginas |
| 7 | P1 | [x] Criar `favicon.svg` fisico + link tags | Criado `favicon.svg` + `<link rel="icon" type="image/svg+xml">` + fallback data URI |
| 8 | P1 | [x] Adicionar `<link rel="apple-touch-icon">` | Atualizado para `img/icons/apple-touch-icon.png` (180x180) em todas as paginas |
| 9 | P1 | [x] Adicionar `<meta name="theme-color" content="#1B4332">` | Chrome mobile nao colore a barra do browser |

### 1.3 Paginas de Erro & Navegacao

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 10 | P1 | [x] Criar `404.html` | Pagina 404 criada com design on-brand (tipografia, cores, botao voltar) |

### 1.4 Deploy & Hospedagem

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 11 | P1 | [ ] Criar configuracao de deploy | Nao ha `CNAME` (GitHub Pages), `netlify.toml` (Netlify), `vercel.json` (Vercel), ou `.htaccess` (Apache). Nenhuma plataforma de hospedagem esta configurada |
| 12 | P3 | [ ] Configurar headers de seguranca no servidor | `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Strict-Transport-Security` — dependem do servidor/plataforma |

### 1.5 CI/CD & Qualidade

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 13 | P3 | [x] Criar `.github/workflows/ci.yml` | Workflow com: syntax-check JS, validacao HTML basica, verificacao JSON, scan de secrets, verificacao de arquivos criticos |
| 14 | P3 | [x] Configurar Lighthouse CI | `.lighthouserc.json` com thresholds: perf>=85, a11y>=90, best-practices>=90, seo>=90; 3 runs por pagina; upload para temp storage |
| 15 | P1 | [x] Atualizar `.gitignore` | Faltam: `nul`, `*.log`, `node_modules/`, `.env*`, `.vscode/`, `.idea/` |

### 1.6 Analytics & Monitoramento

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 16 | P1 | [x] Integrar ferramenta de analytics | GA4 snippet adicionado (comentado) no `<head>` — aguardando Measurement ID `G-XXXXXXXXXX` do usuario |
| 17 | P3 | [x] Adicionar rastreamento de eventos | `trackEvent()` helper adicionado em `scripts.js`; eventos GA4 em: add_to_cart, wishlist, search, filter, newsletter, product click, WhatsApp, cookie consent |

---

## 2. Backend & E-commerce (Ausente)

> **NOTA CRITICA**: O projeto atualmente e uma landing page estatica. **Nao existe nenhum backend, API, banco de dados, ou servidor.** Tudo roda no client-side com dados hardcoded em arrays JavaScript. Para funcionar como marketplace, TUDO abaixo precisa ser construido do zero.

### 2.1 Autenticacao & Usuarios

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 18 | P2 | [ ] Sistema de registro de usuario | Nao existe. Nenhuma tela de cadastro, nenhum endpoint de API |
| 19 | P2 | [ ] Sistema de login/logout | Nao existe. Nenhuma sessao, JWT, cookie de autenticacao |
| 20 | P2 | [ ] Recuperacao de senha | Nao existe |
| 21 | P2 | [ ] Perfil do usuario | Nao existe. Sem historico de pedidos, enderecos salvos, preferencias |
| 22 | P2 | [ ] Dashboard do vendedor | Nao existe. Vendedores nao podem listar produtos, gerenciar estoque, ver vendas |

### 2.2 Banco de Dados & API

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 23 | P2 | [ ] Banco de dados | Zero configuracao. Todos os dados estao hardcoded em arrays JS: 9 produtos (`scripts.js:7-125`), 4 vendedores (`:128-133`), 3 kits (`:136-164`), 6 depoimentos (`:167-210`), 3 posts de blog (`:213-238`). Adicionar um produto novo requer editar o codigo-fonte |
| 24 | P2 | [ ] API REST ou GraphQL | Zero chamadas `fetch()` no codigo inteiro. Nao ha nenhuma comunicacao com servidor. O `.mcp.json` referencia Supabase mas e apenas config de dev, nao usado em runtime |
| 25 | P2 | [ ] CMS ou painel admin | Nao existe. Sem interface para gerenciar conteudo (produtos, blog, banners, etc.) |

### 2.3 Carrinho Real & Checkout

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 26 | P2 | [ ] Carrinho funcional com items | O "carrinho" atual (`scripts.js:926-1069`) e apenas um **contador visual**. Armazena apenas nomes de produtos (strings) no `localStorage`. Sem IDs, sem precos, sem quantidades. Nao suporta incrementar, decrementar, ou remover items |
| 27 | P2 | [ ] Pagina de carrinho funcional | `cart.html` existe (514 linhas) mas depende de dados reais do backend |
| 28 | P2 | [ ] Fluxo de checkout | Nao existe: sem coleta de endereco, selecao de frete, calculo de impostos, resumo do pedido, confirmacao |
| 29 | P2 | [ ] Integracao de pagamento | **Nao existe.** O footer mostra icones de PIX/Visa/Mastercard/Elo/Boleto (`index.html:786-814`) mas sao puramente decorativos. Nenhuma integracao com MercadoPago, PagSeguro, Stripe, ou PIX API |
| 30 | P2 | [ ] Gestao de pedidos | Sem criacao de pedidos, rastreamento de status, historico, emails de confirmacao |

### 2.4 Emails & Comunicacao

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 31 | P2 | [ ] Sistema de emails transacionais | Zero: sem confirmacao de pedido, atualizacao de envio, recuperacao de senha por email |
| 32 | P2 | [ ] Integracao newsletter real | O formulario (`scripts.js:1175-1196`) faz `preventDefault()`, valida o email com regex, mostra mensagem de sucesso dizendo "Seu cupom de 10% foi enviado para [email]" — mas **nao envia nada**. Zero integracao com Mailchimp, SendGrid, ConvertKit, etc. O email e coletado e descartado |

### 2.5 Features de Marketplace

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 33 | P2 | [ ] Paginas individuais de produto | `product.html` existe (420 linhas) mas nao ha roteamento dinamico — e uma unica pagina estatica, nao gera URLs unicas por produto |
| 34 | P2 | [ ] Sistema de avaliacoes/reviews | As estrelas de rating sao hardcoded nos arrays de dados. Usuarios nao podem submeter reviews |
| 35 | P2 | [ ] Busca real com filtragem | A busca atual (`scripts.js:741-880`) e um autocomplete contra 22 items que apenas faz scroll ate a secao. Nao filtra o grid, nao tem pagina de resultados, sem fuzzy matching, sem ranking |
| 36 | P2 | [ ] Controle de estoque | Nao existe. Sem indicacao de "em estoque" / "esgotado" / quantidade disponivel |
| 37 | P2 | [ ] Calculo de frete | Banner diz "Frete gratis acima de R$150" mas nao ha calculo real (CEP, peso, transportadora) |
| 38 | P2 | [ ] Sistema de cupons/desconto | O newsletter promete "cupom de 10%" mas nao existe sistema de cupons |

---

## 3. Frontend — Problemas Criticos

### 3.1 Acessibilidade (WCAG)

| # | Prioridade | Item | Arquivo | Local | Descricao |
|---|-----------|------|---------|-------|-----------|
| 39 | P0 | [x] Adicionar `<main>` landmark | `index.html` | Body | Envolvido conteudo principal em `<main id="main-content">` |
| 40 | P0 | [x] Adicionar skip navigation link | `index.html` | Topo do body | Link "Pular para conteudo principal" + CSS `.skip-link` |
| 41 | P1 | [x] Adicionar `aria-hidden="true"` em ~40 SVGs decorativos | `index.html` | Top-bar, navbar, hero, trust bar, categorias, newsletter, footer, social, payment, WhatsApp | 57/57 SVGs decorativos marcados |
| 42 | P1 | [x] Adicionar `aria-live="polite"` em regioes dinamicas | `index.html` + `scripts.js` | Todos os grids JS + cart badge + toast container | `aria-live="polite"` adicionado diretamente no HTML em productsGrid, sellersGrid, kitsGrid, testimonialGrid, blogGrid; toast container recebe no JS |
| 43 | P1 | [x] Corrigir `outline: none` que remove foco visivel | `styles.css` | L1388, L1782, L3866 | Substituido por `outline: 2px solid var(--green-400)` com `outline-offset` |
| 44 | P1 | [x] Tornar wishlist visivel sem hover | `styles.css` | L991-994 | Adicionado `:focus-within` para `.product-card__wishlist` |
| 45 | P3 | [x] Corrigir hierarquia de headings | `index.html` | Trust-bar, footer | `<h4>` alterado para `<h3>` + seletores CSS atualizados |
| 46 | P3 | [x] Adicionar `role="search"` no input de busca | `index.html` | L114-120 | Envolvido em `<form role="search">` |
| 47 | P3 | [x] Adicionar `<nav>` nas colunas de links do footer | `index.html` | L721-747 | Colunas envolvidas em `<nav aria-label="...">` |
| 48 | P1 | [x] Gerenciamento de foco no mobile menu e WhatsApp popup | `scripts.js` | Mobile menu, WhatsApp | Focus trap com `Tab`/`Shift+Tab`, suporte a `Esc` e restauracao de foco no trigger |

### 3.2 SEO

| # | Prioridade | Item | Arquivo | Descricao |
|---|-----------|------|---------|-----------|
| 49 | P0 | [x] Adicionar `<link rel="canonical">` | Todas as 3 paginas | Sem URL canonica. Buscadores podem indexar versoes duplicadas |
| 50 | P0 | [x] Adicionar `<meta property="og:url">` | Todas as 3 paginas | Open Graph incompleto sem URL |
| 51 | P1 | [x] Completar JSON-LD `ContactPoint` | `index.html` L42-46 | O `contactPoint` esta vazio — sem telefone, email, ou URL |
| 52 | P1 | [x] Adicionar `twitter:site` e `twitter:creator` | `index.html` | Twitter Cards incompletos sem handle da conta |
| 53 | P3 | [x] Corrigir `<p>` para heading nos slides 2 e 3 do hero | `index.html` L209, L232 | `<p class="hero__title">` em vez de `<h2>` |

### 3.3 Performance

| # | Prioridade | Item | Arquivo | Descricao |
|---|-----------|------|---------|-----------|
| 54 | P0 | [x] Adicionar `defer` ao `scripts.js` | `index.html` L895 | `<script src="scripts.js" defer>` aplicado |
| 55 | P0 | [x] Mover Google Fonts de `@import` CSS para `<link>` no HTML | `styles.css` L8 | `@import` removido; fonts via `<link>` no HTML |
| 56 | P1 | [x] Adicionar `<link rel="preconnect">` | `index.html` | Adicionado para fonts.googleapis.com e fonts.gstatic.com |
| 57 | P1 | [x] Adicionar `<link rel="preload">` para assets criticos | `index.html` | Preload para styles.css e hero-banner.png |
| 58 | P1 | [x] Implementar `loading="lazy"` nas imagens | `index.html` | Hero slides 2 e 3 com `loading="lazy"` |
| 59 | P1 | [x] Adicionar `srcset` / `<picture>` para imagens responsivas | `index.html` | Hero images com `srcset` 640w/960w/1280w + `sizes="100vw"` + preload com `imagesrcset` |
| 60 | P3 | [x] Extrair critical CSS inline | `index.html` | Critical CSS (~109 lines minified) inlined in `<head>` `<style>` block; full stylesheet converted to async via `media="print" onload` + `<noscript>` fallback; preload hint removed |
| 61 | P1 | [x] Adicionar `width` e `height` no logo | `index.html` L111 | `width="160" height="40"` adicionados |

### 3.4 Seguranca

| # | Prioridade | Item | Arquivo | Descricao |
|---|-----------|------|---------|-----------|
| 62 | P0 | [x] Corrigir XSS no newsletter form | `scripts.js` L1193 | Email agora e sanitizado com `escapeHTML()` antes de renderizar via `innerHTML` |
| 63 | P1 | [x] Adicionar Content-Security-Policy | `index.html` | CSP via `<meta>` em todas as 5 paginas HTML (index, product, cart, privacy, terms, 404) |
| 64 | P1 | [x] Adicionar `Referrer-Policy` | `index.html` | `<meta name="referrer" content="strict-origin-when-cross-origin">` em todas as 5 paginas |
| 65 | P1 | [x] Adicionar `X-Frame-Options` | `index.html` / servidor | `frame-ancestors 'none'` no CSP substitui X-Frame-Options (meta http-equiv nao e honrado por browsers) |

### 3.5 LGPD (Lei Geral de Protecao de Dados)

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 66 | P0 | [x] Implementar banner de consentimento de cookies / LGPD | Banner com aceitar/rejeitar em `index.html` + `initCookieBanner()` em `scripts.js`. Persiste em localStorage |
| 67 | P0 | [x] Criar pagina de Politica de Privacidade | `privacy.html` criado com conteudo LGPD completo. Link do footer atualizado |
| 68 | P0 | [x] Criar pagina de Termos de Uso | `terms.html` criado com foro Brasilia/DF. Link do footer atualizado |
| 69 | P1 | [x] Adicionar checkbox de consentimento no newsletter | Markup movido de JS dinamico para HTML semantico + CSS em styles.css; JS simplificado para apenas validar |

---

## 4. Frontend — Funcionalidades Incompletas

### 4.1 Links Placeholder (21 links `href="#"`)

| # | Prioridade | Elemento | Arquivo | Local |
|---|-----------|----------|---------|-------|
| 70 | P0 | [x] Logo navbar | `index.html` | L110 — `href="index.html"` |
| 71 | P0 | [x] Breadcrumb "Inicio" | `index.html` | L164 — `href="index.html"` |
| 72 | P1 | [x] "Ver todos os produtos" | `index.html` | L473 — `href="#products"` + `data-coming-soon` |
| 73 | P1 | [x] "Ver todos os kits" | `index.html` | L505 — `href="#kits"` + `data-coming-soon` |
| 74 | P1 | [x] "Ver todos os artigos" | `index.html` | L623 — `href="#blog-preview"` + `data-coming-soon` |
| 75 | P1 | [x] Footer logo | `index.html` | L689 — `href="index.html"` |
| 76 | P1 | [x] Instagram | `index.html` | L703 — `href="https://www.instagram.com/enatural_br/"` |
| 77 | P1 | [/] Facebook | `index.html` | Sem URL real — `data-coming-soon` mantido |
| 78 | P1 | [/] YouTube | `index.html` | Sem URL real — `data-coming-soon` mantido |
| 79 | P0 | [/] 4 links "Institucional" | `index.html` | Sem paginas — `data-coming-soon` mantido |
| 80 | P0 | [/] 4 links "Atendimento" | `index.html` | Sem paginas — `data-coming-soon` mantido |
| 81 | P1 | [x] 4 links "Categorias" | `index.html` | L742-745 — `href="#categories"` + `data-coming-soon` |

### 4.2 Botoes Sem Funcao

| # | Prioridade | Item | Arquivo | Descricao |
|---|-----------|------|---------|-----------|
| 82 | P1 | [x] "Ver Loja" nos cards de vendedor | `scripts.js` | Mudado de `<button>` para `<a href="product.html">` + CSS `text-decoration: none` |
| 83 | P1 | [x] "Montar Meu Kit" nos kit cards | `scripts.js` | Mudado de `<button>` para `<a href="product.html">` + CSS `text-decoration: none` |
| 84 | P1 | [x] "Ler artigo" nos blog cards | `scripts.js` | `href="#blog-preview"` + `data-coming-soon` |
| 85 | P1 | [x] Product cards clicaveis | `scripts.js` | `initProductCardClicks()` com click delegation e keyboard (Enter/Space) |

### 4.3 Funcionalidades Visuais-Only

| # | Prioridade | Item | Arquivo | Descricao |
|---|-----------|------|---------|-----------|
| 86 | P0 | [x] WhatsApp com numero real | `index.html`, `scripts.js`, `cart.html`, `product.html` | Substituido por `5561982306759` em todos os arquivos |
| 87 | P1 | [x] Wishlist com persistencia | `scripts.js` | Persiste em localStorage usando `data-product-id`; restaura estado ao carregar pagina |
| 88 | P1 | [ ] Newsletter que envia dados | `scripts.js` L1175-1196 | Mostra sucesso mas descarta email. Cupom de 10% nao existe |
| 89 | P1 | [x] Busca que filtra resultados | `scripts.js` | Search filtra product grid client-side por nome, vendedor, categoria, tags; Enter ou selecao de sugestao aplica filtro; indicador visual com botao "Limpar"; coordena com filter pills |

### 4.4 Bugs & Problemas de Codigo

| # | Prioridade | Item | Arquivo | Descricao |
|---|-----------|------|---------|-----------|
| 90 | P0 | [x] Hero usa mesma imagem 3x | `index.html` L175,199,222 | Corrigido: slide 1=hero-banner.png, slide 2=hero-sellers.png, slide 3=hero-kits.png |
| 91 | P0 | [x] `hero-kits.png` corrompido (29 bytes) | `img/` | Substituido por imagem valida (130KB JPEG) |
| 92 | P1 | [x] Null check em `initNavbar()` | `scripts.js` | Guard clause adicionado para `getElementById('navbar')` |
| 93 | P1 | [x] Variavel `lastScroll` removida | `scripts.js` | Remanescente de feature removido |
| 94 | P1 | [x] Consistencia no check de `IntersectionObserver` | `scripts.js` | Checks adicionados em `initScrollAnimations()` e `initActiveNavLinks()` |
| 95 | P1 | [x] Skeleton loading otimizado | `scripts.js` | `setTimeout` substituido por double `requestAnimationFrame` |
| 96 | P3 | [x] `willChange` nunca removido | Propriedade nao existe mais no codigo — ja limpo durante Sprint 7 |

---

## 5. CSS — Issues de Qualidade

### 5.1 Compatibilidade de Browsers

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 97 | P0 | [x] Adicionar `-webkit-backdrop-filter` em 6 locais | Adicionado em todos os 6 locais (hero tag, product card hover, wishlist, newsletter input, mobile overlay, newsletter social proof) |
| 98 | P3 | [x] Fallback para `aspect-ratio` | Propriedade nao existe mais no CSS — ja removida durante Sprint 7 |
| 99 | P3 | [x] Substituir `inset` shorthand | Propriedade nao existe mais no CSS — ja substituida durante Sprint 7 |

### 5.2 Duplicatas & Conflitos

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 100 | P1 | [x] Resolver duplicata `.testimonial-card__stars` | Primeiro bloco removido; segundo consolidado com estrategia `fill` |
| 101 | P1 | [x] Resolver conflito `.testimonial-card__stars svg` | Consolidado para usar `fill` uniformemente |
| 102 | P1 | [x] Resolver conflito `.testimonial-card__stars svg.empty` | Consolidado para usar `fill: var(--gray-300)` |
| 103 | P3 | [x] Consolidar `.faq__question` / `.faq__item summary` duplicados | `.faq__item summary` removido; regras `details>*:not(summary)` redundantes removidas |
| 104 | P3 | [x] Remover `margin: auto` duplicado em `.category-card__svg` | Primeiro `margin: auto` removido (L877) |

### 5.3 Cores Hardcoded (~30+ violacoes)

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 105 | P1 | [x] Substituir cores hardcoded por tokens CSS | 52 valores hardcoded substituidos por tokens (`white`→`var(--white)`, `#F59E0B`→`var(--amber-500)`, etc.) |
| 106 | P1 | [x] Criar tokens faltantes em `:root` | `--amber-500`, `--whatsapp-green`, `--whatsapp-dark` adicionados |

### 5.4 Features CSS Ausentes

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 107 | P1 | [x] Adicionar `@media print` | Adicionado ao final de styles.css — oculta navbar, WhatsApp, cookie banner; reseta backgrounds |
| 108 | P3 | [ ] Adicionar `@media (prefers-color-scheme: dark)` | Sem dark mode |
| 109 | P3 | [ ] Adicionar `@media (forced-colors: active)` | Sem suporte Windows High Contrast |
| 110 | P1 | [x] Adicionar breakpoint 1440px | `@media (min-width: 1440px)` com `--max-width: 1360px`, grid 5-col produtos, 8-col categorias, 4-col depoimentos |

### 5.5 Font Loading

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 111 | P0 | [x] Mover `@import` Google Fonts para `<link>` HTML | Removido @import; fonts via `<link>` + `<link rel="preconnect">` |

---

## 6. Assets & Arquivos

### 6.1 Imagens

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 112 | P0 | [x] Corrigir/substituir `hero-kits.png` | Substituido por imagem valida (130KB JPEG) |
| 113 | P1 | [x] Otimizar `hero-sellers.png` | 245KB → 174KB (29% reducao) via re-encode JPEG quality=80 progressive |
| 114 | P1 | [x] Otimizar `ge-naturais-logo-white.png` | 85KB → 29KB (66% reducao) via resize 640→320px + JPEG quality=80 |
| 115 | P3 | [x] Converter imagens para WebP/AVIF | 20 WebP variants gerados (24% menor total: 1.18MB → 895KB); `<picture>` com `<source type="image/webp">` em index.html, product.html, cart.html e todos os renders JS; lazy loading atualizado para suportar `<source data-srcset>` |
| 116 | P1 | [x] Usar imagens corretas nos slides do hero | Slides usam hero-banner, hero-sellers, hero-kits respectivamente |
| 117 | P3 | [ ] Diversificar imagens de produtos | Varios produtos compartilham mesma imagem |

### 6.2 Minificacao

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 118 | P1 | [x] Minificar `styles.css` | 113KB → 80KB (30% reducao) via csso; HTML atualizado para `styles.min.css` |
| 119 | P1 | [x] Minificar `scripts.js` | 131KB → 91KB (31% reducao) via terser; HTML atualizado para `scripts.min.js` |

### 6.3 Limpeza

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 120 | P0 | [x] Deletar arquivo `nul` | Removido; nao existe mais no projeto |
| 121 | P1 | [x] Remover inline styles com cores hardcoded | 6 category card gradients → BEM modifiers; 2 section-subtitle inline styles → `--left` modifier |

---

## 7. Resumo de Prioridades

### P0 — Bloqueadores (15 items)

Impedem lancamento. Bugs, requisitos legais, seguranca.

- [x] #3/#49: `<link rel="canonical">` em todas as paginas
- [x] #4/#50: `<meta property="og:url">` em todas as paginas
- [x] #39: Adicionar `<main>` landmark
- [x] #40: Adicionar skip navigation link
- [x] #54: `defer` no script
- [x] #55/#111: Mover Google Fonts de @import para `<link>`
- [x] #62: Corrigir XSS no newsletter form
- [x] #66: Banner de consentimento LGPD
- [x] #67: Pagina de Politica de Privacidade
- [x] #68: Pagina de Termos de Uso
- [x] #86: WhatsApp com numero real
- [x] #90: Corrigir imagens do hero carousel
- [x] #91/#112: Corrigir `hero-kits.png` corrompido
- [x] #97: `-webkit-backdrop-filter` nos 6 locais
- [x] #120: Deletar arquivo `nul`

### P1 — Essenciais para Producao (34 items)

SEO, performance, acessibilidade, seguranca, qualidade de codigo.

| Categoria | Items |
|-----------|-------|
| Acessibilidade | #41, #42, #43, #44, #48, #69 |
| SEO | #1, #2, #51, #52, #61 |
| Performance | #56, #57, #58, #59, #118, #119 |
| Seguranca | #63, #64, #65 |
| Links & Funcionalidades | #72-78, #80-89 |
| CSS Qualidade | #100, #101, #102, #105, #106, #107, #110 |
| Infraestrutura | #7, #8, #9, #10, #11, #15, #16 |
| Bugs/Codigo | #92, #93, #94, #95, #113, #114, #116, #121 |

### P2 — Backend Minimo para Marketplace (21 items)

Tudo necessario para processar uma unica transacao real.

| Categoria | Items |
|-----------|-------|
| Autenticacao | #18-22 |
| Banco de dados & API | #23-25 |
| Carrinho & Checkout | #26-30 |
| Emails | #31-32 |
| Features marketplace | #33-38 |

### P3 — Melhorias (15 items)

Nice-to-have para qualidade profissional.

| Categoria | Items |
|-----------|-------|
| PWA | #5, #6 |
| Dark mode / A11y avancada | #108, #109 |
| CI/CD | #13, #14 |
| Imagens | #117 |
| Analytics | — (concluido) |
| Server headers | #12 |
| Critical CSS | #60 |

---

## Contagem Total

| Prioridade | Quantidade | Descricao |
|-----------|-----------|-----------|
| **P0** | 15 | Bloqueadores de lancamento |
| **P1** | 34 | Essenciais para producao |
| **P2** | 21 | Backend/marketplace (do zero) |
| **P3** | 15 | Melhorias de qualidade |
| **TOTAL** | **85** | Items no checklist |

---

## Estado Atual do Projeto

Este projeto e uma **landing page estatica de alta qualidade visual** com:
- Convencoes de codigo bem definidas (BEM, ES6+, CSS tokens)
- Boa organizacao multi-agente (Copilot/Claude/Codex)
- UI polida com animacoes, skeletons, e responsividade

Porem:
- **Nao e um marketplace funcional.** E um prototipo/demo.
- **Zero backend.** Tudo roda client-side com dados hardcoded.
- **Zero transacoes.** Nenhuma compra real pode ser feita.
- **Zero comunicacao.** Newsletter nao envia, WhatsApp usa numero fake.
- **Conformidade legal duvidosa.** Selo LGPD sem implementacao real.

### Caminho para producao:
- **Como landing page informativa** (sem e-commerce): resolver P0 + P1
- **Como marketplace funcional**: resolver P0 + P1 + P2 (e idealmente P3)
