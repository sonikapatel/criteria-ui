// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=72-729
// source=src/components/score-summary-card/score-summary-card.tsx
// component=ScoreSummaryCard
import figma from "figma";
const instance = figma.selectedInstance;
const state = instance.getEnum("State", { Review: "review", Confirmed: "confirmed" });
const why = instance.getString("Why");
const note = instance.getString("Confirmed note");
export default {
  example: figma.code`<ScoreSummaryCard
  state="${state}"
  why="${why}"${state === "confirmed" ? `
  confirmedNote="${note}"` : `
  onConfirm={confirmScores}
  onAdjust={openAdjust}`}
/>`,
  imports: ['import { ScoreSummaryCard } from "@criteria/ui"'],
  id: "score-summary-card",
  metadata: { nestable: true },
};
