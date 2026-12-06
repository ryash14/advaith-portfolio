# Academic portfolio: Krishna Advaith Siddhartha Rangavajjula

Next.js 16 (App Router) and TypeScript, statically generated, no UI libraries.

- Edit content in `src/content/*.ts`. Every page, the CV and the structured data are generated from these files.
- Open content questions are tracked in `CONTENT-NOTES.md`.
- `npm run dev` for local development; `npm run build` for production.
- With `npm start` running: `npm run check` (screenshots and axe scan at 3 viewports, light and dark) and `npm run cv` (regenerates `public/cv.pdf` from `/cv`).
- Set `NEXT_PUBLIC_SITE_URL` to the final domain (https://advaith.live) for canonical URLs, the sitemap and social cards.
