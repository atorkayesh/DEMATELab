import type { PreviewEdge, PreviewNode } from "@/interfaces/landing.interface";

/**
 * The landing page's preview card: a fixed, illustrative sample labelled "not actual study data".
 * The numbers were produced once by the API (`POST /api/v1/analysis`: classical DEMATEL, average
 * threshold, one expert, factors F1–F4, judgments row → column: F1 [–, High, High, Medium],
 * F2 [Low, –, No, High], F3 [Low, Medium, –, High], F4 [No, Low, No, No]) and are only displayed here;
 * nothing is computed in the browser. `landing-preview.constants.test.ts` checks they agree.
 */
export const PREVIEW_TEXT = {
  BADGE: "Illustrative preview",
  KICKER: "Analysis / 01",
  TITLE: "From judgments to influence.",
  SUBTITLE: "Explore the relationship between factors.",
  TAB_DIAGRAM: "Causal diagram",
  TAB_MATRIX: "Total relation matrix",
  X_AXIS: "Prominence (R + C)",
  Y_AXIS: "Relation (R − C)",
  CAUSE: "Cause factor",
  EFFECT: "Effect factor",
  DIAGRAM_LABEL:
    "Illustrative causal diagram: cause factors F1 and F3 above the zero line, effect factors F2 and F4 below it, with arrows for total relation values above the threshold.",
  DIAGRAM_NOTE: "Arrows: total relation above the threshold",
  MATRIX_NOTE:
    "Row influences column. Highlighted cells are above the threshold and drawn as arrows.",
  FOOTNOTE: "Illustrative example · not actual study data",
  DOCS: "Documentation",
  NEW_TAB: "(opens in a new tab)",
} as const;

/** The sample's method and threshold, shown with the threshold value in both tabs. */
export const PREVIEW_SAMPLE = {
  METHOD: "Classical DEMATEL",
  THRESHOLD_METHOD: "Average",
  THRESHOLD: 0.2593,
} as const;

export const PREVIEW_FACTORS = ["F1", "F2", "F3", "F4"] as const;

/** Total relation matrix of the sample (4 decimals, as the API returned it). */
export const PREVIEW_TOTAL_MATRIX: readonly (readonly number[])[] = [
  [0.1296, 0.6134, 0.4236, 0.6713],
  [0.1481, 0.1296, 0.0556, 0.4815],
  [0.1852, 0.412, 0.0694, 0.6019],
  [0.0185, 0.1412, 0.0069, 0.0602],
];

export const PREVIEW_NODES: readonly PreviewNode[] = [
  { id: "F1", prominence: 2.3194, relation: 1.3565, group: "cause" },
  { id: "F2", prominence: 2.1111, relation: -0.4815, group: "effect" },
  { id: "F3", prominence: 1.8241, relation: 0.713, group: "cause" },
  { id: "F4", prominence: 2.0417, relation: -1.588, group: "effect" },
];

/** Off-diagonal total relation values above the threshold, as the causal diagram draws them. */
export const PREVIEW_EDGES: readonly PreviewEdge[] = [
  { from: "F1", to: "F2", value: 0.6134 },
  { from: "F1", to: "F3", value: 0.4236 },
  { from: "F1", to: "F4", value: 0.6713, bend: -0.3 },
  { from: "F2", to: "F4", value: 0.4815 },
  { from: "F3", to: "F2", value: 0.412 },
  { from: "F3", to: "F4", value: 0.6019 },
];

/** Mean prominence of the sample: the diagram's dotted vertical line, as in the app's chart. */
export const PREVIEW_MEAN_PROMINENCE = 2.0741;

/** SVG layout of the diagram: plot box, axis ranges (sample values plus margin), marks. */
export const PREVIEW_PLOT = {
  WIDTH: 420,
  HEIGHT: 200,
  LEFT: 30,
  RIGHT: 410,
  TOP: 12,
  BOTTOM: 168,
  X_DOMAIN: [1.74, 2.4],
  Y_DOMAIN: [-1.95, 1.72],
  NODE_RADIUS: 15,
  EDGE_WIDTH: [1, 2.75],
  EDGE_BEND: 0.22,
} as const;
