import * as React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { fas } from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { cn } from "@/lib/utils";

const byName = new Map<string, IconDefinition>();
for (const def of Object.values(fas) as IconDefinition[]) {
  byName.set(def.iconName, def);
  for (const alias of def.icon[2] ?? []) if (typeof alias === "string") byName.set(alias, def);
}

/** Any Font Awesome 6/7 Free Solid icon name, e.g. "circle-check", "paper-plane". */
export type IconName = string;

const colorClass = {
  inherit: "",
  primary: "text-icon-primary",
  secondary: "text-icon-secondary",
  tertiary: "text-icon-tertiary",
  action: "text-icon-action",
  "on-action": "text-icon-on-action",
  disabled: "text-icon-disabled",
  success: "text-icon-success",
  error: "text-icon-error",
  warning: "text-icon-warning",
  "on-inverse": "text-icon-on-inverse",
  "on-inverse-subtle": "text-icon-on-inverse-subtle",
} as const;

export interface IconProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "color"> {
  /** Figma `Glyph`. Font Awesome Free Solid icon name, exactly as typed in Figma. */
  icon: IconName | IconDefinition;
  /** Figma `Size`. Square size in px. */
  size?: 12 | 16 | 20 | 24 | 32;
  /** Icon/* color token. Default `primary` (as in Figma); use `inherit` inside components that set the color. */
  color?: keyof typeof colorClass;
  /** Accessible label. Leave empty for decorative icons (hidden from screen readers). */
  label?: string;
}

/**
 * Icon glyph from Font Awesome 6 Free Solid. Set `icon` to the icon name.
 * Used inside Buttons, Icon Buttons, Nav Items and cards for visual cues.
 *
 * Usage: override color only with Icon/* tokens; match size to the host (16 in buttons);
 * pair icon-only use with an accessible label.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=25-63
 */
export function Icon({ icon, size = 16, color = "primary", label, className, ...props }: IconProps) {
  const def = typeof icon === "string" ? byName.get(icon) : icon;
  if (!def && import.meta.env.DEV) console.warn(`[check-ins-ui] Unknown icon "${String(icon)}"`);
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-slot="icon"
      className={cn("inline-flex shrink-0 items-center justify-center", colorClass[color], className)}
      style={{ width: size, height: size, fontSize: size }}
      {...props}
    >
      {def ? <FontAwesomeIcon icon={def} style={{ width: size, height: size }} /> : null}
    </span>
  );
}

/** True if `name` is a known Font Awesome Free Solid icon. */
export const isIconName = (name: string) => byName.has(name);
