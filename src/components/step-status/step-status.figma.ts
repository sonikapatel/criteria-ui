// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-99
// source=src/components/step-status/step-status.tsx
// component=StepStatus
import figma from "figma";
const instance = figma.selectedInstance;
const type = instance.getEnum("Type", { Incomplete: "incomplete", Complete: "complete" });
const c = instance.findText("Count");
const d = instance.findText("Detail");
const count = c && c.type === "TEXT" ? c.textContent : "";
const detail = d && d.type === "TEXT" ? d.textContent : "";

export default {
  example: figma.code`<StepStatus type="${type}" count="${count}" detail="${detail}" />`,
  imports: ['import { StepStatus } from "@criteria/ui"'],
  id: "step-status",
  metadata: { nestable: true },
};
