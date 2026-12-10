import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/icon";

export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center whitespace-nowrap select-none cursor-pointer",
    "transition-colors outline-none",
    "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-border-focus",
    "disabled:cursor-not-allowed aria-disabled:cursor-not-allowed",
  ],
  {
    variants: {
      /** Figma `Variant`. */
      variant: {
        primary: [
          "bg-surface-action text-text-on-action",
          "hover:bg-surface-action-hover active:bg-surface-info-strong-hover",
          "disabled:bg-surface-disabled disabled:text-text-disabled",
        ],
        secondary: [
          "bg-surface-page text-text-action ring-1 ring-inset ring-border-secondary",
          "hover:bg-surface-action-hover-light hover:text-text-action-hover hover:ring-border-action",
          "active:bg-surface-info-hover active:text-text-action-hover active:ring-border-action-hover",
          "disabled:bg-surface-page disabled:text-text-disabled disabled:ring-border-disabled",
        ],
        ghost: [
          "bg-transparent text-text-action",
          "hover:bg-surface-action-hover-light hover:text-text-action-hover",
          "active:bg-surface-info-hover active:text-text-action-hover",
          "disabled:bg-transparent disabled:text-text-disabled",
        ],
      },
      /** Figma `Size`. */
      size: {
        sm: "gap-4 px-12 py-8 type-label-3-semibold",
        md: "gap-8 px-16 py-12 type-label-2-semibold",
      },
      /** Figma `Shape`. Rounded for app chrome, Pill for chat. */
      shape: {
        rounded: "rounded-12",
        pill: "rounded-full",
      },
    },
    defaultVariants: { variant: "primary", size: "sm", shape: "rounded" },
  },
);

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">,
    VariantProps<typeof buttonVariants> {
  /** Figma `Label`. Button text. `children` takes precedence if both are given. */
  label?: string;
  children?: React.ReactNode;
  /** Figma `Show leading icon`. Defaults to true when `leadingIcon` is set. */
  showLeadingIcon?: boolean;
  /** Figma `Leading icon` (instance swap → Font Awesome icon name). */
  leadingIcon?: IconName;
  /** Figma `Show trailing icon`. Defaults to true when `trailingIcon` is set. */
  showTrailingIcon?: boolean;
  /** Figma `Trailing icon` (instance swap → Font Awesome icon name). */
  trailingIcon?: IconName;
  /** Render as the child element (e.g. a link) while keeping Button styles. */
  asChild?: boolean;
}

/**
 * Primary action control. Use for submitting, confirming and navigating to the next step.
 * Rounded shape is for app chrome; Pill shape is for chat surfaces.
 *
 * Do: one Primary per view or card; short verb labels; Pill in chat, Rounded elsewhere;
 * keep `disabled` until a form or step is valid.
 * Don't: two Primary buttons side by side; Ghost for destructive or primary actions;
 * mix Pill and Rounded in one action group.
 *
 * Hover, Pressed and Focus are browser states. Figma `State=Disabled` → `disabled`.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-407
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant,
    size,
    shape,
    label,
    children,
    showLeadingIcon,
    leadingIcon,
    showTrailingIcon,
    trailingIcon,
    asChild = false,
    className,
    type,
    ...props
  },
  ref,
) {
  const Comp = asChild ? Slot.Root : "button";
  const lead = (showLeadingIcon ?? !!leadingIcon) && leadingIcon;
  const trail = (showTrailingIcon ?? !!trailingIcon) && trailingIcon;
  const content = asChild ? (
    children
  ) : (
    <>
      {lead ? <Icon icon={lead} size={16} color="inherit" /> : null}
      {children ?? label}
      {trail ? <Icon icon={trail} size={16} color="inherit" /> : null}
    </>
  );
  return (
    <Comp
      ref={ref}
      data-slot="button"
      data-variant={variant ?? "primary"}
      type={asChild ? undefined : (type ?? "button")}
      className={cn(buttonVariants({ variant, size, shape }), className)}
      {...props}
    >
      {content}
    </Comp>
  );
});
