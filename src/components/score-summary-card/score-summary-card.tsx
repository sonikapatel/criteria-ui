import * as React from "react";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/section-header";
import { MetricTile, type MetricTileProps } from "@/components/metric-tile";
import { Button } from "@/components/button";
import { StatusLabel } from "@/components/status-label";

export interface ScoreSummaryCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Figma `State`: review shows the two actions; confirmed shows the Completed label and note. */
  state?: "review" | "confirmed";
  title?: string;
  /** Week shown on the right of the header. */
  meta?: string;
  /** The three scores (Mood, Progress, Support needed). */
  scores?: MetricTileProps[];
  /** Figma `Why`: why Bo suggested these scores. */
  why?: string;
  /** Figma `Confirmed note`. */
  confirmedNote?: string;
  confirmLabel?: string;
  adjustLabel?: string;
  onConfirm?: React.MouseEventHandler<HTMLButtonElement>;
  onAdjust?: React.MouseEventHandler<HTMLButtonElement>;
}

const defaultScores: MetricTileProps[] = [
  { metric: "Mood", value: "4 / 5", trend: "up", trendLabel: "+1 since last week" },
  { metric: "Progress", value: "3 / 5", trend: "down", trendLabel: "-1 since last week" },
  { metric: "Support needed", value: "1 blocker", trend: "neutral", trendLabel: "Analytics access · 2 wks" },
];

/**
 * Bo's suggested weekly scores with the reasons, for the employee to confirm or adjust.
 *
 * Do: explain every score in `why`, using only this week's answers.
 * Don't: show the card before the check-in is finished.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=72-729
 */
export function ScoreSummaryCard({
  state = "review",
  title = "Your week at a glance",
  meta = "Week of Dec 8 – 12",
  scores = defaultScores,
  why = "Why: Mood is up because Monday’s design review felt energizing. Progress dipped because steps 2–3 slipped while you waited on analytics access. Scores come only from your answers this week.",
  confirmedNote = "Confirmed by you · your dashboard is updated",
  confirmLabel = "Looks right",
  adjustLabel = "Adjust scores",
  onConfirm,
  onAdjust,
  className,
  ...props
}: ScoreSummaryCardProps) {
  return (
    <section data-slot="score-summary-card" data-state={state} className={cn("flex flex-col gap-16 rounded-16 bg-surface-page p-24 ring-1 ring-inset ring-border-subtle", className)} {...props}>
      <SectionHeader size="small" title={title} showMeta meta={meta} />
      <div className="grid grid-cols-3 gap-12">
        {scores.map((s) => <MetricTile key={s.metric} {...s} />)}
      </div>
      <p className="text-text-primary type-body-3-regular">{why}</p>
      {state === "review" ? (
        <div className="flex gap-12">
          <Button variant="primary" size="md" label={confirmLabel} onClick={onConfirm} />
          <Button variant="secondary" size="md" label={adjustLabel} onClick={onAdjust} />
        </div>
      ) : (
        <div className="flex items-center gap-12">
          <StatusLabel status="completed" />
          <p className="text-text-secondary type-body-3-regular">{confirmedNote}</p>
        </div>
      )}
    </section>
  );
}
