import * as React from "react";
import { cn } from "@/lib/utils";
import { Tab } from "@/components/tab";

export interface ScoreScaleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Figma `Label`, e.g. "Mood". */
  label?: string;
  /** Figma `Show hint`. Defaults to true when `hint` is set. */
  showHint?: boolean;
  /** Figma `Hint`: what Bo suggested, e.g. "Bo suggested 4 · unchanged". */
  hint?: string;
  /** Figma `Selected`: 1–5 (controlled). */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
}

/**
 * Lets someone adjust a 1–5 check-in score Bo suggested. Built from Tab segments; behaves as a radio group
 * (arrow keys move the choice). Use one per score inside Score Adjust Card.
 *
 * Do: show what Bo suggested in the hint; use one scale per score.
 * Don't: use for more or fewer than 5 options.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=72-664
 */
export function ScoreScale({ label = "Mood", showHint, hint, value, defaultValue = 3, onValueChange, className, ...props }: ScoreScaleProps) {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value ?? inner;
  const id = React.useId();
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const choose = (v: number, focus = false) => {
    const n = Math.min(5, Math.max(1, v));
    if (value === undefined) setInner(n);
    onValueChange?.(n);
    if (focus) refs.current[n - 1]?.focus();
  };
  return (
    <div data-slot="score-scale" className={cn("flex flex-col gap-8", className)} {...props}>
      <span id={id} className="text-text-primary type-label-2-medium">{label}</span>
      <div
        role="radiogroup"
        aria-labelledby={id}
        className="flex gap-8 rounded-8 bg-surface-primary p-8"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); choose(current + 1, true); }
          if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); choose(current - 1, true); }
        }}
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <Tab
            key={n}
            ref={(el) => { refs.current[n - 1] = el; }}
            label={String(n)}
            active={n === current}
            role="radio"
            aria-checked={n === current}
            aria-selected={undefined}
            onClick={() => choose(n)}
            className="flex-1"
          />
        ))}
      </div>
      {(showHint ?? !!hint) && hint ? <p className="text-text-primary type-body-3-regular">{hint}</p> : null}
    </div>
  );
}
