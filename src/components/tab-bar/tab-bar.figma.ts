// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-180
// source=src/components/tab-bar/tab-bar.tsx
// component=TabBar
import figma from "figma";
const instance = figma.selectedInstance;
// Each Tab instance becomes one item; the Active one becomes defaultValue.
const tabs = instance.findConnectedInstances((n) => n.codeConnectId() === "tab");
const items = [];
let selected = "";
for (const t of tabs) {
  const p = t.executeTemplate().metadata?.props || {};
  const value = String(p.label || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  items.push(`{ value: "${value}", label: "${p.label}" }`);
  if (p.active === "true") selected = value;
}

export default {
  example: figma.code`<TabBar label="TODO: name this tab list" items={[${items.join(", ")}]} defaultValue="${selected}" onValueChange={(value) => {}} />`,
  imports: ['import { TabBar } from "@criteria/ui"'],
  id: "tab-bar",
  metadata: { nestable: true },
};
