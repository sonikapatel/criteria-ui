// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-647
// source=src/components/thread-note/thread-note.tsx
// component=ThreadNote
import figma from "figma";
const instance = figma.selectedInstance;
const text = instance.getString("Text");
export default {
  example: figma.code`<ThreadNote text="${text}" />`,
  imports: ['import { ThreadNote } from "@criteria/ui"'],
  id: "thread-note",
  metadata: { nestable: true },
};
