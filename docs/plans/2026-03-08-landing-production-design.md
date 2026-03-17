# Design — Lançamento em Produção da Landing Page

**Data:** 2026-03-08
**Escopo aprovado:** landing/catalog site estático em produção
**Objetivo:** lançar o GE Naturais com deploy real, links válidos, consentimento funcional, analytics opcional e checklist de qualidade fechado, sem prometer funcionalidades de marketplace que ainda não existem.

---

## Contexto

O repositório já está forte como site estático: SEO base, páginas legais, PWA, service worker, CI, Lighthouse e uma experiência visual polida já existem.

Os bloqueadores reais para produção como landing page são menores que um projeto de backend, mas ainda importantes:

- o newsletter está quebrado porque o HTML não fornece os elementos que o JS exige;
- o carrinho usa busca de CEP externa que tende a falhar sob a CSP atual;
- ainda há links placeholder e metadata apontando para rotas que não existem;
- a estratégia de deploy/headers ainda não foi escolhida;
- analytics ainda está comentado e depende de consentimento real.

---

## Abordagens Consideradas

### 1. Netlify com site estático endurecido (**recomendada**)

**Como funciona:** manter a arquitetura atual, publicar os arquivos estáticos, adicionar `netlify.toml`, headers, 404, cache e redirects no próprio host.

**Vantagens:** melhor ajuste para este repositório, deploy simples, suporte nativo a headers e redirects, boa ergonomia para preview deploys.

**Trade-offs:** mantém a limitação estrutural do projeto: sem backend, sem checkout real, sem autenticação.

### 2. Vercel com publicação estática

**Como funciona:** publicar os mesmos arquivos estáticos com config em `vercel.json`.

**Vantagens:** deploy rápido e boa DX.

**Trade-offs:** menos natural para este caso do que Netlify quando pensamos em headers/redirects estáticos simples; não traz ganho real sem framework ou edge logic.

### 3. GitHub Pages com ajustes mínimos

**Como funciona:** publicar a raiz do repositório e depender de configurações mais limitadas.

**Vantagens:** simples e barato.

**Trade-offs:** headers e regras de cache/segurança ficam mais fracos; pior opção para um launch mais profissional.

---

## Decisões de Design

### Posicionamento do produto

O lançamento deve ser explicitamente de **landing page/catalog site**. O conteúdo e os CTAs não podem sugerir que já existe um marketplace transacional completo com conta, pedido, pagamento e frete reais.

### Deploy alvo

**Netlify** passa a ser a opção padrão do plano. Isso resolve o gap atual de deploy e permite centralizar:

- headers de segurança;
- política de cache;
- fallback 404;
- publicação direta da raiz.

### Integridade entre HTML e JavaScript

Toda interação importante precisa ter contrato fechado entre markup e comportamento. O primeiro caso a corrigir é o newsletter:

- `scripts.js` exige `#newsletterConsent` e `#newsletterError`;
- `index.html` precisa prover esses elementos, ou o JS precisa degradar com segurança.

Sem isso, o site parece pronto, mas falha justamente em um CTA principal.

### Cart/CEP como suporte de catálogo, não checkout real

O `cart.html` pode continuar existindo como experiência de pré-compra, mas precisa ficar coerente com o lançamento estático. Isso implica duas regras:

- se o cálculo de CEP continuar usando ViaCEP, a CSP deve permitir `connect-src https://viacep.com.br`;
- se a política de segurança não permitir isso, o cálculo deve degradar com mensagem honesta, não falhar silenciosamente.

### Links, structured data e SEO só para rotas reais

Tudo o que aponta para páginas inexistentes precisa ser removido, substituído por rota válida ou explicitamente tratado como indisponível. Isso vale para:

- links de footer e social;
- `SearchAction` com `/busca`;
- `ContactPoint.url` com `/contato`.

Metadata em produção não deve prometer rotas fantasmas.

### Estratégia de assets

Os assets minificados já existem, então o projeto precisa escolher um caminho e ser consistente. A decisão recomendada é:

- desenvolvimento continua em `styles.css` e `scripts.js`;
- produção referencia `styles.min.css` e `scripts.min.js`;
- service worker, CI e documentação devem seguir a mesma convenção.

### Analytics e consentimento

Analytics só entra em produção se dois requisitos forem verdadeiros:

1. existir um Measurement ID real;
2. o carregamento respeitar consentimento.

Se um dos dois faltar, o correto é deixar analytics desativado e documentado como pendência externa.

---

## Bloqueadores de Lançamento

| Prioridade | Item | Arquivos |
|---|---|---|
| P0 | Corrigir contrato do newsletter | `index.html`, `scripts.js`, `docs/browser-validation.spec.js` |
| P0 | Corrigir CSP/CEP do carrinho | `cart.html`, `scripts.js` |
| P0 | Remover links e metadata para rotas inexistentes | `index.html`, `product.html`, `cart.html`, `privacy.html`, `terms.html`, `sitemap.xml` |
| P1 | Adicionar config real de deploy | `netlify.toml` |
| P1 | Tornar estratégia de minificação consistente | `index.html`, `product.html`, `cart.html`, `service-worker.js`, `.github/workflows/ci.yml` |
| P1 | Decidir analytics com consentimento | `index.html`, `scripts.js` |
| P1 | Validar release com browser + Lighthouse + checks locais | `docs/browser-validation.spec.js`, `.lighthouserc.json`, `.github/workflows/ci.yml` |

---

## Definição de Pronto

- newsletter envia feedback sem erro de DOM e com consentimento explícito;
- carrinho não quebra por CSP quando o usuário calcula CEP;
- nenhum link crítico aponta para `#` ou rota inexistente em páginas públicas;
- o site tem configuração de deploy versionada e pronta para publicação;
- assets servidos em produção seguem uma estratégia única e coerente;
- analytics fica ou corretamente ativado com consentimento, ou conscientemente desligado;
- `node --check scripts.js`, checklist de browser e Lighthouse passam antes do go-live.

---

## Fora de Escopo

Este lançamento **não** inclui:

- autenticação;
- banco de dados;
- dashboard de vendedor;
- checkout real;
- pagamento online;
- pedidos;
- e-mails transacionais;
- marketplace dinâmico.

Esses itens continuam como fase separada de produto.
