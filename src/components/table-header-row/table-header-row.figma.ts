// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-658
// source=src/components/table-header-row/table-header-row.tsx
// component=TableHeaderRow
import figma from "figma";
const instance = figma.selectedInstance;
const c1 = instance.getString("Column 1");
const c2 = instance.getString("Column 2");
const c3 = instance.getString("Column 3");
const c4 = instance.getString("Column 4");
export default {
  example: figma.code`<thead>
  <TableHeaderRow columns={["${c1}", "${c2}", "${c3}", "${c4}"]} />
</thead>`,
  imports: ['import { TableHeaderRow } from "@criteria/ui"'],
  id: "table-header-row",
  metadata: { nestable: true },
};
