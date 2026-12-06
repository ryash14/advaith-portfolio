# Content notes

Open questions about the site's content. Everything here is either shown conservatively or left out until confirmed. Edit the files in `src/content/` once an item is resolved, then delete the item.

## Verified against publisher records (5 Dec 2026)

| Paper | DOI | Notes |
|---|---|---|
| Regionally adaptive representation learning for surface-level NO₂ reconstruction (Pavan.AI) | 10.1007/s44163-026-01854-4 | First author. Published 2026, not 2025 as the resume says. The resume title is wrong. |
| SwinUNet3D global self-attention | 10.1016/j.procs.2026.06.344 | Third author. *Procedia Computer Science* 283. The site says "ICMLDE" without a year because the conference was probably the 2025 edition, published in 2026. |
| Supervised zero-shot learning for field classification of texts | 10.5120/ijca2024923974 | First author, with Anil Kumar Pulipaka (CSIR-IICT). |

## To confirm

1. **AETHER-CO₂ manuscript (Research 1):** shown as "Corresponding author" with no status. Supervisor's letter says the NRSC ATBD lists Dr. Pathakoti first and Advaith second. What is this manuscript (paper or ATBD), what is its author order, and what is its status?
2. **Regime-aware CO₂ paper (Research 2):** shown as "First author, Under review". Add the journal name if it may be disclosed.
3. **Indo-Pacific hotspots (Research 3):** shown as "Third author" (from the supervisor's letter) with no status.
4. **ACRS 2026:** Advaith's name is not in the public abstract list or programme. Confirm the form of participation (co-authored abstract, talk, poster) and the exact title.
5. **ISRS ICON Awards 2026:** no public results yet. The site now uses the "ICON" styling from the resume and supervisor's letter (previously "I-CON"); check the official styling. The site says "selected nominee"; update it if he won a distinction.
6. **NRSC ATBD and national deployment:** the CO₂ research page mentions both. Confirm both may be public.
7. **Patent in preparation:** mentioned in a letter; not on the site.
8. **Unpublished numbers:** results such as 15–30% and 28% error reductions (CO₂) and the 0.29 s NPU runtime and 56/80 dark-vessel matches (Dhruva) are left out until the work is published or the organisation clears them.
9. **Pavan.AI R² 0.76:** taken from a letter. Check that the paper reports it. The resume's "98.3% accuracy" is deliberately not used.
10. **Dates:**
    - Dhruva Space start: May 2026 (resume) or June 2026 (letter).
    - MVSR website lead: 2023 (resume) or Jan–May 2025 (old site).
    - Anantha start: Sep 2025 (resume) or Apr 2024 (old site).
    - R&D Club presidency: dates unknown.
11. **LinkedIn handle:** resume says `in/advaithsid`, old site links `in/advaithsidd`. The site uses the second; check which is right.
12. **Dead links:** anantha.live and heykrishna.in no longer resolve, so the site doesn't link them. HeyKrishna is described in the present tense ("serves 3,000+ requests a day"); change that if it is offline.
13. **Profiles to create:** ORCID and Google Scholar. Add them to `pendingProfiles` in `src/content/profile.ts`.
14. **Photo:** none yet. Optional; academic sites often skip one.
15. **IELTS:** only the overall band (8.5) is shown. Add the test date or sub-scores if you want them.
16. **Encode 2025** (second of 100+ teams) and **CSI Project Expo** (139 teams per the resume, 140 per a letter): shown as on the resume.
17. **Dr. Pathakoti's grade:** his letter's body says "Scientist-F", his stamp says "Scientist-SF". The site shows no grade; confirm before adding one.
18. **ACRS ordinal and month:** "47th" and October 2026 are on the site, but neither the resume nor the letters give them. Record where they come from (programme page, certificate) or remove them.
19. **NSDC "600+" and 2025:** the resume says only "Ranked 1st in College". The site's "of 600+ students" and the 2025 date are unsupported by the resume or letters.
20. **Serenity "SLAM", "path planning" and "Gazebo":** the sources say ROS, exploring and mapping unknown terrain, and a lunar-terrain simulation from NASA elevation data. The project entry's SLAM, path-planning and Gazebo details are plausible but unconfirmed.
21. **NO₂ research end date (2026-08):** no source gives August 2026. SIH ran July–December 2024 and the paper is 2026. Confirm or change the end date.
22. **What won COSMOCON 2025:** a letter implies the team's SIH work (Pavan.AI) won it; the resume links COSMOCON only to Mars-plantation talks with the ISRO Chairman. The site lists COSMOCON under the NO₂ research and says it led to the NRSC project. Confirm which project won.
23. **SIH centre name:** the resume's SIH entry names "Sarabhai Space Center, Ahmedabad". The ISRO centre in Ahmedabad is the Space Applications Centre. The site names no centre; check before adding one.
24. **Dhruva Space method detail:** the satellite-AI research page now describes distillation and quantisation, the INT8 fall-back diagnosis, the streaming sliding window, a bidirectional Kalman-based estimator with a probabilistic region, and a speed-and-course baseline comparison. These are qualitative (no figures), but they go beyond the resume. Confirm Dhruva is comfortable with them, and with naming the NXP eIQ Neutron SDK.
25. **Dhruva start vs ISRO end:** the resume gives May 2026 for both the end of the ISRO placement and the Dhruva start; the Dhruva letter says supervision began in June 2026 and the full-time offer came within five weeks. Confirm the exact start month (see also item 10).
26. **DRDO hackathon date:** the site says 2024, but the DRDO internship it led to started in 2023, so 2023 seems more likely. No source gives the date.
27. **Optional attributed quotations:** short quotations from the three letters, checked against the scans, are kept in a private working note outside the repo. They are not on the site. Use them only if Advaith opts in, ideally with each recommender's consent.

## Changes on 5 Dec 2026 (copy rewrite from the resume and letters)

The letters were used only as a factual source. Nothing is quoted from them, and no unpublished figure was added.

- **Schema:** `Research` gained `contributions` (first-person "What I did" bullets), `figure` (caption for the schematic illustration, ending "Schematic, not data.") and an optional `mentor`. The profile's `facts` stat grid and `affiliations` strip were removed with the design that used them.
- **Profile:** new headline, headline note and two-paragraph bio, more specific about methods and validation. "On-board AI" / "on-board inference" became "edge inference on neural-processor hardware" (no source says the models run on board a satellite). The previous role now reads "Project Student, Atmospheric Science Division", matching the research and experience entries. The bio no longer gives a count of internships ("eight" comes from a letter and is hard to reconcile with the resume).
- **Research:** new one-line outcomes, contribution bullets and figure captions. The NO₂ item now names Dr. Sandhya Banda as mentor (she is thanked as a mentor in the paper). The CO₂ validation text no longer says the ML-only and linear-interpolation comparisons are among the five baselines. "Presented the work to the Prime Minister" became "interacted with the Prime Minister", the better-supported wording. The ATBD and deployment sentence is unchanged (item 6), and R² 0.76 is kept (item 9).
- **Experience:** bullets rewritten and tightened. The ISRO role is now "Project Student, Atmospheric Science Division" (the resume's "Atmospheric Intelligence and Remote Sensing" is no longer used), and the bullet calls the CO₂ paper a manuscript under review rather than a peer-reviewed paper. The deployment line was dropped from the ISRO entry. Rugved Soft's "60%" retrieval-precision figure was removed as an unverified resume number. SIH jury moved out of the R&D Club entry (it is in Honours).
- **Honours:** "I-CON" became "ICON". SIH 2024 adds "the only finalist team from MVSR Engineering College". COSMOCON 2025 now says the jury's ISRO Associate Director invited the team to continue at ISRO, leading to the NRSC project; the Mars-plantation conversation with the ISRO Chairman was dropped to keep the detail to one sentence. The DRDO hackathon now says it led to an explainable-AI internship, matching the experience entry, instead of "a real-time LLM research project".
- **Manuscripts:** the Indo-Pacific study adds "second-highest computational contributor". Titles, roles and statuses are unchanged.
- **Projects:** HeyKrishna's tagline now describes it as a well-being chatbot over the 700 verses of the Bhagavad Gita (item 12 still applies).

## Added 6 Dec 2026 (home-page redesign)

28. **Dhruva letter author:** the vault lists "Letter of recommendation, Srujan, Dhruva Space" from the file name `Srujan DS lor.pdf`. Confirm the full name, title and that "DS" is Dhruva Space.
29. **Facts widget:** all twelve facts come from existing site content. Item 19 (NSDC "600+") and the ACRS and COSMOCON claims are deliberately not used.
30. **Experience logos:** tiles are monograms. Add official logo files to `public/logos/` and set `logo` on the entry in `src/content/experience.ts` (check each organisation permits use).
31. **Credential dates and issuers:** only issuers stated in the file names are shown; add dates in `src/content/credentials.ts`.
32. **Ask AI** answers only from the content files. Anything unconfirmed above is therefore also answerable by it, so resolve the items first.

## Added in the v5 redesign (to confirm)

- Logos (ISRO, Dhruva Space, CSIR-IICT, MVSR) in `public/logos/`: confirm they may be shown. No logos yet for DRDO, Rugved Soft, HR Footprints, Pranathi, AIM (monograms used).
- `public/projects/heykrishna.webp` is a static render of the app's UI from its repo templates (the live site is not reachable). Replace with a real screenshot if available. Anantha and Serenity have no screenshots (schematic fallback).
- The public `heykrishna` GitHub repository appears to contain a committed `.env`. Not opened; rotate any keys it holds.
- Ask AI is local retrieval over the site's own content (no LLM, no network).
- Ask AI now calls Groq through `/api/ask` (set `GROQ_API_KEY` in Vercel; see `.env.example`). Questions and the retrieved site passages are sent to Groq. Without a key, or on error, it falls back to local retrieval.
- Credential thumbnails (`public/credentials/`) are first-page renders of the PDFs already previewable on the site.
- Anantha screenshot is of the deployed app at anantha-sirius.vercel.app; its link is shown in the project drawer.

## Added 6 Dec 2026 (metrics, order, hero copy)

33. **Internship count:** the hero figure is counted from `internship: true` on experience entries. It is 8 (ISRO NRSC project placement, CSIR-IICT, DRDO, Dhruva Space, Rugved Soft, HR Footprints, Pranathi, AIM Academy). Advaith estimated 9 or 10. Send the missing ones (organisation, role, dates) and add them to `src/content/experience.ts` with `internship: true`; every count and filter updates. Check that the ISRO "Project Student" placement may be counted as one.
34. **Achievement count:** 11, counted from `src/content/honours.ts`. The R&D Club presidency was added there (its facts were already in the experience entry). Send any resume items still missing.
35. **Smart India Hackathon wording:** the site says "national top five among 80,000+ teams", from the resume. It does not say "winner". If he won a category or the grand final, send the evidence and the wording changes.
36. **Paper abstracts and images:** Crossref holds no abstracts for the three DOIs. Paste each abstract from the publisher page into `abstract` on the paper in `src/content/publications.ts` (the card then shows "Abstract" instead of "What I did"). A figure image needs the publisher's permission for reuse.
37. **Hero copy:** "I build AI solutions, and I research the atmosphere from space" and the sentence under it are in `profile.hero`; the Dhruva Space description is `profile.now.focus` (qualitative, from the experience entry, see item 24).

## Added 6 Dec 2026 (agents page, dock, papers)

38. **Paper statuses (confirmed by Advaith 6 Dec 2026):** six items: three published, three under review or in progress. Regime-aware CO₂ manuscript: under review (submission planned the same day; confirm it went in and name the journal if it may be disclosed). AETHER-CO₂: an ATBD, approved (confirm who approved it and whether the corresponding-author role is right; the NRSC letter implies Dr. Pathakoti first, Advaith second). Indo-Pacific hotspots: in progress. The metric says "6 papers and manuscripts, 3 published, 3 under review or in progress" and the ATBD is labelled "ATBD", not a journal paper.
39. **GitHub contributions:** the public graph shows 13 contributions in the last year (225 since 2023). The Grid/Skyline component is built but hidden below 50 contributions (`src/components/github/gate.ts`) because a near-empty graph weakens the application. Most work is in private or organisation repositories: in GitHub profile settings, tick "Include private contributions on my profile", then run `npm run github` and rebuild. The snapshot in `src/content/github.json` came from a third-party contributions API (the public handle was sent to it once); the site itself makes no runtime request.
40. **ACRS:** "47th" and "October 2026" were removed (no source). Add them back with a source.
41. **Agent pages:** `/agents`, `/agents.md`, `/agents.json` and `/llms.txt` are generated from the content files by `src/lib/dossier.ts`. Everything in item 32 therefore also reaches crawlers; resolve the open items above first. They contain the email address and no letter content.
42. **Certificates wording:** the vault says "20+ certificates and experience letters, and more on request" (counted from the files, rounded down to a multiple of five).
43. **ATBD author role:** the entry now says "Author" (it said "Corresponding author", which the NRSC letter does not support). Set the exact position once confirmed.
44. **Ask AI notice:** the sidebar intro already says questions and retrieved passages are sent to Groq. Keep it in step with any change of provider.

## Resolved from the documents, 6 Dec 2026

Facts below now follow the certificates and letters (read from the scans; nothing quoted).

- **Internships: 9.** The MVSR website role is an internship (resume: "Web Developer Intern (Team Lead)"), so it counts. The MVSR letter says eight, so the resume and Advaith's count are used.
- **ISRO NRSC dates:** the certificate says 17 Nov 2025 to 6 May 2026; the supervisor's letter says Oct 2025 to May 2026. The site shows the certificate dates (Nov 2025 – May 2026).
- **ATBD:** completed June 2026 under ISRO's NICES programme, approved by NRSC leadership; Advaith is **second author** (Dr. Pathakoti first). The regime-aware journal paper has Advaith first, as his letter states. Item 38's open question on the ATBD role is closed.
- **CSI Project Expo:** the supervisor's letter says 140 teams; the site now says 140 (resume says 139). Closes item 16.
- **R&D Club:** the leadership certificate gives the 2025–2026 academic year.
- **Dhruva Space:** the completion letter gives intern start 18 May 2026 (relieved 31 Jul 2026 at his request, which is consistent with the move to a full-time role); the recommender supervised him June to November 2026. Item 25 is closed in favour of May 2026 start; the full-time start date is still not documented.
- **Dhruva recommender:** Srujan Reddy Maram, formerly Vice President (Firmware, Software and DSP) at Dhruva Space, now Director at Analogics Tech India. Closes item 28.
- **ACRS:** confirmed correct by Advaith and consistent with the resume and ISRO letter ("presented at ACRS 2026 in New Delhi").
- **Still open:** MVSR website lead dates (resume 2023; the college's appreciation letter is dated 29 Sep 2025 and calls it a "temporary homepage"); the ISRO letter mentions a patent in preparation and national deployment approval (not on the site: confirm before adding).

## Ask AI deployment (6 Dec 2026)

45. **`GROQ_API_KEY` must be set in the Vercel project** (Settings, Environment Variables, Production), then redeploy: `.env` is local only, so the deployed site cannot reach the AI service and falls back to local answers. Locally the key works (answers in about 0.5 s). List and count questions (papers, work, achievements, credentials) now send every item to the model, and the offline fallback composes the complete answer itself.
46. **Assistant voice:** record voice (CV or catalogue style): subject is "Advaith", the organisation or the project, no he/his/I/my, no judgements, opinion questions declined. The rules are in the system prompt in `src/app/api/ask/route.ts`; first-person site copy is converted to third person by `record()` in `src/lib/corpus.ts`. Experience and achievement passages now carry role, organisation and dates so the model does not guess them.
