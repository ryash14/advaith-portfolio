# Design spec (v2)

Goal: a premium, interactive, minimal personal site that makes an admissions committee think "this person already does research" within 10 seconds, and rewards anyone who scrolls.

Reference: saatvik.space. **We borrow a few widgets and ideas, not its template.**

Borrowed:
- floating rounded navbar with icon buttons and a theme switch
- highlighted phrase in key sentences
- tag pills on work
- bento tiles
- live local clock

Our own:
- **Layout:** research-first, with an academic CV structure underneath. The opening section has the full name, positioning line, bio, calls to action, and a column of "now" widgets.
- **Featured research:** each project is presented like a paper, with a live interactive illustration.
- **Publications:** formatted the way academics expect, with filters and BibTeX.
- **Experience:** a timeline with expandable details.
- **Typography:** one modern sans throughout.

## Identity

- **Subject:** Earth observation. The visual language comes from satellite data: colour-mapped fields, scan swaths, coarse pixels resolving into fine ones, orbits, ocean SAR.
- **Page chrome:** neutral and quiet. Each research card carries its own colour world, so the visuals do the talking.
- **No India map outlines anywhere.** Border depictions are legally sensitive in India; illustrations are abstract fields.

## Tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| bg | #FAFAF8 | #0D0E10 | page |
| surface | #FFFFFF | #15171A | cards, nav |
| surface-2 | #F3F3F0 | #1C1F23 | pills, inputs, hover |
| line | #E8E7E3 | #25282D | 1px borders |
| text | #17181A | #EDEDEB | primary |
| text-2 | #64656A | #A2A4AA | secondary |
| text-3 | #8E8F93 | #797B81 | tertiary (≥ 18px only, or decorative) |
| accent | #2450D3 | #82A0FF | links, highlights, focus |
| accent-wash | #EAEFFD | #1A2547 | highlight phrase background |
| ok | #1D7A4B | #63D39C | "Published" pill |
| warn | #8F5500 | #F0B35A | "Under review" pill |

Radius: 10–14px on small elements, 22px on cards, 999px on pills. Shadows: none at rest, with one soft shadow on the floating nav.

## Type

- Instrument Sans, variable, for everything; tabular numbers for dates.
- Scale: 13 / 15 / 17 (body) / 20 / 28 / 40 / 56px.
- Hero sentence: 40–56px, weight 500, tracking −0.02em, line height 1.12.
- Sentence case everywhere; no all-caps labels.

## Layout

- Content width 1040px; reading text max 640px. Gutters 20px on mobile, 32px on tablet, 40px on desktop.
- Sections separated by whitespace (120px desktop, 80px mobile); no rules between sections.
- Section title: 15px, weight 500, in text-2, followed by a one-line headline. This replaces large CV-style headings.

## Page structure (home)

1. **Nav:** a floating rounded bar, sticky, with no logo or wordmark. Left: Research, Publications, Experience and About, with a sliding pill under the active section. Right: icon buttons for CV, LinkedIn and GitHub, then the theme switch. On mobile, only the menu button, the CV icon and the theme switch remain; the links open in a sheet.
2. **Opening section** (two columns from 60rem, stacked below):
   - left: status pill "Applying to master's programmes", the full name as the h1, the sentence "I build [machine learning for Earth observation], recovering what satellites cannot measure directly." with the phrase highlighted, a one-line note, calls to action (Download CV, Email me) and profile icons
   - right: a "Now" card (current role, a live Hyderabad clock, the previous role) above a 2×2 facts grid: 3 peer-reviewed papers, CGPA 9.12, IELTS 8.5, top 5 at SIH
   - below: a "Research with" row of ISRO, Dhruva Space, DRDO and CSIR-IICT
3. **Selected research:** three large cards. Each has an interactive illustration (on top on mobile, beside the text from 52rem, alternating sides), then the organisation, pills for role and status, and a one-sentence outcome with a highlighted phrase. Each links to its research page.
   - **CO₂:** a sky that cycles from night to day; one satellite pass samples the field, and 24 hourly cells light up outward from it.
   - **NO₂:** a coarse pixel grid; a lens that follows the cursor (or drifts on its own) shows the same field at fine resolution.
   - **Satellite AI:** dark ocean with vessels, a satellite swath, detection boxes, AIS tracks with Kalman uncertainty ellipses, and dark vessels flagged.
4. **Publications:** filter chips with counts (All, Peer-reviewed, In progress, First author). Each row shows year, title, authors, venue, status pill, and actions: DOI, copy BibTeX, research page.
5. **Experience:** a list inside one card. Each row shows organisation, role and dates, and expands to its details on click (accordion). An "All / Research / Industry / Leadership" segmented control filters the list. The ISRO row starts open.
6. **Recognition:** a bento grid. Large tiles for I-CON 2026, ACRS 2026 and SIH 2024 (top 5 of 80,000+ teams); small tiles for the rest.
7. **About:** a short narrative paragraph, an education grid (MVSR, Sri Chaitanya, Gautami, IELTS), skills as pill groups, and projects as small bento cards.
8. **Contact and footer:** a dotted globe (cobe) centred on Hyderabad that can be dragged, a live Hyderabad clock, an email copy button, and links. A small footer line.

## Motion

- Opening section: one staggered fade on load (sentence, note, row).
- Research visuals animate only while on screen, and show a static frame under `prefers-reduced-motion`.
- Hover: cards lift 2px and their borders darken; illustrations respond to the cursor.
- Accordion and filter changes animate height and opacity in 200–250ms.
- Nothing loops in the page chrome.

## Rules carried over

- All facts come from `src/content/`; CONTENT-NOTES.md tracks open questions.
- Published work is never shown as unpublished, and vice versa.
- WCAG AA contrast in both themes, visible focus, everything keyboard-operable, no horizontal scroll from 360px wide upwards.
