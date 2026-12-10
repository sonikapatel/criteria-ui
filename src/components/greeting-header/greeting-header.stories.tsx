import type { Meta, StoryObj } from "@storybook/react-vite";

import { GreetingHeader } from "./greeting-header";

const meta = {
  title: "Layout/Greeting Header",
  component: GreetingHeader,
  args: { title: "Happy Monday, Medhaswi!", subtitle: "Let’s set the tone for a great week. What matters most?", showAvatar: true },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-375" } },
} satisfies Meta<typeof GreetingHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithoutAvatar: Story = { args: { showAvatar: false } };
