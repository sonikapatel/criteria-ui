// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-568
// source=src/components/goals-tracking-card/goals-tracking-card.tsx
// component=GoalsTrackingCard
import figma from "figma";
const instance = figma.selectedInstance;
let meta = "";
const header = instance.findInstance("Section Header");
if (header && header.type === "INSTANCE") {
  const t = header.findText("Meta", { traverseInstances: true });
  if (t.type === "TEXT") meta = t.textContent;
}
const tiles = instance.findConnectedInstances((n) => n.codeConnectId() === "goal-tile");
const goals = tiles
  .map((t) => t.executeTemplate().metadata?.props)
  .map((p) => p ?? {})
  .map((p) => `    { goal: "${p.goal}", date: "${p.date}", status: "${p.status}" },`)
  .join("\n");
export default {
  example: figma.code`<GoalsTrackingCard
  meta="${meta}"
  goals={[
${goals}
  ]}
/>`,
  imports: ['import { GoalsTrackingCard } from "@criteria/ui"'],
  id: "goals-tracking-card",
  metadata: { nestable: true },
};
