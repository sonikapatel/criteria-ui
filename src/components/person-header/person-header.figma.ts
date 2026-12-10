// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-559
// source=src/components/person-header/person-header.tsx
// component=PersonHeader
import figma from "figma";
const instance = figma.selectedInstance;
const name = instance.getString("Name");
const role = instance.getString("Role");
const detail = instance.getString("Detail");
let status;
const s = instance.findInstance("Status Label");
if (s && s.type === "INSTANCE") status = s.executeTemplate().metadata?.props?.status;
export default {
  example: figma.code`<PersonHeader name="${name}" role="${role}" detail="${detail}" status="${status}" />`,
  imports: ['import { PersonHeader } from "@criteria/ui"'],
  id: "person-header",
  metadata: { nestable: true },
};
