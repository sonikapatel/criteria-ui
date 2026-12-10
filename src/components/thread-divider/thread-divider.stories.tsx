import type { Meta, StoryObj } from "@storybook/react-vite";

import { ThreadDivider } from "./thread-divider";

const meta = {
  title: "Chat/Thread Divider",
  component: ThreadDivider,
  args: { label: "About you" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-621" } },
  decorators: [(S) => <div style={{ width: 728 }}><S /></div>],
} satisfies Meta<typeof ThreadDivider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

