// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-735
// source=src/components/setting-row/setting-row.tsx
// component=SettingRow
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const body = instance.getString("Body");
let actionLabel = "";
const b = instance.findInstance("Button");
if (b && b.type === "INSTANCE") actionLabel = b.getString("Label");
export default {
  example: figma.code`<SettingRow title="${title}" body="${body}" actionLabel="${actionLabel}" onAction={() => {}} />`,
  imports: ['import { SettingRow } from "@criteria/ui"'],
  id: "setting-row",
  metadata: { nestable: true },
};
