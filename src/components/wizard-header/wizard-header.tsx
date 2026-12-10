import * as React from "react";
import { cn } from "@/lib/utils";
import { IconBox, type IconBoxProps } from "@/components/icon-box";
import { IconButton } from "@/components/icon-button";
import { StepProgress } from "@/components/step-progress";

export interface WizardHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Figma `Title`. */
  title?: string;
  /** Figma `Subtitle`. */
  subtitle?: string;
  /** Icon in the Info Icon Box. */
  icon?: IconBoxProps["icon"];
  /** Figma `Show close`. Keep the close control. */
  showClose?: boolean;
  onClose?: React.MouseEventHandler<HTMLButtonElement>;
  /** Current step for the Step Progress line. */
  step?: number;
  /** Total steps. */
  totalSteps?: number;
}

/**
 * Full-width header for setup wizards: icon, title, subtitle, close, and a Step Progress line at the bottom.
 *
 * Do: update Step Progress per step.
 * Don't: remove the close control.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-710
 */
export function WizardHeader({
  title = "Who receives Weekly Check-Ins?", subtitle, icon = "user", showClose = true, onClose, step = 1, totalSteps = 4, className, ...props
}: WizardHeaderProps) {
  return (
    <header data-slot="wizard-header" className={cn("flex w-full flex-col gap-16 border-b border-border-subtle bg-surface-page pt-16", className)} {...props}>
      <div className="flex items-center gap-16 pr-32 pl-24">
        <IconBox icon={icon} tone="info" />
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <h2 className="text-text-primary type-heading-3-semibold">{title}</h2>
          {subtitle ? <p className="text-text-secondary type-body-3-regular">{subtitle}</p> : null}
        </div>
        {showClose ? <IconButton variant="ghost" size="md" icon="xmark" label="Close" onClick={onClose} /> : null}
      </div>
      <StepProgress step={step} total={totalSteps} />
    </header>
  );
}
