// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-89
// source=src/components/chat-header/chat-header.tsx
// component=ChatHeader
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
let notice;
const n = instance.findInstance("Notice Bar");
if (n && n.type === "INSTANCE") notice = n.executeTemplate().example;
export default {
  example: figma.code`<ChatHeader title="${title}" notice={${notice}} />`,
  imports: ['import { ChatHeader } from "@criteria/ui"'],
  id: "chat-header",
  metadata: { nestable: true },
};
