// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-407
// source=src/components/button/button.tsx
// component=Button
import figma from "figma";
const instance = figma.selectedInstance;

const label = instance.getString("Label");
const variant = instance.getEnum("Variant", { Primary: "primary", Secondary: "secondary", Ghost: "ghost" });
const size = instance.getEnum("Size", { sm: "sm", md: "md" });
const shape = instance.getEnum("Shape", { Rounded: "rounded", Pill: "pill" });
// Hover, Pressed and Focus are browser states in code; only Disabled becomes a prop.
const disabled = instance.getEnum("State", {
  Default: false,
  Hover: false,
  Pressed: false,
  Focus: false,
  Disabled: true,
});

// Button takes icon *names*; the nested Icon template exposes its name via metadata.props.icon.
let leadingIcon;
if (instance.getBoolean("Show leading icon")) {
  const swap = instance.getInstanceSwap("Leading icon");
  if (swap && swap.type === "INSTANCE") leadingIcon = swap.executeTemplate().metadata?.props?.icon;
}
let trailingIcon;
if (instance.getBoolean("Show trailing icon")) {
  const swap = instance.getInstanceSwap("Trailing icon");
  if (swap && swap.type === "INSTANCE") trailingIcon = swap.executeTemplate().metadata?.props?.icon;
}

export default {
  example: figma.code`<Button
  variant="${variant}"
  size="${size}"${shape === "pill" ? ` shape="pill"` : ""}${leadingIcon ? `
  leadingIcon="${leadingIcon}"` : ""}${trailingIcon ? `
  trailingIcon="${trailingIcon}"` : ""}${disabled ? `
  disabled` : ""}
  label="${label}"
/>`,
  imports: ['import { Button } from "@criteria/ui"'],
  id: "button",
  metadata: { nestable: true },
};
