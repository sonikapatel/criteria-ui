import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionHeader } from "./section-header";

const meta = {
  title: "Layout/Section Header",
  component: SectionHeader,
  args: { title: "Section title", size: "small" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-558" } },
  decorators: [(S) => <div style={{ width: 900 }}><S /></div>],
} satisfies Meta<typeof SectionHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithTag: Story = { args: { tagLabel: "Powered by AI", meta: "Updated today" } };
export const WithAction: Story = { args: { size: "large", actionLabel: "Need help?" } };
export const WithTabs: Story = { args: { tabs: { label: "Range", items: [{ value: "week", label: "Week" }, { value: "month", label: "Month" }], defaultValue: "week" } } };
