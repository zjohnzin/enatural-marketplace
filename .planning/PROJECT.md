# eNatural Marketplace

## What This Is

E-commerce headless de produtos naturais e nutraceuticos para o mercado brasileiro, com Yampi como backend completo (produtos, pedidos, estoque, checkout) e frontend customizado focado em conversao maxima. Loja principal como vitrine + landing pages dedicadas para trafego pago de Meta, Google e TikTok. Tudo em portugues (pt-BR).

## Core Value

Converter trafego pago em vendas de nutraceuticos com a maior taxa de conversao possivel, combinando uma experiencia visual premium/organica com gatilhos de conversao agressivos — confianca no design, urgencia na acao.

## Requirements

### Validated

<!-- Shipped and confirmed valuable. -->

(None yet — ship to validate)

### Active

<!-- Current scope. Building toward these. -->

**Loja Principal (Store)**
- [ ] Catalogo de produtos integrado com Yampi API
- [ ] Navegacao por categorias (emagrecimento, testosterona, naturais)
- [ ] Busca de produtos
- [ ] Pagina de produto completa: galeria de fotos, preco De/Por com desconto, opcao de kits com economia progressiva, beneficios com icones, mecanismo de acao/ingredientes, avaliacoes com fotos
- [ ] Carrinho com mini cart badge fixo no header
- [ ] Checkout via Yampi Checkout (redirect externo)
- [ ] Barra de frete gratis condicional ("Falta R$XX para FRETE GRATIS")

**Conversao (CRO)**
- [ ] Countdown timer em ofertas limitadas
- [ ] Indicador de estoque limitado ("Apenas X unidades disponiveis")
- [ ] Pop-up de compra recente ("Maria de SP comprou ha 3 minutos")
- [ ] Depoimentos com foto, nome e resultado
- [ ] Selos de seguranca (SSL, compra segura, garantia)
- [ ] Badge de garantia de devolucao (30 dias)
- [ ] Numeros sociais (+X clientes, avaliacoes 4.8/5)

**Mobile-First (80%+ do trafego)**
- [ ] Botao COMPRAR fixo no bottom da tela (sticky CTA)
- [ ] Barra de frete gratis fixa no topo
- [ ] Botao WhatsApp flutuante
- [ ] Mini cart badge fixo no header
- [ ] Layout otimizado para touch (botoes grandes, scroll natural)

**Tracking & Analytics**
- [ ] Meta Pixel (Purchase, AddToCart, ViewContent, InitiateCheckout)
- [ ] Google Ads + GA4 conversion tracking
- [ ] TikTok Pixel
- [ ] UTM parameters passados para Yampi
- [ ] Server-side tracking (CAPI) para Meta e Google
- [ ] Data layer unificado para todos os pixels

**WhatsApp**
- [ ] Botao flutuante com link direto para atendimento
- [ ] Integracao para duvidas, recuperacao de carrinho, pos-venda

**Integracao Yampi**
- [ ] Yampi API: listar produtos, categorias, estoque, precos
- [ ] Yampi Checkout: redirect com produto/carrinho pre-populado
- [ ] Yampi Webhooks: sincronizar status de pedidos (para tracking events)

### Out of Scope

<!-- Explicit boundaries. Includes reasoning to prevent re-adding. -->

- Admin panel proprio — usar Yampi Dashboard (ja tem UI completa para gestao)
- Autenticacao/contas de usuario — checkout como guest via Yampi (simplifica v1)
- Blog/conteudo — foco 100% em conversao primeiro, conteudo SEO vem depois
- App mobile nativo — mobile-first web cobre 80%+ do trafego
- Chat ao vivo — WhatsApp cobre atendimento com custo zero
- Processamento de pagamento proprio — Yampi Checkout processa (PIX, cartao, boleto)

## Context

**Marca e Brand:**
- Landing page existente como referencia de identidade visual
- Estetica: "Organic Editorial Minimalism" — tons naturais com tipografia elegante
- Paleta: verdes (--green-50 a --green-900), tons de terra (--earth-*), terracotta, creme
- Fontes: DM Serif Display (headings) + Outfit (body)
- CSS: BEM naming convention (.block__element--modifier)

**Negocio:**
- Mix de marca propria + revenda de outras marcas
- Produtos foco: emagrecimento, testosterona masculina, outros naturais
- Lancamento com 1-5 produtos hero, cada um com pagina dedicada
- Marketing: ads agressivos em Meta, Google e TikTok
- Trafego: 80%+ mobile vindo de redes sociais

**Tom de Voz:**
- Loja principal: cientifico acessivel ("estudos comprovam", "clinicamente testado")
- Landing pages de ads: emocional/provocativo (gatilhos de urgencia, perda, transformacao)

**Backend (Yampi):**
- Conta criada, sem produtos cadastrados ainda
- Yampi como plataforma completa: produtos, pedidos, estoque, checkout, dashboard
- WhatsApp: 5561982306759 (numero real ja configurado)

**Compliance:**
- LGPD: privacy.html e terms.html ja existem com foro em Brasilia/DF
- Cookie banner implementado na landing page atual
- ANVISA: cuidado com claims de saude nos textos (nutraceuticos tem restricoes)

## Constraints

- **Backend**: Yampi API como unica fonte de dados (headless) — limitado ao que a API expoe
- **Checkout**: Yampi Checkout externo — nao temos controle total do UX de pagamento
- **Idioma**: pt-BR exclusivamente
- **LGPD**: Compliance obrigatorio — consentimento de cookies, politica de privacidade
- **ANVISA**: Claims de saude devem respeitar regulamentacao de nutraceuticos
- **Orçamento**: Stack gratuita/low-cost preferivel (free tiers de hosting, sem licencas pagas)

## v2 Roadmap (apos MVP)

Funcionalidades planejadas para apos o lancamento:

- **Landing pages de ads**: Paginas de venda dedicadas por produto com templates modulares para A/B testing (VSL, carta de vendas, hibrido)
- **Kits/combos**: Paginas dedicadas para kits com economia progressiva (1 pote, 3 potes, 5 potes)
- **Email marketing**: Captura de leads, sequencias de nurturing, recuperacao de carrinho
- **Reviews system**: Sistema de avaliacoes real integrado (nao apenas estatico)
- **Contas de usuario**: Login, historico de pedidos, recompra facilitada
- **Blog/SEO**: Conteudo organico para trafego de busca

## Key Decisions

<!-- Decisions that constrain future work. Add throughout project lifecycle. -->

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Yampi como backend completo | Simplifica infraestrutura, dashboard pronto, checkout integrado, focamos so no frontend | -- Pending |
| Frontend headless (nao Yampi Storefront) | Flexibilidade total de design e UX de conversao, nao fica preso em templates | -- Pending |
| Mobile-first | 80%+ do trafego vem de ads mobile (Meta/TikTok) | -- Pending |
| Visual organic-editorial + CRO agressivo | Confianca pelo design premium + urgencia pelos gatilhos de conversao | -- Pending |
| Tom cientifico na loja + emocional nos ads | Autoridade no store, emocao nas landing pages — segmenta a comunicacao | -- Pending |
| Stack do frontend: a definir na pesquisa | Precisa pesquisar melhor opcao para velocidade, SEO e integracao Yampi | -- Pending |
| Hosting: a definir na pesquisa | Precisa pesquisar melhor opcao para performance no Brasil e custo | -- Pending |

---
*Last updated: 2026-03-14 after initialization*
