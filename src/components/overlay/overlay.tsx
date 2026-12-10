import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Modal scrim: Surface/inverse at 50%, stretched to the screen. Place directly behind modals.
 * Clicks on it can close the modal via `onClick`.
 *
 * Do: place directly behind modals.
 * Don't: change the opacity per screen.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-772
 */
export const Overlay = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function Overlay(
  { className, ...props },
  ref,
) {
  return <div ref={ref} aria-hidden data-slot="overlay" className={cn("fixed inset-0 bg-surface-inverse/50", className)} {...props} />;
});
