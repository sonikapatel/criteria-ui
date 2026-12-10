import * as React from "react";
import { cn } from "@/lib/utils";
import { Sparkline } from "@/components/sparkline";

export interface PersonStatusCardProps extends React.HTMLAttributes<HTMLElement> {
  /** Figma `Initials`. */
  initials?: string;
  /** Figma `Name`, e.g. "Jordan Lee | VP of Engineering". */
  name?: string;
  /** Figma `Status`. On track = success, Not achieving = error; also sets the sparkline direction. */
  status?: "on-track" | "not-achieving";
  /** Figma `Description`. No sensitive check-in details. */
  description?: string;
  /** Sparkline values, oldest first. */
  trendData?: number[];
  /** Figma `Duration`, e.g. "10 WEEKS". */
  duration?: string;
  /** Figma `Sentiment`, e.g. "SENTIMENT 4.6 / 5". */
  sentiment?: string;
}

/**
 * Team member engagement summary with a trend sparkline. 384px wide = 4 grid columns.
 *
 * Do: use three across on the grid.
 * Don't: show sensitive check-in details in the description.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-514
 */
export function PersonStatusCard({
  initials = "JL", name = "Jordan Lee | VP of Engineering", status = "on-track", description, trendData, duration = "10 WEEKS", sentiment = "SENTIMENT 4.6 / 5", className, ...props
}: PersonStatusCardProps) {
  const ok = status === "on-track";
  return (
    <article data-slot="person-status-card" data-status={status} className={cn("flex flex-col gap-12 rounded-16 bg-surface-page p-24 ring-1 ring-inset ring-border-subtle", className)} {...props}>
      <div className="flex items-center gap-12">
        <span aria-hidden className="inline-flex size-32 shrink-0 items-center justify-center rounded-full bg-surface-info text-text-info type-caption-1-semibold">{initials}</span>
        <h3 className="min-w-0 truncate text-text-primary type-label-1-medium">{name}</h3>
      </div>
      <p className={cn("type-heading-3-semibold", ok ? "text-text-success" : "text-text-error")}>{ok ? "On track" : "Not achieving"}</p>
      {description ? <p className="text-text-secondary type-body-3-regular">{description}</p> : null}
      <Sparkline trend={ok ? "up" : "down"} data={trendData} label={`Engagement trend: ${ok ? "rising" : "falling"}`} />
      <div className="flex justify-between text-text-tertiary type-caption-2-semibold">
        <span>{duration}</span>
        <span>{sentiment}</span>
      </div>
    </article>
  );
}
