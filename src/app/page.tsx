import { Contact } from "@/components/home/Contact";
import { Education } from "@/components/home/Education";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { Hero } from "@/components/home/Hero";
import { Honours } from "@/components/home/Honours";
import { ProjectsSkills } from "@/components/home/ProjectsSkills";
import { PublicationsSection } from "@/components/home/PublicationsSection";
import { ResearchSection } from "@/components/home/ResearchSection";
import { JsonLd, publicationsJsonLd } from "@/lib/jsonld";

export default function Home() {
  return (
    <>
      <Hero />
      <ResearchSection />
      <PublicationsSection />
      <ExperienceSection />
      <Honours />
      <Education />
      <ProjectsSkills />
      <Contact />
      <JsonLd data={publicationsJsonLd()} />
    </>
  );
}
