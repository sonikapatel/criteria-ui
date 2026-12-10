// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-514
// source=src/components/person-status-card/person-status-card.tsx
// component=PersonStatusCard
import figma from "figma";
const instance = figma.selectedInstance;
const initials = instance.getString("Initials");
const name = instance.getString("Name");
const description = instance.getString("Description");
const duration = instance.getString("Duration");
const sentiment = instance.getString("Sentiment");
const status = instance.getEnum("Status", { "On track": "on-track", "Not achieving": "not-achieving" });
export default {
  example: figma.code`<PersonStatusCard
  initials="${initials}"
  name="${name}"
  status="${status}"
  description="${description}"
  trendData={[/* values */]}
  duration="${duration}"
  sentiment="${sentiment}"
/>`,
  imports: ['import { PersonStatusCard } from "@criteria/ui"'],
  id: "person-status-card",
  metadata: { nestable: true },
};
