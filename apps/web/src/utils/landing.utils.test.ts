import { describe, expect, it } from "vitest";
import { PREVIEW_PLOT } from "@/constants/landing-preview.constants";
import {
  previewEdgePath,
  previewEdgeWidth,
  previewX,
  previewY,
} from "@/utils/landing.utils";

describe("preview geometry", () => {
  it("maps the axis ranges onto the plot box, relation growing upwards", () => {
    const [xMin, xMax] = PREVIEW_PLOT.X_DOMAIN;
    const [yMin, yMax] = PREVIEW_PLOT.Y_DOMAIN;

    expect(previewX(xMin)).toBe(PREVIEW_PLOT.LEFT);
    expect(previewX(xMax)).toBe(PREVIEW_PLOT.RIGHT);
    expect(previewY(yMin)).toBe(PREVIEW_PLOT.BOTTOM);
    expect(previewY(yMax)).toBe(PREVIEW_PLOT.TOP);
  });

  it("starts and ends an arrow on the node circles", () => {
    expect(previewEdgePath({ x: 0, y: 0 }, { x: 100, y: 0 }, 10, 0)).toBe(
      "M 10 0 Q 50 0 90 0",
    );
    expect(previewEdgePath({ x: 0, y: 0 }, { x: 100, y: 0 }, 10, 0.1)).toBe(
      "M 10 0 Q 50 10 90 0",
    );
  });

  it("scales arrow widths between the thinnest and thickest", () => {
    const [low, high] = PREVIEW_PLOT.EDGE_WIDTH;
    expect(previewEdgeWidth(0.4, [0.4, 0.6])).toBe(low);
    expect(previewEdgeWidth(0.6, [0.4, 0.6])).toBe(high);
    expect(previewEdgeWidth(0.5, [0.5])).toBe((low + high) / 2);
  });
});
