# Landing Production Launch Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Colocar o GE Naturais em produção como landing/catalog site estático, corrigindo os bloqueadores reais de UX, segurança, metadata e deploy sem ampliar o escopo para backend ou checkout transacional.

**Architecture:** O site continua 100% estático em HTML, CSS e JavaScript vanilla. A publicação recomendada é via Netlify, com arquivos servidos da raiz, headers declarados em `netlify.toml`, assets minificados em produção e validação final via `node --check scripts.js`, Playwright e Lighthouse. A lógica permanece client-side, com degradação honesta onde ainda não há serviço real.

**Tech Stack:** HTML5, CSS3, JavaScript ES6+, Netlify, GitHub Actions, Lighthouse CI, Playwright

---

### Task 1: Fechar o contrato do newsletter

**Files:**
- Modify: `index.html`
- Modify: `scripts.js`
- Modify: `docs/browser-validation.spec.js`

**Step 1: Escrever a verificação que reproduz o bug atual**

No teste de browser, garantir que o bloco do newsletter só é considerado válido se os três elementos existirem:

- `#newsletterForm`
- `#newsletterConsent`
- `#newsletterError`

Resultado esperado antes da correção: FAIL porque `#newsletterConsent` e `#newsletterError` não existem hoje.

**Step 2: Adicionar o markup que o JS já espera**

Em `index.html`, dentro do formulário `#newsletterForm`, incluir:

```html
<label class="newsletter__consent">
  <input type="checkbox" id="newsletterConsent" required>
  <span>Li e aceito a <a href="privacy.html">Política de Privacidade</a>.</span>
</label>
<p class="newsletter__error" id="newsletterError" role="alert" hidden></p>
```

**Step 3: Endurecer o JS para degradação segura**

Em `scripts.js`, manter a validação por consentimento, mas garantir que a função não quebra se algum elemento não existir durante refactors futuros. O fluxo deve:

- associar `aria-describedby` apenas quando o nó existir;
- limpar erro com optional chaining;
- focar o campo correto no caso de e-mail inválido ou consentimento ausente.

**Step 4: Rodar validação local**

Run: `node --check scripts.js`

Expected: sem saída.

**Step 5: Rodar o teste do newsletter no browser**

Run: `npx playwright test "docs/browser-validation.spec.js" --grep "Newsletter success state"`

Expected: PASS no cenário com consentimento marcado e mensagem de sucesso visível.

---

### Task 2: Corrigir CEP do carrinho sob CSP de produção

**Files:**
- Modify: `cart.html`
- Modify: `scripts.js`
- Modify: `docs/browser-validation.spec.js`

**Step 1: Cobrir o caso de cálculo de CEP em teste**

Adicionar um caso no checklist de browser para preencher um CEP válido e verificar que a UI mostra resultado ou erro amigável, nunca falha silenciosamente.

Resultado esperado antes da correção: FAIL ou console warning em produção por bloqueio de CSP.

**Step 2: Liberar a origem mínima necessária na CSP**

Em `cart.html`, ajustar `connect-src` para permitir apenas o domínio usado pelo recurso:

```html
connect-src 'self' https://viacep.com.br;
```

**Step 3: Melhorar fallback do JS**

Em `scripts.js`, manter o `try/catch` atual, mas garantir mensagem clara quando a busca externa falhar por rede, CSP ou indisponibilidade da API.

Texto recomendado:

```js
'Nao foi possivel consultar o CEP agora. Tente novamente em instantes.'
```

**Step 4: Validar localmente**

Run: `node --check scripts.js`

Expected: sem saída.

**Step 5: Rodar teste de carrinho**

Run: `npx playwright test "docs/browser-validation.spec.js" --grep "CEP|Carrinho"`

Expected: PASS, com resultado ou fallback amigável.

---

### Task 3: Limpar links placeholder e metadata para rotas reais

**Files:**
- Modify: `index.html`
- Modify: `product.html`
- Modify: `cart.html`
- Modify: `privacy.html`
- Modify: `terms.html`
- Modify: `sitemap.xml`

**Step 1: Levantar todos os `href="#"` e rotas falsas**

Run: `rg -n "href=\"#\"|genaturais\.com\.br/contato|genaturais\.com\.br/busca"`

Expected: lista dos pontos que ainda precisam de destino real ou remoção.

**Step 2: Corrigir footer e links sociais críticos**

Substituir `href="#"` por rotas reais quando existirem (`index.html`, `privacy.html`, `terms.html`) e manter apenas `data-coming-soon` nos pontos explicitamente não lançados.

**Step 3: Corrigir JSON-LD para não prometer rotas inexistentes**

Em `index.html`:

- trocar `ContactPoint.url` por `https://genaturais.com.br/` ou por uma rota real publicada;
- remover `SearchAction` se `/busca` não existir no launch.

**Step 4: Atualizar `sitemap.xml` para o conjunto real de páginas públicas**

Adicionar páginas realmente publicadas, como `privacy.html` e `terms.html`, se fizer sentido para indexação.

**Step 5: Verificar novamente a ausência de placeholders críticos**

Run: `rg -n "href=\"#\"" index.html product.html cart.html privacy.html terms.html`

Expected: zero matches para links públicos críticos; apenas casos intencionais e documentados, se houver.

---

### Task 4: Versionar a configuração de deploy recomendada

**Files:**
- Create: `netlify.toml`

**Step 1: Criar o arquivo de deploy**

Criar `netlify.toml` com:

- `publish = "."`
- fallback 404 para `404.html`
- headers de segurança (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`)
- `Cache-Control` agressivo para assets imutáveis
- `Cache-Control` revalidável para HTML

**Step 2: Conferir sintaxe e conteúdo**

Run: `type "netlify.toml"`

Expected: arquivo exibido com blocos `[build]`, `[[redirects]]` e `[[headers]]`.

**Step 3: Validar que a plataforma alvo está refletida no plano**

Atualizar a documentação de launch, se necessário, para deixar Netlify explícito como host padrão.

---

### Task 5: Tornar a estratégia de assets consistente em produção

**Files:**
- Modify: `index.html`
- Modify: `product.html`
- Modify: `cart.html`
- Modify: `service-worker.js`
- Modify: `.github/workflows/ci.yml`

**Step 1: Escolher a convenção final**

Usar em produção:

- `styles.min.css`
- `scripts.min.js`

Os arquivos fonte continuam como origem de desenvolvimento.

**Step 2: Apontar o HTML para os assets minificados**

Atualizar as três páginas públicas para carregar os arquivos minificados.

**Step 3: Sincronizar service worker**

Em `service-worker.js`, ajustar `PRECACHE_ASSETS` para refletir os nomes realmente servidos em produção.

**Step 4: Sincronizar CI**

Em `.github/workflows/ci.yml`, manter a checagem sintática em `scripts.js`, mas validar também que os assets minificados continuam presentes quando exigidos pelo HTML.

**Step 5: Verificar referências finais**

Run: `rg -n "styles\.css|scripts\.js|styles\.min\.css|scripts\.min\.js" *.html service-worker.js .github/workflows/ci.yml`

Expected: páginas públicas usando `.min`, fonte e CI coerentes.

---

### Task 6: Ativar analytics somente com consentimento real

**Files:**
- Modify: `index.html`
- Modify: `scripts.js`

**Step 1: Tratar o Measurement ID como dependência externa**

Se o ID real ainda não existir, documentar a pendência e manter GA desativado.

Se existir, usar o ID real em vez de `G-XXXXXXXXXX`.

**Step 2: Carregar GA apenas após aceite**

Mover a inicialização do analytics para um fluxo controlado por consentimento, em vez de deixar snippet pronto no HTML desde o primeiro paint.

**Step 3: Preservar `trackEvent()` sem erro**

Manter `trackEvent()` silencioso quando GA não estiver disponível.

**Step 4: Verificar o comportamento**

Run: manualmente em browser com `localStorage.cookieConsent = 'accepted'` e depois `'rejected'`.

Expected:

- com `accepted`, o script de analytics carrega;
- com `rejected`, o script nao carrega;
- o site continua funcional nos dois casos.

---

### Task 7: Fechar o checklist de qualidade de release

**Files:**
- Modify: `docs/browser-validation.spec.js`
- Modify: `.lighthouserc.json`
- Modify: `TASKS.md`

**Step 1: Atualizar o checklist automatizado para o estado real do launch**

Cobrir pelo menos:

- newsletter com consentimento;
- CEP do carrinho;
- ausência de erros de console;
- links principais navegáveis.

**Step 2: Expandir Lighthouse para todas as páginas públicas lançadas**

Adicionar `privacy.html` e `terms.html` se fizerem parte do launch público.

**Step 3: Sincronizar `TASKS.md` com o estado real**

Registrar uma nota de comunicação com os blockers encontrados, os docs gerados e o escopo aprovado de lançamento.

**Step 4: Rodar validações locais de fechamento**

Run: `node --check scripts.js`

Run: `npx playwright test "docs/browser-validation.spec.js"`

Run: `npx lhci autorun`

Expected:

- `node --check` sem saída;
- Playwright sem falhas críticas;
- Lighthouse acima dos thresholds declarados.

---

### Task 8: Ensaiar o go-live

**Files:**
- Modify: `docs/plans/2026-03-08-landing-production-design.md`
- Modify: `docs/plans/2026-03-08-landing-production.md`

**Step 1: Registrar decisões finais de host e analytics**

Antes do deploy, preencher na documentação:

- host escolhido;
- domínio final;
- status do GA4;
- páginas realmente indexáveis.

**Step 2: Fazer o checklist humano final**

Verificar manualmente em `1440px`, `1024px`, `768px`, `640px` e `375px`:

- navegação;
- hero;
- filtros;
- busca;
- newsletter;
- carrinho/CEP;
- FAQ;
- WhatsApp;
- footer.

**Step 3: Publicar somente com working tree rastreável**

Run: `git status --short`

Expected: apenas mudanças intencionais de release.

**Step 4: Publicar e validar URL final**

Run: deploy da plataforma escolhida.

Expected: homepage, `product.html`, `cart.html`, `privacy.html`, `terms.html` e `404.html` acessíveis no domínio final.
