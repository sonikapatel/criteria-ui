// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-287
// source=src/components/option-card/option-card.tsx
// component=OptionCard
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const description = instance.getString("Description");
const selected = instance.getEnum("State", { Default: false, Hover: false, Selected: true });
let icon;
const swap = instance.getInstanceSwap("Icon");
if (swap && swap.type === "INSTANCE") icon = swap.executeTemplate().metadata?.props?.icon;
export default {
  example: figma.code`<OptionCard
  name="method"
  title="${title}"
  description="${description}"
  icon="${icon}"${selected ? `
  selected` : ""}
  onSelect={() => {}}
  onAction={() => {}}
/>`,
  imports: ['import { OptionCard } from "@criteria/ui"'],
  id: "option-card",
  metadata: { nestable: true },
};
