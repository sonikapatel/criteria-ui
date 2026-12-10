// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-113
// source=src/components/metric-tile/metric-tile.tsx
// component=MetricTile
import figma from "figma";
const instance = figma.selectedInstance;
const metric = instance.getString("Metric");
const value = instance.getString("Value");
const trend = instance.getEnum("Trend", { Neutral: "neutral", Up: "up", Down: "down" });
const t = instance.findText("Trend");
const trendLabel = t && t.type === "TEXT" ? t.textContent : "";

export default {
  example: figma.code`<MetricTile metric="${metric}" value="${value}" trend="${trend}" trendLabel="${trendLabel}" />`,
  imports: ['import { MetricTile } from "@criteria/ui"'],
  id: "metric-tile",
  metadata: { nestable: true },
};
