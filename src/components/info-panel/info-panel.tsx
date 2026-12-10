import * as React from "react";
import { cn } from "@/lib/utils";
import { IconLabelItem } from "@/components/icon-label-item";
import type { IconName } from "@/components/icon";

export interface InfoPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma `Intro`. */
  intro?: string;
  /** Up to three Icon Label Items. */
  items?: { icon: IconName; label: string }[];
}

/**
 * Explainer block inside an expanded setup step: an intro sentence plus three Icon Label Items.
 *
 * Do: use inside Setup Accordion (Expanded).
 * Don't: add more than three items.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-106
 */
export function InfoPanel({
  intro = "Employees selected will be prompted to reflect each week.",
  items = [
    { icon: "route", label: "Reflect on experiences" },
    { icon: "magnifying-glass", label: "Identify patterns & opportunities" },
    { icon: "comments", label: "Prepare for manager conversations" },
  ],
  className,
  ...props
}: InfoPanelProps) {
  return (
    <div data-slot="info-panel" className={cn("flex flex-col gap-12 rounded-12 bg-surface-primary p-16", className)} {...props}>
      <p className="text-text-primary type-body-2-regular">{intro}</p>
      <ul className="grid grid-cols-3 gap-16">
        {items.slice(0, 3).map((i) => <li key={i.label}><IconLabelItem icon={i.icon} label={i.label} /></li>)}
      </ul>
    </div>
  );
}
