// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-400
// source=src/components/mantra-card/mantra-card.tsx
// component=MantraCard
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const mantra = instance.getString("Mantra");
const showPager = instance.getBoolean("Show pager");
export default {
  example: figma.code`<MantraCard title="${title}" mantra="${mantra}"${showPager ? " page={1} pageCount={3}" : " showPager={false}"} />`,
  imports: ['import { MantraCard } from "@criteria/ui"'],
  id: "mantra-card",
  metadata: { nestable: true },
};
