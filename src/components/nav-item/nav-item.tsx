import * as React from "react";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/icon";

export interface NavItemProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Figma `Label`. One or two words. */
  label?: string;
  /** Figma `Icon` (instance swap → Font Awesome icon name). */
  icon?: IconName;
  /** Figma `Show count`. Defaults to true when `count` is set. */
  showCount?: boolean;
  /** Figma `Count`. Show only for actionable items. */
  count?: string | number;
  /** Figma `Mode`. Collapsed shows the icon only (label becomes the tooltip and accessible name). */
  mode?: "expanded" | "collapsed";
  /** Figma `State=Selected`. Sets aria-current="page". Hover is a browser state. */
  selected?: boolean;
  /** Render as the child element (e.g. a router link) while keeping Nav Item styles. */
  asChild?: boolean;
  children?: React.ReactNode;
}

/**
 * Side-navigation row on Surface/inverse. Expanded shows icon and label; Collapsed shows the icon only,
 * with the count overlaid on the icon.
 *
 * Do: have exactly one selected item at a time; keep labels to one or two words; show the count only for
 * actionable items.
 * Don't: use on light surfaces (it is built for Surface/inverse); mix Expanded and Collapsed items in one nav.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-84
 */
export const NavItem = React.forwardRef<HTMLButtonElement, NavItemProps>(function NavItem(
  { label = "Dashboard", icon = "table-cells-large", showCount, count, mode = "expanded", selected = false, asChild, children, className, ...props },
  ref,
) {
  const Comp = asChild ? Slot.Root : "button";
  const collapsed = mode === "collapsed";
  const hasCount = (showCount ?? count !== undefined) && count !== undefined;
  const countEl = hasCount ? (
    <span
      className={cn(
        "inline-flex min-w-16 items-center justify-center rounded-full px-4 text-text-on-inverse type-caption-1-semibold",
        selected ? "bg-surface-inverse" : "bg-surface-inverse-selected",
        collapsed && "absolute -top-4 -right-8",
      )}
    >
      {count}
    </span>
  ) : null;
  const inner = (
    <>
      <span className="relative inline-flex">
        <Icon icon={icon} size={16} color="inherit" />
        {collapsed ? countEl : null}
      </span>
      <span className={collapsed ? "sr-only" : undefined}>{label}</span>
      {collapsed ? null : countEl}
    </>
  );
  return (
    <Comp
      ref={ref}
      type={asChild ? undefined : "button"}
      aria-current={selected ? "page" : undefined}
      title={collapsed ? label : undefined}
      data-slot="nav-item"
      data-state={selected ? "selected" : "default"}
      className={cn(
        "group flex h-40 items-center gap-12 rounded-8 cursor-pointer transition-colors outline-none",
        "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-border-focus",
        collapsed ? "w-40 justify-center" : "w-full px-16",
        selected
          ? "bg-surface-inverse-selected text-text-on-inverse type-label-2-semibold"
          : "text-text-on-inverse-subtle type-label-2-medium hover:bg-surface-inverse-hover hover:text-text-on-inverse",
        className,
      )}
      {...props}
    >
      {asChild ? <Slot.Slottable>{children}</Slot.Slottable> : inner}
    </Comp>
  );
});
