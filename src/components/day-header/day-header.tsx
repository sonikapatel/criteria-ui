import * as React from "react";
import { cn } from "@/lib/utils";

export interface DayHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma `Date`, e.g. "Nov 10, 2025". */
  date?: string;
  /** Figma `Weekday`, e.g. "Monday". */
  weekday?: string;
}

/**
 * Column heading in the week board.
 *
 * Do: align to the column width.
 * Don't: use outside the week board.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-758
 */
export function DayHeader({ date = "Nov 10, 2025", weekday = "Monday", className, ...props }: DayHeaderProps) {
  return (
    <div data-slot="day-header" className={cn("flex flex-col items-center gap-4 text-center", className)} {...props}>
      <p className="text-text-primary type-label-2-medium">{date}</p>
      <p className="text-text-secondary type-body-3-regular">{weekday}</p>
    </div>
  );
}
