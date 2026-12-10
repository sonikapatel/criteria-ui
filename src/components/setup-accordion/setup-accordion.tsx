import * as React from "react";
import { Collapsible } from "radix-ui";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/icon";
import { IconBox } from "@/components/icon-box";
import { StepStatus, type StepStatusProps } from "@/components/step-status";
import { InfoPanel, type InfoPanelProps } from "@/components/info-panel";
import { Button } from "@/components/button";

export interface SetupAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Figma `Title`. */
  title?: string;
  /** Figma `Subtitle`, e.g. "32 employees". */
  subtitle?: string;
  /** Figma `Open` (controlled). */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Figma `Progress`. */
  progress?: "incomplete" | "complete";
  /** Optional overrides for the Step Status text. */
  status?: Omit<StepStatusProps, "type">;
  icon?: IconName;
  description?: string;
  info?: InfoPanelProps;
  previewLabel?: string;
  editLabel?: string;
  onPreview?: React.MouseEventHandler<HTMLButtonElement>;
  onEdit?: React.MouseEventHandler<HTMLButtonElement>;
}

/**
 * One step of Check-Ins setup that expands to explain it and offer its actions.
 *
 * Do: keep one step open at a time.
 * Don't: hide required actions inside a collapsed step without a status.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-187
 */
export function SetupAccordion({
  title = "Who receives Weekly Check-ins?",
  subtitle = "32 employees",
  open,
  defaultOpen = false,
  onOpenChange,
  progress = "incomplete",
  status,
  icon = "chart-line",
  description = "Choose participants for structured weekly reflection sessions that help employees bring deeper insights to their manager conversations.",
  info = { intro: "Employees selected will be prompted to engage with structured weekly reflection sessions to:" },
  previewLabel = "Preview Check-Ins",
  editLabel = "Edit Recipients",
  onPreview,
  onEdit,
  className,
  ...props
}: SetupAccordionProps) {
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;
  const change = (v: boolean) => { setInner(v); onOpenChange?.(v); };
  return (
    <Collapsible.Root open={isOpen} onOpenChange={change} asChild>
      <div data-slot="setup-accordion" data-progress={progress} className={cn("flex flex-col gap-16 rounded-16 bg-surface-page p-24 ring-1 ring-inset ring-border-subtle", className)} {...props}>
        <Collapsible.Trigger className="flex w-full cursor-pointer items-center gap-16 rounded-8 text-left outline-none focus-visible:ring-2 focus-visible:ring-border-focus">
          <Icon icon={isOpen ? "chevron-up" : "chevron-down"} size={16} color="secondary" />
          <IconBox icon={icon} tone="info" />
          <span className="flex min-w-0 flex-1 flex-col gap-4">
            <span className="text-text-primary type-label-1-semibold">{title}</span>
            {subtitle ? <span className="text-text-tertiary type-body-2-regular">{subtitle}</span> : null}
          </span>
          <StepStatus type={progress} {...status} />
        </Collapsible.Trigger>
        <Collapsible.Content className="flex flex-col gap-16 pl-32">
          {description ? <p className="text-text-secondary type-body-2-regular">{description}</p> : null}
          <InfoPanel {...info} />
          <div className="flex gap-8">
            <Button variant="secondary" size="sm" label={previewLabel} onClick={onPreview} />
            <Button variant="primary" size="sm" label={editLabel} onClick={onEdit} />
          </div>
        </Collapsible.Content>
      </div>
    </Collapsible.Root>
  );
}
