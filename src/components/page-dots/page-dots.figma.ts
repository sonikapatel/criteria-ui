// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-368
// source=src/components/page-dots/page-dots.tsx
// component=PageDots
import figma from "figma";
const instance = figma.selectedInstance;
const active = instance.getEnum("Active", { "1": "1", "2": "2", "3": "3" });
export default {
  example: figma.code`<PageDots active={${active}} />`,
  imports: ['import { PageDots } from "@criteria/ui"'],
  id: "page-dots",
  metadata: { nestable: true },
};
