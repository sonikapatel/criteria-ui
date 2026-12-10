// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=72-664
// source=src/components/score-scale/score-scale.tsx
// component=ScoreScale
import figma from "figma";
const instance = figma.selectedInstance;
const label = instance.getString("Label");
const showHint = instance.getBoolean("Show hint");
const hint = instance.getString("Hint");
const value = instance.getEnum("Selected", { "1": "1", "2": "2", "3": "3", "4": "4", "5": "5" });
export default {
  example: figma.code`<ScoreScale label="${label}" value={${value}} onValueChange={(v) => {}}${showHint ? ` hint="${hint}"` : ""} />`,
  imports: ['import { ScoreScale } from "@criteria/ui"'],
  id: "score-scale",
  metadata: { nestable: true },
};
