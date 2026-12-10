import * as React from "react";
import { cn } from "@/lib/utils";
import { Tag } from "@/components/tag";
import { Button } from "@/components/button";
import { TabBar, type TabBarProps } from "@/components/tab-bar";

export interface SectionHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Figma `Title`. */
  title?: string;
  /** Figma `Size`: Small = H3 (heading-3), Large = H2 (heading-2). */
  size?: "small" | "large";
  /** Figma `Show tag`. Defaults to true when `tagLabel` is set. */
  showTag?: boolean;
  /** Info Tag text, e.g. "Powered by AI". */
  tagLabel?: string;
  /** Figma `Show meta`. Defaults to true when `meta` is set. */
  showMeta?: boolean;
  /** Figma `Meta`. */
  meta?: string;
  /** Figma `Show action`. Defaults to true when `actionLabel` is set. Ghost md Button. */
  showAction?: boolean;
  actionLabel?: string;
  onAction?: React.MouseEventHandler<HTMLButtonElement>;
  /** Figma `Show tabs`: pass Tab Bar props to show one on the right. */
  tabs?: TabBarProps;
}

/**
 * Card or section heading with an optional tag, and on the right one of: meta text, a Ghost action or a Tab Bar.
 *
 * Do: show only one right-side element at a time.
 * Don't: use for page titles (use Page Header).
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-558
 */
export function SectionHeader({
  title = "Section title", size = "small", showTag, tagLabel, showMeta, meta, showAction, actionLabel, onAction, tabs, className, ...props
}: SectionHeaderProps) {
  const H = size === "large" ? "h2" : "h3";
  return (
    <header data-slot="section-header" className={cn("flex w-full flex-wrap items-center justify-between gap-16", className)} {...props}>
      <div className="flex items-center gap-12">
        <H className={cn("text-text-primary", size === "large" ? "type-heading-2-semibold" : "type-heading-3-semibold")}>{title}</H>
        {(showTag ?? !!tagLabel) && tagLabel ? <Tag tone="info" label={tagLabel} /> : null}
      </div>
      <div className="flex items-center gap-12">
        {(showMeta ?? !!meta) && meta ? <span className="text-text-secondary type-body-2-regular">{meta}</span> : null}
        {(showAction ?? !!actionLabel) && actionLabel ? <Button variant="ghost" label={actionLabel} onClick={onAction} /> : null}
        {tabs ? <TabBar {...tabs} /> : null}
      </div>
    </header>
  );
}
