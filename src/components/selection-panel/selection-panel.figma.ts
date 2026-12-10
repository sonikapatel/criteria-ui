// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-747
// source=src/components/selection-panel/selection-panel.tsx
// component=SelectionPanel
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const items = instance
  .findLayers((n) => n.name === "Tag")
  .filter((t) => t.type === "INSTANCE")
  .map((t) => `"${t.getString("Label")}"`)
  .join(", ");
export default {
  example: figma.code`<SelectionPanel heading="${heading}" items={[${items}]} />`,
  imports: ['import { SelectionPanel } from "@criteria/ui"'],
  id: "selection-panel",
  metadata: { nestable: true },
};
