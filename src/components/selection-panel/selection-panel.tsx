import * as React from "react";
import { cn } from "@/lib/utils";
import { Tag } from "@/components/tag";

export interface SelectionPanelProps extends React.HTMLAttributes<HTMLElement> {
  /** Figma `Heading`, e.g. "Managers". */
  heading?: string;
  /** Selected items as Neutral Tags. Figma `Show tag 3/4` = list length. */
  items?: string[];
}

/**
 * Read-only group of selected items shown as Neutral Tags. Changes are made through the Setting Row picker.
 *
 * Do: pair with the Setting Row that edits it.
 * Don't: make tags removable here.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-747
 */
export function SelectionPanel({ heading = "Managers", items = ["Jim Halpert · 4", "Stanley J. Hudson · 1"], className, ...props }: SelectionPanelProps) {
  const id = React.useId();
  return (
    <section aria-labelledby={id} data-slot="selection-panel" className={cn("flex flex-col gap-12 rounded-12 bg-surface-secondary p-16", className)} {...props}>
      <h4 id={id} className="text-text-primary type-label-2-semibold">{heading}</h4>
      <ul className="flex flex-wrap gap-8">
        {items.map((i) => <li key={i}><Tag tone="neutral" label={i} /></li>)}
      </ul>
    </section>
  );
}
