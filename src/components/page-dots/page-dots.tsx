import * as React from "react";
import { cn } from "@/lib/utils";

export interface PageDotsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma `Active`: the current step, starting at 1. */
  active?: number;
  /** Number of dots. Figma uses 3. */
  count?: number;
}

/**
 * Carousel position indicator.
 *
 * Do: use with Learn More Modal and Mantra Card.
 * Don't: use for more than three steps.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-368
 */
export function PageDots({ active = 1, count = 3, className, ...props }: PageDotsProps) {
  return (
    <div role="img" aria-label={`Step ${active} of ${count}`} data-slot="page-dots" className={cn("inline-flex items-center gap-8", className)} {...props}>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className={cn("size-8 rounded-full", i + 1 === active ? "bg-icon-action" : "bg-border-secondary")} />
      ))}
    </div>
  );
}
