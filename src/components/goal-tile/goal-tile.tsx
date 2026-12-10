import * as React from "react";
import { cn } from "@/lib/utils";
import { StatusLabel, type StatusLabelProps } from "@/components/status-label";

export interface GoalTileProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Figma `Goal`. Keep to one line. */
  goal?: string;
  /** Figma `Date`, e.g. "Week of 11/1". */
  date?: string;
  /** The nested Status Label variant. */
  status?: StatusLabelProps["status"];
  /** Figma `State=Selected`: shows a Border/action outline while its details are open. Hover is a browser state. */
  selected?: boolean;
}

/**
 * Goal entry in Goals Tracking. Clicking it opens its details (`aria-pressed` reflects `selected`).
 *
 * Do: use three across inside Goals Tracking Card; select only one tile at a time.
 * Don't: write long goal names (keep to one line).
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-99
 */
export const GoalTile = React.forwardRef<HTMLButtonElement, GoalTileProps>(function GoalTile(
  { goal = "Design Systems", date = "Week of 11/1", status = "completed", selected = false, className, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={selected}
      data-slot="goal-tile"
      data-state={selected ? "selected" : "default"}
      className={cn(
        "flex w-full cursor-pointer items-center gap-16 rounded-8 p-24 text-left transition-colors outline-none",
        "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-border-focus",
        selected ? "bg-surface-page ring-1 ring-inset ring-border-action" : "hover:bg-surface-primary",
        className,
      )}
      {...props}
    >
      <span className="min-w-0 flex-1 truncate text-text-secondary type-label-2-semibold">{goal}</span>
      <span className="flex shrink-0 flex-col gap-4">
        <StatusLabel status={status} />
        <span className="text-text-secondary type-body-3-regular">{date}</span>
      </span>
    </button>
  );
});
