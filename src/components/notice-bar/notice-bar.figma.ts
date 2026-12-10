// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-87
// source=src/components/notice-bar/notice-bar.tsx
// component=NoticeBar
import figma from "figma";
const instance = figma.selectedInstance;
const description = instance.getString("Description");
const privacy = instance.getEnum("Privacy", { Shared: "shared", Private: "private" });
let badgeLabel = "";
const b = instance.findInstance("Badge");
if (b && b.type === "INSTANCE") badgeLabel = b.getString("Label");
export default {
  example: figma.code`<NoticeBar privacy="${privacy}" badgeLabel="${badgeLabel}" description="${description}" />`,
  imports: ['import { NoticeBar } from "@criteria/ui"'],
  id: "notice-bar",
  metadata: { nestable: true },
};
