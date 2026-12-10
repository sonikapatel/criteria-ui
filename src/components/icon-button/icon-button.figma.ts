// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-463
// source=src/components/icon-button/icon-button.tsx
// component=IconButton
import figma from "figma";
const instance = figma.selectedInstance;
const variant = instance.getEnum("Variant", { Primary: "primary", Secondary: "secondary", Ghost: "ghost" });
const size = instance.getEnum("Size", { sm: "sm", md: "md" });
const disabled = instance.getEnum("State", { Default: false, Hover: false, Disabled: true });
let icon;
const swap = instance.getInstanceSwap("Icon");
if (swap && swap.type === "INSTANCE") icon = swap.executeTemplate().metadata?.props?.icon;

export default {
  example: figma.code`<IconButton variant="${variant}" size="${size}" icon="${icon}" label="TODO: describe the action"${disabled ? " disabled" : ""} />`,
  imports: ['import { IconButton } from "@criteria/ui"'],
  id: "icon-button",
  metadata: { nestable: true },
};
