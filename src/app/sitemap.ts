import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/profile";
import { research } from "@/content/research";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/cv`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/agents`, changeFrequency: "monthly", priority: 0.6 },
    ...research.map((r) => ({
      url: `${SITE_URL}/research/${r.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
