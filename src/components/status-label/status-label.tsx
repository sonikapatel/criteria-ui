import * as React from "react";
import { cn } from "@/lib/utils";

/** Figma `Status` values, kebab-cased. */
export type Status = "on-track" | "completed" | "at-risk" | "off-track" | "in-progress" | "not-started";

const statusStyle: Record<Status, { dot: string; text: string; label: string }> = {
  "on-track": { dot: "bg-icon-success", text: "text-text-success", label: "On Track" },
  completed: { dot: "bg-icon-success", text: "text-text-success", label: "Completed" },
  "at-risk": { dot: "bg-icon-warning", text: "text-text-warning", label: "At risk" },
  "off-track": { dot: "bg-icon-error", text: "text-text-error", label: "Off track" },
  "in-progress": { dot: "bg-icon-action", text: "text-text-action", label: "In progress" },
  "not-started": { dot: "bg-icon-tertiary", text: "text-text-tertiary", label: "Not started" },
};

/** Display text for a status, exactly as in Figma. */
export const statusLabelText = (status: Status) => statusStyle[status].label;

export interface StatusLabelProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Figma `Status`. */
  status?: Status;
  /** Figma `Show label`. When false only the dot shows; the text stays available to screen readers and as a tooltip. */
  showLabel?: boolean;
}

/**
 * Colored dot plus label for goal and person status. The label text follows the status.
 *
 * Do: use At risk early so it can be recovered; escalate to Off track once behind; keep the label visible
 * unless space is very tight.
 * Don't: rely on the dot alone without nearby text; rename statuses per screen.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-66
 */
export function StatusLabel({ status = "on-track", showLabel = true, className, ...props }: StatusLabelProps) {
  const s = statusStyle[status];
  return (
    <span
      data-slot="status-label"
      data-status={status}
      title={showLabel ? undefined : s.label}
      className={cn("inline-flex w-fit items-center gap-8 whitespace-nowrap type-body-3-regular", s.text, className)}
      {...props}
    >
      <span aria-hidden className={cn("size-8 shrink-0 rounded-full", s.dot)} />
      <span className={showLabel ? undefined : "sr-only"}>{s.label}</span>
    </span>
  );
}
