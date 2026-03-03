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
| 5 | P3 | [ ] Criar `manifest.json` | Sem suporte a "Adicionar a Tela Inicial" e sem capacidade PWA |
| 6 | P3 | [ ] Criar `service-worker.js` | Sem suporte offline e sem estrategia de cache |
| 7 | P1 | [ ] Criar `favicon.ico` fisico | O favicon inline SVG (data URI) nao funciona em browsers antigos e servicos como Google Search |
| 8 | P1 | [ ] Adicionar `<link rel="apple-touch-icon">` com multiplos tamanhos | Sem icone para iOS homescreen (16x16, 32x32, 180x180, 192x192, 512x512) |
| 9 | P1 | [ ] Adicionar `<meta name="theme-color" content="#1B4332">` | Chrome mobile nao colore a barra do browser |

### 1.3 Paginas de Erro & Navegacao

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 10 | P1 | [ ] Criar `404.html` | Usuarios que acessam URLs invalidas veem a pagina de erro crua do servidor |

### 1.4 Deploy & Hospedagem

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 11 | P1 | [ ] Criar configuracao de deploy | Nao ha `CNAME` (GitHub Pages), `netlify.toml` (Netlify), `vercel.json` (Vercel), ou `.htaccess` (Apache). Nenhuma plataforma de hospedagem esta configurada |
| 12 | P3 | [ ] Configurar headers de seguranca no servidor | `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Strict-Transport-Security` — dependem do servidor/plataforma |

### 1.5 CI/CD & Qualidade

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 13 | P3 | [ ] Criar `.github/workflows/ci.yml` | Zero pipeline de CI/CD. Nao ha validacao automatica de HTML, syntax check do JS, ou lint do CSS |
| 14 | P3 | [ ] Configurar Lighthouse CI | Sem benchmarking de performance automatizado |
| 15 | P1 | [ ] Atualizar `.gitignore` | Faltam: `nul`, `*.log`, `node_modules/`, `.env*`, `.vscode/`, `.idea/` |

### 1.6 Analytics & Monitoramento

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 16 | P1 | [ ] Integrar ferramenta de analytics | Zero tracking: sem Google Analytics, Facebook Pixel, Hotjar, Clarity, ou Plausible. Um marketplace em producao nao tera visibilidade sobre trafego, conversoes, ou comportamento do usuario |
| 17 | P3 | [ ] Adicionar rastreamento de eventos | Sem `data-*` attributes ou eventos customizados para clicks em CTAs, add-to-cart, newsletter, etc. |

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
| 39 | P0 | [ ] Adicionar `<main>` landmark | `index.html` | Body | Nao existe elemento `<main>`. Todas as secoes sao filhos diretos do `<body>`. Quebra navegacao por landmarks para leitores de tela |
| 40 | P0 | [ ] Adicionar skip navigation link | `index.html` | Topo do body | Nao existe link "Pular para conteudo principal". Requisito WCAG 2.1 Level A (2.4.1). Usuarios de teclado precisam tabular por toda a navbar, top-bar, e breadcrumb para chegar ao conteudo |
| 41 | P1 | [ ] Adicionar `aria-hidden="true"` em ~40 SVGs decorativos | `index.html` | Top-bar, navbar, hero, trust bar, categorias, newsletter, footer, social, payment, WhatsApp | Leitores de tela tentam ler os dados SVG path |
| 42 | P1 | [/] Adicionar `aria-live="polite"` em regioes dinamicas | `index.html` + `scripts.js` | Cart badge (L148), productsGrid (L469), outros containers JS | Reforco em runtime via `initAccessibilityLiveRegions()` no JS; pendente consolidar diretamente no HTML em todos os pontos |
| 43 | P1 | [ ] Corrigir `outline: none` que remove foco visivel | `styles.css` | L1388, L1782 | `.newsletter__input:focus` e `.mobile-menu__search input` removem o indicador de foco para usuarios de teclado. Violacao WCAG 2.2 SC 2.4.7 |
| 44 | P1 | [ ] Tornar wishlist visivel sem hover | `styles.css` | L991-994 | `.product-card__wishlist` tem `opacity: 0` e so aparece no `:hover`. Usuarios de teclado e touch nao conseguem ver nem alcancar o botao. Precisa de regra `:focus-within` |
| 45 | P3 | [ ] Corrigir hierarquia de headings | `index.html` | Trust-bar, footer | `<h4>` usado sem `<h3>` precedente no contexto |
| 46 | P3 | [ ] Adicionar `role="search"` no input de busca | `index.html` | L114-120 | Search `<input>` dentro de `<div>` simples, nao em `<form role="search">` |
| 47 | P3 | [ ] Adicionar `<nav>` nas colunas de links do footer | `index.html` | L721-747 | Tres colunas de links sem wrapper `<nav>` |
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
| 54 | P0 | [ ] Adicionar `defer` ao `scripts.js` | `index.html` L895 | `<script src="scripts.js">` e render-blocking |
| 55 | P0 | [ ] Mover Google Fonts de `@import` CSS para `<link>` no HTML | `styles.css` L8 | `@import url(...)` bloqueia parsing do CSS inteiro |
| 56 | P1 | [ ] Adicionar `<link rel="preconnect">` | `index.html` | Zero resource hints. Minimo: `fonts.googleapis.com`, `fonts.gstatic.com` |
| 57 | P1 | [ ] Adicionar `<link rel="preload">` para assets criticos | `index.html` | Hero banner e CSS nao sao preloaded |
| 58 | P1 | [ ] Implementar `loading="lazy"` nas imagens | `index.html` | Nenhuma das `<img>` usa lazy loading |
| 59 | P1 | [ ] Adicionar `srcset` / `<picture>` para imagens responsivas | `index.html` | Hero images servem 1280px fixo para todos os viewports |
| 60 | P3 | [ ] Extrair critical CSS inline | `styles.css` | 3410 linhas render-blocking. ~350-400 sao above-the-fold |
| 61 | P1 | [ ] Adicionar `width` e `height` no logo | `index.html` L111 | Causa layout shift (CLS) |

### 3.4 Seguranca

| # | Prioridade | Item | Arquivo | Descricao |
|---|-----------|------|---------|-----------|
| 62 | P0 | [x] Corrigir XSS no newsletter form | `scripts.js` L1193 | Email agora e sanitizado com `escapeHTML()` antes de renderizar via `innerHTML` |
| 63 | P1 | [ ] Adicionar Content-Security-Policy | `index.html` | Zero CSP. Pagina vulneravel a XSS |
| 64 | P1 | [ ] Adicionar `Referrer-Policy` | `index.html` | Browser vaza URL completa como referrer |
| 65 | P1 | [ ] Adicionar `X-Frame-Options` | `index.html` / servidor | Clickjacking possivel |

### 3.5 LGPD (Lei Geral de Protecao de Dados)

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 66 | P0 | [x] Implementar banner de consentimento de cookies / LGPD | Banner com aceitar/rejeitar em `index.html` + `initCookieBanner()` em `scripts.js`. Persiste em localStorage |
| 67 | P0 | [x] Criar pagina de Politica de Privacidade | `privacy.html` criado com conteudo LGPD completo. Link do footer atualizado |
| 68 | P0 | [x] Criar pagina de Termos de Uso | `terms.html` criado com foro Brasilia/DF. Link do footer atualizado |
| 69 | P1 | [/] Adicionar checkbox de consentimento no newsletter | Consentimento LGPD obrigatorio implementado no `initNewsletter()`; pendente consolidar markup/estilos base em HTML/CSS |

---

## 4. Frontend — Funcionalidades Incompletas

### 4.1 Links Placeholder (21 links `href="#"`)

| # | Prioridade | Elemento | Arquivo | Local |
|---|-----------|----------|---------|-------|
| 70 | P0 | [ ] Logo navbar | `index.html` | L110 |
| 71 | P0 | [ ] Breadcrumb "Inicio" | `index.html` | L164 |
| 72 | P1 | [ ] "Ver todos os produtos" | `index.html` | L473 |
| 73 | P1 | [ ] "Ver todos os kits" | `index.html` | L505 |
| 74 | P1 | [ ] "Ver todos os artigos" | `index.html` | L623 |
| 75 | P1 | [ ] Footer logo | `index.html` | L689 |
| 76 | P1 | [ ] Instagram | `index.html` | L703 |
| 77 | P1 | [ ] Facebook | `index.html` | L709 |
| 78 | P1 | [ ] YouTube | `index.html` | L713 |
| 79 | P0 | [ ] 4 links "Institucional" | `index.html` | L724-727 |
| 80 | P0 | [ ] 4 links "Atendimento" | `index.html` | L733-736 |
| 81 | P1 | [ ] 4 links "Categorias" | `index.html` | L742-745 |

### 4.2 Botoes Sem Funcao

| # | Prioridade | Item | Arquivo | Descricao |
|---|-----------|------|---------|-----------|
| 82 | P1 | [ ] "Ver Loja" nos cards de vendedor | `scripts.js` L327 | Sem href, sem click handler |
| 83 | P1 | [ ] "Montar Meu Kit" nos kit cards | `scripts.js` L352 | Sem href, sem click handler |
| 84 | P1 | [ ] "Ler artigo" nos blog cards | `scripts.js` L412 | Todos linkam para `#blog-preview` — nao existem artigos reais |
| 85 | P1 | [ ] Product cards clicaveis | `scripts.js` L277 | `tabindex="0"` mas sem click handler nem pagina de detalhe |

### 4.3 Funcionalidades Visuais-Only

| # | Prioridade | Item | Arquivo | Descricao |
|---|-----------|------|---------|-----------|
| 86 | P0 | [x] WhatsApp com numero real | `index.html`, `scripts.js`, `cart.html`, `product.html` | Substituido por `5561982306759` em todos os arquivos |
| 87 | P1 | [ ] Wishlist com persistencia | `scripts.js` L909-923 | Toggle visual. Sem `localStorage`. Refresh perde tudo |
| 88 | P1 | [ ] Newsletter que envia dados | `scripts.js` L1175-1196 | Mostra sucesso mas descarta email. Cupom de 10% nao existe |
| 89 | P1 | [ ] Busca que filtra resultados | `scripts.js` L741-880 | Autocomplete que so faz scroll, nao filtra grid |

### 4.4 Bugs & Problemas de Codigo

| # | Prioridade | Item | Arquivo | Descricao |
|---|-----------|------|---------|-----------|
| 90 | P0 | [ ] Hero usa mesma imagem 3x | `index.html` L175,199,222 | `hero-sellers.png` e `hero-kits.png` existem mas nao sao usados |
| 91 | P0 | [ ] `hero-kits.png` corrompido (29 bytes) | `img/` | Impossivel ser PNG valido |
| 92 | P1 | [ ] Null check em `initNavbar()` | `scripts.js` L436 | `getElementById('navbar')` sem guard clause |
| 93 | P1 | [ ] Variavel `lastScroll` nao usada | `scripts.js` L437 | Remanescente de feature nao implementada |
| 94 | P1 | [ ] Inconsistencia no check de `IntersectionObserver` | `scripts.js` | 2 funcoes checam suporte, 2 nao checam |
| 95 | P1 | [ ] Skeleton loading com timeout artificial | `scripts.js` L600 | 800ms fixo nao reflete prontidao real dos dados |
| 96 | P3 | [ ] `willChange` nunca removido | `scripts.js` L711 | Acumula consumo de memoria GPU |

---

## 5. CSS — Issues de Qualidade

### 5.1 Compatibilidade de Browsers

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 97 | P0 | [ ] Adicionar `-webkit-backdrop-filter` em 6 locais | Hero tag (L582), product card hover (L906), wishlist (L983), newsletter input (L1377), mobile overlay (L1683), newsletter social proof (L1845). **Safari quebrado** |
| 98 | P3 | [ ] Fallback para `aspect-ratio` | L538, 912, 1244, 2079, 2388 sem fallback `padding-top` |
| 99 | P3 | [ ] Substituir `inset` shorthand | L544, 561, 827, 1680, 2806. Safari antigo nao suporta |

### 5.2 Duplicatas & Conflitos

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 100 | P1 | [ ] Resolver duplicata `.testimonial-card__stars` | L1056-1059 vs L1999-2003: estilos conflitantes |
| 101 | P1 | [ ] Resolver conflito `.testimonial-card__stars svg` | L1064 usa `fill`, L2009 usa `color`. Inconsistente |
| 102 | P1 | [ ] Resolver conflito `.testimonial-card__stars svg.empty` | L1068 `fill:gray` vs L2012 `opacity:0.25`. Estrategias diferentes |
| 103 | P3 | [ ] Consolidar `.faq__question` / `.faq__item summary` duplicados | L2983-2997 e L3023-3037 quase identicos |
| 104 | P3 | [ ] Remover `margin: auto` duplicado em `.category-card__svg` | L824 e L828 |

### 5.3 Cores Hardcoded (~30+ violacoes)

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 105 | P1 | [ ] Substituir cores hardcoded por tokens CSS | `white`/`#ffffff` (~19x), `#F59E0B` (4x), `#25D366`/`#128C7E` (5x), `#B8865A` (1x) |
| 106 | P1 | [ ] Criar tokens faltantes em `:root` | `--amber-500`, `--whatsapp-green`, `--whatsapp-dark`, `--shadow-focus` |

### 5.4 Features CSS Ausentes

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 107 | P1 | [ ] Adicionar `@media print` | Completamente ausente. Navbar sticky, WhatsApp float, backgrounds escuros sao impressos |
| 108 | P3 | [ ] Adicionar `@media (prefers-color-scheme: dark)` | Sem dark mode |
| 109 | P3 | [ ] Adicionar `@media (forced-colors: active)` | Sem suporte Windows High Contrast |
| 110 | P1 | [ ] Adicionar breakpoint 1440px | Exigido pelo spec mas nao implementado |

### 5.5 Font Loading

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 111 | P0 | [ ] Mover `@import` Google Fonts para `<link>` HTML | L8: bloqueia parsing do CSS. Usar `<link rel="preconnect">` + `<link rel="stylesheet">` |

---

## 6. Assets & Arquivos

### 6.1 Imagens

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 112 | P0 | [ ] Corrigir/substituir `hero-kits.png` | 29 bytes — corrompido |
| 113 | P1 | [ ] Otimizar `hero-sellers.png` (240 KB) | Maior asset. Comprimir ou converter para WebP |
| 114 | P1 | [ ] Otimizar `ge-naturais-logo-white.png` (83 KB) | Excessivamente grande para logo |
| 115 | P3 | [ ] Converter imagens para WebP/AVIF | Todas PNG (~810 KB). WebP reduziria 30-60% |
| 116 | P1 | [ ] Usar imagens corretas nos slides do hero | Slides 2/3 usam `hero-banner.png` em vez de seus respectivos |
| 117 | P3 | [ ] Diversificar imagens de produtos | Varios produtos compartilham mesma imagem |

### 6.2 Minificacao

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 118 | P1 | [ ] Minificar `styles.css` (72 KB) | Reducao estimada: 40-50% |
| 119 | P1 | [ ] Minificar `scripts.js` (45 KB) | Reducao estimada: 30-40% |

### 6.3 Limpeza

| # | Prioridade | Item | Descricao |
|---|-----------|------|-----------|
| 120 | P0 | [ ] Deletar arquivo `nul` | Lixo criado por comando Windows acidental |
| 121 | P1 | [ ] Remover inline styles com cores hardcoded | `index.html` L76, 369, 384, 396, 408, 421, 434 |

---

## 7. Resumo de Prioridades

### P0 — Bloqueadores (15 items)

Impedem lancamento. Bugs, requisitos legais, seguranca.

- [x] #3/#49: `<link rel="canonical">` em todas as paginas
- [x] #4/#50: `<meta property="og:url">` em todas as paginas
- [ ] #39: Adicionar `<main>` landmark
- [ ] #40: Adicionar skip navigation link
- [ ] #54: `defer` no script
- [ ] #55/#111: Mover Google Fonts de @import para `<link>`
- [x] #62: Corrigir XSS no newsletter form
- [ ] #66: Banner de consentimento LGPD
- [ ] #67: Pagina de Politica de Privacidade
- [ ] #68: Pagina de Termos de Uso
- [ ] #86: WhatsApp com numero real
- [ ] #90: Corrigir imagens do hero carousel
- [ ] #91/#112: Corrigir `hero-kits.png` corrompido
- [ ] #97: `-webkit-backdrop-filter` nos 6 locais
- [ ] #120: Deletar arquivo `nul`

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
| Imagens | #98, #99, #115, #117 |
| CSS consolidacao | #103, #104 |
| Analytics | #17 |
| Server headers | #12 |
| Critical CSS | #60 |
| JS cleanup | #96 |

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
