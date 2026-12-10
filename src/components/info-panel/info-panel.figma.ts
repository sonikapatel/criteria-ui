// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-106
// source=src/components/info-panel/info-panel.tsx
// component=InfoPanel
import figma from "figma";
const instance = figma.selectedInstance;
const intro = instance.getString("Intro");
const items = instance
  .findConnectedInstances((n) => n.codeConnectId() === "icon-label-item")
  .map((i) => {
    const p = i.executeTemplate().metadata?.props ?? {};
    return `{ icon: "${p.icon}", label: "${p.label}" }`;
  })
  .join(", ");
export default {
  example: figma.code`<InfoPanel intro="${intro}" items={[${items}]} />`,
  imports: ['import { InfoPanel } from "@criteria/ui"'],
  id: "info-panel",
  metadata: { nestable: true },
};
