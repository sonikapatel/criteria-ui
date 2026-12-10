import * as React from "react";
import { cn } from "@/lib/utils";

export interface ThreadNoteProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** Figma `Text`. */
  text?: React.ReactNode;
}

/**
 * System note at the end of a chat thread, e.g. "Your check-in is complete".
 *
 * Do: use for status at the end of a thread.
 * Don't: use for bot replies (use Chat Message).
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-647
 */
export function ThreadNote({ text = "Your check-in is complete.", className, ...props }: ThreadNoteProps) {
  return (
    <p role="status" data-slot="thread-note" className={cn("w-full text-text-tertiary type-body-3-regular", className)} {...props}>
      {text}
    </p>
  );
}
