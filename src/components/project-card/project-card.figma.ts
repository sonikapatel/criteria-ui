// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-761
// source=src/components/project-card/project-card.tsx
// component=ProjectCard
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const links = [`{ label: "${instance.getString("Link 1")}", href: "#" }`];
if (instance.getBoolean("Show link 2")) links.push(`{ label: "${instance.getString("Link 2")}", href: "#" }`);
const showThumbnail = instance.getBoolean("Show thumbnail");
let signOff = "";
const t = instance.findInstance("Tag");
if (t && t.type === "INSTANCE") signOff = t.getString("Label");
export default {
  example: figma.code`<ProjectCard
  title="${title}"
  links={[${links.join(", ")}]}
  signOff="${signOff}"${showThumbnail ? "" : `
  showThumbnail={false}`}
/>`,
  imports: ['import { ProjectCard } from "@criteria/ui"'],
  id: "project-card",
  metadata: { nestable: true },
};
