import * as React from "react";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/section-header";
import type { TabBarProps } from "@/components/tab-bar";

export interface ChartCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Figma `Title`. */
  title?: string;
  /** Range switcher in the header (Figma's Tab Bar), e.g. Past 30 / 90 / 365 days. */
  tabs?: TabBarProps;
  /** Figma `Show summary`. Defaults to true when `summary` is set. */
  showSummary?: boolean;
  /** Figma `Summary overline`, e.g. "Over the past 4 weeks". */
  summaryOverline?: string;
  /** Figma `Summary`: the takeaway, not a data readout. */
  summary?: string;
  /** Figma `Type`: put exactly one Line Chart or Area Chart here. */
  children?: React.ReactNode;
}

/**
 * Card wrapper for one Line Chart or Area Chart, with an optional written summary.
 * Figma `Type=Line|Area` is decided by which chart you put inside.
 *
 * Do: write the summary as the takeaway, not a data readout.
 * Don't: place two charts in one card.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-572
 */
export function ChartCard({ title = "Chart title", tabs, showSummary, summaryOverline, summary, children, className, ...props }: ChartCardProps) {
  return (
    <section data-slot="chart-card" className={cn("flex flex-col gap-16 rounded-16 bg-surface-page p-24 ring-1 ring-inset ring-border-subtle", className)} {...props}>
      <SectionHeader title={title} size="small" tabs={tabs} />
      {children}
      {(showSummary ?? !!summary) && summary ? (
        <div className="flex flex-col gap-8">
          {summaryOverline ? <p className="text-text-secondary type-label-2-semibold">{summaryOverline}</p> : null}
          <p className="text-text-primary type-body-2-regular">{summary}</p>
        </div>
      ) : null}
    </section>
  );
}
