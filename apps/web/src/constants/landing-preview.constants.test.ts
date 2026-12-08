import { describe, expect, it } from "vitest";
import {
  PREVIEW_EDGES,
  PREVIEW_FACTORS,
  PREVIEW_MEAN_PROMINENCE,
  PREVIEW_NODES,
  PREVIEW_PLOT,
  PREVIEW_SAMPLE,
  PREVIEW_TOTAL_MATRIX,
} from "@/constants/landing-preview.constants";

/**
 * The preview sample is fixed API output; these checks (test-only arithmetic) keep the diagram and
 * the matrix telling the same story if anyone edits the numbers.
 */
const sum = (values: readonly number[]) =>
  values.reduce((total, value) => total + value, 0);
const row = (i: number) => PREVIEW_TOTAL_MATRIX[i];
const column = (j: number) => PREVIEW_TOTAL_MATRIX.map((values) => values[j]);

describe("landing preview sample", () => {
  it("places each factor at R + C and R − C of the total relation matrix", () => {
    PREVIEW_FACTORS.forEach((factor, i) => {
      const node = PREVIEW_NODES.find((item) => item.id === factor);
      expect(node?.prominence).toBeCloseTo(sum(row(i)) + sum(column(i)), 3);
      expect(node?.relation).toBeCloseTo(sum(row(i)) - sum(column(i)), 3);
    });
  });

  it("puts relation >= 0 in the cause group and the rest in the effect group", () => {
    for (const node of PREVIEW_NODES) {
      expect(node.group).toBe(node.relation >= 0 ? "cause" : "effect");
    }
  });

  it("draws an arrow for exactly the off-diagonal cells above the average threshold", () => {
    const cells = PREVIEW_TOTAL_MATRIX.flat();
    expect(PREVIEW_SAMPLE.THRESHOLD).toBeCloseTo(sum(cells) / cells.length, 4);

    const above = PREVIEW_FACTORS.flatMap((from, i) =>
      PREVIEW_FACTORS.filter(
        (_, j) => i !== j && row(i)[j] > PREVIEW_SAMPLE.THRESHOLD,
      ).map((to) => `${from}-${to}`),
    );
    expect(PREVIEW_EDGES.map((edge) => `${edge.from}-${edge.to}`)).toEqual(
      above,
    );
    const factors: readonly string[] = PREVIEW_FACTORS;
    const index = (factor: string) => factors.indexOf(factor);
    for (const edge of PREVIEW_EDGES) {
      expect(edge.value).toBe(row(index(edge.from))[index(edge.to)]);
    }
  });

  it("keeps the mean prominence and every factor inside the plotted ranges", () => {
    const prominence = PREVIEW_NODES.map((node) => node.prominence);
    expect(PREVIEW_MEAN_PROMINENCE).toBeCloseTo(sum(prominence) / 4, 3);
    for (const node of PREVIEW_NODES) {
      expect(node.prominence).toBeGreaterThan(PREVIEW_PLOT.X_DOMAIN[0]);
      expect(node.prominence).toBeLessThan(PREVIEW_PLOT.X_DOMAIN[1]);
      expect(node.relation).toBeGreaterThan(PREVIEW_PLOT.Y_DOMAIN[0]);
      expect(node.relation).toBeLessThan(PREVIEW_PLOT.Y_DOMAIN[1]);
    }
  });
});
