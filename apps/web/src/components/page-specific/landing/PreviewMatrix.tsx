import {
  PREVIEW_EDGES,
  PREVIEW_FACTORS,
  PREVIEW_SAMPLE,
  PREVIEW_TEXT,
  PREVIEW_TOTAL_MATRIX,
} from "@/constants/landing-preview.constants";
import { cn } from "@/lib/utils";
import { formatFixed } from "@/utils/format.utils";

const arrows = new Set(PREVIEW_EDGES.map((edge) => `${edge.from}-${edge.to}`));

/**
 * The sample's total relation matrix behind the diagram, rounded to 2 decimals. The cells drawn as
 * the diagram's arrows (`PREVIEW_EDGES`, above the threshold) are highlighted; the diagonal is muted.
 */
export function PreviewMatrix() {
  return (
    <figure className="flex h-full flex-col items-center justify-center gap-3">
      <table className="border-separate border-spacing-1 text-center text-xs tabular-nums">
        <thead>
          <tr>
            <td />
            {PREVIEW_FACTORS.map((factor) => (
              <th
                key={factor}
                scope="col"
                className="px-2 pb-1 font-semibold text-muted-foreground"
              >
                {factor}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PREVIEW_TOTAL_MATRIX.map((row, rowIndex) => (
            <tr key={PREVIEW_FACTORS[rowIndex]}>
              <th
                scope="row"
                className="pr-2 font-semibold text-muted-foreground"
              >
                {PREVIEW_FACTORS[rowIndex]}
              </th>
              {row.map((value, columnIndex) => {
                const diagonal = rowIndex === columnIndex;
                const arrow = arrows.has(
                  `${PREVIEW_FACTORS[rowIndex]}-${PREVIEW_FACTORS[columnIndex]}`,
                );
                return (
                  <td
                    key={PREVIEW_FACTORS[columnIndex]}
                    data-arrow={arrow || undefined}
                    className={cn(
                      "h-9 w-12 rounded-md sm:w-14",
                      diagonal && "bg-muted text-muted-foreground",
                      arrow && "bg-primary/15 font-bold",
                    )}
                  >
                    {formatFixed(value, 2)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="max-w-xs text-center text-[0.7rem] text-muted-foreground">
        {PREVIEW_TEXT.MATRIX_NOTE} {PREVIEW_SAMPLE.METHOD},{" "}
        {PREVIEW_SAMPLE.THRESHOLD_METHOD.toLowerCase()} threshold{" "}
        {formatFixed(PREVIEW_SAMPLE.THRESHOLD, 2)}.
      </figcaption>
    </figure>
  );
}
