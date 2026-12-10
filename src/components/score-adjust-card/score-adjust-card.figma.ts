// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=72-808
// source=src/components/score-adjust-card/score-adjust-card.tsx
// component=ScoreAdjustCard
import figma from "figma";
const instance = figma.selectedInstance;
const note = instance.getString("Note");
export default {
  example: figma.code`<ScoreAdjustCard
  note="${note}"
  onSave={saveScores}
  onCancel={closeAdjust}
/>`,
  imports: ['import { ScoreAdjustCard } from "@criteria/ui"'],
  id: "score-adjust-card",
  metadata: { nestable: true },
};
