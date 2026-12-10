import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/icon";

export interface IconLabelItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma `Label`. Two to four words. */
  label?: string;
  /** Figma `Icon` (instance swap → Font Awesome icon name). */
  icon?: IconName;
}

/**
 * Icon plus a short benefit label, used three-up inside Info Panel.
 *
 * Do: keep labels to 2–4 words.
 * Don't: use as a list of actions.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-101
 */
export function IconLabelItem({ label = "Reflect on experiences", icon = "route", className, ...props }: IconLabelItemProps) {
  return (
    <div data-slot="icon-label-item" className={cn("flex items-center gap-12", className)} {...props}>
      <Icon icon={icon} size={20} color="secondary" />
      <span className="min-w-0 flex-1 text-text-primary type-body-3-regular">{label}</span>
    </div>
  );
}
