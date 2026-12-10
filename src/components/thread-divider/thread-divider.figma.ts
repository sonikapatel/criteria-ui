// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-621
// source=src/components/thread-divider/thread-divider.tsx
// component=ThreadDivider
import figma from "figma";
const instance = figma.selectedInstance;
let label = "";
const b = instance.findInstance("Badge");
if (b && b.type === "INSTANCE") label = b.getString("Label");
export default {
  example: figma.code`<ThreadDivider label="${label}" />`,
  imports: ['import { ThreadDivider } from "@criteria/ui"'],
  id: "thread-divider",
  metadata: { nestable: true },
};
