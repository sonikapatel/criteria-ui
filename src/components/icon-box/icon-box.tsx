import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/icon";

const toneStyle = {
  info: { box: "bg-surface-info", icon: "action" },
  success: { box: "bg-surface-success", icon: "success" },
  error: { box: "bg-surface-error", icon: "error" },
  warning: { box: "bg-surface-warning", icon: "warning" },
} as const;

export interface IconBoxProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Figma `Icon` (instance swap → Font Awesome icon name). */
  icon?: IconName;
  /** Figma `Tone`. */
  tone?: keyof typeof toneStyle;
}

/**
 * 40px tinted icon container for setup steps and panels. Decorative (hidden from screen readers).
 *
 * Do: use a distinct tone per setup step for scanability.
 * Don't: make it clickable.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-59
 */
export function IconBox({ icon = "circle-check", tone = "info", className, ...props }: IconBoxProps) {
  const t = toneStyle[tone];
  return (
    <span
      aria-hidden
      data-slot="icon-box"
      className={cn("inline-flex size-40 shrink-0 items-center justify-center rounded-8 p-10", t.box, className)}
      {...props}
    >
      <Icon icon={icon} size={20} color={t.icon} />
    </span>
  );
}
