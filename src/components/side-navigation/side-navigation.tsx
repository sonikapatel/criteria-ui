import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/icon";
import { NavItem } from "@/components/nav-item";

export interface SideNavigationItem {
  value: string;
  label: string;
  icon: IconName;
  count?: string | number;
  href?: string;
}

export interface SideNavigationProps extends React.HTMLAttributes<HTMLElement> {
  /** Figma `Mode`. Expanded is 224px with logo, product name and labels; Collapsed is 64px icons only. */
  mode?: "expanded" | "collapsed";
  /** Called by the collapse/expand control. Without it, no control is shown. */
  onModeChange?: (mode: "expanded" | "collapsed") => void;
  /** Product name next to the logo (Expanded only). */
  productName?: string;
  /** One or two letters in the logo square. */
  logoMark?: string;
  /** Top-level destinations, in a consistent order. */
  items?: SideNavigationItem[];
  /** The selected item's value. */
  value?: string;
  onValueChange?: (value: string) => void;
}

const defaultItems: SideNavigationItem[] = [
  { value: "dashboard", label: "Dashboard", icon: "table-cells-large" },
  { value: "insights", label: "Insights", icon: "chart-simple" },
  { value: "projects", label: "Projects", icon: "folder" },
  { value: "team", label: "Team", icon: "users" },
  { value: "messages", label: "Messages", icon: "comment" },
  { value: "settings", label: "Settings", icon: "gear" },
];

/**
 * App side navigation on Surface/inverse. Fills the viewport height. Collapsed is the default in the 1728 screens.
 * Items render as links when they have an `href`, otherwise as buttons.
 *
 * Do: let the height fill the viewport; keep the item order consistent across screens.
 * Don't: add items that are not top-level destinations; nest secondary navigation inside the rail.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-171
 */
export function SideNavigation({
  mode = "collapsed", onModeChange, productName = "Nucleus", logoMark = "N", items = defaultItems, value = items[0]?.value, onValueChange, className, style, ...props
}: SideNavigationProps) {
  const collapsed = mode === "collapsed";
  const logo = (
    <span className="inline-flex size-28 shrink-0 items-center justify-center rounded-8 bg-surface-inverse-selected text-text-on-inverse type-label-2-bold">{logoMark}</span>
  );
  const toggleClass = "inline-flex cursor-pointer rounded-4 outline-none focus-visible:ring-2 focus-visible:ring-border-focus";
  return (
    <nav
      aria-label="Main"
      data-slot="side-navigation"
      data-mode={mode}
      style={{ width: collapsed ? 64 : 224, ...style }}
      className={cn("flex h-full shrink-0 flex-col gap-32 bg-surface-inverse pt-24 pb-8", collapsed ? "items-center px-12" : "px-16", className)}
      {...props}
    >
      <div className="flex items-center gap-10">
        {collapsed && onModeChange ? (
          <button type="button" aria-label="Expand navigation" className={toggleClass} onClick={() => onModeChange("expanded")}>{logo}</button>
        ) : (
          logo
        )}
        {collapsed ? null : (
          <>
            <span className="min-w-0 flex-1 truncate text-text-on-inverse type-label-1-semibold">{productName}</span>
            {onModeChange ? (
              <button type="button" aria-label="Collapse navigation" className={cn(toggleClass, "text-icon-on-inverse-subtle hover:text-icon-on-inverse")} onClick={() => onModeChange("collapsed")}>
                <Icon icon="angles-left" size={16} color="inherit" />
              </button>
            ) : null}
          </>
        )}
      </div>
      <ul className={cn("flex flex-col gap-4", !collapsed && "w-full")}>
        {items.map((i) => (
          <li key={i.value}>
            {i.href ? (
              <NavItem asChild mode={mode} label={i.label} icon={i.icon} count={i.count} selected={i.value === value} onClick={() => onValueChange?.(i.value)}>
                <a href={i.href}>{i.label}</a>
              </NavItem>
            ) : (
              <NavItem mode={mode} label={i.label} icon={i.icon} count={i.count} selected={i.value === value} onClick={() => onValueChange?.(i.value)} />
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
