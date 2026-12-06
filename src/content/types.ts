/** Year-month string, e.g. "2025-10". Rendered with Intl.DateTimeFormat. */
export type YearMonth = `${number}-${number}`;

/** A date that may be only a year, a year-month, or ongoing. */
export type PartialDate = YearMonth | `${number}` | "present";

export type DateRange = { start: PartialDate; end?: PartialDate };

export type Link = { label: string; href: string };

export type Author = {
  name: string;
  /** Marks Advaith in an author list. */
  self?: boolean;
};

/** Peer-reviewed, published work with a DOI. */
export type Publication = {
  id: string;
  title: string;
  /** Short homepage label; the DOI and CV retain the formal title. */
  shortTitle?: string;
  authors: Author[];
  /** Journal or proceedings name, as on the DOI record. */
  venue: string;
  /** Volume, issue, article or pages. */
  locator?: string;
  /** Conference the proceedings come from, if any. */
  conference?: string;
  year: number;
  doi: string;
  kind: "journal" | "proceedings";
  openAccess?: boolean;
  /** Plain-language role, e.g. "First author". */
  role: string;
  /** One-sentence summary in plain language. */
  summary: string;
  /** Abstract as published; paste from the publisher page. Never paraphrased or written for the site. */
  abstract?: string;
  /** Slug of a research page this paper belongs to. */
  research?: string;
  /** Public repository, only when one exists and may be shown. */
  code?: string;
  /** Preprint URL, only when one exists. */
  preprint?: string;
};

/** Work that is not yet published. Kept strictly apart from Publication. */
export type Manuscript = {
  id: string;
  title: string;
  /** Short homepage label for scanning long working titles. */
  shortTitle?: string;
  role: string;
  /** Only set when the status is known; never guessed. */
  status?: "Under review" | "In progress" | "In preparation" | "Accepted" | "Approved";
  /** What the document is when it is not a journal paper, e.g. an ATBD. */
  form?: string;
  summary?: string;
  research?: string;
};

export type Presentation = {
  id: string;
  /** Plain description of what was presented (not a paper title). */
  topic: string;
  event: string;
  place: string;
  date: PartialDate;
  detail?: string;
};

export type ResearchSection = { heading: string; paragraphs: string[] };

export type Tone = "neutral" | "ok" | "warn" | "accent";
export type Tag = { label: string; tone?: Tone };

export type Research = {
  slug: string;
  /** Which illustration the card uses. */
  visual: "co2" | "no2" | "maritime";
  /** Concise homepage result; the full outcome remains on the research page. */
  homeOutcome?: string;
  /** One sentence for the card; [[double brackets]] mark the highlighted phrase. */
  outcome: string;
  tags: Tag[];
  title: string;
  /** Short label used in lists. */
  short: string;
  org: string;
  place: string;
  period: DateRange;
  role: string;
  supervisor?: string;
  /** Academic mentor, where the work was mentored rather than supervised. */
  mentor?: string;
  summary: string;
  /** "What I did": 3–5 first-person bullets. */
  contributions: string[];
  /** One-sentence caption for the card's animated illustration (schematic, not data). */
  figure: string;
  keywords: string[];
  sections: ResearchSection[];
  /** Publication and manuscript ids. */
  outputs: string[];
  recognition?: string[];
};

export type ExperienceGroup = "research" | "industry" | "leadership";

export type Experience = {
  id: string;
  org: string;
  unit?: string;
  role: string;
  place?: string;
  /** Omitted when dates are not confirmed. */
  period?: DateRange;
  group: ExperienceGroup;
  /** Counts towards the "internships and placements" figure and its filter. */
  internship?: boolean;
  /** Short mark for the logo tile, e.g. "DS". Replace with `logo` once an official file is added. */
  mark?: string;
  /** Path under /public/logos/ to an official logo file, when one has been supplied. */
  logo?: string;
  /** Concise outcome for homepage scanning; full points remain available in the CV. */
  highlight?: string;
  points: string[];
  supervisor?: string;
  research?: string;
};

export type Education = {
  /** Short name of the stage, e.g. "Engineering (B.E.)". */
  level: string;
  institution: string;
  qualification: string;
  detail?: string;
  result: string;
  place: string;
  period: DateRange;
};

export type Honour = {
  id: string;
  title: string;
  /** Short headline figure for the recognition tiles, e.g. "Top 5". */
  stat?: { value: string; label: string };
  /** Large tile in the recognition grid. */
  featured?: boolean;
  date?: PartialDate;
  detail: string;
  /** Id of the experience entry this belongs to; the card links to it. */
  experience?: string;
};

export type Project = {
  id: string;
  name: string;
  tagline: string;
  period: DateRange;
  points: string[];
  stack: string[];
  url?: string;
  /** The problem in one plain sentence, from stated facts only. */
  problem: string;
  /** What it does now. Include a figure only if it is already published on the site. */
  outcome: string;
  /** Screenshot of the interface, only where a real one exists. */
  image?: { src: string; alt: string; note: string };
  /** Stages of the system, in order, naming only components already listed in points or stack. */
  architecture: string[];
};

export type SkillGroup = { label: string; items: string[] };

export type CredentialCategory = "letter" | "experience" | "technical" | "activity";

/**
 * A verifiable document. Letters of recommendation have no `file`: they are
 * confidential, listed only, and sent to admissions on request.
 */
export type Credential = {
  id: string;
  category: CredentialCategory;
  title: string;
  /** Issuing institution, only where the document name states it. */
  issuer?: string;
  /** Omitted unless confirmed; never inferred from the PDF. */
  date?: PartialDate;
  /** Public path under /public, e.g. "/certificates/ROBOTICS.pdf". Absent for letters. */
  file?: string;
};
