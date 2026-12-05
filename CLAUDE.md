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
- Write CO₂ / NO₂ / R² with Unicode in data; `<Rich>` renders them with proper sub/superscripts.
- British spelling (programme, kilometre, modelling). Plain, precise copy; no superlatives or marketing language.

## Design rules

- Skills in `.claude/skills/`: `frontend-design` (direction), `web-design-guidelines` (review checklist). Run the guidelines review after UI changes.
- Palette: paper, field, ink, ink-2, rule, accent (teal), sun (amber, only for the overpass marker). Dark mode via `prefers-color-scheme`.
- Type: Source Serif 4 (reading, headings), IBM Plex Sans (metadata, UI). No monospace, no all-caps labels, no middle-dot meta strings, no arrows appended to links.
- Layout: margin-column grid. Section titles sit in a sticky left margin on wide screens; dates sit in an entry sub-column.
- One bold element only: the diurnal-cycle figure in the hero. Motion: its single draw-in, disabled under `prefers-reduced-motion`.
- Must work at 360px wide through 1920px; visible focus; WCAG AA contrast in both themes.
