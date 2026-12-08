import { ArrowDownIcon } from "lucide-react";
import { OpenLabButton } from "@/components/general/OpenLabButton";
import { SectionLink } from "@/components/general/SectionLink";
import { Eyebrow } from "@/components/page-specific/landing/Eyebrow";
import { PreviewCard } from "@/components/page-specific/landing/PreviewCard";
import { buttonVariants } from "@/components/ui/button";
import { HERO_TEXT, LANDING_SECTIONS } from "@/constants/landing.constants";
import { cn } from "@/lib/utils";

const CTA_SIZE = "h-11 px-5 text-[0.95rem] sm:h-12 sm:px-6";

/** Headline, calls to action and meta line on the left; the illustrative preview card on the right. */
export function LandingHero() {
  return (
    <section className="grid w-full items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20">
      <div className="flex min-w-0 flex-col gap-7">
        <Eyebrow withRule>{HERO_TEXT.EYEBROW}</Eyebrow>
        <h1 className="text-[2.75rem] leading-[0.95] font-extrabold tracking-[-0.045em] sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
          {HERO_TEXT.TITLE_LINES.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          {HERO_TEXT.BODY}
        </p>
        <div className="flex flex-wrap gap-3">
          <OpenLabButton className={CTA_SIZE} />
          <SectionLink
            sectionId={LANDING_SECTIONS.HOW.id}
            className={cn(
              buttonVariants({ variant: "outline" }),
              CTA_SIZE,
              "border-line-strong bg-card",
            )}
          >
            {HERO_TEXT.EXPLORE}
            <ArrowDownIcon data-icon="inline-end" aria-hidden="true" />
          </SectionLink>
        </div>
        <p className="flex flex-col gap-1 text-xs text-muted-foreground sm:flex-row sm:gap-2.5">
          {HERO_TEXT.META.map((item, index) => (
            <span key={item} className="flex gap-2.5">
              {index > 0 && (
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
              )}
              {item}
            </span>
          ))}
        </p>
      </div>
      <PreviewCard />
    </section>
  );
}
