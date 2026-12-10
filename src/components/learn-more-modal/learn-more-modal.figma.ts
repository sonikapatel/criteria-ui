// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-574
// source=src/components/learn-more-modal/learn-more-modal.tsx
// component=LearnMoreModal
import figma from "figma";
const instance = figma.selectedInstance;
const step = instance.getEnum("Step", { "1": "1", "2": "2", "3": "3" });
export default {
  example: figma.code`<LearnMoreModal
  open={open}
  onOpenChange={setOpen}
  defaultStep={${step}}
  onPreview={previewExperience}
  onContact={contactUs}
  onStart={startPilot}
/>`,
  imports: ['import { LearnMoreModal } from "@criteria/ui"'],
  id: "learn-more-modal",
  metadata: { nestable: false },
};
