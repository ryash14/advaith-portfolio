# Design spec (v3): "Technical report, typeset by hand"

The reader is evaluating research, engineering and leadership at a glance. The site should feel like **a precise technical portfolio**, with strong section hierarchy, concise evidence, figures with real captions, correct chemical subscripts, and a few quiet interactions.

v1 and v2 were rejected as generic and "AI-generated". v2 failed because it used stock template parts: rounded cards, pills, highlight marks, stat tiles, a status pill, bento tiles, a floating pill nav and a globe. **None of those come back.**

## Principles

1. **Structure is space first, hairlines second.** No cards, no shadows, no gradients, no glass. Rows are separated by 1px `--rule` lines or by space.
2. **Metadata is typeset, not decorated.** Dates, venues and statuses go in the margin column as small caps or mono. There are no pills or badges anywhere.
3. **Few sizes; hierarchy comes from weight, colour, small caps and space.**
4. **One accent, used rarely.** A restrained blue-teal marks state (active nav, focus, a copied check, a figure's highlight), never links or fills. At most about three uses per viewport.
5. **Motion is fast, ease-out and mostly absent.** Nothing staggers, there are no scroll reveals, and nothing loops in the page chrome. Figures animate only on screen and can be paused.
6. **Every fact is said once.** No repeated CGPA, social icon rows or clocks.

## Type

- **Source Serif 4 Variable**, self-hosted (`src/app/fonts.ts`, subset in `src/app/fonts/`), for everything textual. It has true small caps, old-style figures and the ₂ glyph; the Google build lacks all three.
- **IBM Plex Mono** for data only: dates in the margin, coordinates, DOIs, times and counts.

| Role                                 | Class / token             | Size / line height                                  | Notes                                           |
| ------------------------------------ | ------------------------- | --------------------------------------------------- | ----------------------------------------------- |
| Display (name, page titles)          | `.display`                | 34–48px / 1.06, −0.022em                            | weight 400, balanced                            |
| Lede (key sentences, section intros) | `.lede`, `.section-intro` | 21–24px / 1.38                                      |                                                 |
| Item title                           | `.h3`                     | 19px / 1.38, weight 560                             | paper titles, roles, research titles on home    |
| Body                                 | body                      | 17–18px / 1.58                                      | `onum pnum`; measure `--measure` (34em)         |
| Small                                | `.small`                  | 15px / 1.47                                         | authors, descriptions, bullets                  |
| Label                                | `.label`                  | 13px all-small-caps, +0.07em, weight 500, `--ink-3` | section labels, venues, statuses, margin labels |
| Meta                                 | `.meta`                   | 12.5px Plex Mono, tabular                           | dates, DOIs, coordinates                        |
| Caption                              | `.caption`                | 14px italic, `--ink-3`                              | figure captions: "Fig. 2. …"                    |

`[[phrase]]` in content renders as a quiet italic `<em>` via `<Rich>`. Unicode ₂/² render as `<sub>/<sup>`.

## Colour (`src/app/globals.css`)

| Token              | Light             | Dark              | Use                                |
| ------------------ | ----------------- | ----------------- | ---------------------------------- |
| paper              | #F5F7F8           | #11171B           | page                               |
| paper-2            | #EDF1F3           | #1A2228           | hover tints only                   |
| ink                | #20272D           | #E8EEF1           | text                               |
| ink-2              | #46535D           | #B3C0C8           | secondary text                     |
| ink-3              | #65737D           | #9AA8B1           | metadata (passes AA)               |
| rule / rule-strong | #DCE3E7 / #C4CFD5 | #28343B / #3A4851 | hairlines; underline at rest       |
| accent             | #255F73           | #7DB8C6           | state, focus, highlight in figures |
| plate / plate-ink  | #182126 / #E8EEF1 | #0B1013 / #E8EEF1 | figure plates                      |

Cool neutrals only. Pure black and white are never used.

## Grid

`.page` sets the 1120px max width and the side padding. `.grid` has three named columns:

```
[margin 216px] gap 48 [main 624px] gap 48 [aside: rest]
```

- **Children:** `.g-margin` (dates, labels), `.g-main` (text), `.g-wide` (main + aside: figures, wide lists), `.g-full`.
- **640–1023px:** the margin column is 152px and the gap 32px.
- **Below 640px:** one column. Margin content sits above the main content as a small-caps or mono line.

Rows are `display: grid` with `align-items: baseline`, so the margin date aligns with the first line of the title.

Vertical rhythm:

- 64px between sections (48px on mobile)
- 48px after a section head
- 24–32px between list items
- 8px between an item's lines

## Components

- **Section head** (`<SectionHead num id title intro?>`): a readable serif title with a quiet mono numeral. With no intro, a hairline fading to the right fills the row; with an intro, a one-sentence lede sits in the main column.
- **Links:**
  - prose and inline links use `.link`: ink colour, a 1px underline in `--rule-strong` that turns to ink on hover
  - `.ext` adds a trailing ↗ for files and external sites
- **Text actions** (`.action`): small-caps controls such as Copy BibTeX, Copy email, Pause and filters. `<CopyButton>` crossfades the label with a 2px blur and draws an accent check, announces the change through `role="status"`, and shows no toast.
- **Figure** (`<Figure num caption ratio animated>`): a dark plate (2px radius, inset hairline) with the caption set as "**Fig. n.** text", and a Pause/Play control that pauses the canvas through `PlaybackContext`.
  - Plates are 16:7 on wide screens and 4:3 on phones.
  - Overlays inside plates use 11px Plex Mono in plate-ink at about 70% opacity, with no chips or blurred pills.
- **Nav:** a full-width sticky bar on paper at 88% with blur.
  - A hairline appears once the page has scrolled.
  - The running name ("Advaith Rangavajjula", small caps) fades in only after the large name has scrolled away on the home page.
  - Links: Research, Publications, Experience, Contact and CV ↗. The active section shows a 4px accent square before its label.
  - Theme switch: a half-filled disc that rotates.
  - Mobile: a "Menu" text button opens a sheet of large, numbered serif links.
- **Footer:** one quiet line under a hairline: © in the margin; the name, the "last updated" date (build date) and a short colophon. No links: they live in the opening and Contact.

## Home page

1. **Opening** (`Hero`):

- a broad statement of curiosity, AI, physics and building useful technology; keep detailed research claims in Selected work
- full name, CV (PDF), email with Copy, Semantic Scholar, GitHub and LinkedIn
- below: three compact facts (Current role / Degree and result / English score); location and local time appear once in Contact

2. **1 Selected work:** three concise entries.

- margin: index ("1.1"), organisation and dates
- main: title, a short outcome, and a research-note link
- one lead `<Figure>` on the homepage; each research note retains its own full illustration and detail

3. **2 Publications:**
   - controls: text filter tabs (All / Peer-reviewed / In progress / First author) with a sliding accent underline, a count in mono ("3 of 6"), and the state in the URL hash or query
   - groups: "Peer-reviewed" then "Manuscripts", each with a small-caps sub-label and a mono count
   - homepage rows use concise display titles, with year and author role in the margin and venue beneath; the DOI and CV retain the formal title and full citation
   - deep link: `#pub-<id>`, with a brief accent wash on arrival
   - presentations follow as a short list
4. **3 Experience:** a compact ledger, always visible, in groups (Research, Industry, Leadership and early work) with small-caps sub-labels.
   - margin: dates in mono ("2025 — 26"), place in small caps

- main: organisation and role, followed by one concise achievement; full bullets remain in the CV
- no accordion, initials badges or tabs

5. **4 Achievements:** grouped by year, newest first, with concise outcomes and verifiable results.
6. **5 Projects and skills:** two groups with the same margin sub-label grammar as Experience; project rows (name, one line, stack in mono, link); skills as a definition list (label in the margin, comma-separated values).
7. **6 Contact:**
   - main: one large serif sentence with the email address as a link, Copy, CV and profiles
   - margin: place and time
   - no globe

## Research page (`/research/[slug]`)

An article in the Tufte/Distill manner:

- **Header:** back link, title (display), summary (lede), and a margin fact list (organisation, period, role, supervisor or mentor)
- **Figure:** the same numbered figure, at wide width
- **Body:**
  - margin: a sticky "On this page" index with the active section marked and a thin progress rail
  - main: prose sections
- **After the body:**
  - "What I did": the contributions list
  - Outputs: publication rows reusing the home row component
  - Recognition
  - Methods: comma-separated, not pills
  - Next research note

## Figures (`src/components/visuals/`)

Three canvas schematics, labelled "Schematic, not data". They share one visual system on dark plates:

- **CO₂:** a day–night cycle; a satellite pass samples the field; 24 hourly estimates fill outward from the overpass hour
- **NO₂:** coarse pixels; a lens that follows the pointer or drifts shows the field at about 1 km
- **Maritime:** a SAR-like sea; a swath sweeps; detections, AIS tracks with uncertainty ellipses, and vessels without AIS flagged in accent

Rules:

- palettes are restrained (warm greys, one sequential ramp per figure, accent for the key event)
- overlays are 11px mono text with no chips
- clear the canvas every frame
- never clip on phones
- respect reduced motion and the Pause control
- no India outlines

## Motion

| Kind                      | Duration                          | Easing                          |
| ------------------------- | --------------------------------- | ------------------------------- |
| Hover colour or underline | 150ms                             | `--ease-out` (0.23, 1, 0.32, 1) |
| Copy crossfade            | 150ms, 2px blur                   | ease-out                        |
| Filter underline slide    | 250ms                             | ease-out                        |
| Theme switch              | 220ms crossfade (View Transition) |                                 |
| Opening section           | one 700ms fade                    | ease-out                        |

Never use ease-in, never animate from `scale(0)`, keep everything interruptible, and set everything to about 0ms under reduced motion.

## Quality floor

- no axe violations in either theme (`npm run check`)
- no horizontal overflow from 360px up
- WCAG AA contrast; visible focus everywhere; keyboard-operable
- correct typography:
  - CO₂ with a real subscript
  - en dashes for ranges, × for dimensions
  - curly quotes, and no-break spaces before units
- a print stylesheet on `/cv`; a clean one-page-feel print for home is a nice-to-have
