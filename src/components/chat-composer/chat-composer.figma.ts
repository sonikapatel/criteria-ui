// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-77
// source=src/components/chat-composer/chat-composer.tsx
// component=ChatComposer
import figma from "figma";
const instance = figma.selectedInstance;
const placeholder = instance.getString("Text");
const disabled = instance.getEnum("State", { Default: false, Focus: false, Typing: false, Disabled: true });
export default {
  example: figma.code`<ChatComposer placeholder="${placeholder}"${disabled ? " disabled" : ""} onSend={(text) => {}} />`,
  imports: ['import { ChatComposer } from "@criteria/ui"'],
  id: "chat-composer",
  metadata: { nestable: true },
};
