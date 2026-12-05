import { SITE_URL, education, links, profile } from "@/content/profile";
import { publications } from "@/content/publications";
import { doiUrl, plain } from "./format";

type Json = Record<string, unknown>;

/** Serialises structured data safely for an inline script tag. */
export function JsonLd({ data }: { data: Json }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const personId = `${SITE_URL}/#person`;

export function personJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    alternateName: ["Advaith Siddhartha", "R. Krishna Advaith Siddhartha", profile.citationName],
    url: SITE_URL,
    email: `mailto:${profile.email}`,
    jobTitle: profile.now.role,
    worksFor: { "@type": "Organization", name: profile.now.org },
    alumniOf: { "@type": "CollegeOrUniversity", name: education[0].institution },
    knowsAbout: profile.interests.map(plain),
    sameAs: [links.linkedin.href, links.github.href, links.semanticScholar.href],
  };
}

export function publicationsJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@graph": publications.map((p) => ({
      "@type": "ScholarlyArticle",
      "@id": doiUrl(p.doi),
      headline: plain(p.title),
      name: plain(p.title),
      datePublished: String(p.year),
      url: doiUrl(p.doi),
      sameAs: doiUrl(p.doi),
      isPartOf: { "@type": "Periodical", name: p.venue },
      author: p.authors.map((a) => (a.self ? { "@id": personId } : { "@type": "Person", name: a.name })),
      identifier: { "@type": "PropertyValue", propertyID: "DOI", value: p.doi },
    })),
  };
}
