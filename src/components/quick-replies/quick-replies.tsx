import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/button";

export interface QuickRepliesProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Up to three short replies. Figma `Show reply 3` = a third item in the list. */
  replies?: string[];
  /** Called with the chosen reply; send it as a User Chat Message and remove the chips. */
  onSelect?: (reply: string) => void;
}

/**
 * Suggested replies under a bot message (up to 3). Choosing one sends it right away.
 *
 * Do: remove the chips once one is sent; keep replies short and distinct.
 * Don't: show more than three replies; use for actions that need confirmation.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-626
 */
export function QuickReplies({ replies = ["Too much work", "Hard, but in a good way", "Something else"], onSelect, className, ...props }: QuickRepliesProps) {
  return (
    <div role="group" aria-label="Suggested replies" data-slot="quick-replies" className={cn("flex flex-wrap items-center gap-8", className)} {...props}>
      {replies.slice(0, 3).map((r) => (
        <Button key={r} variant="secondary" size="sm" shape="pill" label={r} onClick={() => onSelect?.(r)} />
      ))}
    </div>
  );
}
