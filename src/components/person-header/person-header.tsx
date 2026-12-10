import * as React from "react";
import { cn } from "@/lib/utils";
import { StatusLabel, type StatusLabelProps } from "@/components/status-label";

export interface PersonHeaderProps extends React.HTMLAttributes<HTMLElement> {
  /** Figma `Name`. */
  name?: string;
  /** Figma `Role`. */
  role?: string;
  /** Figma `Detail`, e.g. a promotion note. */
  detail?: string;
  /** The nested Status Label variant. */
  status?: StatusLabelProps["status"];
}

/**
 * Report header showing name, role, a detail note and a Status Label.
 *
 * Do: use at the top of a person's report page.
 * Don't: use for the signed-in user's own greeting (use Greeting Header).
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-559
 */
export function PersonHeader({ name = "Krishna Desai", role = "Sales Manager", detail, status = "on-track", className, ...props }: PersonHeaderProps) {
  return (
    <header data-slot="person-header" className={cn("flex w-full flex-col gap-4", className)} {...props}>
      <div className="flex items-center justify-between gap-16">
        <h2 className="text-text-primary type-heading-3-semibold">{name}</h2>
        <span className="text-text-secondary type-body-2-regular">{role}</span>
      </div>
      <div className="flex items-center justify-between gap-16">
        <p className="text-text-secondary type-body-2-regular">{detail}</p>
        <StatusLabel status={status} />
      </div>
    </header>
  );
}
