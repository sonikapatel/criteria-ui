import * as React from "react";
import { cn } from "@/lib/utils";
import { NoticeBar } from "@/components/notice-bar";

export interface ChatHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Figma `Title`. */
  title?: string;
  /** The privacy notice under the title. Pass a NoticeBar; defaults to a shared notice. */
  notice?: React.ReactNode;
}

/**
 * Top of the Check-In chat: centered title plus the privacy Notice Bar.
 *
 * Do: always show who will see the answers.
 * Don't: add actions to the header.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-89
 */
export function ChatHeader({ title = "Weekly Check-In", notice, className, ...props }: ChatHeaderProps) {
  return (
    <header data-slot="chat-header" className={cn("flex flex-col items-center gap-8", className)} {...props}>
      <h1 className="text-center text-text-primary type-heading-3-semibold">{title}</h1>
      {notice ?? <NoticeBar privacy="shared" badgeLabel="Shared with Sam" description="You’ll review a summary before anything is sent to Sam, your manager." />}
    </header>
  );
}
