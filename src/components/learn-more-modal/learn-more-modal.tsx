import * as React from "react";
import { Dialog } from "radix-ui";
import { cn } from "@/lib/utils";
import { Overlay } from "@/components/overlay";
import { Icon } from "@/components/icon";
import { IconButton } from "@/components/icon-button";
import { Button } from "@/components/button";
import { PageDots } from "@/components/page-dots";
import { TestimonialQuote, type TestimonialQuoteProps } from "@/components/testimonial-quote";

export interface LearnMoreStep {
  heading: string;
  bullets: string[];
  quote: TestimonialQuoteProps;
}

export interface LearnMoreModalProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Figma `Step` (1-based, controlled). */
  step?: number;
  defaultStep?: number;
  onStepChange?: (step: number) => void;
  title?: string;
  steps?: LearnMoreStep[];
  /** Picture shown left of the text; a 384×320 placeholder when omitted. */
  illustration?: React.ReactNode;
  previewLabel?: string;
  onPreview?: () => void;
  contactLabel?: string;
  onContact?: () => void;
  startLabel?: string;
  onStart?: () => void;
  /** Element that opens the modal, e.g. a "Learn more" Button. */
  trigger?: React.ReactNode;
  className?: string;
}

export const learnMoreSteps: LearnMoreStep[] = [
  {
    heading: "How It Works",
    bullets: [
      "End-of-Week: Employees get emailed and complete a 2 minute check-in",
      "Following Completion: Coach Bo processes the responses",
      "Monday Insights: Managers receive email reports and conversation summaries",
    ],
    quote: { quote: "I shared personal challenges with Bo and my manager reached out the same day.", attribution: "Team Member — Criteria Corp" },
  },
  {
    heading: "Why You Need It",
    bullets: [
      "No more ‘How was your week?’ guesswork",
      "Catch issues before they become crises",
      "Works in the tools you use everyday (email currently with Slack/Teams coming soon)",
    ],
    quote: { quote: "In the first week, I learned things my department leaders hadn’t heard yet.", attribution: "Josh Millet, CEO — Criteria" },
  },
  {
    heading: "What You Can Expect",
    bullets: [
      "Have meaningful 1:1’s instead of status updates",
      "50%+ weekly participation across teams",
      "Issues identified 2-4 weeks earlier than traditional methods",
    ],
    quote: { quote: "We’ve seen 20X more engagement and can build a proactive people strategy.", attribution: "Jillian Phelan, CPO — Criteria" },
  },
];

/**
 * Three-step modal explaining Weekly Check-Ins, over the Overlay. Closes on Esc, the close button or a click outside.
 *
 * Do: keep each step to three bullets and one quote.
 * Don't: open it without a user action.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-574
 */
export function LearnMoreModal({
  open,
  defaultOpen,
  onOpenChange,
  step,
  defaultStep = 1,
  onStepChange,
  title = "Learn more about Weekly Check-Ins",
  steps = learnMoreSteps,
  illustration,
  previewLabel = "Preview experience",
  onPreview,
  contactLabel = "Contact us",
  onContact,
  startLabel = "Start pilot",
  onStart,
  trigger,
  className,
}: LearnMoreModalProps) {
  const [inner, setInner] = React.useState(defaultStep);
  const current = Math.min(Math.max(step ?? inner, 1), steps.length);
  const go = (n: number) => { setInner(n); onStepChange?.(n); };
  const s = steps[current - 1];
  const contentRef = React.useRef<HTMLDivElement>(null);
  const last = current === steps.length;
  return (
    <Dialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger ? <Dialog.Trigger asChild>{trigger}</Dialog.Trigger> : null}
      <Dialog.Portal>
        <Dialog.Overlay asChild><Overlay className="z-40" /></Dialog.Overlay>
        <Dialog.Content
          data-slot="learn-more-modal"
          aria-describedby={undefined}
          ref={contentRef}
          tabIndex={-1}
          onOpenAutoFocus={(e) => { e.preventDefault(); contentRef.current?.focus(); }}
          className={cn("fixed top-1/2 left-1/2 z-50 flex -translate-x-1/2 -translate-y-1/2 flex-col gap-24 rounded-16 bg-surface-page p-24 shadow-elevation-5 outline-none", className)}
          style={{ width: 1200, maxWidth: "calc(100vw - 48px)" }}
        >
          <div className="flex items-center justify-between gap-16">
            <Dialog.Title className="text-text-primary type-heading-3-semibold">{title}</Dialog.Title>
            <Dialog.Close asChild><IconButton icon="xmark" label="Close" variant="ghost" size="md" /></Dialog.Close>
          </div>
          <div className="flex gap-24">
            <div className="flex shrink-0 items-center justify-center overflow-hidden rounded-12 bg-surface-secondary" style={{ width: 384, height: 320 }}>
              {illustration ?? <Icon icon="image" size={20} color="secondary" />}
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-24">
              <h3 className="text-text-primary type-heading-1-medium">{s.heading}</h3>
              <ul className="flex list-disc flex-col pl-24 text-text-primary type-body-1-regular">
                {s.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <TestimonialQuote {...s.quote} />
            </div>
          </div>
          <div className="flex items-center justify-between gap-16">
            <div className="flex flex-1">
              {current > 1 ? <IconButton icon="chevron-left" label="Previous step" variant="secondary" size="md" onClick={() => go(current - 1)} /> : null}
            </div>
            <PageDots active={current} count={steps.length} />
            <div className="flex flex-1 items-center justify-end gap-12">
              {last ? (
                <>
                  <Button variant="secondary" size="md" label={contactLabel} onClick={onContact} />
                  <Button variant="primary" size="md" label={startLabel} onClick={onStart} />
                </>
              ) : (
                <>
                  <Button variant="secondary" size="md" label={previewLabel} onClick={onPreview} />
                  <IconButton icon="chevron-right" label="Next step" variant="primary" size="md" onClick={() => go(current + 1)} />
                </>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
