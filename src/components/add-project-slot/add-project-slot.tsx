import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/icon";

export interface AddProjectSlotProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Figma `Label`. */
  label?: string;
}

/**
 * Empty day slot in the week board; grows to fill the remaining column height (160px minimum).
 *
 * Do: fill the remaining column height.
 * Don't: use as a general empty state.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-768
 */
export const AddProjectSlot = React.forwardRef<HTMLButtonElement, AddProjectSlotProps>(function AddProjectSlot(
  { label = "Add completed project", className, style, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      data-slot="add-project-slot"
      style={{ minHeight: 160, ...style }}
      className={cn(
        "flex w-full flex-1 cursor-pointer flex-col items-center justify-center gap-8 rounded-16 bg-surface-info p-16 transition-colors outline-none",
        "hover:bg-surface-info-hover focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-border-focus",
        className,
      )}
      {...props}
    >
      <Icon icon="circle-plus" size={24} color="primary" />
      <span className="text-text-primary type-body-3-regular">{label}</span>
    </button>
  );
});
