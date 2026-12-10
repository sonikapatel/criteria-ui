import * as React from "react";
import { cn } from "@/lib/utils";
import { Tab } from "@/components/tab";

export interface TabBarItem {
  value: string;
  label: string;
}

export interface TabBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** The tabs (Figma: Tab instances inside the bar). 2–5 items. */
  items: TabBarItem[];
  /** Selected tab value (controlled). */
  value?: string;
  /** Initially selected value (uncontrolled). Defaults to the first item. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Accessible name for the tab list, e.g. "Time range". */
  label?: string;
}

/**
 * Segmented tab bar on a Surface/primary track. Switches views of the same content (Week / Month).
 * Used in Section Header and Chart Card. Arrow keys move between tabs.
 *
 * Do: use 2–5 tabs; switch views of the same content.
 * Don't: use for page-level navigation; leave no tab selected.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-180
 */
export function TabBar({ items, value, defaultValue, onValueChange, label, className, ...props }: TabBarProps) {
  const [inner, setInner] = React.useState(defaultValue ?? items[0]?.value);
  const current = value ?? inner;
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const select = (v: string) => {
    if (value === undefined) setInner(v);
    onValueChange?.(v);
  };
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const last = items.length - 1;
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    refs.current[next]?.focus();
    select(items[next].value);
  };
  return (
    <div
      role="tablist"
      aria-label={label}
      data-slot="tab-bar"
      className={cn("inline-flex w-fit items-center gap-8 rounded-8 bg-surface-primary p-8", className)}
      {...props}
    >
      {items.map((item, i) => (
        <Tab
          key={item.value}
          ref={(el) => {
            refs.current[i] = el;
          }}
          label={item.label}
          active={item.value === current}
          onClick={() => select(item.value)}
          onKeyDown={(e) => onKeyDown(e, i)}
        />
      ))}
    </div>
  );
}
