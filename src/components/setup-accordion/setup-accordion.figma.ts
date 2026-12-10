// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-187
// source=src/components/setup-accordion/setup-accordion.tsx
// component=SetupAccordion
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const subtitle = instance.getString("Subtitle");
const open = instance.getEnum("Open", { Collapsed: false, Expanded: true });
const progress = instance.getEnum("Progress", { Incomplete: "incomplete", Complete: "complete" });
export default {
  example: figma.code`<SetupAccordion
  title="${title}"
  subtitle="${subtitle}"
  progress="${progress}"${open ? `
  defaultOpen` : ""}
  onPreview={previewCheckIns}
  onEdit={editRecipients}
/>`,
  imports: ['import { SetupAccordion } from "@criteria/ui"'],
  id: "setup-accordion",
  metadata: { nestable: true },
};
