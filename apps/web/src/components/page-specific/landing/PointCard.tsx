import type { LandingPoint } from "@/interfaces/landing.interface";

/** One titled point in a landing section; `marker` is a step number or a short label. */
export function PointCard({
  point,
  marker,
}: {
  point: LandingPoint;
  marker: string;
}) {
  return (
    <li className="flex flex-col gap-3 rounded-xl bg-card p-6 ring-1 ring-foreground/10">
      <span className="text-[0.7rem] font-bold tracking-[0.18em] text-muted-foreground uppercase">
        {marker}
      </span>
      <h3 className="text-lg font-bold tracking-[-0.02em]">{point.title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {point.body}
      </p>
    </li>
  );
}
