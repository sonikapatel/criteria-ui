// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-498
// source=src/components/tag/tag.tsx
// component=Tag
import figma from "figma";
const instance = figma.selectedInstance;
const label = instance.getString("Label");
const tone = instance.getEnum("Tone", { Info: "info", Warning: "warning", Success: "success", Neutral: "neutral", Error: "error" });

export default {
  example: figma.code`<Tag tone="${tone}" label="${label}" />`,
  imports: ['import { Tag } from "@criteria/ui"'],
  id: "tag",
  metadata: { nestable: true, props: { label, tone } },
};
