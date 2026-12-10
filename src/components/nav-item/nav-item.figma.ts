// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-84
// source=src/components/nav-item/nav-item.tsx
// component=NavItem
import figma from "figma";
const instance = figma.selectedInstance;
const label = instance.getString("Label");
const mode = instance.getEnum("Mode", { Expanded: "expanded", Collapsed: "collapsed" });
const selected = instance.getEnum("State", { Default: false, Hover: false, Selected: true });
const showCount = instance.getBoolean("Show count");
const count = instance.getString("Count");
let icon;
const swap = instance.getInstanceSwap("Icon");
if (swap && swap.type === "INSTANCE") icon = swap.executeTemplate().metadata?.props?.icon;

export default {
  example: figma.code`<NavItem label="${label}" icon="${icon}"${mode === "collapsed" ? ' mode="collapsed"' : ""}${selected ? " selected" : ""}${showCount ? ` count="${count}"` : ""} />`,
  imports: ['import { NavItem } from "@criteria/ui"'],
  id: "nav-item",
  metadata: { nestable: true, props: { label, icon, mode, selected: selected ? "true" : "false" } },
};
