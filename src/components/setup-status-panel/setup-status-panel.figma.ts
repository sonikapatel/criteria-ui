// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-245
// source=src/components/setup-status-panel/setup-status-panel.tsx
// component=SetupStatusPanel
import figma from "figma";
const instance = figma.selectedInstance;
const ready = instance.getEnum("Ready", { No: false, Yes: true });
export default {
  example: figma.code`<SetupStatusPanel
  progress={${ready ? "100" : "25"}}
  steps={[
    { label: "Org Setup", value: "10,000 employees" },
    { label: "Who receives Check-Ins?", value: "104 employees" },
    { label: "Who receives reports?"${ready ? ', value: "12 managers"' : ""} },
  ]}
  onLaunch={() => {}}
/>`,
  imports: ['import { SetupStatusPanel } from "@criteria/ui"'],
  id: "setup-status-panel",
  metadata: { nestable: true },
};
