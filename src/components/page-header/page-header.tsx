import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/button";

export interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Figma `Title`. */
  title?: string;
  /** Figma `Show overline`. Defaults to true when `overline` is set. */
  showOverline?: boolean;
  /** Figma `Overline`, e.g. "HI AMY,". */
  overline?: string;
  /** Figma `Show subtitle`. Defaults to true when `subtitle` is set. */
  showSubtitle?: boolean;
  /** Figma `Subtitle`. */
  subtitle?: string;
  /** Figma `Show action`. Defaults to true when `actionLabel` is set. */
  showAction?: boolean;
  /** Label of the Secondary md action Button. */
  actionLabel?: string;
  onAction?: React.MouseEventHandler<HTMLButtonElement>;
  /** Figma `Size`: Large = H1, Medium = H2. */
  size?: "large" | "medium";
}

/**
 * Page-level title with optional overline, description and action. Large = H1, Medium = H2.
 *
 * Do: use one Large header per page.
 * Don't: use inside cards (use Section Header).
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-515
 */
export function PageHeader({
  title = "Page title", showOverline, overline, showSubtitle, subtitle, showAction, actionLabel, onAction, size = "large", className, ...props
}: PageHeaderProps) {
  const H = size === "large" ? "h1" : "h2";
  return (
    <header data-slot="page-header" className={cn("flex w-full items-center justify-between gap-24", className)} {...props}>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        {(showOverline ?? !!overline) && overline ? <p className="text-text-tertiary type-label-2-semibold">{overline}</p> : null}
        <H className={cn("text-text-primary", size === "large" ? "type-heading-1-semibold" : "type-heading-2-semibold")}>{title}</H>
        {(showSubtitle ?? !!subtitle) && subtitle ? <p className="text-text-secondary type-body-1-regular">{subtitle}</p> : null}
      </div>
      {(showAction ?? !!actionLabel) && actionLabel ? <Button variant="secondary" size="md" label={actionLabel} onClick={onAction} /> : null}
    </header>
  );
}
