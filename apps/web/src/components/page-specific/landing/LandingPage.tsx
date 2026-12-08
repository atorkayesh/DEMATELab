import { FaqSection } from "@/components/page-specific/landing/FaqSection";
import { HowItWorksSection } from "@/components/page-specific/landing/HowItWorksSection";
import { LandingHero } from "@/components/page-specific/landing/LandingHero";
import { MethodStrip } from "@/components/page-specific/landing/MethodStrip";
import { WhyItMattersSection } from "@/components/page-specific/landing/WhyItMattersSection";

/** The `/` page: hero with the illustrative preview, the method strip, then the three sections. */
export function LandingPage() {
  return (
    <div className="flex w-full flex-col">
      <LandingHero />
      <MethodStrip />
      <WhyItMattersSection />
      <HowItWorksSection />
      <FaqSection />
    </div>
  );
}
