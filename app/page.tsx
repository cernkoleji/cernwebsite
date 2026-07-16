import { ReducedMotionProvider } from "@/components/animations/ReducedMotionProvider";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CampusStack } from "@/components/sections/CampusStack";
import { DayTimeline } from "@/components/sections/DayTimeline";
import { EducationLevels } from "@/components/sections/EducationLevels";
import { EducationModel } from "@/components/sections/EducationModel";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { GlobalConnections } from "@/components/sections/GlobalConnections";
import { HeroSequence } from "@/components/sections/HeroSequence";
import { ImpactStatistics } from "@/components/sections/ImpactStatistics";
import { NewsEditorial } from "@/components/sections/NewsEditorial";
import { ScienceProduction } from "@/components/sections/ScienceProduction";
import { StoryJourney } from "@/components/sections/StoryJourney";
import { siteConfig } from "@/data/site";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.name,
    description: siteConfig.description,
    address: { "@type": "PostalAddress", addressLocality: "İstanbul", addressCountry: "TR" },
  };

  return (
    <ReducedMotionProvider>
      <SmoothScrollProvider>
        <Header />
        <ScrollProgress />
        <main>
          <HeroSequence />
          <StoryJourney />
          <EducationModel />
          <EducationLevels />
          <ScienceProduction />
          <GlobalConnections />
          <CampusStack />
          <DayTimeline />
          <ImpactStatistics />
          <NewsEditorial />
          <FinalCTA />
        </main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </SmoothScrollProvider>
    </ReducedMotionProvider>
  );
}
