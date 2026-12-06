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

- **DESIGN.md is the source of truth (v4, "editorial academic-engineering"):** tokens, type, grid, section grammar and motion. Read it before any UI change and keep it updated.
- **Skills in `.claude/skills/`:** `frontend-design` (direction), `impeccable` and `web-design-guidelines` (review checklist). Run the guidelines review after UI changes.
- **Look:** Source Serif 4 (self-hosted) with IBM Plex Mono for data; cool paper and ink; one accent; hairline structural borders; restrained 2–4px-radius badges and chips; generous whitespace.
- **Tailwind** is allowed (utilities and theme only, no preflight) alongside CSS Modules. Tokens live in `src/app/globals.css`. Every section has its own layout grammar; never reuse one layout across sections.
- **Banned:** neon or gradient fills, floating blobs, glass, gradient text, repeated identical card grids, stat tiles, globes, icon rows, staggered scroll reveals, eyebrow labels above headings.
- **Research illustrations** (`src/components/visuals/`): canvas schematics on dark plates inside `<Figure>`, captioned "Schematic, not data"; animate only on screen, pausable, still frame under `prefers-reduced-motion`; never draw India map outlines.
- **Credentials vault:** certificates and experience certificates may be previewed in-page. Recommendation letters are listed only ("available on request"); their PDFs live in git-ignored `private/` and never in `public/`.
- **Quality floor:**
  - no axe violations in either theme (`npm run check`)
  - no horizontal overflow from 360px wide upwards
  - WCAG AA contrast; dialogs trap focus, close on Esc and return focus
