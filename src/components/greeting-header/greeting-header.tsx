import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/icon";

export interface GreetingHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Figma `Title`, e.g. "Happy Monday, Medhaswi!". Use the person's first name. */
  title?: string;
  /** Figma `Subtitle`. */
  subtitle?: string;
  /** Figma `Show avatar`: the Bo avatar. */
  showAvatar?: boolean;
}

/**
 * Personalized page greeting with a Bo avatar.
 *
 * Do: use the person's first name; use once at the top of the home page.
 * Don't: use as a section heading.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-375
 */
export function GreetingHeader({ title = "Happy Monday!", subtitle, showAvatar = true, className, ...props }: GreetingHeaderProps) {
  return (
    <header data-slot="greeting-header" className={cn("flex w-full items-center gap-24", className)} {...props}>
      {showAvatar ? (
        <span className="inline-flex size-80 shrink-0 items-center justify-center rounded-full bg-surface-secondary">
          <Icon icon="robot" size={24} color="secondary" />
        </span>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <h1 className="text-text-primary type-heading-1-semibold">{title}</h1>
        {subtitle ? <p className="text-text-secondary type-body-1-regular">{subtitle}</p> : null}
      </div>
    </header>
  );
}
