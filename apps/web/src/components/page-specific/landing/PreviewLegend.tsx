import {
  PREVIEW_SAMPLE,
  PREVIEW_TEXT,
} from "@/constants/landing-preview.constants";
import { formatFixed } from "@/utils/format.utils";

/** Key under the preview diagram: the two groups and what an arrow means. */
export function PreviewLegend() {
  return (
    <figcaption className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[0.7rem] text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-cause" />
        {PREVIEW_TEXT.CAUSE}
      </span>
      <span className="flex items-center gap-1.5">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-effect" />
        {PREVIEW_TEXT.EFFECT}
      </span>
      <span>
        {PREVIEW_TEXT.DIAGRAM_NOTE} (
        {PREVIEW_SAMPLE.THRESHOLD_METHOD.toLowerCase()},{" "}
        {formatFixed(PREVIEW_SAMPLE.THRESHOLD, 2)})
      </span>
    </figcaption>
  );
}
