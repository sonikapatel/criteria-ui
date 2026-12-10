import * as React from "react";
import { cn } from "@/lib/utils";

const W = 336;
const H = 64;
const figmaData = { up: [1, 2, 3, 4.5, 7.5], down: [7.5, 6, 3.5, 3.5, 1] };

export interface SparklineProps extends React.SVGAttributes<SVGSVGElement> {
  /** Figma `Trend`: Up = Chart/positive, Down = Chart/negative. Defaults to the direction of `data`. */
  trend?: "up" | "down";
  /** Values, oldest first. Defaults to Figma's sample shape. */
  data?: number[];
  /** Accessible description, e.g. "Sentiment rising over 4 weeks". Omit to hide from screen readers. */
  label?: string;
}

/**
 * Compact trend chart for cards (no axes or labels). Up = Chart/positive, Down = Chart/negative.
 * Stretches to its container's width; 64px tall.
 *
 * Do: use inside cards such as Person Status Card.
 * Don't: add axes or labels (use Line Chart instead).
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-487
 */
export function Sparkline({ trend, data, label, className, ...props }: SparklineProps) {
  const values = data && data.length > 1 ? data : figmaData[trend ?? "up"];
  const dir = trend ?? (values[values.length - 1] >= values[0] ? "up" : "down");
  const min = Math.min(...values);
  const span = Math.max(...values) - min || 1;
  const pts = values.map((v, i) => [(i / (values.length - 1)) * W, 2 + (1 - (v - min) / span) * (H - 22)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const color = dir === "up" ? "var(--chart-positive)" : "var(--chart-negative)";
  const fill = dir === "up" ? "var(--chart-positive-fill)" : "var(--chart-negative-fill)";
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-slot="sparkline"
      data-trend={dir}
      className={cn("block h-64 w-full overflow-visible", className)}
      {...props}
    >
      <path d={`${line} L ${W} ${H - 12} L 0 ${H - 12} Z`} fill={fill} />
      <path d={line} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
