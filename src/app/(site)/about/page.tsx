import { AboutCTA } from "@/components/sections/about/about-cta";
import { AboutHero } from "@/components/sections/about/about-hero";
import { CoreValues } from "@/components/sections/about/core-values";
import { MissionVision } from "@/components/sections/about/mission-vision";
import { OurStory } from "@/components/sections/about/our-story";
import { TechStackSection } from "@/components/shared/tech-stack-section";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About Us — Our Story, Mission & Values",
  description:
    "Learn about MS Web Solution — our story, mission, core values, and how our fully remote experts deliver web development, software, and digital marketing worldwide.",
  path: "/about",
  keywords: "about MS Web Solution, IT company, remote IT agency, mission, web development agency",
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStory />
      <MissionVision />
      <CoreValues />
      <TechStackSection />
      <AboutCTA />
    </>
  );
}
