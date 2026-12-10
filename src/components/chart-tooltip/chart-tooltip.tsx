import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/button";

export interface ChartTooltipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Figma `Title`, e.g. "Week of 11/10". */
  title?: string;
  /** Figma `Subtitle`, e.g. "Dip in Sentiment". */
  subtitle?: string;
  /** Figma `Body`. Keep to 2–3 lines. */
  body?: string;
  /** Figma `Show action`. Defaults to true when `actionLabel` is set. */
  showAction?: boolean;
  /** Label of the Secondary sm Button. */
  actionLabel?: string;
  onAction?: React.MouseEventHandler<HTMLButtonElement>;
}

/**
 * Hover or selection tooltip for charts (e.g. Energy Levels). Raised surface with Elevation/3. 232px wide (override with \`style\`).
 *
 * Do: anchor to the highlighted data point; keep the body to 2–3 lines.
 * Don't: use as a general popover or modal.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-115
 */
export function ChartTooltip({ title = "Week of 11/10", subtitle, body, showAction, actionLabel, onAction, className, style, ...props }: ChartTooltipProps) {
  return (
    <div data-slot="chart-tooltip" style={{ width: 232, ...style }} className={cn("flex flex-col gap-4 rounded-8 bg-surface-raised p-16 shadow-elevation-3", className)} {...props}>
      <p className="text-text-primary type-label-2-bold">{title}</p>
      {subtitle ? <p className="text-text-tertiary type-body-3-regular">{subtitle}</p> : null}
      {body ? <p className="text-text-primary type-body-3-regular">{body}</p> : null}
      {(showAction ?? !!actionLabel) && actionLabel ? (
        <div className="pt-8">
          <Button variant="secondary" size="sm" label={actionLabel} onClick={onAction} />
        </div>
      ) : null}
    </div>
  );
}
