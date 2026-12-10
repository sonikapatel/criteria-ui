import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/button";

export interface WizardFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Figma `Show back`. Hide on the first step. */
  showBack?: boolean;
  /** Figma `State=Continue disabled`: keep Continue disabled until the step is valid. */
  continueDisabled?: boolean;
  backLabel?: string;
  continueLabel?: string;
  onBack?: React.MouseEventHandler<HTMLButtonElement>;
  onContinue?: React.MouseEventHandler<HTMLButtonElement>;
}

/**
 * Sticky footer for setup wizard steps: Back (Ghost) and Continue (Primary).
 *
 * Do: keep pinned to the bottom of the wizard; hide Back on the first step.
 * Don't: add more than two actions.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-329
 */
export function WizardFooter({
  showBack = true, continueDisabled = false, backLabel = "Back", continueLabel = "Continue", onBack, onContinue, className, ...props
}: WizardFooterProps) {
  return (
    <footer
      data-slot="wizard-footer"
      className={cn("sticky bottom-0 flex w-full items-center justify-between border-t border-border-subtle bg-surface-page px-24 py-16", className)}
      {...props}
    >
      {showBack ? <Button variant="ghost" label={backLabel} onClick={onBack} /> : null}
      <Button className="ml-auto" label={continueLabel} disabled={continueDisabled} onClick={onContinue} />
    </footer>
  );
}
