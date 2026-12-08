import type { ReactNode } from "react";

/** Small uppercase label above a heading, optionally led by a short rule ("— CAUSAL ANALYSIS"). */
export function Eyebrow({
  children,
  withRule = false,
}: {
  children: ReactNode;
  withRule?: boolean;
}) {
  return (
    <p className="flex items-center gap-3 text-[0.7rem] font-bold tracking-[0.18em] uppercase">
      {withRule && (
        <span aria-hidden="true" className="h-px w-5 shrink-0 bg-foreground" />
      )}
      {children}
    </p>
  );
}
