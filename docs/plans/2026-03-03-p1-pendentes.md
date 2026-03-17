# Sprint P1 Finais — Deploy, Minificação e Checklist

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Finalizar os últimos itens P1 factíveis sem backend: config de deploy (Netlify), script de minificação, e atualização do checklist para refletir o estado real do código.

**Architecture:** Site estático vanilla. Sem framework. Task 1 cria netlify.toml com redirects e headers de segurança. Task 2 cria package.json mínimo com scripts de build (terser + lightningcss) que geram `dist/` — sem alterar o fluxo de desenvolvimento (index.html continua abrindo diretamente). Task 3 sincroniza o checklist com a realidade do código.

**Tech Stack:** HTML5, CSS3, JS ES6+, Netlify, terser (JS minifier), lightningcss (CSS minifier)

---

## Task 1: Deploy Config — `netlify.toml` (#11)

**Files:**
- Create: `netlify.toml`

**Step 1: Criar `netlify.toml` na raiz**

```toml
[build]
  publish = "."

[[redirects]]
  from = "/*"
  to = "/404.html"
  status = 404

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "geolocation=(), microphone=(), camera=()"

[[headers]]
  for = "/*.html"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"

[[headers]]
  for = "/styles.css"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/scripts.js"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/img/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

**Step 2: Verificar**

Confirmar que o arquivo existe e tem sintaxe TOML válida:
```bash
cat netlify.toml
```

**Step 3: Commit**

```bash
git add netlify.toml
git commit -m "feat: adicionar configuração de deploy Netlify com headers de segurança"
```

---

## Task 2: Script de Minificação (#118, #119)

**Files:**
- Create: `package.json`
- Create: `.npmrc` (opcional, para evitar install de peer deps desnecessários)

**Contexto:** O projeto não tem build step. Vamos adicionar um `package.json` mínimo com dois scripts opcionais: `npm run build` (gera `dist/` com assets minificados) e `npm run preview` (serve localmente). O fluxo de desenvolvimento não muda — `index.html` continua abrindo direto no browser.

**Step 1: Criar `package.json`**

```json
{
  "name": "ge-naturais-marketplace",
  "version": "1.0.0",
  "description": "GE Naturais — Marketplace de produtos naturais",
  "private": true,
  "scripts": {
    "build": "npm run build:css && npm run build:js",
    "build:css": "lightningcss --minify --bundle styles.css -o dist/styles.css",
    "build:js": "terser scripts.js -o dist/scripts.js --compress --mangle",
    "preview": "npx serve . -p 8000"
  },
  "devDependencies": {
    "lightningcss-cli": "^1.19.0",
    "terser": "^5.27.0"
  }
}
```

**Step 2: Criar `.npmrc` para silenciar avisos**

```
fund=false
audit=false
```

**Step 3: Instalar dependências**

```bash
npm install
```

Resultado esperado: `node_modules/` criado (já ignorado pelo .gitignore).

**Step 4: Testar build**

```bash
npm run build
```

Resultado esperado: `dist/styles.css` e `dist/scripts.js` criados. Verificar tamanhos:
```bash
ls -lh dist/
```

Esperado: `styles.css` < 45 KB (de ~72 KB), `scripts.js` < 35 KB (de ~45 KB).

**Step 5: Adicionar `dist/` ao .gitignore**

Adicionar linha `dist/` ao `.gitignore` (artefatos de build não vão para o repo).

**Step 6: Commit**

```bash
git add package.json .npmrc .gitignore
git commit -m "feat: adicionar scripts de minificação CSS e JS (terser + lightningcss)"
```

---

## Task 3: Sincronizar Checklist (#87, #89, #92–96, #97, #100–107, #110, #121)

**Files:**
- Modify: `.opencode/plans/PRODUCTION_CHECKLIST.md`

**Contexto:** O checklist foi gerado em 2026-03-01 e mostra dezenas de itens como `[ ]` que já foram implementados nos Sprints 3–7. Esta task atualiza o status para refletir a realidade.

**Itens a marcar como `[x]` (verificados no código):**

| # | Item | Evidência no código |
|---|------|-------------------|
| 87 | Wishlist localStorage | `scripts.js` L1202–1256: `wishlistRead/Write/RestoreState` |
| 89 | Busca filtra resultados | `scripts.js` L638–759: `filterProducts()` integrada com search |
| 92 | Null check initNavbar | Verificar em `scripts.js` |
| 93 | lastScroll removido | Verificar ausência em `scripts.js` |
| 94 | IntersectionObserver consistente | Todos usam `if (!('IntersectionObserver' in window))` |
| 95 | Skeleton sem timeout artificial | Verificar em `scripts.js` |
| 96 | willChange removido após uso | Verificar em `scripts.js` |
| 97 | webkit-backdrop-filter | `styles.css`: todos os `backdrop-filter` têm prefixo webkit |
| 100 | .testimonial-card__stars duplicata | Verificar se merge foi feito em `styles.css` |
| 101 | stars svg fill vs color | Verificar se unificado |
| 102 | stars svg.empty | Verificar se unificado |
| 105 | Cores hardcoded → tokens | `styles.css` `:root`: `--amber-500`, `--whatsapp-green` definidos |
| 106 | Tokens faltantes criados | `--amber-500`, `--whatsapp-green`, `--whatsapp-dark` em `:root` |
| 107 | @media print | `styles.css` L5285+: bloco `@media print` existe |
| 110 | Breakpoint 1440px | `styles.css` L5254+: `@media (min-width: 1440px)` existe |
| 121 | Inline styles removidos | Verificar `index.html` |

**Step 1: Verificar cada item no código antes de marcar**

```bash
# wishlist
grep -n "wishlistRead\|wishlistWrite" scripts.js | head -3

# search filter
grep -n "filterProducts" scripts.js | head -3

# IntersectionObserver consistency
grep -c "'IntersectionObserver' in window" scripts.js

# backdrop-filter webkit
grep -c "webkit-backdrop-filter" styles.css

# print media
grep -n "@media print" styles.css

# 1440px
grep -n "1440px" styles.css

# CSS tokens
grep -n "amber-500\|whatsapp-green" styles.css | head -5
```

**Step 2: Atualizar `.opencode/plans/PRODUCTION_CHECKLIST.md`**

Para cada item confirmado no código, alterar `[ ]` → `[x]` com descrição da implementação.

**Step 3: Commit**

```bash
git add .opencode/plans/PRODUCTION_CHECKLIST.md
git commit -m "chore: sincronizar checklist com estado real do código (Sprints 3–7)"
```

---

## Verificação Final

```bash
# Working tree limpo
git status

# Netlify config válido
cat netlify.toml | head -5

# Build funciona
npm run build && ls -lh dist/

# Checklist atualizado
grep "\[ \]" .opencode/plans/PRODUCTION_CHECKLIST.md | grep "P1" | wc -l
# Esperado: <= 3 (apenas os que realmente precisam de backend/decisão)
```
