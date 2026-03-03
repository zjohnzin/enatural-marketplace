# Design — Sprint 2: Segurança & LGPD

**Data:** 2026-03-02
**Sprint:** 2 de 7 (landing page em produção)
**Objetivo:** Conformidade legal e proteção contra XSS.

---

## Itens do Sprint

| # | Item | Arquivo(s) |
|---|------|------------|
| 62 | Corrigir XSS no newsletter | `scripts.js` L1453 |
| 66 | Banner de consentimento LGPD | `index.html`, `scripts.js` |
| 67 | Página Política de Privacidade | novo `privacy.html`, `index.html` footer |
| 68 | Página Termos de Uso | novo `terms.html`, `index.html` footer |
| 86 | WhatsApp com número real | `index.html`, `scripts.js`, `cart.html`, `product.html` |

---

## Decisões de Design

### Item 62 — XSS Newsletter

**Problema:** `scripts.js:1453` injeta `input.value.trim()` diretamente em `innerHTML`.

**Solução:** Função `escapeHTML(str)` no topo de `scripts.js`:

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

Aplicada no template literal: `<strong>${escapeHTML(input.value.trim())}</strong>`.

### Item 66 — Banner LGPD

- Aparece somente se `localStorage.getItem('cookieConsent')` for `null`
- Botão **Aceitar**: salva `'accepted'`, oculta banner
- Botão **Rejeitar**: salva `'rejected'`, oculta banner (sem redirecionamento)
- HTML inline antes do `</body>` em `index.html`
- CSS inline em `<style>` no próprio bloco do banner
- Lógica em `scripts.js` (função `initCookieBanner()`)

### Item 67 — privacy.html

- Página standalone com header visual (logo + nome da marca) e footer mínimo
- Conteúdo LGPD: dados coletados, finalidade, compartilhamento, direitos do titular, contato DPO
- Footer de `index.html` atualizado: `href="privacy.html"` (remover `data-coming-soon`)

### Item 68 — terms.html

- Mesma estrutura visual de `privacy.html`
- Conteúdo: aceitação, cadastro, responsabilidades vendedor/comprador, proibições, limitação de responsabilidade, foro São Paulo/SP
- Footer de `index.html` atualizado: `href="terms.html"` (remover `data-coming-soon`)

### Item 86 — WhatsApp

- Número real: `5561982306759`
- Substituição em 4 arquivos: `index.html`, `scripts.js`, `cart.html`, `product.html`

---

## Definição de Pronto

- [ ] Newsletter imune a XSS (escapeHTML aplicado)
- [ ] Banner LGPD aparece na primeira visita e não reaparece após consentimento
- [ ] `privacy.html` acessível e com conteúdo LGPD completo
- [ ] `terms.html` acessível e com conteúdo de Termos completo
- [ ] Links do footer apontam para as páginas reais
- [ ] WhatsApp correto em todos os 4 arquivos
