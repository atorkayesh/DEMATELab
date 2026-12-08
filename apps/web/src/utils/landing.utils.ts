import { PREVIEW_PLOT } from "@/constants/landing-preview.constants";
import type { PreviewNode, PreviewPoint } from "@/interfaces/landing.interface";

/** Linear map of `value` from `[d0, d1]` onto `[r0, r1]`. */
function scale(
  value: number,
  [d0, d1]: readonly [number, number],
  r0: number,
  r1: number,
): number {
  return r0 + ((value - d0) / (d1 - d0)) * (r1 - r0);
}

/** SVG x of a prominence value (grows to the right). */
export function previewX(prominence: number): number {
  return scale(
    prominence,
    PREVIEW_PLOT.X_DOMAIN,
    PREVIEW_PLOT.LEFT,
    PREVIEW_PLOT.RIGHT,
  );
}

/** SVG y of a relation value (grows upwards). */
export function previewY(relation: number): number {
  return scale(
    relation,
    PREVIEW_PLOT.Y_DOMAIN,
    PREVIEW_PLOT.BOTTOM,
    PREVIEW_PLOT.TOP,
  );
}

/** Where a preview node sits in the SVG: prominence to the right, relation upwards. */
export function previewPoint(node: PreviewNode): PreviewPoint {
  return { x: previewX(node.prominence), y: previewY(node.relation) };
}

/**
 * SVG path of an arrow from `from` to `to`: a slightly bent curve (like the app's chart) that starts
 * and ends on the node circles of `radius`.
 */
export function previewEdgePath(
  from: PreviewPoint,
  to: PreviewPoint,
  radius: number,
  bend: number,
): string {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy);
  const [ux, uy] = [dx / length, dy / length];
  const start = { x: from.x + ux * radius, y: from.y + uy * radius };
  const end = { x: to.x - ux * radius, y: to.y - uy * radius };
  const control = {
    x: (start.x + end.x) / 2 - uy * length * bend,
    y: (start.y + end.y) / 2 + ux * length * bend,
  };
  const round = (value: number) => Math.round(value * 10) / 10;
  return `M ${round(start.x)} ${round(start.y)} Q ${round(control.x)} ${round(control.y)} ${round(end.x)} ${round(end.y)}`;
}

/** Stroke width of an arrow: linear between the thinnest and thickest of `values`, as in the app. */
export function previewEdgeWidth(value: number, values: readonly number[]) {
  const [low, high] = PREVIEW_PLOT.EDGE_WIDTH;
  const min = Math.min(...values);
  const max = Math.max(...values);
  if (max === min) return (low + high) / 2;
  return low + ((value - min) / (max - min)) * (high - low);
}
