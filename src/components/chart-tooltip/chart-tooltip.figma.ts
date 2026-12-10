// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-115
// source=src/components/chart-tooltip/chart-tooltip.tsx
// component=ChartTooltip
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const subtitle = instance.getString("Subtitle");
const body = instance.getString("Body");
let actionLabel;
if (instance.getBoolean("Show action")) {
  const b = instance.findInstance("Button", { traverseInstances: true });
  if (b && b.type === "INSTANCE") actionLabel = b.getString("Label");
}

export default {
  example: figma.code`<ChartTooltip
  title="${title}"
  subtitle="${subtitle}"
  body="${body}"${actionLabel ? `
  actionLabel="${actionLabel}"
  onAction={() => {}}` : ""}
/>`,
  imports: ['import { ChartTooltip } from "@criteria/ui"'],
  id: "chart-tooltip",
  metadata: { nestable: true },
};
