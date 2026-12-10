import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/icon";
import { PageDots } from "@/components/page-dots";

export interface MantraCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Figma `Title`. */
  title?: string;
  /** Figma `Mantra`. One or two lines. */
  mantra?: string;
  /** Figma `Show pager`. */
  showPager?: boolean;
  /** Current mantra in the pager, starting at 1. */
  page?: number;
  pageCount?: number;
}

/**
 * Rotating daily mantra; pairs with Focus Card (8 + 4 columns).
 *
 * Do: keep mantras to one or two lines.
 * Don't: add actions to the card.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-400
 */
export function MantraCard({ title = "Today’s mantra", mantra = "“Your temperament is your weather.”", showPager = true, page = 1, pageCount = 3, className, ...props }: MantraCardProps) {
  return (
    <section data-slot="mantra-card" className={cn("flex flex-col gap-16 rounded-16 bg-surface-page p-24 ring-1 ring-inset ring-border-subtle", className)} {...props}>
      <div className="flex items-center gap-12">
        <span className="inline-flex size-40 shrink-0 items-center justify-center rounded-full bg-surface-secondary">
          <Icon icon="quote-left" size={20} color="action" />
        </span>
        <h2 className="text-text-primary type-heading-3-semibold">{title}</h2>
      </div>
      <p className="text-text-primary type-body-1-regular">{mantra}</p>
      {showPager ? <div className="mt-auto flex justify-center"><PageDots active={page} count={pageCount} /></div> : null}
    </section>
  );
}
