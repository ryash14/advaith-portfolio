# Design spec (v5): "Quiet product page, research inside"

Reference: ktz.dk (neutral palette, icon nav with an AI entry, tinted stages holding product windows, a "roll again" facts widget). The reader is an admissions committee. The page should scan in seconds and reward a second look.

Scope: the home page is final for review. Inner pages (`/research/[slug]`, `/cv`, 404) inherit the new tokens and fonts but not yet the new layouts.

## Principles
1. **Stages, not walls of text.** Each section is a tinted stage (`--paper-2`, 20–24px radius) holding a window, a master-detail panel or a card. Text sits under or beside the stage.
2. **Every section has its own grammar** (below). No layout is reused.
3. **Honest visuals.** Windows hold either live schematics ("Schematic, not data") or architecture ladders drawn from stated components. No invented screenshots, metrics or logos.
4. **Neutral colour, one accent.** Accent blue marks the name highlight, research badges and links. No gradients, glow or blobs.
5. **Ask and roll.** An on-page assistant and a facts widget add play without a backend.

## Tokens (`src/app/globals.css`)
| Token | Light | Dark |
| --- | --- | --- |
| paper | #fafafa | #0e0e0e |
| paper-2 (stages) | #f0f0f0 | #1a1a1a |
| ink / ink-2 / ink-3 | #141414 / #4a4a4a / #6b6b6b | #f2f2f2 / #b8b8b8 / #979797 |
| rule / rule-strong | #e6e6e6 / #d2d2d2 | #242424 / #353535 |
| accent | #1d4ed8 | #8ab0ff |
| plate (windows) | #161616 | #080808 |

Type: Geist (UI and text) and Geist Mono (data, node labels), via `next/font`; the CSS variable is still `--font-serif` so inner pages inherit it. Labels are 11px uppercase with 0.08em tracking.

## Primitives
- **Badge / chip:** 1px border, 3px radius; badges uppercase; tones `ok`, `warn`, `accent`.
- **Button:** 44px, 12px radius; primary is ink on paper, secondary is `paper-2`.
- **Window:** dark plate, 12px radius, three-dot chrome with a title and "Schematic, not data".
- **Dialogs:** native `<dialog>` for the preview, drawer and Ask panel: focus trap, Esc, focus returns.
- **Icons:** `src/components/Icon.tsx`, 16px grid, 1.5 stroke.

## Home page
1. **Nav:** monogram, divider, icon links with scroll-spy (Work, Publications, Experience, About, Credentials), Ask AI, theme switch. Icons only below 768px.
2. **Hero:** greeting with the name highlighted, one plain sentence, Contact / Surprise me / CV, then a stage with the live CO₂ schematic in a window.
3. **Selected work:** 12-column grid with 7/5, 5/7, 7/5 rows. Research tiles hold the live schematics and link to the note; project tiles hold an architecture ladder and open a drawer.
4. **Publications:** proceedings index with badges, authors with self in bold, one-line summary, Paper / Preprint / Code / BibTeX actions. Manuscripts are a separate group.
5. **Experience:** master-detail on a stage. Logo tiles on the left (monograms until official files are added to `public/logos/` and named in `logo`), detail panel on the right.
6. **Achievements:** unchanged ledger, restyled by tokens (to be redesigned).
7. **About:** bio, interests, skills, and the facts roller ("n of 12 found", Roll again; Surprise me in the hero triggers it). Facts come only from content already on the site.
8. **Credentials:** tabs (All, Letters, Experience, Technical, Activities), preview dialog for PDFs; letters are listed only, with "Request letter".
9. **Contact:** one stage with the address, copy and profile links.

## Ask AI
`src/lib/corpus.ts` builds a corpus from the content files and scores passages in the browser. Answers quote the site and link to the source; with no match it says so. It is not a language model and never invents.

## Motion
150ms hover, 200–220ms dialogs, 420ms fact swap, one 600ms hero entrance. Nothing loops in page chrome; schematics run only on screen and respect reduced motion.

## Quality floor
No axe violations in either theme, no horizontal overflow from 360px, WCAG AA, visible focus, keyboard operable tabs and dialogs.

## v5 additions

- Ask AI is a docked right sidebar (25rem, clip-path reveal, page padding shifts at ≥64rem, full-screen below). It is rendered in the layout, not inside the nav, because the nav's backdrop-filter would become the containing block of a fixed child.
- Contact is a floating dock pill with a popover (copy email, LinkedIn, GitHub); the home Contact section was removed.
- Research pages use a single-column article template; inner-page nav shows logo, Back and Ask AI only.
- Experience uses organisation logos with monogram fallback; the hero, About and Honours use bento cards (SpotlightCard); TargetCursor is applied to `.cursor-target` elements only on fine pointers.

## v6 additions (record first)

- **Order:** Hero, Experience, Achievements, Work, Publications, About, Credentials. Experience and Achievements come first because admissions readers look for the record before the research detail. Nav follows the same order.
- **Hero:** builder-and-researcher line first, current work second. The stage holds a hairline **metrics ledger** (internships and placements, achievements, papers, CGPA, IELTS) above a "Currently" card. All figures are counted from the content files; linked figures jump to the evidence (internships open Experience filtered; achievements and papers scroll to their sections). IELTS has nothing further to show, so it is not a link. This is a ledger of cells with mono numerals, not stat tiles.
- **Experience:** filter adds "Internships"; filter and selected role live in the URL (`?exp=internships&role=drdo`, `src/lib/expStore.ts`). Achievement cards with an `experience` id link to their role.
- **Papers:** a closed `<details>` per paper shows the published `abstract` when set, otherwise "What I did" from the linked research note.

## v7 additions

- **Mobile (below 48rem):** section navigation is a bottom dock (`MobileDock`), after the React Bits Dock: soft pill, pressed item lifts and shows its name, current section filled, Contact as the last item. The top bar keeps logo, Ask and theme. The floating Contact pill is hidden on phones; its panel opens above the dock.
- **Ask input:** a short accent arc travels the input's border (conic-gradient mask, `@property --beam`); faster while focused; static under reduced motion.
- **Experience:** Panel / Timeline view toggle next to the filter. Timeline is a vertical rail with one dot per role and a details card.
- **Work:** projects without a screenshot show an interactive flow (`ui/interactive-workflow-blueprint.tsx`, `@xyflow/react` 12, loaded on demand) built from the project's own `architecture`; nodes can be dragged, wiring is read-only.
- **Open-source activity:** Grid / Skyline contribution graph from a committed snapshot; shown only above the threshold in `gate.ts`.
- **404:** lost-signal page with a satellite on an orbit, working routes back, Ask button.
- **Agents:** `/agents` (HTML), `/agents.md`, `/agents.json`, `/llms.txt`, linked from the footer, `<link rel=alternate>` and robots. All generated from content by `src/lib/dossier.ts`.

## v8 additions

- **Education** is its own section (ledger of three stages, result first), after Achievements; not in the nav, linked from the hero CGPA figure.
- **Experience:** timeline is the default below 48rem; wider screens open on the panel; a chosen view is kept. Timeline entries show the result of each role without opening anything; "All details" opens the rest.
- **Work:** selector is a numbered list beside the stage (sticky), and a labelled swipe row above the stage on phones; every description ends with a "Next" button.
- **Metrics ledger (v9):** each figure carries a small drawing from its own data: one tick per internship (accent research, ink industry, grey leadership), per achievement, and per paper (filled published, outlined under review or in progress); a fill bar for CGPA (out of 10) and nine segments for the IELTS band. Drawn once on load, no looping; linked cells show an accent rule and arrow on hover.
- **Work (v9):** shorter stage (17 to 25rem) so title and facts sit in the first screen; a facts row under each description (research: role, where, when; projects: problem, what it does, when); flow nodes larger. Metrics drawings share one slot height so labels align.
- **Ask voice (v9):** the assistant answers in record voice (facts, no pronouns, no opinions), never as Advaith.
