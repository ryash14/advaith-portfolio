import type { Honour } from "@/content/types";

const year = (h: Honour) => (h.date ? Number(h.date.slice(0, 4)) : -Infinity);

/**
 * Honours for display: newest year first, undated last. Within a year the
 * content order (significance) is kept, since only the year is shown.
 */
export function byYear(list: readonly Honour[]): Honour[] {
  return list
    .map((h, i) => ({ h, i }))
    .sort((a, b) => year(b.h) - year(a.h) || a.i - b.i)
    .map(({ h }) => h);
}

/** Honours grouped by year, newest first; undated honours form the last group (year null). */
export function groupByYear(list: readonly Honour[]): { year: number | null; items: Honour[] }[] {
  const groups: { year: number | null; items: Honour[] }[] = [];
  for (const h of byYear(list)) {
    const y = h.date ? year(h) : null;
    const last = groups.at(-1);
    if (last && last.year === y) last.items.push(h);
    else groups.push({ year: y, items: [h] });
  }
  return groups;
}

const ORDINALS: Record<string, string> = { "1st": "First", "2nd": "Second", "3rd": "Third" };
const NUMBERS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/**
 * The stat as a phrase for running text: { "1st", "of 139 teams" } -> "First of 139 teams",
 * { "Top 5", "of 80,000+ teams" } -> "Top five of 80,000+ teams".
 * Returns null when the detail sentence already states it, so each fact is said once.
 */
export function statPhrase(h: Honour): string | null {
  if (!h.stat) return null;
  const { value, label } = h.stat;
  const word = ORDINALS[value];
  const figure = (label.match(/\d[\d,]*/) ?? (word ? null : value.match(/\d[\d,]*/)))?.[0].replace(/,/g, "");
  const detail = h.detail.replace(/,/g, "").toLowerCase();
  if (figure ? detail.includes(figure) : word && detail.includes(word.toLowerCase())) return null;
  const v = word ?? value.replace(/^Top (\d+)$/, (_, n: string) => `Top ${NUMBERS[Number(n)] ?? n}`);
  return `${v} ${label}`;
}
