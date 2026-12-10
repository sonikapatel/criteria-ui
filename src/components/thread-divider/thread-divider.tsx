import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/badge";

export interface ThreadDividerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Neutral badge text, e.g. "About you" or a day. */
  label?: string;
}

/**
 * Separates topics inside a chat thread: two rules around a Neutral badge.
 *
 * Do: use between topics or days in a thread.
 * Don't: use between every message.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-621
 */
export function ThreadDivider({ label = "About you", className, ...props }: ThreadDividerProps) {
  return (
    <div data-slot="thread-divider" className={cn("flex w-full items-center gap-12", className)} {...props}>
      <hr aria-hidden className="h-px flex-1 border-0 bg-border-subtle" />
      <Badge tone="neutral" size="sm" label={label} />
      <hr aria-hidden className="h-px flex-1 border-0 bg-border-subtle" />
    </div>
  );
}
