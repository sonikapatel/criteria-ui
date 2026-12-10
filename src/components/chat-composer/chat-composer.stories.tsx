import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChatComposer } from "./chat-composer";

const meta = {
  title: "Chat/Chat Composer",
  component: ChatComposer,
  args: {},
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-77" } },
  decorators: [(S) => <div style={{ width: 728 }}><S /></div>],
} satisfies Meta<typeof ChatComposer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Typing: Story = { args: { defaultValue: "We also hired a new designer." } };
export const Disabled: Story = { args: { disabled: true } };
