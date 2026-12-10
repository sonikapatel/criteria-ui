// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-572
// source=src/components/chart-card/chart-card.tsx
// component=ChartCard
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const showSummary = instance.getBoolean("Show summary");
const overline = instance.getString("Summary overline");
const summary = instance.getString("Summary");
const type = instance.getEnum("Type", { Line: "line", Area: "area" });
let chart;
const c = instance.findInstance(type === "line" ? "Line Chart" : "Area Chart");
if (c && c.type === "INSTANCE") chart = c.executeTemplate().example;
export default {
  example: figma.code`<ChartCard
  title="${title}"${showSummary ? `
  summaryOverline="${overline}"
  summary="${summary}"` : ""}
>
  ${chart}
</ChartCard>`,
  imports: ['import { ChartCard } from "@criteria/ui"'],
  id: "chart-card",
  metadata: { nestable: true },
};
