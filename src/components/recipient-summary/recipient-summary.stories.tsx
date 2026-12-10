import type { Meta, StoryObj } from "@storybook/react-vite";

import { RecipientSummary } from "./recipient-summary";

const meta = {
  title: "Onboarding/Recipient Summary",
  component: RecipientSummary,
  args: {},
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-720" } },
  decorators: [(S) => <div style={{ width: 912 }}><S /></div>],
} satisfies Meta<typeof RecipientSummary>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

