import { credentials } from "@/content/credentials";
import { experience } from "@/content/experience";
import { honours, projects } from "@/content/honours";
import { education, profile, skills } from "@/content/profile";
import { manuscripts, publications } from "@/content/publications";
import { research } from "@/content/research";
import { formatDate, formatRange, plain } from "./format";

/**
 * Everything the on-page assistant may say. It is built only from the typed
 * content files, so it can never state anything the site does not already say.
 */
export type Doc = { id: string; title: string; text: string; href: string; kind: string; short?: string; blurb?: string; image?: string };

/** Record voice: first-person site copy ("I found", "my internship") becomes third person for the assistant. */
export const record = (s: string) =>
  s
    .replace(/\bI[’']m\b/g, "Advaith is")
    .replace(/\bI[’']ve\b/g, "Advaith has")
    .replace(/\bI\b/g, "Advaith")
    .replace(/\bmy\b/gi, (m) => (m[0] === "M" ? "His" : "his"))
    .replace(/\bme\b/g, "him");
const strip = (s: string) => record(plain(s).replace(/\[\[|\]\]/g, ""));

export const corpus: Doc[] = [
  {
    id: "about",
    kind: "About",
    title: "About Advaith",
    href: "/#about",
    text: strip(
      `${profile.about.join(" ")} Currently ${profile.now.role} at ${profile.now.org}, ${profile.now.place}. Previously ${profile.previously.role} at ${profile.previously.org}. Research interests: ${profile.interests.join("; ")}.`,
    ),
  },
  {
    id: "overview",
    kind: "Overview",
    title: "The record in numbers",
    href: "/#experience",
    text: strip(
      `${experience.filter((e) => e.internship).length} internships and placements: ${experience
        .filter((e) => e.internship)
        .map((e) => e.org)
        .join("; ")}. ${honours.length} achievements. ${publications.length} published papers: ${publications
        .map((p) => p.shortTitle ?? p.title)
        .join("; ")}. ${manuscripts.length} not yet published (under review, approved ATBD, or in progress): ${manuscripts
        .map((m) => m.shortTitle ?? m.title)
        .join("; ")}. ${credentials.filter((c) => c.file).length} certificates and letters can be opened on the site. Exact names: ${[
        ...new Set(experience.map((e) => e.org)),
      ].join("; ")}.`,
    ),
  },
  ...research.map((r) => ({
    id: `research-${r.slug}`,
    kind: "Research",
    title: strip(r.title),
    href: `/research/${r.slug}`,
    short: r.short,
    blurb: strip(r.homeOutcome ?? r.outcome),
    text: strip(`${r.outcome} ${r.summary} ${r.contributions.join(" ")} Keywords: ${r.keywords.join(", ")}.`),
  })),
  ...publications.map((p) => ({
    id: `pub-${p.id}`,
    kind: "Publication",
    title: strip(p.title),
    href: `/#pub-${p.id}`,
    short: p.shortTitle ? strip(p.shortTitle) : undefined,
    text: strip(`Published in ${p.venue} (${p.year}), ${p.role}. ${p.summary}`),
  })),
  ...manuscripts.map((m) => ({
    id: `ms-${m.id}`,
    kind: "Manuscript",
    title: strip(m.title),
    href: `/#pub-${m.id}`,
    text: strip(`${m.form ? m.form + ", not a journal paper." : "Not yet published."} ${m.role}${m.status ? `, ${m.status.toLowerCase()}` : ""}. ${m.summary ?? ""}`),
  })),
  ...experience.map((e) => ({
    id: `exp-${e.id}`,
    kind: "Experience",
    title: `${e.role}, ${e.org}`,
    href: `/#experience`,
    short: e.org,
    text: strip(
      `${e.role}, ${e.org}${e.period ? `, ${formatRange(e.period)}` : ""}.${e.internship ? " Internship or placement." : ""} ${e.points.join(" ") || e.highlight || ""}`,
    ),
  })),
  ...projects.map((p) => ({
    id: `project-${p.id}`,
    kind: "Project",
    title: p.name,
    href: "/#work",
    short: p.name,
    blurb: strip(p.tagline),
    image: p.image?.src,
    text: strip(`${p.tagline}. ${p.problem} ${p.outcome} ${p.points.join(" ")} Built with ${p.stack.join(", ")}.`),
  })),
  ...honours.map((h) => ({
    id: `honour-${h.id}`,
    kind: "Honour",
    title: h.title,
    href: "/#honours",
    text: strip(`${h.date ? `${formatDate(h.date)}. ` : ""}${h.stat ? `${h.stat.value} ${h.stat.label}. ` : ""}${h.detail}`),
  })),
  ...education.map((e, i) => ({
    id: `edu-${i}`,
    kind: "Education",
    title: `${e.qualification}, ${e.institution}`,
    href: "/#honours",
    text: strip(`${e.result}. ${e.place}. ${e.detail ?? ""}`),
  })),
  ...skills.map((s) => ({
    id: `skills-${s.label}`,
    kind: "Skills",
    title: s.label,
    href: "/#about",
    text: s.items.join(", "),
  })),
  {
    id: "credentials",
    kind: "Credentials",
    title: "Credentials and letters of recommendation",
    href: "/#credentials",
    text: `${credentials.filter((c) => c.file).length} certificates and experience letters can be previewed on the page. Three letters of recommendation (from ${credentials
      .filter((c) => c.category === "letter")
      .map((c) => c.issuer)
      .join(", ")}) are confidential and sent to admissions on request by email.`,
  },
  {
    id: "contact",
    kind: "Contact",
    title: "Contact",
    href: "/#contact",
    text: `Email ${profile.email}. Based in ${profile.location}. The CV is available as a PDF.`,
  },
];

const STOP = new Set(
  "a an and are as at be but by can did do does for from has have how i in is it me my of on or so tell that the their there this to was what when where which who why with you your about more can about".split(" "),
);
const SYN: Record<string, string[]> = {
  strongest: ["first", "top", "national", "win", "won", "award", "paper", "research"],
  best: ["first", "top", "national", "won", "award"],
  award: ["prize", "first", "place", "nominee", "honour"],
  prize: ["first", "place", "won"],
  paper: ["publication", "published", "journal", "doi"],
  publish: ["publication", "journal", "doi"],
  job: ["role", "experience", "engineer", "intern"],
  work: ["experience", "role", "engineer", "project"],
  study: ["education", "degree", "cgpa", "college"],
  school: ["education", "college"],
  degree: ["education", "engineering", "cgpa"],
  email: ["contact", "write"],
  reach: ["contact", "email"],
  letter: ["recommendation", "credentials"],
  recommend: ["letter", "credentials"],
  certificate: ["credentials"],
  skill: ["methods", "python", "pytorch", "deployment"],
  tech: ["stack", "python", "pytorch"],
  edge: ["npu", "onnx", "inference", "deployment"],
  satellite: ["remote", "sensing", "earth", "observation"],
  climate: ["co2", "no2", "atmospheric"],
  ml: ["machine", "learning", "model"],
  ai: ["machine", "learning", "model"],
};

const stem = (w: string) => w.replace(/(ing|ed|es|s)$/, "");
const tokens = (s: string) =>
  s
    .toLowerCase()
    .replace(/co₂/g, "co2")
    .replace(/no₂/g, "no2")
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOP.has(w))
    .map(stem);

const indexed = corpus.map((d) => ({
  d,
  title: new Set(tokens(d.title)),
  body: tokens(d.text),
}));
const df = new Map<string, number>();
for (const { title, body } of indexed) for (const w of new Set([...title, ...body])) df.set(w, (df.get(w) ?? 0) + 1);

export type Hit = { doc: Doc; score: number };

export function search(query: string, limit = 3): Hit[] {
  const base = tokens(query);
  const expanded = new Set(base);
  for (const w of base) for (const s of SYN[w] ?? SYN[w + "s"] ?? []) expanded.add(stem(s));
  const n = corpus.length;
  const q = query.toLowerCase();
  const boost: Record<string, boolean> = {
    Research: /research|study|studies|science|satellite/.test(q),
    Publication: /paper|publish|journal|doi/.test(q),
    Experience: /work(ed)?\b|job|intern|role|employ|career/.test(q),
    Project: /project|built|build/.test(q),
    Honour: /award|prize|won|honou?r|achiev/.test(q),
  };
  const hits = indexed.map(({ d, title, body }) => {
    let score = boost[d.kind] ? 2.5 : 0;
    for (const w of expanded) {
      const weight = Math.log(1 + n / (df.get(w) ?? n)) * (base.includes(w) ? 1 : 0.5);
      if (title.has(w)) score += 3 * weight;
      const tf = body.filter((b) => b === w).length;
      if (tf) score += Math.min(tf, 3) * weight;
    }
    return { doc: d, score: score > (boost[d.kind] ? 2.5 : 0) ? score : 0 };
  });
  return hits
    .filter((h) => h.score > 0.5)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

/** First one or two sentences of a passage, for a short quotation. */
export function lead(text: string, max = 260): string {
  const parts = text.match(/[^.!?]+[.!?]+/g) ?? [text];
  let out = "";
  for (const p of parts) {
    if ((out + p).length > max && out) break;
    out += p;
  }
  return out.trim();
}

/** Questions the assistant can suggest; the panel cycles through them and skips ones already asked. */
export const questionPool = [
  "What is your strongest research?",
  "Where have you worked?",
  "What have you published?",
  "How can I reach you?",
  "How does AETHER-CO₂ work?",
  "What did you do at ISRO?",
  "What are you building at Dhruva Space?",
  "Which methods do you use for NO₂?",
  "What is Anantha?",
  "Tell me about HeyKrishna",
  "What is Serenity?",
  "How do you track vessels from satellites?",
  "What awards have you won?",
  "Which skills do you use most?",
  "What did you study?",
  "What are you working on next?",
];

export function pickQuestions(asked: string[], n: number, offset = 0): string[] {
  const done = new Set(asked.map((q) => q.toLowerCase()));
  const left = questionPool.filter((q) => !done.has(q.toLowerCase()));
  const pool = left.length >= n ? left : questionPool;
  return Array.from({ length: n }, (_, i) => pool[(offset + i) % pool.length]);
}

export const suggestions = [
  "What is your strongest research?",
  "Where have you worked?",
  "What have you published?",
  "How can I reach you?",
];


const sentences = (t: string) => t.match(/[^.!?]+[.!?]+(\s|$)/g)?.map((x) => x.trim()) ?? [t];

/** The one or two sentences of a passage that best match the question. */
export function relevant(query: string, text: string, n = 2): string {
  const q = new Set(tokens(query));
  for (const w of [...q]) for (const s of SYN[w] ?? []) q.add(stem(s));
  const parts = sentences(text);
  const scored = parts.map((p, i) => ({ p, i, s: tokens(p).filter((w) => q.has(w)).length }));
  const best = scored.filter((x) => x.s > 0).sort((a, b) => b.s - a.s || a.i - b.i).slice(0, n);
  if (best.length === 0) return lead(text);
  return best.sort((a, b) => a.i - b.i).map((x) => x.p).join(" ");
}

/* ------------------------------------------------------------------
   List and count questions ("what have you published?", "where have you
   worked?") need every item, not the five best passages.
   ------------------------------------------------------------------ */
type Intent = "papers" | "work" | "honours" | "credentials";

export function intentOf(query: string): Intent | null {
  const q = query.toLowerCase();
  if (/(publish|paper|journal|manuscript|publication|doi)/.test(q) && !/(how does|what is|tell me about)/.test(q)) return "papers";
  if (/(where|which companies|what internships|how many internships|internship|experience|worked|work history|employ)/.test(q) && !/(how does|what is)/.test(q)) return "work";
  if (/(award|prize|won\b|achiev|honou?r|hackathon|recogni)/.test(q)) return "honours";
  if (/(certificat|credential|letters? of|recommendation)/.test(q)) return "credentials";
  return null;
}

const kinds: Record<Intent, string[]> = {
  papers: ["Publication", "Manuscript"],
  work: ["Experience"],
  honours: ["Honour"],
  credentials: ["Credentials"],
};

/** Every passage of the kind the question asks for, plus the overview, in a sensible order. */
export function intentDocs(query: string): Doc[] | null {
  const i = intentOf(query);
  if (!i) return null;
  const docs = corpus.filter((d) => kinds[i].includes(d.kind));
  return [corpus.find((d) => d.id === "overview")!, ...docs];
}

const short = (d: { shortTitle?: string; title: string }) => strip(d.shortTitle ?? d.title);

/** A direct, complete answer composed from the content files (used when the AI service is unavailable). */
export function listAnswer(query: string): string | null {
  const i = intentOf(query);
  if (i === "papers") {
    const pubs = publications.map((p) => `${short(p)} (${p.venue}, ${p.year}; ${p.role.toLowerCase()})`).join("; ");
    const ms = manuscripts.map((m) => `${short(m)} (${m.form ? "ATBD, " : ""}${(m.status ?? "in progress").toLowerCase()})`).join("; ");
    return `${publications.length} papers are published: ${pubs}. ${manuscripts.length} more are not yet published: ${ms}.`;
  }
  if (i === "work") {
    const interns = experience.filter((e) => e.internship);
    const rest = experience.filter((e) => !e.internship);
    return `${interns.length} internships and placements: ${interns.map((e) => `${e.org} (${e.role})`).join("; ")}. Leadership roles: ${rest.map((e) => `${e.org} (${e.role})`).join("; ")}.`;
  }
  if (i === "honours") {
    const top = honours.slice(0, 6).map((h) => strip(h.title)).join("; ");
    return `${honours.length} achievements are listed, including ${top}, and ${honours.length - 6} more under Achievements.`;
  }
  if (i === "credentials") {
    return `${credentials.filter((c) => c.file).length} certificates and experience letters can be previewed on the page. Three letters of recommendation are confidential and sent to admissions on request by email.`;
  }
  return null;
}

/** Questions that ask for a verdict. The site records facts, so these get the facts and no assessment. */
export function opinionAnswer(query: string): string | null {
  const q = query.toLowerCase();
  const verdict = /\b(good|great|best|strong|smart|talented|capable|suitable|qualified|worth|impressive|better)\b|should (we|i) (admit|hire|accept|select)|rate (him|advaith)|how does .* compare|compare (him|advaith)/.test(q);
  const aboutHim = /\b(he|him|his|advaith|candidate|applicant|student)\b/.test(q);
  if (!verdict || !aboutHim) return null;
  const interns = experience.filter((e) => e.internship).length;
  return `This site records facts rather than assessments, so it does not rate or compare. The record: ${interns} internships and placements, ${publications.length} published papers with ${manuscripts.length} more under review or in progress, and ${honours.length} achievements. Recommendation letters from the supervisors are available on request by email.`;
}

export type Reply = {
  text: string;
  hits: Hit[];
  followups: string[];
};

export function respond(query: string, asked: string[] = []): Reply {
  const direct = opinionAnswer(query) ?? listAnswer(query);
  if (direct) {
    const docs = (intentDocs(query) ?? []).filter((d) => d.id !== "overview").slice(0, 3);
    const done = new Set(asked.map((q) => q.toLowerCase()));
    const topical = docs.map((d) => `Tell me about ${d.short ?? d.title}`).filter((q) => !done.has(q.toLowerCase()));
    return {
      text: direct,
      hits: docs.map((doc) => ({ doc, score: 1 })),
      followups: [...topical, ...pickQuestions([...asked, query, ...topical], 3, 1)].slice(0, 3),
    };
  }
  const hits = search(query, 3);
  if (hits.length === 0) {
    return {
      text: "I can’t find that on this site. Try the research, publications, experience, projects or credentials, or write by email.",
      hits: [],
      followups: pickQuestions([...asked, query], 3),
    };
  }
  const top = hits[0].doc;
  const text = relevant(query, top.text);
  const name = top.short ?? top.title;
  const more = hits.slice(1).map((h) => h.doc.short ?? h.doc.title);
  const followups: string[] = [];
  if (top.kind === "Research") followups.push(`What did you contribute to ${name}?`, `Which methods does ${name} use?`);
  else if (top.kind === "Project") followups.push(`What problem does ${name} solve?`, `What is ${name} built with?`);
  else if (top.kind === "Experience") followups.push(`What did you build at ${name}?`);
  else if (top.kind === "Publication") followups.push("What else have you published?");
  for (const m of more) followups.push(`Tell me about ${m}`);
  const done = new Set(asked.map((q) => q.toLowerCase()));
  const topical = [...new Set(followups)].filter((q) => !done.has(q.toLowerCase()));
  // Stay on the subject first, then offer something new from the pool.
  const fresh = pickQuestions([...asked, query, ...topical], 3, hits.length);
  return { text, hits, followups: [...topical, ...fresh].slice(0, 3) };
}
