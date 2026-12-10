// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-434
// source=src/components/line-chart/line-chart.tsx
// component=LineChart
import figma from "figma";
const instance = figma.selectedInstance;
const x = [1, 2, 3, 4].map((n) => `"${instance.getString(`X label ${n}`)}"`).join(", ");
const s2 = instance.getBoolean("Show series 2");
const s3 = instance.getBoolean("Show series 3");
const legend = instance.getBoolean("Show legend");
const lines = [`{ label: "${instance.getString("Series 1 label")}", data: [/* values */] }`];
if (s2) lines.push(`{ label: "${instance.getString("Series 2 label")}", data: [/* values */]${instance.getBoolean("Show series 2 legend") ? "" : ", hideFromLegend: true"} }`);
if (s3) lines.push(`{ label: "${instance.getString("Series 3 label")}", data: [/* values */]${instance.getBoolean("Show series 3 legend") ? "" : ", hideFromLegend: true"} }`);
export default {
  example: figma.code`<LineChart
  label="TODO: describe the chart"
  xLabels={[${x}]}
  series={[
    ${lines.join(",\n    ")}
  ]}${legend ? "" : `
  showLegend={false}`}
/>`,
  imports: ['import { LineChart } from "@criteria/ui"'],
  id: "line-chart",
  metadata: { nestable: true },
};
