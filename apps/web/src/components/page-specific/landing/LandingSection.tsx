import type { ReactNode } from "react";
import { Eyebrow } from "@/components/page-specific/landing/Eyebrow";

/**
 * A landing section with an anchor id (target of the top bar's links), eyebrow, title and intro.
 * `tabIndex={-1}` lets `SectionLink` move focus here after scrolling; that focus shows no outline.
 */
export function LandingSection({
  id,
  eyebrow,
  title,
  body,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  body?: string;
  children: ReactNode;
}) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className="flex w-full scroll-mt-6 flex-col gap-10 border-t border-border py-16 outline-none sm:py-20"
    >
      <div className="flex max-w-2xl flex-col gap-4">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2
          id={headingId}
          className="text-3xl leading-tight font-extrabold tracking-[-0.035em] sm:text-4xl"
        >
          {title}
        </h2>
        {body && (
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {body}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}
