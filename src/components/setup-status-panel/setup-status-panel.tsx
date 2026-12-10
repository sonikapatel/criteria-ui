import * as React from "react";
import { cn } from "@/lib/utils";
import { IconBox } from "@/components/icon-box";
import { ProgressRing } from "@/components/progress-ring";
import { Button } from "@/components/button";

export interface SetupStep {
  label: string;
  /** The chosen value, e.g. "104 employees". Omit for steps not yet set (shows —). */
  value?: string;
}

export interface SetupStatusPanelProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: string;
  /** Completion, 0–100. */
  progress?: number;
  steps?: SetupStep[];
  /** Figma `Ready`. Launch stays disabled until every step is complete. Defaults to true when every step has a value. */
  ready?: boolean;
  launchLabel?: string;
  onLaunch?: React.MouseEventHandler<HTMLButtonElement>;
}

/**
 * Right-rail setup summary, 4 grid columns (384px). Launch stays disabled until all steps are complete.
 *
 * Do: pair with Setup Accordions on the left; use — for steps not yet set.
 * Don't: enable Launch before every step is complete.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-245
 */
export function SetupStatusPanel({
  title = "Status",
  progress = 25,
  steps = [
    { label: "Org Setup", value: "10,000 employees" },
    { label: "Who receives Check-Ins?", value: "104 employees" },
    { label: "Who receives reports?" },
  ],
  ready,
  launchLabel = "Launch Check-Ins",
  onLaunch,
  className,
  ...props
}: SetupStatusPanelProps) {
  const isReady = ready ?? steps.every((s) => !!s.value);
  return (
    <section data-slot="setup-status-panel" className={cn("flex flex-col gap-16 rounded-16 bg-surface-page p-16 ring-1 ring-inset ring-border-subtle", className)} {...props}>
      <div className="flex items-center gap-12">
        <IconBox icon="rocket" tone="warning" />
        <h3 className="min-w-0 flex-1 text-text-primary type-label-1-semibold">{title}</h3>
        <ProgressRing progress={progress} />
      </div>
      <dl className="flex flex-col gap-16">
        {steps.map((s) => (
          <div key={s.label} className="flex items-center gap-8">
            <dt className="min-w-0 flex-1 text-text-primary type-label-2-medium">{s.label}</dt>
            <dd className="text-text-secondary type-body-3-regular">{s.value ?? "—"}</dd>
          </div>
        ))}
      </dl>
      <Button className="w-full" label={launchLabel} disabled={!isReady} onClick={onLaunch} />
    </section>
  );
}
