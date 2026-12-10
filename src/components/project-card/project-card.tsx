import * as React from "react";
import { cn } from "@/lib/utils";
import { Tag } from "@/components/tag";

export interface ProjectCardLink {
  label: string;
  href?: string;
}

export interface ProjectCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Figma `Title`. */
  title?: string;
  /** Figma `Link 1`, `Link 2` (and `Show link 2`), as a list. */
  links?: ProjectCardLink[];
  /** Sign-off Tag text, e.g. "S/O Aiyu Chen". */
  signOff?: string;
  /** Figma `Show thumbnail`. */
  showThumbnail?: boolean;
  /** Thumbnail content (80px tall). Defaults to an empty page-colored box. */
  thumbnail?: React.ReactNode;
}

/**
 * Completed project in Career History, with a sign-off Tag. The yellow Surface/warning fill is a brand accent,
 * not a warning.
 *
 * Do: keep the Surface/warning fill for all project cards.
 * Don't: read the yellow as a warning state.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-761
 */
export function ProjectCard({
  title = "Design System Organization in Figma",
  links = [{ label: "Criteria UI Library" }, { label: "Criteria Platform Library" }],
  signOff = "S/O Aiyu Chen",
  showThumbnail = true,
  thumbnail,
  className,
  ...props
}: ProjectCardProps) {
  return (
    <article data-slot="project-card" className={cn("flex flex-col gap-8 rounded-16 bg-surface-warning p-16", className)} {...props}>
      {showThumbnail ? <div className="h-80 overflow-hidden rounded-8 bg-surface-page">{thumbnail}</div> : null}
      <h3 className="text-text-primary type-label-1-semibold">{title}</h3>
      {links.map((l) =>
        l.href ? (
          <a key={l.label} href={l.href} className="w-fit rounded-4 text-text-secondary type-body-3-regular underline-offset-2 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-border-focus">{l.label}</a>
        ) : (
          <span key={l.label} className="text-text-secondary type-body-3-regular">{l.label}</span>
        ),
      )}
      {signOff ? <Tag tone="neutral" label={signOff} /> : null}
    </article>
  );
}
