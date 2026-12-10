import * as React from "react";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/section-header";
import { GoalTile, type GoalTileProps } from "@/components/goal-tile";

export interface GoalsTrackingCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: string;
  /** Career path shown on the right, e.g. "Product Designer → Senior Product Designer". */
  meta?: string;
  /** The goals, each a Goal Tile. */
  goals?: GoalTileProps[];
}

const defaultGoals: GoalTileProps[] = [
  { goal: "Design Systems", date: "Week of 11/1", status: "completed" },
  { goal: "UX Research Study", date: "Week of 11/10", status: "in-progress" },
  { goal: "Lead a Team Flex Meeting", date: "Week of 11/25", status: "not-started" },
];

/**
 * A person's development goals in a row of Goal Tiles under a header with their career path.
 *
 * Do: keep goals in date order.
 * Don't: show more than one row; link to a full goals page instead.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-568
 */
export function GoalsTrackingCard({ title = "Goals Tracking", meta = "Product Designer → Senior Product Designer", goals = defaultGoals, className, ...props }: GoalsTrackingCardProps) {
  return (
    <section data-slot="goals-tracking-card" className={cn("flex flex-col gap-16 rounded-16 bg-surface-page p-24 ring-1 ring-inset ring-border-subtle", className)} {...props}>
      <SectionHeader size="small" title={title} showMeta={!!meta} meta={meta} />
      <div className="flex gap-24">
        {goals.map((g) => <GoalTile key={g.goal} className="min-w-0 flex-1" {...g} />)}
      </div>
    </section>
  );
}
