import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { Hero } from "@/components/home/Hero";
import { PublicationsSection } from "@/components/home/PublicationsSection";
import { Recognition } from "@/components/home/Recognition";
import { ResearchSection } from "@/components/home/ResearchSection";
import { JsonLd, publicationsJsonLd } from "@/lib/jsonld";

export default function Home() {
  return (
    <>
      <Hero />
      <ResearchSection />
      <PublicationsSection />
      <ExperienceSection />
      <Recognition />
      <About />
      <Contact />
      <JsonLd data={publicationsJsonLd()} />
    </>
  );
}
