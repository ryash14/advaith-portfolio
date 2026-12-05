@AGENTS.md

# Academic portfolio: Krishna Advaith Siddhartha Rangavajjula

Personal academic website for master's admissions (ML for Earth observation). Next.js 16 App Router, TypeScript, plain CSS (tokens in `src/app/globals.css`, CSS Modules per component). No UI or animation libraries.

## Commands

- `npm run dev`: local dev server
- `npm run build`: production build (must pass with zero warnings before committing)
- `npm run lint`: ESLint
- `npm run check`: Playwright screenshots + axe accessibility scan across viewports (needs `npm run build && npm start` running on :3000)
- `npm run cv`: regenerate `public/cv.pdf` from the `/cv` page (needs the server on :3000)

## Content rules (most important)

- All content lives in `src/content/*.ts`, typed by `src/content/types.ts`. Components never hard-code facts.
- Never invent academic information. Every claim must trace to: the resume, the publisher record (DOI), or facts confirmed by Advaith. Open questions live in `CONTENT-NOTES.md`; update it when anything is resolved.
- Published work and ongoing manuscripts are separate types (`Publication` vs `Manuscript`) and must never be mixed or blurred.
- Publication titles, author order and venues must match the DOI record exactly.
- Recommendation letters are confidential: never quote them or publish them.
- Do not publish unpublished quantitative results from ISRO or Dhruva Space work unless Advaith confirms they are cleared.
- Write CO₂ / NO₂ / R² with Unicode in data, and mark highlight phrases with [[double brackets]]. `<Rich>` renders both.
- British spelling (programme, kilometre, modelling). Plain, precise copy; no superlatives or marketing language.

## Design rules

- **DESIGN.md is the source of truth:** tokens, type, grid, page structure and motion. Read it before any UI change and keep it updated.
- **Skills in `.claude/skills/`:** `frontend-design` (direction) and `web-design-guidelines` (review checklist). Run the guidelines review after UI changes.
- **Look:** "technical report, typeset by hand".
  - Source Serif 4 (self-hosted, true small caps) with IBM Plex Mono for data only.
  - Warm paper and ink, with one rare "infrared" accent.
  - A margin column for metadata; hairline rules.
- **Banned (v2 was rejected as templated):** cards, pills or badges, highlight marks, stat tiles, status pills, bento grids, floating pill navs, globes, icon rows, staggered scroll reveals.
- **Research illustrations** (`src/components/visuals/`):
  - canvas schematics on dark plates inside `<Figure>`, captioned "Schematic, not data"
  - animate only on screen, pausable, still frame under `prefers-reduced-motion`
  - never draw India map outlines
- **Quality floor:**
  - no axe violations in either theme (`npm run check`)
  - no horizontal overflow from 360px wide upwards
  - WCAG AA contrast
