import * as React from "react";
import { cn } from "@/lib/utils";
import { SideNavigation, type SideNavigationProps } from "@/components/side-navigation";

export interface AppShellProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma `Nav`: side navigation mode. Collapsed is the default for desktop screens. */
  nav?: "collapsed" | "expanded";
  /** Props for the Side Navigation (items, current value, handlers). */
  navigation?: Omit<SideNavigationProps, "mode">;
  /** Page content, placed in the centered 1200px column. */
  children?: React.ReactNode;
}

/**
 * Desktop screen frame: Side Navigation plus a scrolling content area with a centered 1200px column.
 * Start every desktop screen from App Shell.
 *
 * Do: keep content inside the 1200px column.
 * Don't: place content under the side navigation.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-267
 */
export function AppShell({ nav = "collapsed", navigation, children, className, ...props }: AppShellProps) {
  return (
    <div data-slot="app-shell" className={cn("flex h-screen w-full bg-surface-page", className)} {...props}>
      <SideNavigation mode={nav} {...navigation} />
      <main className="flex min-w-0 flex-1 flex-col items-center overflow-y-auto px-24 py-48">
        <div className="flex w-full flex-col gap-24" style={{ maxWidth: 1200 }}>{children}</div>
      </main>
    </div>
  );
}
