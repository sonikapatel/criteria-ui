import * as React from "react";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/section-header";
import { ScoreScale, type ScoreScaleProps } from "@/components/score-scale";
import { Button } from "@/components/button";

export interface ScoreAdjustCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSubmit"> {
  title?: string;
  meta?: string;
  /** One Score Scale per adjustable score (Mood, Progress). */
  scales?: ScoreScaleProps[];
  /** Figma `Note`: what can't be changed here and where to explain. */
  note?: string;
  saveLabel?: string;
  cancelLabel?: string;
  onSave?: React.MouseEventHandler<HTMLButtonElement>;
  onCancel?: React.MouseEventHandler<HTMLButtonElement>;
}

const defaultScales: ScoreScaleProps[] = [
  { label: "Mood", defaultValue: 4, showHint: true, hint: "Bo suggested 4 · unchanged" },
  { label: "Progress", defaultValue: 2, showHint: true, hint: "Changed from 3 · Bo suggested 3" },
];

/**
 * Lets the employee change Bo's suggested scores before saving.
 *
 * Do: show what Bo suggested in each hint so changes are visible.
 * Don't: let this card send anything without Save.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=72-808
 */
export function ScoreAdjustCard({
  title = "Adjust your scores",
  meta = "Week of Dec 8 – 12",
  scales = defaultScales,
  note = "Support needed stays at 1 blocker (analytics access). You can also tell Bo why in the chat below.",
  saveLabel = "Save scores",
  cancelLabel = "Cancel",
  onSave,
  onCancel,
  className,
  ...props
}: ScoreAdjustCardProps) {
  return (
    <section data-slot="score-adjust-card" className={cn("flex flex-col gap-16 rounded-16 bg-surface-page p-24 ring-1 ring-inset ring-border-subtle", className)} {...props}>
      <SectionHeader size="small" title={title} showMeta meta={meta} />
      {scales.map((s) => <ScoreScale key={s.label} {...s} />)}
      {note ? <p className="text-text-primary type-body-3-regular">{note}</p> : null}
      <div className="flex gap-12">
        <Button variant="primary" size="md" label={saveLabel} onClick={onSave} />
        <Button variant="ghost" size="md" label={cancelLabel} onClick={onCancel} />
      </div>
    </section>
  );
}
