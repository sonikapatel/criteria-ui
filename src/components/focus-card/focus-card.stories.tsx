import type { Meta, StoryObj } from "@storybook/react-vite";

import { FocusCard } from "./focus-card";

const meta = {
  title: "Home/Focus Card",
  component: FocusCard,
  args: { body: "You’re focusing on preparing for a compensation conversation with your manager, seeking a salary adjustment based on your value and scope of projects." },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-382" } },
  decorators: [(S) => <div style={{ width: 792 }}><S /></div>],
} satisfies Meta<typeof FocusCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithMenu: Story = { args: { onMenu: () => {} } };
