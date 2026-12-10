// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-329
// source=src/components/wizard-footer/wizard-footer.tsx
// component=WizardFooter
import figma from "figma";
const instance = figma.selectedInstance;
const showBack = instance.getBoolean("Show back");
const continueDisabled = instance.getEnum("State", { Default: false, "Continue disabled": true });
export default {
  example: figma.code`<WizardFooter${showBack ? "" : " showBack={false}"}${continueDisabled ? " continueDisabled" : ""} onBack={() => {}} onContinue={() => {}} />`,
  imports: ['import { WizardFooter } from "@criteria/ui"'],
  id: "wizard-footer",
  metadata: { nestable: true },
};
