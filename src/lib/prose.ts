/**
 * Joins list items into one run of prose: "A; b; c". Items after the first
 * start lower-case unless they begin with an acronym or a proper capital pair.
 */
export function joinPhrases(items: readonly string[], separator = "; "): string {
  return items.map((s, i) => (i > 0 && /^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s)).join(separator);
}
