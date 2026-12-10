import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * 1px horizontal rule (Border/subtle).
 *
 * Do: separate groups within a card or list.
 * Don't: use as a border around content.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-773
 */
export function Divider({ className, ...props }: React.HTMLAttributes<HTMLHRElement>) {
  return <hr data-slot="divider" className={cn("h-px w-full shrink-0 border-0 bg-border-subtle", className)} {...props} />;
}
