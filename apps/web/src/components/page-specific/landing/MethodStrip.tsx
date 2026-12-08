import { METHOD_STRIP_TEXT } from "@/constants/landing.constants";

/** Thin strip under the hero: the four methods on the left, the tagline on the right. */
export function MethodStrip() {
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border py-5 text-xs">
      <p className="font-bold tracking-[0.08em] uppercase">
        {METHOD_STRIP_TEXT.METHODS.join(" · ")}
      </p>
      <p className="text-muted-foreground">{METHOD_STRIP_TEXT.TAGLINE}</p>
    </div>
  );
}
