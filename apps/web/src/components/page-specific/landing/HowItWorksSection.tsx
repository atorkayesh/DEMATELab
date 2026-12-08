import { LandingSection } from "@/components/page-specific/landing/LandingSection";
import { PointCard } from "@/components/page-specific/landing/PointCard";
import {
  HOW_STEPS,
  HOW_TEXT,
  LANDING_SECTIONS,
} from "@/constants/landing.constants";

/** "How it works": the four stages of an analysis, numbered as steps. */
export function HowItWorksSection() {
  return (
    <LandingSection
      id={LANDING_SECTIONS.HOW.id}
      eyebrow={LANDING_SECTIONS.HOW.label}
      title={HOW_TEXT.TITLE}
      body={HOW_TEXT.BODY}
    >
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HOW_STEPS.map((step, index) => (
          <PointCard
            key={step.title}
            point={step}
            marker={`Step ${index + 1}`}
          />
        ))}
      </ol>
    </LandingSection>
  );
}
