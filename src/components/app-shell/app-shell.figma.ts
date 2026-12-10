// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-267
// source=src/components/app-shell/app-shell.tsx
// component=AppShell
import figma from "figma";
const instance = figma.selectedInstance;
const nav = instance.getEnum("Nav", { Collapsed: "collapsed", Expanded: "expanded" });
export default {
  example: figma.code`<AppShell nav="${nav}" navigation={{ value: current, onValueChange: setCurrent }}>
  {/* page content (1200px column) */}
</AppShell>`,
  imports: ['import { AppShell } from "@criteria/ui"'],
  id: "app-shell",
  metadata: { nestable: false },
};
