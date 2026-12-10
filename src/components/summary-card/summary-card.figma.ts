// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-181
// source=src/components/summary-card/summary-card.tsx
// component=SummaryCard
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const points = instance
  .getString("Summary points")
  .split("\n")
  .map((l) => l.replace(/^[•\-\s]+/, "").trim())
  .filter(Boolean)
  .map((l) => `"${l}"`)
  .join(", ");
const status = instance.getEnum("Status", { Pending: "pending", Sent: "sent", Private: "private" });
const showActions = instance.getBoolean("Show actions");
export default {
  example: figma.code`<SummaryCard
  status="${status}"
  recipient="Sam"
  title="${title}"
  summaryPoints={[${points}]}${showActions ? `
  onSend={() => {}}
  onEdit={() => {}}
  onKeepPrivate={() => {}}` : ""}
/>`,
  imports: ['import { SummaryCard } from "@criteria/ui"'],
  id: "summary-card",
  metadata: { nestable: true },
};
