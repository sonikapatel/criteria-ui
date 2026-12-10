import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconLabelItem } from "./icon-label-item";

const meta = {
  title: "Content/Icon Label Item",
  component: IconLabelItem,
  args: { label: "Reflect on experiences", icon: "route" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-101" } },
  decorators: [(S) => <div style={{ width: 240 }}><S /></div>],
} satisfies Meta<typeof IconLabelItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

