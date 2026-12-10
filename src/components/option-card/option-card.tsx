import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/icon";
import { Button } from "@/components/button";

export interface OptionCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  /** Figma `Title`. */
  title?: string;
  /** Figma `Description`. */
  description?: string;
  /** Figma `Icon` (instance swap → Font Awesome icon name). */
  icon?: IconName;
  /** Figma `State=Selected`. Hover is a browser state. */
  selected?: boolean;
  /** Called when the card is clicked or its radio is chosen. */
  onSelect?: () => void;
  /** Radio group name shared by the cards in one row. */
  name?: string;
  /** Inner button label. Defaults to "Select", or "Selected" when selected. */
  actionLabel?: string;
  /** The inner button starts the selected method. */
  onAction?: React.MouseEventHandler<HTMLButtonElement>;
}

/**
 * Selectable method card, e.g. for "How would you like to set up your organization?" (HRIS Integration,
 * Manual Entry, CSV Upload). Use three in a row inside the 960px wizard. Clicking anywhere selects it;
 * keyboard users choose it with the built-in radio.
 *
 * Do: make the whole card clickable to select it; use the inner button to start the selected method;
 * allow only one selected card.
 * Don't: rely on the button alone for selection; put more than three options in a row.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-287
 */
export function OptionCard({
  title = "HRIS Integration", description, icon = "link", selected = false, onSelect, name = "option-card", actionLabel, onAction, className, ...props
}: OptionCardProps) {
  const id = React.useId();
  return (
    <div
      data-slot="option-card"
      data-state={selected ? "selected" : "default"}
      onClick={() => onSelect?.()}
      className={cn(
        "group flex cursor-pointer flex-col gap-12 rounded-12 p-16 transition-colors",
        "has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-border-focus",
        selected
          ? "bg-surface-action-hover-light ring-2 ring-inset ring-border-action"
          : "bg-surface-page ring-1 ring-inset ring-border-subtle hover:bg-surface-action-hover-light hover:ring-border-action",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-8">
        <input type="radio" name={name} checked={selected} onChange={() => onSelect?.()} aria-labelledby={id} className="sr-only" />
        <span id={id} className="min-w-0 flex-1 text-text-primary type-label-2-semibold">{title}</span>
        <span className={cn("inline-flex", selected ? "text-icon-action" : "text-icon-secondary group-hover:text-icon-action")}>
          <Icon icon={icon} size={16} color="inherit" />
        </span>
      </div>
      {description ? <p className="text-text-secondary type-body-4-regular">{description}</p> : null}
      <div>
        <Button
          size="sm"
          label={actionLabel ?? (selected ? "Selected" : "Select")}
          onClick={(e) => {
            e.stopPropagation();
            onSelect?.();
            onAction?.(e);
          }}
        />
      </div>
    </div>
  );
}
