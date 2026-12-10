import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const tagVariants = cva(
  "inline-flex w-fit items-center gap-4 whitespace-nowrap rounded-4 px-8 py-4 text-text-primary type-label-2-semibold",
  {
    variants: {
      /** Figma `Tone`. Use Neutral when the tag carries no status meaning. */
      tone: {
        info: "bg-surface-info-hover",
        warning: "bg-surface-warning-hover",
        success: "bg-surface-success-hover",
        neutral: "bg-surface-neutral-hover",
        error: "bg-surface-error-hover",
      },
    },
    defaultVariants: { tone: "info" },
  },
);

export interface TagProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children">, VariantProps<typeof tagVariants> {
  /** Figma `Label`. */
  label?: string;
  children?: React.ReactNode;
}

/**
 * Squared count or owner tag, such as "23 check-ins" or "S/O Aiyu Chen".
 * Used in section headers, selection panels and project cards.
 *
 * Do: use for counts, owners and selected items; use Neutral when there is no status meaning.
 * Don't: use for status (use Badge or Status Label); round to a pill (that is Badge).
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-498
 */
export function Tag({ tone, label = "23 check-ins", children, className, ...props }: TagProps) {
  return (
    <span data-slot="tag" className={cn(tagVariants({ tone }), className)} {...props}>
      {children ?? label}
    </span>
  );
}
