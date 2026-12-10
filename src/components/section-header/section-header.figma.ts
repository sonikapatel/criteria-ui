// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-558
// source=src/components/section-header/section-header.tsx
// component=SectionHeader
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const size = instance.getEnum("Size", { Small: "small", Large: "large" });
let tagLabel;
if (instance.getBoolean("Show tag")) {
  const t = instance.findInstance("Tag");
  if (t && t.type === "INSTANCE") tagLabel = t.getString("Label");
}
const meta = instance.getBoolean("Show meta") ? instance.getString("Meta") : undefined;
let actionLabel;
if (instance.getBoolean("Show action")) {
  const b = instance.findInstance("Button");
  if (b && b.type === "INSTANCE") actionLabel = b.getString("Label");
}
const showTabs = instance.getBoolean("Show tabs");
export default {
  example: figma.code`<SectionHeader
  size="${size}"
  title="${title}"${tagLabel ? `
  tagLabel="${tagLabel}"` : ""}${meta ? `
  meta="${meta}"` : ""}${actionLabel ? `
  actionLabel="${actionLabel}"
  onAction={() => {}}` : ""}${showTabs ? `
  tabs={{ label: "TODO", items: [/* { value, label } */], onValueChange: () => {} }}` : ""}
/>`,
  imports: ['import { SectionHeader } from "@criteria/ui"'],
  id: "section-header",
  metadata: { nestable: true },
};
