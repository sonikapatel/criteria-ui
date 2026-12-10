import * as React from "react";
import { cn } from "@/lib/utils";

export interface ChatMessageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma `Message`. Text wraps. */
  message?: React.ReactNode;
  /** Figma `Sender`. Bot = plain text across the column; User = right-aligned bubble on Surface/info. */
  sender?: "bot" | "user";
}

/**
 * One turn in the check-in conversation. Bot messages are plain text across the 728px chat column;
 * User messages are right-aligned bubbles on Surface/info, up to 656px wide.
 *
 * Do: keep the 728px chat column; follow predictable bot questions with Quick Replies.
 * Don't: put buttons inside a message (use Summary Card or Quick Replies); change bubble color per user.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-53
 */
export function ChatMessage({ message = "Last week you mentioned the launch was slipping. How is it going now?", sender = "bot", className, ...props }: ChatMessageProps) {
  if (sender === "bot") {
    return (
      <div data-slot="chat-message" data-sender="bot" className={cn("w-full text-text-primary type-body-2-regular", className)} {...props}>
        {message}
      </div>
    );
  }
  return (
    <div data-slot="chat-message" data-sender="user" className={cn("flex w-full justify-end", className)} {...props}>
      <div className="rounded-12 bg-surface-info p-16 text-text-primary type-body-2-regular" style={{ maxWidth: 656 }}>
        {message}
      </div>
    </div>
  );
}
