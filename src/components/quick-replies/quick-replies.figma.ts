// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-626
// source=src/components/quick-replies/quick-replies.tsx
// component=QuickReplies
import figma from "figma";
const instance = figma.selectedInstance;
const showThird = instance.getBoolean("Show reply 3");
const labels = [];
for (const b of instance.findLayers((n) => n.name === "Button")) {
  if (b.type === "INSTANCE") labels.push(b.getString("Label"));
}
const replies = (showThird ? labels : labels.slice(0, 2)).map((l) => `"${l}"`).join(", ");
export default {
  example: figma.code`<QuickReplies replies={[${replies}]} onSelect={(reply) => {}} />`,
  imports: ['import { QuickReplies } from "@criteria/ui"'],
  id: "quick-replies",
  metadata: { nestable: true },
};
