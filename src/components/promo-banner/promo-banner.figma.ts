// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-456
// source=src/components/promo-banner/promo-banner.tsx
// component=PromoBanner
import figma from "figma";
const instance = figma.selectedInstance;
const audience = instance.getEnum("Audience", { Employee: "employee", Manager: "manager" });
const showIllustration = instance.getBoolean("Show illustration");
export default {
  example: figma.code`<PromoBanner
  audience="${audience}"
  onLearnMore={() => {}}${audience === "manager" ? `
  onBookDemo={() => {}}` : ""}${showIllustration ? `
  illustration={/* 240×180 artwork */ null}` : `
  showIllustration={false}`}
/>`,
  imports: ['import { PromoBanner } from "@criteria/ui"'],
  id: "promo-banner",
  metadata: { nestable: true },
};
