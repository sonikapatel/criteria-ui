// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-101
// source=src/components/icon-label-item/icon-label-item.tsx
// component=IconLabelItem
import figma from "figma";
const instance = figma.selectedInstance;
const label = instance.getString("Label");
let icon;
const swap = instance.getInstanceSwap("Icon");
if (swap && swap.type === "INSTANCE") icon = swap.executeTemplate().metadata?.props?.icon;
export default {
  example: figma.code`<IconLabelItem icon="${icon}" label="${label}" />`,
  imports: ['import { IconLabelItem } from "@criteria/ui"'],
  id: "icon-label-item",
  metadata: { nestable: true, props: { icon, label } },
};
