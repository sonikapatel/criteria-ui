import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/icon";

export interface TestimonialQuoteProps extends React.HTMLAttributes<HTMLElement> {
  /** Figma `Quote`. Use real, approved quotes. */
  quote?: string;
  /** Figma `Attribution`, e.g. "Team Member — Criteria Corp". */
  attribution?: string;
}

/**
 * Customer quote with attribution, used in marketing modals.
 *
 * Do: use real, approved quotes.
 * Don't: use more than one per modal step.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-369
 */
export function TestimonialQuote({ quote = "Quote text", attribution = "Team Member — Criteria Corp", className, ...props }: TestimonialQuoteProps) {
  return (
    <figure data-slot="testimonial-quote" className={cn("flex flex-col gap-8", className)} {...props}>
      <div className="flex gap-8">
        <Icon icon="quote-left" size={20} color="action" />
        <blockquote className="min-w-0 flex-1 text-text-primary type-body-2-regular">{quote}</blockquote>
      </div>
      <figcaption className="text-text-secondary type-label-2-semibold">{attribution}</figcaption>
    </figure>
  );
}
