import * as React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faArrowRight,
  faArrowUp,
  faTableCellsLarge,
  faAnglesLeft,
  faChartSimple,
  faFolder,
  faUsers,
  faComment,
  faGear,
  faChartLine,
  faBuilding,
  faUser,
  faClipboardList,
  faCheck,
  faRoute,
  faMagnifyingGlass,
  faComments,
  faChevronDown,
  faChevronUp,
  faRocket,
  faLink,
  faQuoteLeft,
  faRobot,
  faSnowflake,
  faEllipsis,
  faImage,
  faXmark,
  faChevronRight,
  faChevronLeft,
  faCirclePlus,
  faUserCheck,
  faSitemap,
  faCircleCheck,
  faPaperPlane,
  faPen,
} from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { cn } from "@/lib/utils";

/**
 * Built-in icons: every glyph used in the Figma file (plus a few common ones).
 * Importing them one by one keeps app bundles small. Apps add others with `registerIcons`.
 */
const builtIn: IconDefinition[] = [
  faPlus,
  faArrowRight,
  faArrowUp,
  faTableCellsLarge,
  faAnglesLeft,
  faChartSimple,
  faFolder,
  faUsers,
  faComment,
  faGear,
  faChartLine,
  faBuilding,
  faUser,
  faClipboardList,
  faCheck,
  faRoute,
  faMagnifyingGlass,
  faComments,
  faChevronDown,
  faChevronUp,
  faRocket,
  faLink,
  faQuoteLeft,
  faRobot,
  faSnowflake,
  faEllipsis,
  faImage,
  faXmark,
  faChevronRight,
  faChevronLeft,
  faCirclePlus,
  faUserCheck,
  faSitemap,
  faCircleCheck,
  faPaperPlane,
  faPen,
];

const byName = new Map<string, IconDefinition>();
/**
 * Make more Font Awesome Free Solid icons available by name, once at app start:
 * `import { faTrash } from "@fortawesome/free-solid-svg-icons"; registerIcons(faTrash);`
 */
export function registerIcons(...defs: IconDefinition[]) {
  for (const def of defs) {
    byName.set(def.iconName, def);
    for (const alias of def.icon[2] ?? []) if (typeof alias === "string") byName.set(alias, def);
  }
}
registerIcons(...builtIn);

/** A Font Awesome Free Solid icon name as typed in Figma, e.g. "circle-check". Built in: every icon used in Figma; others via `registerIcons`. */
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
  if (!def && import.meta.env.DEV) console.warn(`[@criteria/ui] Icon "${String(icon)}" is not registered. Call registerIcons(fa…) once at app start, or pass the icon definition.`);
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

/** True if `name` is registered (built in or added with `registerIcons`). */
export const isIconName = (name: string) => byName.has(name);
