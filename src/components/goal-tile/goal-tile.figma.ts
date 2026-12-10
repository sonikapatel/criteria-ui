// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-99
// source=src/components/goal-tile/goal-tile.tsx
// component=GoalTile
import figma from "figma";
const instance = figma.selectedInstance;
const goal = instance.getString("Goal");
const date = instance.getString("Date");
const selected = instance.getEnum("State", { Default: false, Hover: false, Selected: true });
let status;
const s = instance.findInstance("Status Label");
if (s && s.type === "INSTANCE") status = s.executeTemplate().metadata?.props?.status;
export default {
  example: figma.code`<GoalTile goal="${goal}" date="${date}" status="${status}"${selected ? " selected" : ""} onClick={() => {}} />`,
  imports: ['import { GoalTile } from "@criteria/ui"'],
  id: "goal-tile",
  metadata: { nestable: true, props: { goal, date, status } },
};
