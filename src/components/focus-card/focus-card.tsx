import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/icon";
import { IconButton } from "@/components/icon-button";
import { Button } from "@/components/button";

export interface FocusCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Figma `Title`. */
  title?: string;
  /** Figma `Body`. A few sentences. */
  body?: string;
  icon?: IconName;
  /** Figma `Show action`. Defaults to true when `actionLabel` is set. */
  showAction?: boolean;
  actionLabel?: string;
  onAction?: React.MouseEventHandler<HTMLButtonElement>;
  /** Figma `Show menu`. Shown when `onMenu` is set. */
  onMenu?: React.MouseEventHandler<HTMLButtonElement>;
}

/**
 * Current coaching focus with a primary call to action. Pairs with Mantra Card (8 + 4 columns).
 *
 * Do: keep the body to a few sentences.
 * Don't: show more than one Focus Card per page.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-382
 */
export function FocusCard({ title = "Your focus right now", body, icon = "snowflake", showAction, actionLabel = "Check in with Bo", onAction, onMenu, className, ...props }: FocusCardProps) {
  return (
    <section data-slot="focus-card" className={cn("flex flex-col gap-16 rounded-16 bg-surface-page p-24 ring-1 ring-inset ring-border-subtle", className)} {...props}>
      <div className="flex items-center gap-12">
        <span className="inline-flex size-40 shrink-0 items-center justify-center rounded-full bg-surface-secondary">
          <Icon icon={icon} size={20} color="action" />
        </span>
        <h2 className="min-w-0 flex-1 text-text-primary type-heading-3-semibold">{title}</h2>
        {onMenu ? <IconButton variant="ghost" size="md" icon="ellipsis" label="More options" onClick={onMenu} /> : null}
      </div>
      {body ? <p className="text-text-primary type-body-1-regular">{body}</p> : null}
      {(showAction ?? true) && actionLabel ? <div><Button size="md" label={actionLabel} onClick={onAction} /></div> : null}
    </section>
  );
}
