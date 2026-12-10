import type { Meta, StoryObj } from "@storybook/react-vite";

import { PromoBanner } from "./promo-banner";

const meta = {
  title: "Marketing/Promo Banner",
  component: PromoBanner,
  args: { audience: "employee" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-456" } },
  decorators: [(S) => <div style={{ width: 1152 }}><S /></div>],
} satisfies Meta<typeof PromoBanner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Manager: Story = { args: { audience: "manager" } };
export const NoIllustration: Story = { args: { showIllustration: false } };
