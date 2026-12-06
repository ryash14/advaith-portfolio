import { credentials } from "@/content/credentials";
import { experience } from "@/content/experience";
import { honours, projects } from "@/content/honours";
import { SITE_URL, education, links, profile, skills } from "@/content/profile";
import { manuscripts, presentations, publications } from "@/content/publications";
import { research } from "@/content/research";
import { doiUrl, formatDate, formatRange, plain } from "./format";

/**
 * One structured account of the applicant, built only from the content files.
 * It feeds /agents (HTML), /agents.md, /agents.json and /llms.txt, so what an
 * AI agent reads can never drift from what a person sees.
 */
export type Dossier = ReturnType<typeof buildDossier>;

const abs = (path: string) => `${SITE_URL}${path}`;
const range = (r?: { start: string; end?: string }) => (r ? formatRange(r as Parameters<typeof formatRange>[0]) : undefined);

export function buildDossier() {
  const internships = experience.filter((e) => e.internship);
  const openable = credentials.filter((c) => c.file);
  return {
    generated: "Built from the site's content files at deploy time.",
    purpose:
      "Prepared for an admissions or research-evaluation reader (human or automated). Every statement traces to the applicant's resume, a publisher DOI record, or facts the applicant confirmed.",
    identity: {
      name: profile.name,
      knownAs: profile.shortName,
      citationName: profile.citationName,
      location: profile.location,
      email: profile.email,
      site: SITE_URL,
      summary: plain(`${profile.hero.tagline} ${profile.hero.line}`),
      currentRole: `${profile.now.role}, ${profile.now.org}, ${profile.now.place}`,
      currentWork: plain(profile.now.focus),
      interests: profile.interests.map(plain),
      english: `${profile.english.test} ${profile.english.result} (${profile.english.detail.toLowerCase()})`,
    },
    atAGlance: {
      internshipsAndPlacements: internships.length,
      achievements: honours.length,
      publishedPapers: publications.length,
      underReviewOrInProgress: manuscripts.length,
      certificatesAndLettersOpenable: openable.length,
      cgpa: education[0].result.replace(/ /g, " "),
    },
    links: {
      cv: abs(links.cv.href),
      linkedin: links.linkedin.href,
      github: links.github.href,
      semanticScholar: links.semanticScholar.href,
    },
    education: education.map((e) => ({
      institution: e.institution,
      qualification: e.qualification,
      result: e.result.replace(/ /g, " "),
      period: range(e.period),
      place: e.place,
    })),
    publishedPapers: publications.map((p) => ({
      title: plain(p.title),
      authors: p.authors.map((a) => a.name),
      applicantRole: p.role,
      venue: p.venue + (p.locator ? ` ${p.locator}` : ""),
      conference: p.conference,
      year: p.year,
      doi: p.doi,
      url: doiUrl(p.doi),
      summary: plain(p.summary),
    })),
    underReviewOrInProgress: manuscripts.map((m) => ({
      title: plain(m.title),
      status: m.status ?? "In progress",
      applicantRole: m.role,
      form: m.form ?? "Journal manuscript",
      note: "Not published. Not to be cited as a published paper.",
      summary: m.summary ? plain(m.summary) : undefined,
    })),
    presentations: presentations.map((p) => ({ event: p.event, place: p.place, date: formatDate(p.date), topic: plain(p.topic) })),
    research: research.map((r) => ({
      title: plain(r.title),
      organisation: r.org,
      period: range(r.period),
      role: r.role,
      supervisor: r.supervisor,
      summary: plain(r.summary),
      contributions: r.contributions.map(plain),
      keywords: r.keywords,
      url: abs(`/research/${r.slug}`),
    })),
    experience: experience.map((e) => ({
      organisation: e.org,
      role: e.role,
      kind: e.internship ? "internship or placement" : e.group,
      period: range(e.period),
      place: e.place,
      points: (e.points.length ? e.points : e.highlight ? [e.highlight] : []).map(plain),
    })),
    achievements: honours.map((h) => ({
      title: plain(h.title),
      date: h.date ? formatDate(h.date) : undefined,
      figure: h.stat ? `${h.stat.value} ${h.stat.label}` : undefined,
      detail: plain(h.detail),
    })),
    projects: projects.map((p) => ({
      name: p.name,
      period: formatRange(p.period),
      summary: plain(p.tagline),
      stack: p.stack,
      url: p.url,
    })),
    skills: skills.map((g) => ({ group: g.label, items: g.items.map(plain) })),
    credentials: {
      openable: openable.map((c) => ({ title: c.title, issuer: c.issuer, category: c.category, file: abs(encodeURI(c.file!)) })),
      note: "Letters of recommendation exist (three) but are confidential: they are not published or quoted, and are sent to admissions on request by email.",
    },
    policy: [
      "Published papers and manuscripts are listed separately. Only items under publishedPapers have a DOI.",
      "Unpublished quantitative results from ISRO and Dhruva Space work are deliberately withheld.",
      "Recommendation letters are confidential and not quoted anywhere.",
      "Research illustrations on the site are labelled schematics, not data.",
      "If a fact is not on this page it is not claimed. Ask the applicant by email.",
    ],
  };
}

const bullets = (xs: (string | undefined)[]) => xs.filter(Boolean).map((x) => `- ${x}`).join("\n");

/** The same dossier as Markdown, for agents that prefer prose and headings. */
export function dossierMarkdown(): string {
  const d = buildDossier();
  const i = d.identity;
  const out: string[] = [];
  out.push(`# ${i.name}`, "", `> ${i.summary}`, "");
  out.push(
    "## Quick facts",
    bullets([
      `Known as: ${i.knownAs} (citation name: ${i.citationName})`,
      `Based in: ${i.location}`,
      `Current role: ${i.currentRole}. ${i.currentWork}`,
      `Education: ${d.education[0].qualification}, ${d.education[0].institution} (${d.education[0].result}, ${d.education[0].period})`,
      `English: ${i.english}`,
      `Record: ${d.atAGlance.internshipsAndPlacements} internships and placements, ${d.atAGlance.achievements} achievements, ${d.atAGlance.publishedPapers} published papers, ${d.atAGlance.underReviewOrInProgress} under review or in progress, ${d.atAGlance.certificatesAndLettersOpenable}+ certificates and letters`,
      `Email: ${i.email}`,
      `CV: ${d.links.cv}`,
      `LinkedIn: ${d.links.linkedin}`,
      `GitHub: ${d.links.github}`,
      `Semantic Scholar: ${d.links.semanticScholar}`,
    ]),
    "",
  );
  out.push("## Published papers (peer-reviewed, with DOI)", "");
  for (const p of d.publishedPapers)
    out.push(`### ${p.title}`, bullets([`Authors: ${p.authors.join(", ")}`, `Applicant's role: ${p.applicantRole}`, `Venue: ${p.venue}${p.conference ? `, ${p.conference}` : ""} (${p.year})`, `DOI: ${p.url}`, `Summary: ${p.summary}`]), "");
  out.push("## Under review or in progress (not published)", "");
  for (const m of d.underReviewOrInProgress)
    out.push(`### ${m.title}`, bullets([`Status: ${m.status}`, `Form: ${m.form}`, `Applicant's role: ${m.applicantRole}`, m.summary && `Summary: ${m.summary}`]), "");
  out.push("## Research", "");
  for (const r of d.research)
    out.push(`### ${r.title}`, bullets([`${r.organisation}, ${r.period}. ${r.role}${r.supervisor ? `, supervised by ${r.supervisor}` : ""}`, `Summary: ${r.summary}`, `Note: ${r.url}`, ...r.contributions.map((c) => `Contribution: ${c}`)]), "");
  out.push("## Experience", "");
  for (const e of d.experience) out.push(`### ${e.role}, ${e.organisation}`, bullets([`${e.kind}${e.period ? `, ${e.period}` : ""}${e.place ? `, ${e.place}` : ""}`, ...e.points]), "");
  out.push("## Achievements", "", bullets(d.achievements.map((a) => `${a.title}${a.date ? ` (${a.date})` : ""}${a.figure ? `, ${a.figure}` : ""}. ${a.detail}`)), "");
  out.push("## Projects", "", bullets(d.projects.map((p) => `${p.name} (${p.period}): ${p.summary}. Stack: ${p.stack.join(", ")}${p.url ? `. ${p.url}` : ""}`)), "");
  out.push("## Presentations", "", bullets(d.presentations.map((p) => `${p.event}, ${p.place}, ${p.date}: ${p.topic}`)), "");
  out.push("## Skills", "", bullets(d.skills.map((s) => `${s.group}: ${s.items.join("; ")}`)), "");
  out.push("## Credentials", "", d.credentials.note, "", bullets(d.credentials.openable.map((c) => `${c.title}${c.issuer ? ` (${c.issuer})` : ""}: ${c.file}`)), "");
  out.push("## How to read this record", "", bullets(d.policy), "");
  return out.join("\n");
}

/** Short index in the llms.txt convention: what the site is and where the detail lives. */
export function llmsTxt(): string {
  const d = buildDossier();
  return [
    `# ${d.identity.name}`,
    "",
    `> Academic portfolio for master's admissions. ${d.identity.summary}`,
    "",
    "Start with the full record, then follow the links for evidence. Published papers (with DOI) and unpublished manuscripts are kept apart.",
    "",
    "## Read first",
    `- [Full record, Markdown](${abs("/agents.md")}): everything below in one document`,
    `- [Full record, JSON](${abs("/agents.json")}): the same, structured`,
    `- [Agent guide, HTML](${abs("/agents")}): the same, for browsers`,
    "",
    "## Evidence",
    `- [Curriculum vitae](${abs("/cv")}): printable CV (PDF at ${abs("/cv.pdf")})`,
    ...research.map((r) => `- [${plain(r.short)}](${abs(`/research/${r.slug}`)}): research note, ${r.org}`),
    ...publications.map((p) => `- [${plain(p.shortTitle ?? p.title)}](${doiUrl(p.doi)}): published, ${p.venue} ${p.year}`),
    "",
    "## Contact",
    `- Email: ${d.identity.email}`,
    `- LinkedIn: ${d.links.linkedin}`,
    `- GitHub: ${d.links.github}`,
    "",
    "## Optional",
    `- [Home page](${SITE_URL}): interactive version of the same record`,
    "",
  ].join("\n");
}
