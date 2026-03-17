# Homepage CRO Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Reestruturar a homepage da GE Naturais para reduzir dispersao, priorizar compra e aumentar a taxa de adicao ao carrinho com uma hierarquia comercial mais clara.

**Architecture:** A implementacao continua totalmente estatica em `index.html`, `styles.css` e `scripts.js`. A homepage sera reorganizada com foco em compra rapida, ativando o modulo de filtros ja previsto no JavaScript, ajustando a ordem dos blocos e reforcando CTAs e copy comercial. A verificacao usa `node --check scripts.js` e browser tests de jornada principal.

**Tech Stack:** HTML5, CSS3, JavaScript ES6+, Playwright/browser MCP

---

### Task 1: Cobrir a nova jornada de compra com testes de browser

**Files:**
- Modify: `docs/browser-validation.spec.js`
- Create: `playwright.cro.config.cjs`

**Step 1: Write the failing test**

Adicionar testes para verificar:

- o hero contem CTA principal de compra e CTA secundaria para kits;
- o modulo `Compre por Necessidade` contem filtros clicaveis reais;
- clicar em um filtro reduz ou refina a grade de produtos;
- `Kits & Combos` aparece antes de `Vendedores em Destaque`;
- `Depoimentos` e `FAQ` aparecem antes de `Newsletter` ou imediatamente ao redor da decisao comercial definida.

**Step 2: Run test to verify it fails**

Run: `npx playwright test --config "playwright.cro.config.cjs" --grep "Homepage CRO"`

Expected: FAIL porque a homepage atual ainda nao implementa a nova hierarquia e os filtros comerciais.

**Step 3: Keep the test scope small**

Garantir que os testes avaliem comportamento observavel e ordem estrutural, nao detalhes fragis de CSS.

**Step 4: Re-run until RED is correct**

Run: `npx playwright test --config "playwright.cro.config.cjs" --grep "Homepage CRO"`

Expected: FAIL por ausencia de comportamento, nao por erro de infraestrutura.

---

### Task 2: Reestruturar o topo da homepage para compra rapida

**Files:**
- Modify: `index.html`
- Modify: `styles.css`

**Step 1: Implement minimal hero rewrite**

Trocar o hero para:

- 1 CTA principal de compra;
- 1 CTA secundaria de kits;
- highlights curtos de frete, PIX e curadoria.

**Step 2: Simplify the navbar choices**

Reduzir o peso de links que nao ajudam a conversao principal e destacar `Ofertas`, `Mais Vendidos`, `Kits`, `Ajuda`, busca e carrinho.

**Step 3: Reorder early homepage sections**

Posicionar a homepage como:

- hero
- confianca
- compra por necessidade
- mais vendidos
- kits

**Step 4: Run targeted test**

Run: `npx playwright test --config "playwright.cro.config.cjs" --grep "Homepage CRO hero"`

Expected: PASS.

---

### Task 3: Tornar `Compre por Necessidade` um modulo de compra real

**Files:**
- Modify: `index.html`
- Modify: `styles.css`
- Modify: `scripts.js`

**Step 1: Add filter UI in HTML**

Adicionar pills de filtro reais no bloco de necessidade.

**Step 2: Extend filter logic minimally**

No `scripts.js`, suportar:

- filtros por tag existentes;
- filtro comercial `Ate R$50`;
- atalho `Mais Vendidos`;
- scroll para a grade ao clicar.

**Step 3: Keep existing search behavior compatible**

Nao quebrar autocomplete, busca e empty state atuais.

**Step 4: Run tests**

Run: `npx playwright test --config "playwright.cro.config.cjs" --grep "Homepage CRO filters"`

Expected: PASS.

---

### Task 4: Subir kits e prova social; empurrar captura para baixo

**Files:**
- Modify: `index.html`
- Modify: `styles.css`

**Step 1: Reorder sections**

Mover `Kits & Combos` para antes de sellers e brands.

**Step 2: Move trust-proof closer to buying decision**

Posicionar `Depoimentos` e `FAQ` antes da newsletter.

**Step 3: Keep newsletter as secondary capture**

Manter o incentivo de cupom, mas com menor prioridade visual no funil.

**Step 4: Run tests**

Run: `npx playwright test --config "playwright.cro.config.cjs" --grep "Homepage CRO section order"`

Expected: PASS.

---

### Task 5: Refinar a apresentacao comercial para desktop e mobile

**Files:**
- Modify: `styles.css`

**Step 1: Improve hierarchy and density**

Refinar espacos, ritmo vertical, contraste e prioridade visual dos CTAs.

**Step 2: Optimize mobile funnel**

Garantir que no mobile a area de compra apareca cedo e sem grandes blocos vazios antes do produto.

**Step 3: Preserve accessibility and interaction quality**

Manter foco visivel, targets confortaveis e estados ativos claros.

**Step 4: Verify visually**

Run: browser MCP at `1440`, `1024`, `768`, `375`.

Expected: sem overflow horizontal, CTA legivel, filtros acessiveis e fluxo comercial claro.

---

### Task 6: Verificar e fechar a iteracao

**Files:**
- Modify: `TASKS.md`

**Step 1: Run JavaScript verification**

Run: `node --check scripts.js`

Expected: sem saida.

**Step 2: Run browser validation**

Run: `npx playwright test --config "playwright.cro.config.cjs"`

Expected: PASS para os testes novos de CRO e sem regressao grave nos testes existentes.

**Step 3: Audit in browser manually**

Validar via MCP:

- hero;
- filtros;
- produtos;
- kits;
- depoimentos;
- FAQ;
- newsletter;
- carrinho.

**Step 4: Update task board**

Registrar em `TASKS.md` que a homepage passou por uma iteracao de CRO focada em compra/carrinho.
