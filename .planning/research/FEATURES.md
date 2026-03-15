# Feature Landscape

**Domain:** Headless e-commerce de nutraceuticos (emagrecimento, testosterona, naturais) para trafego pago no Brasil, com Yampi como backend
**Researched:** 2026-03-14
**Overall Confidence:** HIGH (multiple verified sources, Yampi API docs confirmed)

---

## Table Stakes

Features users expect. Missing = user bounces, conversion drops, or trust breaks. These are non-negotiable for a nutraceutical store receiving aggressive paid traffic in Brazil.

### Product Page (Core)

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Galeria de fotos com zoom | 75% dos consumidores baseiam decisao em fotos; padrao em todo e-commerce | Med | Yampi API: `GET /catalog/products/{id}?include=images`. Minimo 3-5 fotos por produto. Zoom on hover/pinch mobile |
| Preco De/Por com desconto visivel | Consumidor brasileiro espera ver economia; ancora de preco aumenta conversao | Low | Yampi API: SKU tem `price_sale` e `price_discount`. Mostrar porcentagem de economia |
| Kits com economia progressiva (1/3/5 potes) | Padrao absoluto no nicho de suplementos BR. 80%+ das lojas do nicho oferecem | Med | Yampi API: suporta Kits nativamente (`/catalog/kits`). Modelo: "1 pote R$149 / 3 potes R$127 cada / 5 potes R$99 cada" |
| Descricao de beneficios com icones | Consumidor de nutraceutico precisa entender o que o produto faz antes de comprar | Low | Acordeao expandivel: Beneficios, Como Usar, Ingredientes, Modo de Acao |
| Lista de ingredientes e tabela nutricional | ANVISA exige informacoes completas; consumidores informados verificam composicao | Low | Obrigatorio por regulamentacao. IN 76/2020 exige rotulagem clara |
| Avaliacoes/reviews com fotos e resultado | Reviews com beneficios especificos geram 2.8x mais influencia na conversao | Med | V1: estaticas no frontend. V2: sistema real integrado. Reviews com "antes/depois" sao padrao no nicho |
| Selo de garantia (30 dias devolucao) | Reduz risco percebido; padrao em todo e-commerce BR | Low | Badge acima do fold, proximo ao CTA. Texto: "Garantia de 30 dias ou seu dinheiro de volta" |
| Selos de seguranca (SSL, compra segura) | Trust badges acima do fold tem 3.4x mais engajamento. 78% abandonam por inseguranca | Low | Posicionar dentro dos primeiros 600px da pagina. Incluir selos Yampi (PCI compliance) |

### Checkout & Payment

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| PIX com desconto | PIX = 42-45% das transacoes e-commerce BR. Taxa de conversao PIX > 90% vs 65-70% cartao | Low | Yampi Checkout nativo. Configurar desconto por metodo de pagamento (ex: 10% no PIX) |
| Cartao de credito parcelado | Padrao BR. Sem parcelamento = perder metade dos clientes | Low | Yampi Checkout nativo. API: `?include=skus.prices.installments` |
| Boleto bancario | Ainda usado por 60M+ brasileiros sem cartao de credito ativo | Low | Yampi Checkout nativo |
| PIX Parcelado (Pagaleve) | Crescendo rapido. BNPL nativo para quem nao tem cartao | Low | Yampi oferece nativamente via Pagaleve. 4x sem cartao |
| Checkout transparente (sem redirect) | Redirect = drop de 15-25% na conversao. Checkout na propria pagina eh esperado | Low | Yampi Checkout Transparente. Configurar via dashboard, embutir no frontend |
| Frete gratis condicional | "Frete gratis acima de R$X" eh o incentivo #1 para aumentar ticket. Ausencia = abandono | Low | Yampi: campanhas de frete gratis configuraveis. Barra de progresso no frontend |
| Cupom de desconto | Esperado em todo e-commerce. Trafego pago frequentemente usa cupons exclusivos | Low | Yampi API: `/marketing/coupons`. Desconto % ou R$, por metodo de pagamento |

### Mobile UX (80%+ do trafego)

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Sticky CTA (botao COMPRAR fixo no bottom) | +8-15% conversao comprovado. Case suplementos: +5.2% com 98% significancia estatistica | Low | Bottom bar, 56px+ altura, botao full-width. Aparece apos scroll passar o CTA original |
| Barra de frete gratis fixa no topo | Lembrete constante do incentivo. Padrao em lojas BR de alto desempenho | Low | "Falta R$XX para FRETE GRATIS" com barra de progresso animada |
| Layout touch-first (botoes grandes, scroll natural) | 80%+ do trafego eh mobile de redes sociais. Botoes < 44px = frustacao | Low | Minimo 44x44px areas de toque. Espacamento generoso. Sem hover-only interactions |
| Carregamento < 3 segundos em 4G | Mobile de trafego pago = conexao variavel. Cada segundo adicional = -7% conversao | Med | LCP < 2.5s, FID < 100ms. Imagens WebP, lazy loading, critical CSS inline |
| Botao WhatsApp flutuante | 93% da populacao BR com internet usa WhatsApp. Canal #1 de atendimento | Low | Canto inferior direito, link direto com mensagem pre-preenchida |

### Trust & Compliance

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Cookie banner LGPD | Obrigatorio. Multa ate 2% do faturamento (cap R$50M) por violacao | Low | Ja implementado na landing page atual. Granular: analytics vs marketing cookies |
| Politica de privacidade e termos de uso | Obrigatorio por LGPD e CDC. Sem = risco juridico real | Low | Ja existem: `privacy.html` e `terms.html`. Foro: Brasilia/DF |
| Informacoes do fornecedor visiveis (CNPJ, endereco, contato) | ANVISA e CDC exigem dados completos do fornecedor no e-commerce | Low | Footer com razao social, CNPJ, endereco fisico e eletronico, contato |
| Claims de saude dentro da regulamentacao ANVISA | Claims proibidos (cura, tratamento, prevencao) = multa + apreensao de produtos | Low | Usar apenas claims da lista positiva IN 28/2018. Nunca "cura", "trata", "previne". Usar "pode auxiliar", "contribui para" |

### Tracking (Minimo Viavel)

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Meta Pixel (browser-side) | Basico para otimizar campanhas Meta. Sem pixel = sem otimizacao | Low | Events: PageView, ViewContent, AddToCart, InitiateCheckout, Purchase |
| Google Ads conversion tracking | Basico para campanhas Google. Sem = jogar dinheiro fora | Low | Via GTM. Conversion linker + purchase tag |
| GA4 e-commerce events | Analytics basico para entender comportamento | Med | Data layer padrao GA4: view_item, add_to_cart, begin_checkout, purchase |
| UTM passthrough para Yampi | Atribuicao de venda por canal/campanha. Sem = nao saber qual ad converte | Low | Capturar UTM na URL, persistir em sessionStorage, enviar ao Yampi no checkout |

---

## Differentiators

Features that set the store apart from concorrentes. Not expected, but significantly increase conversion and average order value.

### CRO Agressivo (Gatilhos de Conversao)

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Pop-up de compra recente ("Maria de SP comprou ha 3 min") | Social proof em tempo real. FOMO + validacao social. Padrao em lojas agressivas de nutraceuticos | Med | Toast notification no canto inferior. Rotacao de nomes/cidades ficticios baseados em dados reais. Nao mostrar no checkout |
| Countdown timer em ofertas | Urgencia comprovada em aumentar conversao. Eficaz em trafego pago quente | Low | Timer regressivo vinculado a oferta. Reseta por sessao (evergreen countdown). Cuidado: nao fake se preco nao muda |
| Indicador de estoque limitado | Escassez: "Apenas 7 unidades disponiveis". Acelera decisao de compra | Low | Yampi API: dados de estoque reais via `/catalog/products`. Stock meter visual |
| Barra de progresso "X pessoas vendo agora" | FOMO. Reforco de demanda/popularidade | Low | Numero simulado com variacao realista. Subtle, nao intrusivo |
| Contador social ("+5.000 clientes satisfeitos") | Autoridade numerica. Numeros grandes validam escolha | Low | Counter animado ao scroll. Numeros fixos que crescem com o tempo |
| Badge de "Mais Vendido" / "Escolha #1" | Heuristica de popularidade reduz carga cognitiva de decisao | Low | Badge no card do produto e na pagina. Configuravel por produto |

### Yampi-Powered Conversion

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Order Bump no checkout | +13% no ticket medio comprovado (dados Yampi: R$335M GMV). Oferta complementar no pagamento | Low | Yampi nativo, gratis em todos os planos. Config via dashboard. Ex: "Adicione Vitamina D por +R$29" |
| Upsell 1-click pos-compra | Oferta melhor/maior apos pagamento confirmado. Zero fricao. Revenue incremental puro | Low | Yampi nativo. Config via dashboard. Ex: "Leve o kit de 5 potes por apenas +R$99" |
| Recuperacao de carrinho abandonado (email + SMS) | 82% de abandono no BR. Recuperacao automatica eh dinheiro gratis | Low | Yampi nativo. Email automatico + SMS. Configurar timing (30min, 1h, 24h). WhatsApp como complemento |
| Retry transparente (gateway secundario) | Se primeiro gateway falha, tenta segundo automaticamente. Evita perda de venda por erro tecnico | Low | Yampi nativo. Configurar gateways primario e secundario |
| Cashback Yampi | Incentivo de recompra. Cliente volta sabendo que tem credito | Low | Yampi nativo. Config via dashboard. Percentual sobre compra |

### Tracking Avancado

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Meta Conversions API (CAPI) server-side | Pixel-only perde > 50% das conversoes em 2026 (iOS, ad blockers, consent). CAPI eh obrigatorio para escalar | High | Via server-side GTM ou manual. Event deduplication critico (mesmo event_id browser + server). Priorizar hashed email + phone |
| Google Ads Enhanced Conversions | Melhora atribuicao enviando dados hasheados server-side | Med | Via server-side GTM. Complementa conversion tag browser-side |
| TikTok Events API server-side | +13% captura de eventos, -15% CPA, ate +60% conversoes rastreadas vs pixel-only | Med | Via server-side GTM ou manual. Event deduplication com pixel. Essencial se TikTok eh canal significativo |
| Data layer unificado (GTM) | Uma unica fonte de verdade para todos os pixels. Manutencao simplificada, consistencia garantida | Med | GA4 e-commerce data layer padrao. Um tag por pixel consumindo mesmos eventos. Regex trigger unico |
| Server-side GTM container | Infraestrutura para todos os CAPI/server-side events. Investimento que paga a longo prazo | High | Cloud Run ou similar. Custo ~$10-30/mes. Ponto central para Meta CAPI, Google Enhanced, TikTok Events |

### WhatsApp Avancado

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Recuperacao de carrinho via WhatsApp | +50% conversao vs email em cases BR. WhatsApp tem 98% taxa de abertura | High | Requer WhatsApp Business API (custo). Disparo automatico 30min apos abandono. Link direto para checkout com produtos |
| Atendimento pre-venda via WhatsApp | Tira duvidas = remove objecoes = converte. Consumidores BR confiam em WhatsApp | Low | Ja configurado (5561982306759). Mensagem pre-preenchida com produto visualizado |
| Botao WhatsApp contextual na pagina de produto | "Tem duvida sobre [Produto]? Fale conosco" com mensagem pre-preenchida | Low | Link wa.me com texto incluindo nome do produto. Mais eficaz que botao generico |

### UX Premium

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Skeleton loading (shimmer) | Percepcao de velocidade. Pagina parece carregar mais rapido | Low | Ja implementado na landing page atual. Aplicar nos componentes da loja |
| Scroll animations (fade-in suave) | Sofisticacao visual. "Organic Editorial Minimalism" da marca | Low | Ja implementado. IntersectionObserver + `.visible` class. Respeitar prefers-reduced-motion |
| Mini cart flyout (preview sem sair da pagina) | Reduz fricao. Consumidor ve carrinho sem perder contexto do produto | Med | Drawer lateral ou dropdown. Mostrar itens, total, CTA para checkout. Atualizar badge no header |
| Notificacao de item adicionado (toast) | Feedback imediato. Confirma acao do usuario | Low | Toast temporario: "[Produto] adicionado ao carrinho" com mini thumbnail |
| PWA (offline shell + install prompt) | Reengajamento. Icon na home screen = retorno organico | Med | Service worker ja existe no projeto. Manifest.json presente. Otimizar para cache de assets |

---

## Anti-Features

Features to explicitly NOT build. Tentacoes que destroem conversao, complicam manutencao ou violam regulamentacao.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| Cadastro/login obrigatorio antes da compra | Fricao massiva. Cada campo = -3% conversao. Checkout guest eh padrao no nicho | Yampi Checkout guest. Capturar email apenas no checkout. Contas de usuario sao v2 |
| Checkout proprio (processar pagamento no frontend) | Compliance PCI, fraude, manutencao de gateways. Yampi resolve tudo isso gratis | Usar Yampi Checkout Transparente. Ele processa PIX, cartao, boleto, BNPL |
| Blog/conteudo na v1 | Dispersa foco de conversao. SEO eh objetivo v2, nao v1. Trafego vem de ads, nao organico | Focar 100% em conversao. Blog vem apos validar product-market fit |
| Chat ao vivo (Intercom, Zendesk, etc.) | Custo mensal, complexidade de operacao, atendimento 24/7 necessario | WhatsApp cobre atendimento com custo zero e 93% de alcance no BR |
| Admin panel proprio | Yampi Dashboard ja tem UI completa para gestao de produtos, pedidos, estoque | Usar Yampi Dashboard. Zero desenvolvimento de admin |
| Sistema de reviews proprio na v1 | Complexidade alta (moderacao, spam, fotos). Reviews estaticas convertem igual no curto prazo | V1: reviews estaticas curadas no frontend. V2: sistema real integrado |
| Fake countdown que nunca zera | Consumidores percebem. Destrói confianca. Google Ads pode reprovar anuncios | Evergreen countdown por sessao (reseta ao revisitar) OU timer real vinculado a campanha com data fim |
| Claims de saude agressivos ("cura", "trata", "emagrece X kg") | ANVISA proibe claims de cura/tratamento/prevencao para suplementos. Multa + apreensao | Usar claims permitidos pela IN 28/2018. "Pode auxiliar na manutencao de peso saudavel", "Contribui para o metabolismo energetico" |
| Pop-up de email intrusivo no primeiro segundo | Trafego pago eh quente, veio para comprar. Pop-up interrompe jornada de compra | Exit-intent popup (desktop) ou after-scroll popup (mobile) com oferta real (cupom). Nunca antes de 30s |
| Multiplas opcoes de variacao na pagina (cor, tamanho, sabor com 20 SKUs) | Paradoxo da escolha. Muitas opcoes = paralisia = nao compra | Maximo 3-5 opcoes por produto. Para kits: 1/3/5 potes. Simplicidade > variedade |
| App mobile nativo | 80%+ do trafego eh web mobile via links de ads. App = barreira de instalacao que ninguem vai cruzar em trafego pago | PWA se quiser install prompt. Mobile-first web cobre 100% do caso de uso |
| Processamento de pagamento proprio | PCI compliance, fraude, chargebacks, multiplos gateways. Complexidade absurda para zero beneficio | Yampi processa tudo. PIX, cartao, boleto, BNPL. Compliance incluso |

---

## Feature Dependencies

```
Yampi API integration (produtos, precos, estoque)
  |-> Pagina de produto (depende de dados do catalogo)
  |     |-> Kits com economia progressiva (depende de SKU/precos)
  |     |-> Indicador de estoque (depende de dados de estoque)
  |     |-> Reviews na pagina (pode ser estatico, sem dependencia API)
  |
  |-> Carrinho (depende de produtos para adicionar)
  |     |-> Mini cart flyout (depende de carrinho)
  |     |-> Barra de frete gratis (depende de valor do carrinho)
  |     |-> Sticky CTA (depende de produto + carrinho)
  |
  |-> Checkout Yampi Transparente (depende de carrinho montado)
        |-> Order Bump (config no Yampi, aparece no checkout)
        |-> Upsell 1-click (config no Yampi, aparece pos-compra)
        |-> Retry transparente (config no Yampi)
        |-> Recuperacao de carrinho (config no Yampi, automatico)

Data Layer (GTM)
  |-> Meta Pixel (browser-side, depende de data layer)
  |-> GA4 e-commerce events (depende de data layer)
  |-> Google Ads conversion (depende de data layer)
  |-> TikTok Pixel (depende de data layer)
  |
  |-> Server-side GTM container
        |-> Meta CAPI (depende de sGTM)
        |-> Google Enhanced Conversions (depende de sGTM)
        |-> TikTok Events API (depende de sGTM)

Cookie banner LGPD
  |-> Consentimento de cookies (deve bloquear pixels ate consentimento)
  |-> Todos os pixels/tracking (dependem de consentimento)

WhatsApp (independente)
  |-> Botao flutuante (sem dependencia)
  |-> Botao contextual na PDP (depende de dados do produto)
  |-> Recuperacao via WhatsApp (depende de WhatsApp Business API + carrinho abandonado)
```

---

## MVP Recommendation

### Phase 1 - Must Ship (Launch Blocker)

Prioritize in this exact order:

1. **Yampi API integration** - Tudo depende disso. Produtos, precos, estoque, SKUs. Sem API = sem loja
2. **Pagina de produto completa** - Galeria, preco De/Por, kits 1/3/5, beneficios, ingredientes, reviews estaticas, selos de garantia/seguranca
3. **Carrinho + Checkout Yampi Transparente** - Fluxo de compra completo. PIX com desconto, cartao parcelado, boleto
4. **Sticky CTA mobile + barra frete gratis** - CRO basico que impacta 80%+ do trafego
5. **Data layer + Meta Pixel + GA4 + Google Ads** - Sem tracking = sem otimizacao de ads = queimar dinheiro
6. **Cookie banner LGPD** - Compliance obrigatorio. Ja existe, adaptar para nova estrutura
7. **WhatsApp flutuante** - 5 minutos de implementacao, impacto desproporcional no atendimento
8. **Trust elements** - Selos, garantia 30 dias, informacoes do fornecedor. Zero complexidade, alto impacto

### Phase 2 - High-Impact CRO

Defer but ship soon after launch:

9. **Pop-up de compra recente** - Social proof automatico. Implementacao simples, impacto significativo
10. **Countdown timer** - Urgencia para ofertas. Evergreen por sessao
11. **Indicador de estoque limitado** - Escassez com dados reais do Yampi
12. **Order Bump + Upsell** - Config no Yampi. +13% ticket medio. Zero desenvolvimento frontend
13. **Recuperacao de carrinho** - Yampi nativo (email + SMS). Config apenas
14. **UTM passthrough completo** - Atribuicao precisa por campanha

### Phase 3 - Escalar Tracking

Defer until ads spend justifies investment:

15. **Server-side GTM** - Infraestrutura para CAPI
16. **Meta CAPI** - Obrigatorio para escalar Meta Ads em 2026
17. **TikTok Events API** - Se TikTok for canal relevante
18. **Google Enhanced Conversions** - Melhora atribuicao Google

### Phase 4 - Polimento e Reengajamento

19. **WhatsApp Business API (recuperacao automatica)** - Custo justificado pelo volume
20. **PWA completo** - Reengajamento organico
21. **Reviews system real** - Substituir reviews estaticas por sistema integrado

---

## Yampi API Capabilities Reference

Features available via Yampi that reduce desenvolvimento necessario:

| Yampi Feature | API Endpoint / Config | Impacto |
|---------------|----------------------|---------|
| Catalogo de produtos | `GET /catalog/products?include=skus.prices.installments,images` | Core da loja |
| Categorias | `GET /catalog/categories` | Navegacao |
| Kits/combos | `GET /catalog/kits` | Economia progressiva |
| Estoque | Incluido nos SKUs | Scarcity real |
| Calculo de frete | `POST /shipping/calculate` | Barra de frete gratis |
| Cupons | `GET /marketing/coupons` | Desconto por campanha |
| Desconto progressivo | Config via dashboard | Volume pricing |
| Order Bump | Config via dashboard | +13% ticket medio |
| Upsell 1-click | Config via dashboard | Revenue incremental |
| Carrinho abandonado | Automatico (email + SMS) | Recuperacao |
| Retry de pagamento | Config via dashboard | Evita perda por erro |
| Cashback | Config via dashboard | Recompra |
| Checkout transparente | Embed no frontend | Sem redirect |
| Webhooks | `POST /webhooks` | Sincronizar eventos (para tracking) |
| Cache de API | 30min padrao, `skipCache=true` para bypass | Performance |

---

## Sources

**Yampi Documentation:**
- [Yampi API Docs](https://docs.yampi.com.br) - API v2 REST documentation (HIGH confidence)
- [Yampi Checkout](https://www.yampi.com.br/checkout) - Checkout transparente features (HIGH confidence)
- [Yampi Landing Pages](https://www.yampi.com.br/landing-page) - Landing page builder features (HIGH confidence)
- [Yampi 15 Funcionalidades](https://superfrete.com/blog/yampi-o-que-e) - Feature overview (MEDIUM confidence)

**CRO & Conversion:**
- [Sticky Add to Cart AB Test](https://growthrock.co/sticky-add-to-cart-button-example/) - 5.2% lift in supplement store (HIGH confidence)
- [Sticky CTA Best Practices](https://easyappsecom.com/guides/sticky-add-to-cart-best-practices.html) - Mobile CRO guide (MEDIUM confidence)
- [Health/Wellness Product Pages](https://xgentech.net/blogs/resources/conversion-design-best-practices-for-shopify-health-and-wellness-websites) - Design tips (MEDIUM confidence)
- [Supplement Product Pages](https://www.1center.co/high-converting-product-pages-for-wellness-brands-a-data-driven-breakdown/) - Data-driven breakdown (MEDIUM confidence)
- [Supplement CRO 9 Ways](https://conversionfanatics.com/9-ways-to-optimize-your-ecommerce-supplements-site) - Optimization strategies (MEDIUM confidence)

**Tracking & Analytics:**
- [Meta CAPI 2026 Guide](https://www.dataally.ai/blog/how-to-set-up-meta-conversions-api) - Server-side setup (HIGH confidence)
- [TikTok Events API](https://ads.tiktok.com/help/article/events-api) - Official docs (HIGH confidence)
- [GA4 E-commerce Events](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce) - Google official (HIGH confidence)

**Brazilian Market:**
- [PIX no E-commerce 2026](https://www.ecommercebrasil.com.br/artigos/e-commerce-sem-friccao-as-tendencias-que-vao-dominar-os-pagamentos-em-2026) - Payment trends (HIGH confidence)
- [WhatsApp Recuperacao Carrinho](https://weni.ai/pt/blog/recuperacao-de-carrinho-abandonado) - WhatsApp cart recovery (MEDIUM confidence)
- [Desconto Progressivo](https://www.nuvemshop.com.br/blog/desconto-progressivo/) - Progressive pricing BR (MEDIUM confidence)

**Compliance:**
- [LGPD E-commerce](https://captaincompliance.com/education/lgpd-compliance-checklist/) - Compliance checklist (MEDIUM confidence)
- [ANVISA Suplementos RDC 843/2024](https://cmalaw.com/conteudos/nova-regulacao-para-suplementos-alimentares-veja-como-ficam-regras-de-comercializacao-rotulagem-e-fiscalizacao-do-setor-que-tem-ate-setembro-para-se-adequar/) - Regulatory framework (HIGH confidence)
