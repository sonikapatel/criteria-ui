// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=25-63
// source=src/components/icon/icon.tsx
// component=Icon
import figma from "figma";
const instance = figma.selectedInstance;

// The Figma glyph text is the Font Awesome icon name, so it passes straight through.
const glyph = instance.getString("Glyph");
const size = instance.getEnum("Size", { "12": "12", "16": "16", "20": "20", "24": "24", "32": "32" });

export default {
  example: figma.code`<Icon icon="${glyph}" size={${size}} />`,
  imports: ['import { Icon } from "@criteria/ui"'],
  id: "icon",
  // Parents (Button, Icon Button, Nav Item…) read props.icon to fill their own icon-name props.
  metadata: { nestable: true, props: { icon: glyph } },
};
