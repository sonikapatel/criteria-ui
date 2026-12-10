// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-679
// source=src/components/pagination/pagination.tsx
// component=Pagination
import figma from "figma";
const instance = figma.selectedInstance;
const meta = instance.getString("Meta");
export default {
  example: figma.code`<Pagination page={page} pageCount={pageCount} onPageChange={setPage} meta="${meta}" />`,
  imports: ['import { Pagination } from "@criteria/ui"'],
  id: "pagination",
  metadata: { nestable: true },
};
