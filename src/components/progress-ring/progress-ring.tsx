import * as React from "react";
import { cn } from "@/lib/utils";

const SIZE = 24;
const STROKE = SIZE * 0.11; // Figma inner radius ratio 0.78 → ring thickness 2.64px
const R = SIZE / 2 - STROKE / 2;
const C = 2 * Math.PI * R;

export interface ProgressRingProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma `Progress`: 0–100 (Figma shows 0/25/50/75/100; any value works in code). */
  progress?: number;
  /** Figma `Show label`. Show it when the ring stands alone. */
  showLabel?: boolean;
  /** Label text. Defaults to "<progress>% complete". */
  label?: string;
}

/**
 * Setup completion ring: Surface/secondary track with an Icon/action progress segment, plus an optional label.
 *
 * Do: show the label when the ring stands alone.
 * Don't: use for loading or indeterminate progress.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-85
 */
export function ProgressRing({ progress = 0, showLabel = true, label, className, ...props }: ProgressRingProps) {
  const p = Math.max(0, Math.min(100, Math.round(progress)));
  const text = label ?? `${p}% complete`;
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={p}
      aria-label={text}
      data-slot="progress-ring"
      className={cn("inline-flex items-center gap-8", className)}
      {...props}
    >
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden className="shrink-0 -rotate-90">
        <circle cx={SIZE / 2} cy={SIZE / 2} r={R} fill="none" strokeWidth={STROKE} style={{ stroke: "var(--surface-secondary)" }} />
        {p > 0 ? (
          <circle cx={SIZE / 2} cy={SIZE / 2} r={R} fill="none" strokeWidth={STROKE} strokeDasharray={`${(p / 100) * C} ${C}`} style={{ stroke: "var(--icon-action)" }} />
        ) : null}
      </svg>
      {showLabel ? <span className="text-text-secondary type-body-3-medium">{text}</span> : null}
    </div>
  );
}
