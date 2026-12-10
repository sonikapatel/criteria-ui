import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/badge";

export interface NoticeBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma `Privacy`: Shared uses an Info badge, Private a Neutral one. */
  privacy?: "shared" | "private";
  /** Badge text. Defaults to "Shared with Sam" / "Private". Name the person who will see the summary. */
  badgeLabel?: string;
  /** Figma `Description`. */
  description?: string;
}

/**
 * Privacy context under the chat title that tells the person who will see this check-in.
 *
 * Do: always show under Chat Header; name the person who will see the summary.
 * Don't: use as a generic alert or banner.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-87
 */
export function NoticeBar({ privacy = "shared", badgeLabel, description = "You’ll review a summary before anything is shared.", className, ...props }: NoticeBarProps) {
  const shared = privacy === "shared";
  return (
    <div data-slot="notice-bar" data-privacy={privacy} className={cn("flex flex-wrap items-center gap-12", className)} {...props}>
      <Badge tone={shared ? "info" : "neutral"} size="sm" label={badgeLabel ?? (shared ? "Shared with Sam" : "Private")} />
      <p className="text-text-secondary type-body-2-regular">{description}</p>
    </div>
  );
}
