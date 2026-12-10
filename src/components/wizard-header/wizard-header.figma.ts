// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-710
// source=src/components/wizard-header/wizard-header.tsx
// component=WizardHeader
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const subtitle = instance.getString("Subtitle");
const showClose = instance.getBoolean("Show close");
let step: unknown = "1";
const sp = instance.findInstance("Step Progress");
if (sp && sp.type === "INSTANCE") step = sp.executeTemplate().metadata?.props?.step ?? "1";
export default {
  example: figma.code`<WizardHeader title="${title}" subtitle="${subtitle}" step={${step}} totalSteps={4}${showClose ? " onClose={() => {}}" : " showClose={false}"} />`,
  imports: ['import { WizardHeader } from "@criteria/ui"'],
  id: "wizard-header",
  metadata: { nestable: true },
};
