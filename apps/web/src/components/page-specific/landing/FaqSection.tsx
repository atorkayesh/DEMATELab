import { LandingSection } from "@/components/page-specific/landing/LandingSection";
import {
  FAQ_ITEMS,
  FAQ_TEXT,
  LANDING_SECTIONS,
} from "@/constants/landing.constants";

/** "FAQ": short questions and answers in two columns. */
export function FaqSection() {
  return (
    <LandingSection
      id={LANDING_SECTIONS.FAQ.id}
      eyebrow={LANDING_SECTIONS.FAQ.label}
      title={FAQ_TEXT.TITLE}
    >
      <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        {FAQ_ITEMS.map((item) => (
          <div key={item.question} className="flex flex-col gap-2">
            <dt className="text-base font-bold tracking-[-0.02em]">
              {item.question}
            </dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">
              {item.answer}
            </dd>
          </div>
        ))}
      </dl>
    </LandingSection>
  );
}
