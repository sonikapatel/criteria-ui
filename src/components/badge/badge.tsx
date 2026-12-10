import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const badgeVariants = cva("inline-flex w-fit items-center gap-4 whitespace-nowrap rounded-full py-4", {
  variants: {
    /** Figma `Tone`. Pick by meaning, not color. */
    tone: {
      info: "bg-surface-info text-text-info",
      neutral: "bg-surface-neutral text-text-neutral",
      success: "bg-surface-success text-text-success",
      warning: "bg-surface-warning text-text-warning",
      error: "bg-surface-error text-text-error",
    },
    /** Figma `Size`. */
    size: { sm: "px-8 type-label-3-semibold", md: "px-12 type-label-2-semibold" },
  },
  defaultVariants: { tone: "info", size: "sm" },
});

export interface BadgeProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children">, VariantProps<typeof badgeVariants> {
  /** Figma `Label`. 1–4 words. */
  label?: string;
  children?: React.ReactNode;
}

/**
 * Pill status label for context such as "Shared with Sam", "Review before sending" or "Private".
 * Tone maps to Check-Ins semantic surfaces. Not interactive.
 *
 * Do: keep labels to 1–4 words; pick the tone by meaning; use in Notice Bar, Summary Card and Thread Divider.
 * Don't: make badges clickable (use Button or Tag); stack more than two badges; use for counts (use Tag).
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-485
 */
export function Badge({ tone, size, label = "Shared with Sam", children, className, ...props }: BadgeProps) {
  return (
    <span data-slot="badge" className={cn(badgeVariants({ tone, size }), className)} {...props}>
      {children ?? label}
    </span>
  );
}
