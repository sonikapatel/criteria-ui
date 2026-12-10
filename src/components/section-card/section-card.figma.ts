// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-68
// source=src/components/section-card/section-card.tsx
// component=SectionCard
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const body = instance.getString("Body");
const overline = instance.getBoolean("Show overline") ? instance.getString("Overline") : undefined;
const showFooter = instance.getBoolean("Show footer");
const detail = showFooter ? instance.getString("Detail") : undefined;
const linkLabel = showFooter && instance.getBoolean("Show link") ? instance.getString("Link") : undefined;
const showSlot = instance.getBoolean("Show content slot");

export default {
  example: figma.code`<SectionCard
  title="${title}"
  body="${body}"${overline ? `
  overline="${overline}"` : ""}${detail ? `
  detail="${detail}"` : ""}${linkLabel ? `
  linkLabel="${linkLabel}"
  linkHref="#"` : ""}
>${showSlot ? `
  {/* chart or custom content */}
` : ""}</SectionCard>`,
  imports: ['import { SectionCard } from "@criteria/ui"'],
  id: "section-card",
  metadata: { nestable: true },
};
