# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: master's admissions committees (ML for Earth observation) reading the site of an applicant, Krishna Advaith Siddhartha Rangavajjula. They need to judge research fit, publications, methods and referees quickly, then download the CV or email. Other audiences (recruiters, supervisors) are not confirmed and not designed for.

## Product Purpose

A personal academic website that presents one applicant's research record accurately: published papers, ongoing manuscripts, research work (ISRO NRSC atmospheric CO₂/NO₂, Dhruva Space edge inference), experience, honours, education, projects, a generated CV and contact. Success: a committee reader understands what he has done, how well it is evidenced, and how to follow up.

## Positioning

A verifiable research record. Every claim traces to the resume, a publisher DOI record, or facts confirmed by the applicant. Published work and manuscripts are separate types and never blurred. Open questions are tracked in `CONTENT-NOTES.md`, and unconfirmed facts are shown conservatively or omitted.

## Operating Context

- Next.js 16 App Router, TypeScript, plain CSS with tokens in `src/app/globals.css` and CSS Modules; no UI or animation libraries.
- All content lives in typed files in `src/content/*.ts`; components never hard-code facts.
- `/cv` page is the source for `public/cv.pdf` (`npm run cv`); deployed to Vercel.
- Checks: `npm run build` (zero warnings), `npm run lint`, `npm run check` (Playwright screenshots + axe).

## Capabilities and Constraints

- Static site: no accounts, forms, analytics or backend. Contact by email; CV as PDF.
- Publication titles, author order and venues must match the DOI record exactly.
- Recommendation letters are confidential: never quoted or published.
- Unpublished quantitative results from ISRO or Dhruva Space work are not published unless the applicant confirms they are cleared.
- Research illustrations are labelled schematics ("Schematic, not data"); never India map outlines.
- British spelling; plain, precise copy with no superlatives or marketing language.
- Unresolved facts (dates, manuscript status, ACRS participation, ICON result, profile handles) are listed in `CONTENT-NOTES.md`.

## Brand Commitments

Name as on publications: Krishna Advaith Siddhartha Rangavajjula (running text: Advaith; citation: K. A. S. Rangavajjula). Binding visual direction already recorded in `CLAUDE.md` and `DESIGN.md`; not restated here.

## Evidence on Hand

Resume; DOI records for three publications (verified 5 Dec 2026); ongoing manuscripts; recommendation letters (factual source only, in `public/LOR/`); certificates (`public/certificates/`); internship documents (`public/internships/`). No photo yet. ORCID and Google Scholar profiles not yet created. Do not fabricate testimonials, metrics or results.

## Product Principles

1. Accuracy over impressiveness: omit rather than guess.
2. Published and ongoing work stay visibly distinct.
3. Readable by a time-pressed committee: findings and fit first, detail on demand.
4. Restraint: precise, plain language over self-promotion.
5. Accessible and robust on any device from 360px upwards.

## Accessibility & Inclusion

WCAG AA contrast; no axe violations in light or dark theme; no horizontal overflow from 360px; animation pausable and replaced by a still frame under `prefers-reduced-motion`.
