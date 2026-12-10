// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-59
// source=src/components/icon-box/icon-box.tsx
// component=IconBox
import figma from "figma";
const instance = figma.selectedInstance;
const tone = instance.getEnum("Tone", { Info: "info", Success: "success", Error: "error", Warning: "warning" });
let icon;
const swap = instance.getInstanceSwap("Icon");
if (swap && swap.type === "INSTANCE") icon = swap.executeTemplate().metadata?.props?.icon;

export default {
  example: figma.code`<IconBox tone="${tone}" icon="${icon}" />`,
  imports: ['import { IconBox } from "@criteria/ui"'],
  id: "icon-box",
  metadata: { nestable: true },
};
