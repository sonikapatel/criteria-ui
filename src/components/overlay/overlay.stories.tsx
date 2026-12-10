import type { Meta, StoryObj } from "@storybook/react-vite";
import { Overlay } from "./overlay";

const meta = {
  title: "Layout/Overlay",
  component: Overlay,
  parameters: { layout: "fullscreen", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-772" } },
  decorators: [(S) => <div style={{ height: 320 }} className="relative p-24 type-body-2-regular">Page content behind the scrim<S /></div>],
} satisfies Meta<typeof Overlay>;
export default meta;
export const Playground: StoryObj<typeof meta> = { args: { className: "absolute inset-0" } };
