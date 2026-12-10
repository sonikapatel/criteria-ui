import * as React from "react";
import { cn } from "@/lib/utils";

export interface TabProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Figma `Label`. */
  label?: string;
  children?: React.ReactNode;
  /** Figma `State=Active`. Hover is a browser state. */
  active?: boolean;
}

/**
 * A single segment of a Tab Bar or Score Scale. Active uses a raised surface with Elevation/1.
 *
 * Do: use inside Tab Bar or Score Scale only; keep labels short and parallel.
 * Don't: use as a standalone button; have more than one active tab in a group.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-179
 */
export const Tab = React.forwardRef<HTMLButtonElement, TabProps>(function Tab(
  { label = "Tab", children, active = false, className, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      aria-selected={active}
      tabIndex={active ? 0 : -1}
      data-slot="tab"
      data-state={active ? "active" : "inactive"}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-4 px-16 py-8 cursor-pointer transition-colors outline-none",
        "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-border-focus",
        active
          ? "bg-surface-raised text-text-primary type-body-2-medium shadow-elevation-1"
          : "text-text-secondary type-body-2-regular hover:bg-surface-secondary",
        className,
      )}
      {...props}
    >
      {children ?? label}
    </button>
  );
});
