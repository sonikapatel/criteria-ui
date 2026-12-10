import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChatMessage } from "./chat-message";

const meta = {
  title: "Chat/Chat Message",
  component: ChatMessage,
  args: { sender: "bot", message: "Last week you mentioned the launch was slipping. How is it going now?" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-53" } },
  decorators: [(S) => <div style={{ width: 728 }}><S /></div>],
} satisfies Meta<typeof ChatMessage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Conversation: Story = {
  render: () => (
    <div className="flex flex-col gap-16">
      <ChatMessage sender="bot" message="How did this week feel overall?" />
      <ChatMessage sender="user" message="Busy, but we shipped the onboarding flow on time." />
    </div>
  ),
};
