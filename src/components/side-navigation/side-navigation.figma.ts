// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-171
// source=src/components/side-navigation/side-navigation.tsx
// component=SideNavigation
import figma from "figma";
const instance = figma.selectedInstance;
const mode = instance.getEnum("Mode", { Expanded: "expanded", Collapsed: "collapsed" });
const items = instance
  .findConnectedInstances((n) => n.codeConnectId() === "nav-item")
  .map((i) => {
    const p = i.executeTemplate().metadata?.props ?? {};
    const value = String(p.label).toLowerCase().replace(/\s+/g, "-");
    return `{ value: "${value}", label: "${p.label}", icon: "${p.icon}" }`;
  })
  .join(",\n    ");
export default {
  example: figma.code`<SideNavigation
  mode="${mode}"
  onModeChange={setMode}
  items={[
    ${items}
  ]}
  value={current}
  onValueChange={setCurrent}
/>`,
  imports: ['import { SideNavigation } from "@criteria/ui"'],
  id: "side-navigation",
  metadata: { nestable: true },
};
