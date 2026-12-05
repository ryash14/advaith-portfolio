import type { DateRange, PartialDate, Publication } from "@/content/types";

const monthYear = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });

/** "2025-10" -> "Oct 2025", "2024" -> "2024", "present" -> "Present". */
export function formatDate(d: PartialDate): string {
  if (d === "present") return "Present";
  const [y, m] = d.split("-").map(Number);
  if (!m) return String(y);
  // en-GB writes "Sept"; the mono date column wants three letters throughout
  return monthYear.format(new Date(Date.UTC(y, m - 1, 1))).replace("Sept", "Sep");
}

/** Machine-readable value for <time dateTime>. */
export function isoDate(d: PartialDate): string | undefined {
  return d === "present" ? undefined : d;
}

export function formatRange({ start, end }: DateRange): string {
  if (!end || end === start) return formatDate(start);
  const s = formatDate(start);
  const e = formatDate(end);
  // "Jan 2025 – May 2025" -> "Jan – May 2025"
  const [sm, sy] = s.split(" ");
  const [em, ey] = e.split(" ");
  if (sy && ey && sy === ey) return `${sm} – ${em} ${ey}`;
  return `${s} – ${e}`;
}

export const doiUrl = (doi: string) => `https://doi.org/${doi}`;

/** Unicode subscripts/superscripts to ASCII, for plain-text contexts. */
export const plain = (s: string) =>
  s
    .replace(/\[\[(.+?)\]\]/g, "$1")
    .replace(/₂/g, "2").replace(/²/g, "^2").replace(/[“”]/g, '"').replace(/’/g, "'");

function bibKey(p: Publication): string {
  const first = p.authors[0].name.split(" ");
  const surname = p.authors[0].self ? "Rangavajjula" : first[first.length - 1];
  const word = p.title.split(/\s+/).find((w) => w.length > 3) ?? "paper";
  return `${surname}${p.year}${word}`.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function toBibtex(p: Publication): string {
  const entry = p.kind === "journal" ? "article" : "inproceedings";
  const authors = p.authors.map((a) => a.name).join(" and ");
  const [volume, rest] = (p.locator ?? "").split(",").map((s) => s.trim());
  const fields: [string, string | undefined][] = [
    ["title", `{${plain(p.title)}}`],
    ["author", authors],
    [p.kind === "journal" ? "journal" : "booktitle", p.venue],
    ["year", String(p.year)],
    ["volume", volume?.replace(/\(.*\)/, "")],
    ["number", volume?.match(/\((.*)\)/)?.[1]],
    [/–/.test(rest ?? "") ? "pages" : "article-number", rest?.replace("–", "--")],
    ["doi", p.doi],
  ];
  const body = fields
    .filter(([, v]) => v)
    .map(([k, v]) => `  ${k} = {${v}}`)
    .join(",\n");
  return `@${entry}{${bibKey(p)},\n${body}\n}`;
}
