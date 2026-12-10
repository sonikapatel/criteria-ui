import type { Meta, StoryObj } from "@storybook/react-vite";

import { NoticeBar } from "./notice-bar";

const meta = {
  title: "Chat/Notice Bar",
  component: NoticeBar,
  args: { privacy: "shared", description: "You’ll review a summary before anything is shared." },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-87" } },
} satisfies Meta<typeof NoticeBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Private: Story = { args: { privacy: "private" } };
