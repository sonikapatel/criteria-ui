import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuickReplies } from "./quick-replies";

const meta = {
  title: "Chat/Quick Replies",
  component: QuickReplies,
  args: { replies: ["Too much work", "Hard, but in a good way", "Something else"] },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-626" } },
} satisfies Meta<typeof QuickReplies>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const TwoReplies: Story = { args: { replies: ["Yes", "Not yet"] } };
