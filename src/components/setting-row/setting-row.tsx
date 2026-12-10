import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/button";

export interface SettingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Figma `Title`. */
  title?: string;
  /** Figma `Body`. */
  body?: string;
  /** Label of the select-style button, showing the current choice (e.g. "No one"). */
  actionLabel?: string;
  /** Opens the picker modal. */
  onAction?: React.MouseEventHandler<HTMLButtonElement>;
}

/**
 * Setting with a description and a select-style action. The button opens a picker modal;
 * the result shows in a Selection Panel below.
 *
 * Do: show current choices in a Selection Panel below.
 * Don't: use for on/off settings.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-735
 */
export function SettingRow({ title = "Setting title", body, actionLabel = "No one", onAction, className, ...props }: SettingRowProps) {
  return (
    <div data-slot="setting-row" className={cn("flex w-full items-center justify-between gap-24", className)} {...props}>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <h3 className="text-text-primary type-heading-3-semibold">{title}</h3>
        {body ? <p className="text-text-secondary type-body-3-regular">{body}</p> : null}
      </div>
      <Button variant="secondary" size="sm" label={actionLabel} aria-haspopup="dialog" onClick={onAction} />
    </div>
  );
}
