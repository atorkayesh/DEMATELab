import { PreviewLegend } from "@/components/page-specific/landing/PreviewLegend";
import {
  PREVIEW_EDGES,
  PREVIEW_MEAN_PROMINENCE,
  PREVIEW_NODES,
  PREVIEW_PLOT,
  PREVIEW_TEXT,
} from "@/constants/landing-preview.constants";
import type { PreviewNode } from "@/interfaces/landing.interface";
import { cn } from "@/lib/utils";
import {
  previewEdgePath,
  previewEdgeWidth,
  previewPoint,
  previewX,
  previewY,
} from "@/utils/landing.utils";

const plot = PREVIEW_PLOT;
const nodeById = new Map(PREVIEW_NODES.map((node) => [node.id, node]));
const edgeValues = PREVIEW_EDGES.map((edge) => edge.value);
const zeroY = previewY(0);
const meanX = previewX(PREVIEW_MEAN_PROMINENCE);

/**
 * The sample's causal diagram. The layout follows the app's chart: factors at (prominence, relation),
 * a dashed zero line, a dotted line at the mean prominence, and arrows (thicker for stronger
 * influence) for total relation values above the threshold. The colours follow the app's `cause` and
 * `effect` theme tokens (the result badges), not the chart PNG's red and green.
 */
export function PreviewCausalDiagram() {
  return (
    <figure className="flex h-full flex-col gap-2">
      <div className="relative min-h-0 flex-1">
        <svg
          viewBox={`0 0 ${plot.WIDTH} ${plot.HEIGHT}`}
          role="img"
          aria-label={PREVIEW_TEXT.DIAGRAM_LABEL}
          className="absolute inset-0 size-full"
        >
          <defs>
            <marker
              id="preview-arrow"
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <path d="M 0 0 L 8 4 L 0 8 z" className="fill-primary/60" />
            </marker>
          </defs>
          <g className="stroke-line-strong" strokeWidth={1} fill="none">
            <path
              d={`M ${plot.LEFT} ${plot.TOP} V ${plot.BOTTOM} H ${plot.RIGHT}`}
            />
            <path
              d={`M ${plot.LEFT} ${zeroY} H ${plot.RIGHT}`}
              strokeDasharray="5 4"
            />
            <path
              d={`M ${meanX} ${plot.TOP} V ${plot.BOTTOM}`}
              strokeDasharray="1 4"
            />
          </g>
          <g className="fill-muted-foreground text-[11px]">
            <text
              x={(plot.LEFT + plot.RIGHT) / 2}
              y={plot.HEIGHT - 6}
              textAnchor="middle"
            >
              {PREVIEW_TEXT.X_AXIS}
            </text>
            <text
              transform={`translate(14 ${(plot.TOP + plot.BOTTOM) / 2}) rotate(-90)`}
              textAnchor="middle"
            >
              {PREVIEW_TEXT.Y_AXIS}
            </text>
          </g>
          {PREVIEW_EDGES.map((edge) => (
            <path
              key={`${edge.from}-${edge.to}`}
              d={previewEdgePath(
                previewPoint(nodeById.get(edge.from) as PreviewNode),
                previewPoint(nodeById.get(edge.to) as PreviewNode),
                plot.NODE_RADIUS + 2,
                edge.bend ?? plot.EDGE_BEND,
              )}
              fill="none"
              strokeWidth={previewEdgeWidth(edge.value, edgeValues)}
              markerEnd="url(#preview-arrow)"
              className="stroke-primary/45"
            />
          ))}
          {PREVIEW_NODES.map((node) => {
            const { x, y } = previewPoint(node);
            return (
              <g key={node.id}>
                <circle
                  cx={x}
                  cy={y}
                  r={plot.NODE_RADIUS}
                  className={cn(
                    node.group === "cause" ? "fill-cause" : "fill-effect",
                  )}
                />
                <text
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="fill-white text-[11px] font-bold"
                >
                  {node.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <PreviewLegend />
    </figure>
  );
}
