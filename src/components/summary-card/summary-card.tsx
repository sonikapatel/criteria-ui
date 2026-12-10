import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/badge";
import { Button } from "@/components/button";

type Status = "pending" | "sent" | "private";

export interface SummaryCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Figma `Status`. Pending shows the actions; Sent and Private confirm the outcome. */
  status?: Status;
  /** The manager's first name, used in the default texts ("Summary for Sam", "Send to Sam"). */
  recipient?: string;
  /** Figma `Title`. Defaults to "Summary for <recipient>". */
  title?: string;
  /** Figma `Summary points`, as a list. Keep to 2–4. */
  summaryPoints?: string[];
  /** Figma `Show actions`. Defaults to true only when Pending. */
  showActions?: boolean;
  /** Badge text. Defaults per status. */
  statusLabel?: string;
  /** Text next to the badge. Defaults per status. */
  meta?: string;
  /** Small text at the bottom. Defaults per status. */
  footnote?: string;
  onSend?: () => void;
  onEdit?: () => void;
  onKeepPrivate?: () => void;
}

const copy = (r: string): Record<Status, { tone: "info" | "success" | "neutral"; badge: string; meta: string; foot: string }> => ({
  pending: { tone: "info", badge: "Review before sending", meta: `Only this summary goes to ${r}`, foot: `${r} sees this summary, not your full conversation.` },
  sent: { tone: "success", badge: `Sent to ${r}`, meta: "Shared just now", foot: `${r} will see this before your next 1:1.` },
  private: { tone: "neutral", badge: "Kept private", meta: "Not shared", foot: "Only you can see this summary." },
});

/**
 * Manager-facing summary the employee reviews in chat. Pending shows Send / Edit / Keep private as Pill
 * buttons; Sent and Private confirm the outcome.
 *
 * Do: show actions only in Pending; keep summary points to 2–4 bullets.
 * Don't: include the full conversation; use Rounded buttons inside chat.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-181
 */
export function SummaryCard({
  status = "pending", recipient = "Sam", title, summaryPoints = ["Launch shipped Thursday.", "Blocked: waiting on legal review."], showActions,
  statusLabel, meta, footnote, onSend, onEdit, onKeepPrivate, className, ...props
}: SummaryCardProps) {
  const c = copy(recipient)[status];
  const actions = showActions ?? status === "pending";
  return (
    <section data-slot="summary-card" data-status={status} className={cn("flex w-full flex-col gap-12 rounded-16 bg-surface-page p-16 ring-1 ring-inset ring-border-subtle", className)} {...props}>
      <div className="flex flex-wrap items-center gap-8">
        <Badge tone={c.tone} size="sm" label={statusLabel ?? c.badge} />
        <span className="text-text-tertiary type-body-4-regular">{meta ?? c.meta}</span>
      </div>
      <h3 className="text-text-primary type-label-1-semibold">{title ?? `Summary for ${recipient}`}</h3>
      <ul className="flex list-disc flex-col pl-16 text-text-primary type-body-3-regular">
        {summaryPoints.map((p) => <li key={p}>{p}</li>)}
      </ul>
      {actions ? (
        <div className="flex flex-wrap items-center gap-8">
          <Button size="sm" shape="pill" label={`Send to ${recipient}`} onClick={onSend} />
          <Button size="sm" shape="pill" variant="secondary" label="Edit" onClick={onEdit} />
          <Button size="sm" shape="pill" variant="secondary" label="Keep private" onClick={onKeepPrivate} />
        </div>
      ) : null}
      <p className="text-text-tertiary type-body-4-regular">{footnote ?? c.foot}</p>
    </section>
  );
}
