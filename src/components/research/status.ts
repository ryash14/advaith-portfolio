import { manuscripts, publications } from "@/content/publications";
import type { Manuscript, Publication, Research } from "@/content/types";

/** Published papers and manuscripts that belong to a research note, kept apart. */
export function researchOutputs(r: Research): { published: Publication[]; manuscripts: Manuscript[] } {
  const belongs = (x: { id: string; research?: string }) => x.research === r.slug || r.outputs.includes(x.id);
  return { published: publications.filter(belongs), manuscripts: manuscripts.filter(belongs) };
}

/**
 * A one-line status derived only from content: a published paper wins, then a
 * known manuscript status, then an open-ended period. Never guessed.
 */
export function researchStatus(r: Research): { text: string; ongoing?: boolean } | null {
  const { published, manuscripts: mss } = researchOutputs(r);
  if (published.length) return { text: `Published ${Math.max(...published.map((p) => p.year))}` };
  const known = mss.find((m) => m.status && m.status !== "Approved") ?? mss.find((m) => m.status);
  if (known?.status)
    return { text: known.form ? `${known.status} ATBD` : `Manuscript ${known.status.toLowerCase()}` };
  if (r.period.end === "present") return { text: "Ongoing", ongoing: true };
  return null;
}
