import { About } from "@/components/home/About";
import { Contributions } from "@/components/github/Contributions";
import { showContributions } from "@/components/github/gate";
import { CredentialsVault } from "@/components/credentials/CredentialsVault";
import { Hero } from "@/components/home/Hero";
import { Education } from "@/components/home/Education";
import { Honours } from "@/components/home/Honours";
import { Journey } from "@/components/home/Journey";
import { PublicationsSection } from "@/components/home/PublicationsSection";
import { Work } from "@/components/home/Work";
import { JsonLd, publicationsJsonLd } from "@/lib/jsonld";

export default function Home() {
  return (
    <>
      <Hero />
      <Journey />
      <Honours />
      <Education />
      <Work />
      <PublicationsSection />
      <About />
      {showContributions && <Contributions />}
      <CredentialsVault num="" />
      <JsonLd data={publicationsJsonLd()} />
    </>
  );
}
