// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-85
// source=src/components/progress-ring/progress-ring.tsx
// component=ProgressRing
import figma from "figma";
const instance = figma.selectedInstance;
const progress = instance.getEnum("Progress", { "0": "0", "25": "25", "50": "50", "75": "75", "100": "100" });
const showLabel = instance.getBoolean("Show label");

export default {
  example: figma.code`<ProgressRing progress={${progress}}${showLabel ? "" : " showLabel={false}"} />`,
  imports: ['import { ProgressRing } from "@criteria/ui"'],
  id: "progress-ring",
  metadata: { nestable: true },
};
