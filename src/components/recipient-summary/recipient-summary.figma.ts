// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-720
// source=src/components/recipient-summary/recipient-summary.tsx
// component=RecipientSummary
import figma from "figma";
const instance = figma.selectedInstance;
const count = instance.getString("Count");
const detail = instance.getString("Detail");
export default {
  example: figma.code`<RecipientSummary count="${count}" detail="${detail}" progress={24} onAction={() => {}} />`,
  imports: ['import { RecipientSummary } from "@criteria/ui"'],
  id: "recipient-summary",
  metadata: { nestable: true },
};
