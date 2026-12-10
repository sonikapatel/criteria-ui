// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-657
// source=src/components/search-field/search-field.tsx
// component=SearchField
import figma from "figma";
const instance = figma.selectedInstance;
const placeholder = instance.getString("Placeholder");
export default {
  example: figma.code`<SearchField placeholder="${placeholder}" value={query} onChange={(e) => setQuery(e.target.value)} />`,
  imports: ['import { SearchField } from "@criteria/ui"'],
  id: "search-field",
  metadata: { nestable: true },
};
