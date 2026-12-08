import { LandingSection } from "@/components/page-specific/landing/LandingSection";
import { PointCard } from "@/components/page-specific/landing/PointCard";
import {
  LANDING_SECTIONS,
  WHY_POINTS,
  WHY_TEXT,
} from "@/constants/landing.constants";

/** "Why it matters": what DEMATEL answers, in three points. */
export function WhyItMattersSection() {
  return (
    <LandingSection
      id={LANDING_SECTIONS.WHY.id}
      eyebrow={LANDING_SECTIONS.WHY.label}
      title={WHY_TEXT.TITLE}
      body={WHY_TEXT.BODY}
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {WHY_POINTS.map((point, index) => (
          <PointCard
            key={point.title}
            point={point}
            marker={String(index + 1).padStart(2, "0")}
          />
        ))}
      </ul>
    </LandingSection>
  );
}
