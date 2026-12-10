import * as React from "react";
import { cn } from "@/lib/utils";

/** Shared column layout for Table Header Row and Recipient Row: Role · User · Check-In Chat · Team. */
export const recipientColumns = "80px minmax(0,1fr) 200px 120px";

export interface TableHeaderRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  /** Figma `Column 1`–`Column 4`, as a list. */
  columns?: string[];
}

/**
 * Recipients table header (Role · User · Check-In Chat · Team). Render inside `<table><thead>`.
 *
 * Do: match column widths to Recipient Row (both use `recipientColumns`).
 * Don't: use without Recipient Rows below.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-658
 */
export function TableHeaderRow({ columns = ["Role", "User", "Check-In Chat", "Team"], className, style, ...props }: TableHeaderRowProps) {
  return (
    <tr
      data-slot="table-header-row"
      style={{ gridTemplateColumns: recipientColumns, ...style }}
      className={cn("grid items-center gap-16 border-b border-border-secondary px-8 py-12", className)}
      {...props}
    >
      {columns.map((c) => (
        <th key={c} scope="col" className="text-left text-text-primary type-label-3-semibold">{c}</th>
      ))}
    </tr>
  );
}
