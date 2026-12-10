import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/icon";

export interface StepStatusProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma `Type`. */
  type?: "incomplete" | "complete";
  /** Count line, e.g. "1 of 3 complete". (A text layer in Figma, not a property.) */
  count?: string;
  /** Detail line: time or status, e.g. "About 4 minutes". (A text layer in Figma, not a property.) */
  detail?: string;
}

/**
 * Right-hand progress for a setup step: count, time or status, and an empty ring or a check.
 *
 * Do: use inside Setup Accordion.
 * Don't: use outside setup flows.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-99
 */
export function StepStatus({ type = "incomplete", count, detail, className, ...props }: StepStatusProps) {
  const complete = type === "complete";
  return (
    <div data-slot="step-status" data-type={type} className={cn("inline-flex items-center gap-12", className)} {...props}>
      <div className="flex flex-col">
        <p className="text-text-secondary type-body-2-regular">{count ?? (complete ? "3 of 3 complete" : "1 of 3 complete")}</p>
        <p className="text-text-tertiary type-body-3-regular">{detail ?? (complete ? "Complete" : "About 4 minutes")}</p>
      </div>
      {complete ? (
        <span className="inline-flex size-20 shrink-0 items-center justify-center rounded-full bg-surface-success-strong">
          <Icon icon="check" size={12} color="on-action" />
        </span>
      ) : (
        <span aria-hidden className="size-20 shrink-0 rounded-full ring-2 ring-inset ring-border-primary" />
      )}
    </div>
  );
}
