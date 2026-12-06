import data from "@/content/github.json";

/** Below this many contributions in the year the graph says little, so the section is not shown. */
export const MIN_CONTRIBUTIONS = 50;
export const showContributions = data.total >= MIN_CONTRIBUTIONS;
