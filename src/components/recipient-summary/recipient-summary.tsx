import * as React from "react";
import { cn } from "@/lib/utils";
import { ProgressRing } from "@/components/progress-ring";
import { Button } from "@/components/button";

export interface RecipientSummaryProps extends React.HTMLAttributes<HTMLElement> {
  /** Figma `Count`, e.g. "13 Employees will receive weekly check-ins". Update it live. */
  count?: string;
  /** Figma `Detail`, e.g. "24% of users". */
  detail?: string;
  /** Ring fill, 0–100. */
  progress?: number;
  actionLabel?: string;
  onAction?: React.MouseEventHandler<HTMLButtonElement>;
}

/**
 * Selected-recipient total with a progress ring, in the recipient step of the setup wizard.
 *
 * Do: update the count live as selection changes.
 * Don't: use outside the recipient step.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-720
 */
export function RecipientSummary({
  count = "13 Employees will receive weekly check-ins", detail = "24% of users", progress = 24, actionLabel = "View Recipients", onAction, className, ...props
}: RecipientSummaryProps) {
  return (
    <section aria-live="polite" data-slot="recipient-summary" className={cn("flex items-center gap-16 rounded-12 bg-surface-info p-16", className)} {...props}>
      <ProgressRing progress={progress} showLabel={false} label={detail} />
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <p className="text-text-primary type-label-1-semibold">{count}</p>
        <p className="text-text-secondary type-body-3-regular">{detail}</p>
      </div>
      <Button variant="ghost" label={actionLabel} onClick={onAction} />
    </section>
  );
}
