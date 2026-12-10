import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/button";
import { IconButton } from "@/components/icon-button";

export interface PaginationProps extends React.HTMLAttributes<HTMLElement> {
  /** Current page, starting at 1. */
  page?: number;
  /** Total pages. Don't render pagination for a single page. */
  pageCount?: number;
  onPageChange?: (page: number) => void;
  /** Figma `Meta`. Defaults to "Page X of N". */
  meta?: string;
}

const windowOf = (page: number, count: number) => {
  const size = Math.min(3, count);
  const start = Math.min(Math.max(1, page - 1), count - size + 1);
  return Array.from({ length: size }, (_, i) => start + i);
};

/**
 * Table pagination with page buttons (current page is Primary) and a summary.
 *
 * Do: mark the current page as Primary.
 * Don't: show pagination for a single page.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-679
 */
export function Pagination({ page = 1, pageCount = 10, onPageChange, meta, className, ...props }: PaginationProps) {
  const go = (p: number) => onPageChange?.(Math.min(pageCount, Math.max(1, p)));
  return (
    <nav aria-label="Pagination" data-slot="pagination" className={cn("flex w-full items-center justify-between gap-16", className)} {...props}>
      <div className="flex items-center gap-8">
        <IconButton variant="ghost" icon="chevron-left" label="Previous page" disabled={page <= 1} onClick={() => go(page - 1)} />
        {windowOf(page, pageCount).map((p) => (
          <Button key={p} size="sm" variant={p === page ? "primary" : "ghost"} label={String(p)} aria-label={`Page ${p}`} aria-current={p === page ? "page" : undefined} onClick={() => go(p)} />
        ))}
        <IconButton variant="ghost" icon="chevron-right" label="Next page" disabled={page >= pageCount} onClick={() => go(page + 1)} />
      </div>
      <p className="text-text-secondary type-body-3-regular">{meta ?? `Page ${page} of ${pageCount}`}</p>
    </nav>
  );
}
