# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

eNatural Marketplace — a Brazilian natural products e-commerce. Portuguese (pt-BR) language throughout.

## Project Structure

```
├── store/              # ACTIVE — Next.js 15 e-commerce (Tailwind, TypeScript)
├── backend/            # API backend (Vercel serverless)
├── produtos/           # Product launch workspace (strategy, copy, creatives)
├── _legacy/            # Old vanilla HTML/CSS/JS site (reference only)
├── docs/               # Plans, specs, conventions, config files
├── .planning/          # GSD project planning (roadmap, phases, research)
├── .opencode/          # OpenCode agents and plans
└── CLAUDE.md           # This file
```

## Running the Store Locally

```bash
cd store
npm run dev
# → http://localhost:3000 (or 3001 if 3000 is busy)
```

## Store Architecture (Next.js)

- **Framework**: Next.js 15 with App Router, Turbopack, TypeScript
- **Styling**: Tailwind CSS v4 with CSS custom properties
- **Fonts**: Playfair Display (headings, 400-700) + Outfit (body)
- **Color palette**: Green scale, earth tones, terracotta accents, cream backgrounds
- **Components**: `store/src/components/` — layout (header, footer), sections (hero, trust-bar, how-it-works, etc.), product (card, grid)
- **Design aesthetic**: "Organic Editorial Minimalism" — rich visual design with trust signals and social proof

### Key Conventions

- Tailwind CSS v4: global element styles MUST be in `@layer base` (otherwise they override utility classes)
- Product images generated via Gemini API, stored in `store/public/images/`
- All components use responsive design (mobile-first)

## Legacy Site (reference)

The original vanilla site lives in `_legacy/` with three main files:
- `index.html` (~976 lines), `styles.css` (~2730 lines), `scripts.js` (~1333 lines)
- CSS uses BEM naming (`.block__element--modifier`)
- JS uses global scope with data arrays and innerHTML rendering

## Planning & Docs

- **GSD phases**: `.planning/ROADMAP.md`, `.planning/phases/`
- **Sprint plans**: `.opencode/plans/PRODUCTION_SPRINTS.md`
- **Design specs**: `docs/superpowers/specs/`
- **Implementation plans**: `docs/plans/`
