// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-515
// source=src/components/page-header/page-header.tsx
// component=PageHeader
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const size = instance.getEnum("Size", { Large: "large", Medium: "medium" });
const overline = instance.getBoolean("Show overline") ? instance.getString("Overline") : undefined;
const subtitle = instance.getBoolean("Show subtitle") ? instance.getString("Subtitle") : undefined;
let actionLabel;
if (instance.getBoolean("Show action")) {
  const b = instance.findInstance("Button");
  if (b && b.type === "INSTANCE") actionLabel = b.getString("Label");
}

export default {
  example: figma.code`<PageHeader
  size="${size}"${overline ? `
  overline="${overline}"` : ""}
  title="${title}"${subtitle ? `
  subtitle="${subtitle}"` : ""}${actionLabel ? `
  actionLabel="${actionLabel}"
  onAction={() => {}}` : ""}
/>`,
  imports: ['import { PageHeader } from "@criteria/ui"'],
  id: "page-header",
  metadata: { nestable: true },
};
