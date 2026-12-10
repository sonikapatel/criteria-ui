// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-459
// source=src/components/area-chart/area-chart.tsx
// component=AreaChart
import figma from "figma";
const instance = figma.selectedInstance;
const x = [1, 2, 3, 4].map((n) => `"${instance.getString(`X label ${n}`)}"`).join(", ");
const showPoint = instance.getBoolean("Show data point");
const showTooltip = instance.getBoolean("Show tooltip");
let tip = "";
if (showTooltip) {
  const t = instance.findInstance("Chart Tooltip");
  if (t && t.type === "INSTANCE") tip = `{ title: "${t.getString("Title")}", subtitle: "${t.getString("Subtitle")}", body: "${t.getString("Body")}" }`;
}
export default {
  example: figma.code`<AreaChart
  label="TODO: describe the chart"
  data={[/* values */]}
  xLabels={[${x}]}${showPoint ? `
  selectedIndex={1}` : ""}${tip ? `
  tooltip={${tip}}` : ""}
/>`,
  imports: ['import { AreaChart } from "@criteria/ui"'],
  id: "area-chart",
  metadata: { nestable: true },
};
