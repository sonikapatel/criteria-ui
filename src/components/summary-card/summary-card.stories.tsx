import type { Meta, StoryObj } from "@storybook/react-vite";

import { SummaryCard } from "./summary-card";

const meta = {
  title: "Chat/Summary Card",
  component: SummaryCard,
  args: { status: "pending", recipient: "Sam", summaryPoints: ["Launch shipped Thursday.", "Blocked: waiting on legal review."] },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-181" } },
  decorators: [(S) => <div style={{ width: 728 }}><S /></div>],
} satisfies Meta<typeof SummaryCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Sent: Story = { args: { status: "sent", meta: "Shared Thursday, 4:12 PM" } };
export const Private: Story = { args: { status: "private" } };
