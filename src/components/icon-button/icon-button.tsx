import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/icon";

export const iconButtonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center rounded-full p-8 cursor-pointer select-none transition-colors outline-none",
    "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-border-focus",
    "disabled:cursor-not-allowed",
  ],
  {
    variants: {
      /** Figma `Variant`. */
      variant: {
        primary: [
          "bg-surface-action text-icon-on-action hover:bg-surface-action-hover active:bg-surface-info-strong-hover",
          "disabled:bg-surface-disabled disabled:text-icon-disabled",
        ],
        secondary: [
          "bg-surface-page text-icon-secondary ring-1 ring-inset ring-border-secondary",
          "hover:bg-surface-action-hover-light hover:text-icon-action hover:ring-border-action active:bg-surface-info-hover",
          "disabled:bg-surface-page disabled:text-icon-disabled disabled:ring-border-disabled",
        ],
        ghost: [
          "bg-transparent text-icon-secondary hover:bg-surface-action-hover-light hover:text-icon-action active:bg-surface-info-hover",
          "disabled:bg-transparent disabled:text-icon-disabled",
        ],
      },
      /** Figma `Size`. In Figma both sizes are currently 32px with a 16px glyph. */
      size: { sm: "", md: "" },
    },
    defaultVariants: { variant: "primary", size: "sm" },
  },
);

export interface IconButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">,
    VariantProps<typeof iconButtonVariants> {
  /** Figma `Icon` (instance swap → Font Awesome icon name). */
  icon: IconName;
  /** Accessible name, required because there is no visible text (e.g. "Send", "Close"). */
  label: string;
}

/**
 * Circular icon-only action, such as chat Send, close or collapse.
 *
 * Do: give every instance an accessible name (`label`); use Ghost for close, menu and pagination arrows;
 * use Primary for the chat Send action.
 * Don't: use for actions whose icon is not universally understood; add a text label (use Button with
 * `leadingIcon` instead); resize the circle manually.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-463
 */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, variant, size, className, type, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type ?? "button"}
      aria-label={label}
      title={props.title ?? label}
      data-slot="icon-button"
      className={cn(iconButtonVariants({ variant, size }), className)}
      {...props}
    >
      <Icon icon={icon} size={16} color="inherit" />
    </button>
  );
});
