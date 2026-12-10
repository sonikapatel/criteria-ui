import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Figma `Title`. */
  title?: string;
  /** Figma `Body`. */
  body?: string;
  /** Figma `Show overline`. Defaults to true when `overline` is set. */
  showOverline?: boolean;
  /** Figma `Overline`: a sub-section label such as "BLOCKERS". */
  overline?: string;
  /** Figma `Show footer`. Defaults to true when `detail` or `linkLabel` is set. */
  showFooter?: boolean;
  /** Figma `Detail`: footer text. */
  detail?: string;
  /** Figma `Show link`. Defaults to true when `linkLabel` is set. */
  showLink?: boolean;
  /** Figma `Link`: footer link text, e.g. "More details". */
  linkLabel?: string;
  /** Link target. Without it the link renders as a button that calls `onLinkClick`. */
  linkHref?: string;
  onLinkClick?: React.MouseEventHandler<HTMLElement>;
  /** Figma `Show content slot`: charts or custom content go in `children`. */
  children?: React.ReactNode;
}

const linkClass = "shrink-0 text-text-action type-label-2-semibold hover:text-text-action-hover cursor-pointer rounded-4 outline-none focus-visible:ring-2 focus-visible:ring-border-focus";

/**
 * Bordered content card for sections such as Next week's Goals, Energy Levels, Overall Motivators and
 * Strengths Observed. Use full (1200) or half (588) width to stay on the grid.
 *
 * Do: use the content slot (`children`) for charts instead of building a new card.
 * Don't: nest Section Cards inside each other.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-68
 */
export function SectionCard({
  title = "Next week’s Goals", body, showOverline, overline, showFooter, detail, showLink, linkLabel, linkHref, onLinkClick, children, className, ...props
}: SectionCardProps) {
  const link = (showLink ?? !!linkLabel) && linkLabel ? (
    linkHref ? <a href={linkHref} onClick={onLinkClick} className={linkClass}>{linkLabel}</a> : <button type="button" onClick={onLinkClick} className={linkClass}>{linkLabel}</button>
  ) : null;
  const footer = (showFooter ?? !!(detail || link)) && (detail || link);
  return (
    <section data-slot="section-card" className={cn("flex flex-col gap-8 rounded-12 bg-surface-page p-16 ring-1 ring-inset ring-border-subtle", className)} {...props}>
      <h3 className="text-text-secondary type-heading-3-medium">{title}</h3>
      {body ? <p className="text-text-primary type-body-3-regular">{body}</p> : null}
      {(showOverline ?? !!overline) && overline ? <p className="text-text-tertiary type-label-3-semibold">{overline}</p> : null}
      {footer ? (
        <div className="flex items-center gap-8">
          <p className="min-w-0 flex-1 text-text-primary type-body-3-regular">{detail}</p>
          {link}
        </div>
      ) : null}
      {children}
    </section>
  );
}
