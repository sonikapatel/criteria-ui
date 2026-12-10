// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-382
// source=src/components/focus-card/focus-card.tsx
// component=FocusCard
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const body = instance.getString("Body");
const showAction = instance.getBoolean("Show action");
const showMenu = instance.getBoolean("Show menu");
let actionLabel = "";
const b = instance.findInstance("Button");
if (b && b.type === "INSTANCE") actionLabel = b.getString("Label");
export default {
  example: figma.code`<FocusCard
  title="${title}"
  body="${body}"${showAction ? `
  actionLabel="${actionLabel}"
  onAction={() => {}}` : `
  showAction={false}`}${showMenu ? `
  onMenu={() => {}}` : ""}
/>`,
  imports: ['import { FocusCard } from "@criteria/ui"'],
  id: "focus-card",
  metadata: { nestable: true },
};
