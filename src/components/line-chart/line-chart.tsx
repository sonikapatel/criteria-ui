import * as React from "react";
import { cn } from "@/lib/utils";

const W = 1152;
const H = 220;
const seriesColor = ["var(--chart-series-1)", "var(--chart-series-2)", "var(--chart-series-3)"];

export interface LineChartSeries {
  /** Legend label, e.g. "Mood". */
  label: string;
  /** One value per point, oldest first. */
  data: number[];
  /** Hide the legend item but keep the line. */
  hideFromLegend?: boolean;
}

export interface LineChartProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Up to three series (Figma `Series 1–3 label`, `Show series 2/3`). Colors come from Chart/series-1…3. */
  series?: LineChartSeries[];
  /** Figma `X label 1–4`, spread evenly under the plot. */
  xLabels?: string[];
  /** Figma `Show legend`. */
  showLegend?: boolean;
  /** Value range of the plot. Defaults to 0 up to the largest value plus headroom. */
  yDomain?: [number, number];
  /** Accessible summary of what the chart shows. */
  label?: string;
}

const pathOf = (data: number[], [lo, hi]: [number, number]) =>
  data
    .map((v, i) => `${i ? "L" : "M"} ${((i / Math.max(1, data.length - 1)) * W).toFixed(1)} ${(H - 1 - ((v - lo) / (hi - lo || 1)) * (H - 1)).toFixed(1)}`)
    .join(" ");

/**
 * Multi-series line chart (up to 3 series). The plot stretches to its container's width; 220px tall.
 *
 * Do: hide unused series and their legend items; wrap in Chart Card.
 * Don't: show more than three series; recolor series outside the Chart tokens.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-434
 */
export function LineChart({
  series = [
    { label: "Mood", data: [0.4, 2.25, 3.1, 2, 4.25] },
    { label: "Progress", data: [2.75, 1.6, 0.5, 2.75, 2.5] },
    { label: "Readiness", data: [1.26, 2.41, 3.01, 3.91, 3.26] },
  ],
  xLabels = ["Week of Dec 26", "Week of Jan 3", "Week of Jan 10", "Week of Jan 17"],
  showLegend = true,
  yDomain,
  label = "Line chart",
  className,
  ...props
}: LineChartProps) {
  const shown = series.slice(0, 3);
  const max = Math.max(...shown.flatMap((s) => s.data));
  const domain: [number, number] = yDomain ?? [Math.min(0, ...shown.flatMap((s) => s.data)), max * 1.15 || 1];
  return (
    <div data-slot="line-chart" className={cn("flex w-full flex-col gap-12", className)} {...props}>
      {showLegend ? (
        <ul className="flex flex-wrap gap-16">
          {shown.map((s, i) =>
            s.hideFromLegend ? null : (
              <li key={s.label} className="flex items-center gap-8 text-text-secondary type-body-3-regular">
                <span className="size-8 rounded-full" style={{ background: seriesColor[i] }} />
                {s.label}
              </li>
            ),
          )}
        </ul>
      ) : null}
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={label} className="block w-full overflow-visible" style={{ height: H }}>
        {[0, 55, 110, 164].map((y) => <rect key={y} x={0} y={y} width={W} height={1} style={{ fill: "var(--chart-gridline)" }} />)}
        <rect x={0} y={H - 1} width={W} height={1} style={{ fill: "var(--chart-axis)" }} />
        {shown.map((s, i) => (
          <path key={s.label} d={pathOf(s.data, domain)} fill="none" stroke={seriesColor[i]} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <div aria-hidden className="flex justify-between">
        {xLabels.map((x) => <span key={x} className="text-text-secondary type-body-3-regular">{x}</span>)}
      </div>
    </div>
  );
}
