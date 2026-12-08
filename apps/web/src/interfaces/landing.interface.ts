/** One factor of the landing preview's causal diagram, with its values from the sample result. */
export interface PreviewNode {
  id: string;
  /** Prominence (R + C): the x axis. */
  prominence: number;
  /** Relation (R − C): the y axis; the cause group has relation >= 0. */
  relation: number;
  group: "cause" | "effect";
}

/** An arrow of the preview diagram: a total relation value above the threshold (row → column). */
export interface PreviewEdge {
  from: string;
  to: string;
  value: number;
  /** Curvature override (presentation only), e.g. to bend an arrow away from a nearby factor. */
  bend?: number;
}

/** A point in the preview diagram's SVG coordinates. */
export interface PreviewPoint {
  x: number;
  y: number;
}

/** A titled card in a landing section ("Why it matters", "How it works"). */
export interface LandingPoint {
  title: string;
  body: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
