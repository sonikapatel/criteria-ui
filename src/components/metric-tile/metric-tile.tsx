import * as React from "react";
import { cn } from "@/lib/utils";

const trendStyle = {
  neutral: { text: "text-text-secondary", label: "No change since last 2 weeks" },
  up: { text: "text-text-success", label: "▲ 8% vs last 2 weeks" },
  down: { text: "text-text-error", label: "▼ 5% vs last 2 weeks" },
} as const;

export interface MetricTileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma `Metric`: the KPI name. */
  metric?: string;
  /** Figma `Value`. */
  value?: string;
  /** Figma `Trend`: direction of change only. */
  trend?: keyof typeof trendStyle;
  /** Trend text. Always state the comparison period. (A text layer in Figma, not a property.) */
  trendLabel?: string;
}

/**
 * Team KPI tile: 3 grid columns (282px), four across on the 12-column grid.
 * Trend colors: Neutral, Up (success), Down (error).
 *
 * Do: always state the comparison period.
 * Don't: use Up/Down colors for anything other than direction of change.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-113
 */
export function MetricTile({ metric = "Check-ins Completion", value = "50%", trend = "neutral", trendLabel, className, ...props }: MetricTileProps) {
  const t = trendStyle[trend];
  return (
    <div data-slot="metric-tile" className={cn("flex flex-col gap-16 rounded-16 bg-surface-page p-16 shadow-elevation-4", className)} {...props}>
      <p className="text-text-primary type-label-1-medium">{metric}</p>
      <p className="text-text-primary type-heading-1-semibold">{value}</p>
      <p className={cn("type-body-3-medium", t.text)}>{trendLabel ?? t.label}</p>
    </div>
  );
}
