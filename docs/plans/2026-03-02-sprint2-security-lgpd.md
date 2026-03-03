# Sprint 2 — Segurança & LGPD — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Corrigir XSS no newsletter, implementar banner de cookies LGPD, criar páginas legais (privacy.html e terms.html), e substituir o número placeholder do WhatsApp pelo número real em todos os arquivos.

**Architecture:** Site estático vanilla (HTML5 + CSS3 + JS ES6+). Sem build tools, sem framework, sem package manager. Todas as modificações são diretas nos arquivos fonte. Lógica do banner LGPD fica em `scripts.js` como função `initCookieBanner()`. Páginas legais são arquivos HTML standalone com estilo inline mínimo.

**Tech Stack:** HTML5, CSS3, JavaScript ES6+, localStorage

---

## Task 1: Corrigir XSS no Newsletter (`scripts.js`)

**Files:**
- Modify: `scripts.js` (início do arquivo + ~L1453)

**Contexto:** A linha ~1453 de `scripts.js` insere o valor do campo de e-mail diretamente em HTML sem sanitização. Isso permite injeção de tags.

**Step 1: Inserir função `escapeHTML` no topo de `scripts.js`**

Logo no início do arquivo (antes da primeira função), adicionar:

```js
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
```

**Step 2: Aplicar `escapeHTML` na mensagem de sucesso do newsletter**

Localizar em `scripts.js` a linha que gera a mensagem de sucesso com o e-mail do usuário. O e-mail é exibido dentro de `<strong>`. Envolver `input.value.trim()` com `escapeHTML(...)`.

Antes:
```
... <strong>${input.value.trim()}</strong> ...
```

Depois:
```
... <strong>${escapeHTML(input.value.trim())}</strong> ...
```

**Step 3: Verificar no browser**

1. Abrir `index.html` → rolar até Newsletter
2. Digitar no campo: `<b>teste</b>@email.com`
3. Clicar em "Quero meu cupom"
4. Resultado esperado: mensagem exibe o texto literal sem renderizar HTML

**Step 4: Commit**

```bash
git add scripts.js
git commit -m "fix: corrigir XSS no newsletter com escapeHTML"
```

---

## Task 2: Banner de Consentimento LGPD

**Files:**
- Modify: `index.html` (antes de `</body>`)
- Modify: `styles.css` (final do arquivo)
- Modify: `scripts.js` (nova função + chamada no DOMContentLoaded)

**Step 1: Adicionar HTML do banner em `index.html` antes de `</body>`**

```html
<!-- ========== COOKIE CONSENT BANNER ========== -->
<div id="cookieBanner" class="cookie-banner" role="region" aria-label="Aviso de cookies" hidden>
  <div class="cookie-banner__content">
    <p class="cookie-banner__text">
      Usamos cookies para melhorar sua experiência. Ao continuar navegando, você concorda com nossa
      <a href="privacy.html" class="cookie-banner__link">Política de Privacidade</a>.
    </p>
    <div class="cookie-banner__actions">
      <button id="cookieAccept" class="cookie-banner__btn cookie-banner__btn--accept">Aceitar</button>
      <button id="cookieReject" class="cookie-banner__btn cookie-banner__btn--reject">Rejeitar</button>
    </div>
  </div>
</div>
```

**Step 2: Adicionar CSS do banner no final de `styles.css`**

```css
/* ========== COOKIE BANNER ========== */
.cookie-banner {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--green-900, #1B4332);
  color: #fff;
  z-index: 9999;
  padding: 1rem 1.5rem;
  box-shadow: 0 -2px 12px rgba(0,0,0,0.2);
}
.cookie-banner[hidden] { display: none; }
.cookie-banner__content {
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
}
.cookie-banner__text {
  flex: 1;
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
}
.cookie-banner__link {
  color: #86efac;
  text-decoration: underline;
}
.cookie-banner__actions {
  display: flex;
  gap: 0.75rem;
  flex-shrink: 0;
}
.cookie-banner__btn {
  padding: 0.5rem 1.25rem;
  border-radius: 6px;
  border: none;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}
.cookie-banner__btn:hover { opacity: 0.85; }
.cookie-banner__btn--accept {
  background: var(--green-400, #4ade80);
  color: var(--green-900, #1B4332);
}
.cookie-banner__btn--reject {
  background: transparent;
  color: #fff;
  border: 1px solid rgba(255,255,255,0.4);
}
@media (max-width: 640px) {
  .cookie-banner__content { flex-direction: column; align-items: flex-start; }
}
```

**Step 3: Adicionar `initCookieBanner()` em `scripts.js`**

Antes do bloco `document.addEventListener('DOMContentLoaded', ...)`, adicionar:

```js
function initCookieBanner() {
  const banner = document.getElementById('cookieBanner');
  if (!banner) return;

  if (!localStorage.getItem('cookieConsent')) {
    banner.removeAttribute('hidden');
  }

  document.getElementById('cookieAccept')?.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'accepted');
    banner.setAttribute('hidden', '');
  });

  document.getElementById('cookieReject')?.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'rejected');
    banner.setAttribute('hidden', '');
  });
}
```

**Step 4: Chamar `initCookieBanner()` no DOMContentLoaded**

No bloco `DOMContentLoaded`, adicionar ao final da lista de chamadas `init*()`:

```js
initCookieBanner();
```

**Step 5: Verificar no browser**

1. DevTools → Application → Local Storage → remover chave `cookieConsent`
2. Recarregar → banner aparece no rodapé ✓
3. Clicar "Aceitar" → banner some, `cookieConsent = 'accepted'` no localStorage ✓
4. Recarregar → banner não aparece ✓
5. Limpar localStorage, recarregar → clicar "Rejeitar" → some, `cookieConsent = 'rejected'` ✓

**Step 6: Commit**

```bash
git add index.html scripts.js styles.css
git commit -m "feat: banner de consentimento LGPD com localStorage"
```

---

## Task 3: Criar `privacy.html` — Política de Privacidade

**Files:**
- Create: `privacy.html`
- Modify: `index.html` ~L756 (footer)

**Step 1: Criar `privacy.html` na raiz**

Página standalone. Estrutura:
- `<head>`: charset, viewport, title "Política de Privacidade — GE Naturais", `meta robots noindex`, Google Fonts (DM Serif Display + Outfit), `<style>` inline com layout simples
- Header verde (`#1B4332`) com nome da marca e link "← Voltar para o site" (`href="/"`)
- `<main>` com conteúdo LGPD (seções abaixo)
- Footer simples com copyright e link para `terms.html`

**Seções de conteúdo:**

1. Dados que coletamos (identificação, contato, navegação, transação)
2. Finalidade do tratamento (pedidos, marketing com consentimento, segurança)
3. Base legal (contrato, consentimento, interesse legítimo, obrigação legal)
4. Compartilhamento (vendedores, gateways de pagamento, transportadoras, analytics anonimizado)
5. Cookies (essenciais, desempenho, marketing)
6. Retenção de dados (5 anos fiscal)
7. Direitos LGPD Art. 18 (acesso, correção, eliminação, portabilidade, revogação)
8. DPO: privacidade@genaturais.com.br
9. Alterações na política
10. Contato: privacidade@genaturais.com.br | WhatsApp: +55 61 98230-6759

**Step 2: Atualizar footer em `index.html`**

Localizar (~L756):
```html
<li><a href="#" data-coming-soon="Política de Privacidade em construção!">Política de Privacidade</a></li>
```

Substituir por:
```html
<li><a href="privacy.html">Política de Privacidade</a></li>
```

**Step 3: Verificar no browser**

1. Footer de `index.html` → clicar "Política de Privacidade" → abre `privacy.html` ✓
2. Link "← Voltar para o site" → retorna ao `index.html` ✓
3. Conteúdo legível e bem formatado ✓

**Step 4: Commit**

```bash
git add privacy.html index.html
git commit -m "feat: criar página Política de Privacidade LGPD"
```

---

## Task 4: Criar `terms.html` — Termos de Uso

**Files:**
- Create: `terms.html`
- Modify: `index.html` ~L757 (footer)

**Step 1: Criar `terms.html` na raiz**

Mesma estrutura visual de `privacy.html`. Footer com link para `privacy.html`.

**Seções de conteúdo:**

1. Aceitação dos termos
2. Sobre a plataforma (marketplace intermediador)
3. Cadastro e conta (responsabilidade pela senha)
4. Responsabilidades do comprador (dados corretos, pagamento, uso lícito)
5. Responsabilidades do vendedor (descrições precisas, prazo de envio, legislação sanitária)
6. Condutas proibidas (fraudes, produtos ilegais, engenharia reversa)
7. Pagamentos e comissões (gateways parceiros, comissão GE Naturais)
8. Cancelamentos e devoluções (7 dias CDC Art. 49)
9. Propriedade intelectual
10. Limitação de responsabilidade
11. Alterações nos termos
12. Foro: Comarca de Brasília/DF, lei brasileira
13. Contato: contato@genaturais.com.br | WhatsApp: +55 61 98230-6759

**Step 2: Atualizar footer em `index.html`**

Localizar (~L757):
```html
<li><a href="#" data-coming-soon="Termos de Uso em construção!">Termos de Uso</a></li>
```

Substituir por:
```html
<li><a href="terms.html">Termos de Uso</a></li>
```

**Step 3: Verificar no browser**

1. Footer de `index.html` → "Termos de Uso" → abre `terms.html` ✓
2. `terms.html` footer → "Política de Privacidade" → abre `privacy.html` ✓

**Step 4: Commit**

```bash
git add terms.html index.html
git commit -m "feat: criar página de Termos de Uso"
```

---

## Task 5: Substituir número WhatsApp em todos os arquivos

**Files:**
- Modify: `index.html`
- Modify: `scripts.js`
- Modify: `cart.html`
- Modify: `product.html`

**Substituição:** `5511999999999` → `5561982306759`

**Step 1:** Em cada arquivo, localizar `5511999999999` e substituir por `5561982306759`. Pode haver mais de uma ocorrência por arquivo — substituir todas.

**Step 2: Verificar**

```bash
grep -r "5511999999999" --include="*.html" --include="*.js" .
```

Resultado esperado: nenhuma linha retornada.

**Step 3: Testar no browser**

1. Abrir `index.html` → clicar no botão flutuante do WhatsApp
2. URL gerada deve conter `5561982306759` ✓

**Step 4: Commit**

```bash
git add index.html scripts.js cart.html product.html
git commit -m "fix: substituir número placeholder do WhatsApp pelo número real"
```

---

## Task 6: Atualizar PRODUCTION_CHECKLIST.md

**Files:**
- Modify: `.opencode/plans/PRODUCTION_CHECKLIST.md`

Marcar os seguintes itens como `[x]`:
- Item 62 (XSS newsletter)
- Item 66 (banner LGPD)
- Item 67 (privacy.html)
- Item 68 (terms.html)
- Item 86 (WhatsApp)

```bash
git add .opencode/plans/PRODUCTION_CHECKLIST.md
git commit -m "chore: marcar Sprint 2 concluída no checklist"
```

---

## Verificação Final — Definição de Pronto

- [ ] Newsletter: texto com `<b>` aparece como literal, sem renderizar HTML
- [ ] Banner LGPD aparece na primeira visita; não reaparece após consentimento
- [ ] `privacy.html` acessível via footer, conteúdo LGPD completo
- [ ] `terms.html` acessível via footer, conteúdo de termos completo
- [ ] `grep -r "5511999999999" .` → zero resultados
- [ ] Todos os 5 itens marcados `[x]` no checklist
