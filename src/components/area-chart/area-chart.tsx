import * as React from "react";
import { cn } from "@/lib/utils";
import { ChartTooltip, type ChartTooltipProps } from "@/components/chart-tooltip";

const W = 1152;
const H = 160;

export interface AreaChartProps extends React.HTMLAttributes<HTMLDivElement> {
  /** One value per point, oldest first. Single series only. */
  data?: number[];
  /** Figma `X label 1–4`, spread evenly under the plot. */
  xLabels?: string[];
  /** Figma `Show data point`: index of the highlighted point. */
  selectedIndex?: number;
  /** Figma `Show tooltip`: Chart Tooltip content for the highlighted point. */
  tooltip?: ChartTooltipProps;
  /** Value range of the plot. Defaults to 0 up to the largest value plus headroom. */
  yDomain?: [number, number];
  /** Accessible summary of what the chart shows. */
  label?: string;
}

/**
 * Single-series area chart with an optional highlighted point and Chart Tooltip. The plot stretches to its
 * container's width; 160px tall.
 *
 * Do: show the tooltip only on the selected point; wrap in Chart Card.
 * Don't: plot more than one series (use Line Chart).
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-459
 */
export function AreaChart({
  data = [56, 99.2, 72, 120], xLabels = ["11/1", "11/8", "11/15", "11/22"], selectedIndex, tooltip, yDomain, label = "Area chart", className, ...props
}: AreaChartProps) {
  const [lo, hi] = yDomain ?? [Math.min(0, ...data), Math.max(...data) / 0.75 || 1];
  const pts = data.map((v, i) => ({ x: (i / Math.max(1, data.length - 1)) * W, y: H - ((v - lo) / (hi - lo || 1)) * H }));
  const line = pts.map((p, i) => `${i ? "L" : "M"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const sel = selectedIndex !== undefined ? pts[selectedIndex] : undefined;
  const pct = sel ? (sel.x / W) * 100 : 0;
  return (
    <div data-slot="area-chart" className={cn("flex w-full flex-col gap-12", className)} {...props}>
      <div className="relative" style={{ height: H }}>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={label} className="absolute inset-0 block size-full overflow-visible">
          {[0, 80].map((y) => <rect key={y} x={0} y={y} width={W} height={1} style={{ fill: "var(--chart-gridline)" }} />)}
          <rect x={0} y={H - 1} width={W} height={1} style={{ fill: "var(--chart-axis)" }} />
          <path d={`${line} L ${W} ${H} L 0 ${H} Z`} style={{ fill: "var(--chart-area-fill)", fillOpacity: 0.16 }} />
          <path d={line} fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" style={{ stroke: "var(--chart-series-soft)" }} />
        </svg>
        {sel ? (
          <span
            aria-hidden
            className="absolute size-10 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ left: `${pct}%`, top: sel.y, background: "var(--chart-series-1)" }}
          />
        ) : null}
        {sel && tooltip ? (
          <ChartTooltip
            {...tooltip}
            className={cn("absolute z-10", tooltip.className)}
            style={{ top: sel.y - 96, ...(pct > 60 ? { right: `calc(${100 - pct}% + 16px)` } : { left: `calc(${pct}% + 16px)` }), ...tooltip.style }}
          />
        ) : null}
      </div>
      <div aria-hidden className="flex justify-between">
        {xLabels.map((x) => <span key={x} className="text-text-secondary type-body-3-regular">{x}</span>)}
      </div>
    </div>
  );
}
