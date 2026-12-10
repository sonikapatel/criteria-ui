import * as React from "react";
import { cn } from "@/lib/utils";

export interface StepProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma `Step` ("1 of 4" → 1). */
  step?: number;
  /** Number of steps. Figma shows 4. */
  total?: number;
}

/**
 * Top-of-modal progress line for the setup wizard: a 4px Surface/secondary track with a Surface/action fill.
 * Stretches to the modal width.
 *
 * Do: place at the very top of Wizard Header or the modal.
 * Don't: use for non-step progress.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-297
 */
export function StepProgress({ step = 1, total = 4, className, ...props }: StepProgressProps) {
  const s = Math.max(0, Math.min(total, step));
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={s}
      aria-label={`Step ${s} of ${total}`}
      data-slot="step-progress"
      className={cn("h-4 w-full bg-surface-secondary", className)}
      {...props}
    >
      <div className="h-full bg-surface-action transition-[width]" style={{ width: `${(s / total) * 100}%` }} />
    </div>
  );
}
