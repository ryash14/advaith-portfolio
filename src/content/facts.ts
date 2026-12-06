import { education, profile } from "./profile";

/**
 * Every fact is taken from the experience, honours, projects or education
 * content already on the site. Nothing here is new information.
 */
export const facts: string[] = [
  "Solved 400+ algorithmic problems on LeetCode and other platforms.",
  "Led MVSR’s only finalist team at Smart India Hackathon 2024 to the national top five among 80,000+ teams.",
  "Grew the MVSR R&D Club to 600+ members and ran five hackathons and ideathons as its first student president.",
  "Was selected from more than 350 candidates to lead a 20-member team that redesigned the college’s official website.",
  "Validated the hourly CO₂ framework at five independent stations across distinct atmospheric regimes.",
  "Downscaled NOAA CarbonTracker CO₂ over India from more than 600,000 satellite observations.",
  "Published a first paper at CSIR-IICT in 2024, on zero-shot text classification.",
  "Built HeyKrishna to answer only from the 700 verses of the Bhagavad Gita, without storing identities.",
  "Built Anantha so that 23 years of ARGO ocean profiles can be queried in plain language.",
  `Scored ${profile.english.result} overall in ${profile.english.test}.`,
  `Finished secondary school with a CGPA of ${education[2].result.replace(/ /g, " ")}.`,
  "Holds certificates in public speaking, theatre and badminton alongside the engineering ones.",
];
