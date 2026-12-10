import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/badge";
import { Button } from "@/components/button";
import { Icon } from "@/components/icon";

const copy = {
  employee: {
    overline: "WEEKLY MANAGER CHECK-INS",
    badge: { label: "BETA", tone: "info" as const },
    title: "Turn Weekly Check-ins into Career Acceleration",
    body: "AI-powered coaching that helps you understand your strengths, energy patterns, and development opportunities through simple weekly conversations.",
  },
  manager: {
    overline: "WEEKLY MANAGER CHECK-INS",
    badge: { label: "New", tone: "success" as const },
    title: "Turn Weekly Check-ins Into Management Superpowers",
    body: "AI-powered weekly conversations that give managers actionable insights and early warnings about their team’s wellbeing and performance.",
  },
};

export interface PromoBannerProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Figma `Audience`. Employee shows Learn more; Manager shows Book demo plus Learn more. */
  audience?: "employee" | "manager";
  overline?: string;
  badgeLabel?: string;
  title?: string;
  body?: string;
  /** Opens Learn More Modal. */
  onLearnMore?: React.MouseEventHandler<HTMLButtonElement>;
  /** Manager only. */
  onBookDemo?: React.MouseEventHandler<HTMLButtonElement>;
  /** Figma `Show illustration`. */
  showIllustration?: boolean;
  /** Illustration content (240×180). Defaults to a placeholder. */
  illustration?: React.ReactNode;
}

/**
 * Feature promotion banner on Surface/info. Employee shows a single Learn more; Manager shows Book demo plus Learn more.
 *
 * Do: open Learn More Modal from Learn more; show one banner per page at most.
 * Don't: use for system alerts or errors.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-456
 */
export function PromoBanner({
  audience = "employee", overline, badgeLabel, title, body, onLearnMore, onBookDemo, showIllustration = true, illustration, className, ...props
}: PromoBannerProps) {
  const c = copy[audience];
  return (
    <section data-slot="promo-banner" data-audience={audience} className={cn("flex items-center gap-32 rounded-16 bg-surface-info p-32", className)} {...props}>
      <div className="flex min-w-0 flex-1 flex-col gap-12">
        <div className="flex items-center gap-8">
          <span className="text-text-secondary type-label-3-semibold">{overline ?? c.overline}</span>
          <Badge tone={c.badge.tone} size="sm" label={badgeLabel ?? c.badge.label} />
        </div>
        <h2 className="text-text-primary type-heading-2-semibold">{title ?? c.title}</h2>
        <p className="text-text-secondary type-body-1-regular">{body ?? c.body}</p>
        <div className="flex items-center gap-12">
          {audience === "manager" ? <Button label="Book demo" onClick={onBookDemo} /> : null}
          <Button variant="secondary" label="Learn more" aria-haspopup="dialog" onClick={onLearnMore} />
        </div>
      </div>
      {showIllustration ? (
        <div className="flex shrink-0 items-center justify-center overflow-hidden rounded-16 bg-surface-secondary" style={{ width: 240, height: 180 }}>
          {illustration ?? <Icon icon="image" size={24} color="tertiary" />}
        </div>
      ) : null}
    </section>
  );
}
