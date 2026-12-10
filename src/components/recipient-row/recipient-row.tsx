import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/icon";
import { recipientColumns } from "@/components/table-header-row";

export interface RecipientRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  /** Figma `Name`. */
  name?: string;
  /** Figma `Title`: job title. */
  title?: string;
  /** Figma `Team`: team count or name, shown as a link color. */
  team?: React.ReactNode;
  /** Figma `Enabled`: Weekly Check-ins on for this person. Shows the Check-In Chat check. */
  enabled?: boolean;
  /** Role column icon. Figma shows "user". */
  roleIcon?: IconName;
  /** Accessible name for the role icon, e.g. "Manager". */
  roleLabel?: string;
}

/**
 * One recipient in the recipients table. Render inside `<table><tbody>` under a Table Header Row.
 * `enabled` turns Weekly Check-ins on or off for that employee; the Check-In Chat icon reflects it.
 *
 * Do: keep column widths aligned with Table Header Row; drop the bottom border on the last row (`last:border-b-0`).
 * Don't: use `enabled` for row selection.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-667
 */
export function RecipientRow({ name = "Pamela Beesly", title = "Sales Manager", team = "1", enabled = true, roleIcon = "user", roleLabel, className, style, ...props }: RecipientRowProps) {
  return (
    <tr
      data-slot="recipient-row"
      style={{ gridTemplateColumns: recipientColumns, ...style }}
      className={cn("grid items-center gap-16 border-b border-border-subtle px-8 py-12 last:border-b-0", className)}
      {...props}
    >
      <td><Icon icon={roleIcon} size={16} color="secondary" label={roleLabel} /></td>
      <td className="flex min-w-0 flex-col">
        <span className="text-text-primary type-label-3-medium">{name}</span>
        <span className="text-text-tertiary type-body-4-regular">{title}</span>
      </td>
      <td>{enabled ? <Icon icon="check" size={16} color="success" label="Check-ins on" /> : <span className="sr-only">Check-ins off</span>}</td>
      <td className="text-text-action type-body-3-regular">{team}</td>
    </tr>
  );
}
