import type { Meta, StoryObj } from "@storybook/react-vite";

import { PersonHeader } from "./person-header";

const meta = {
  title: "Reports/Person Header",
  component: PersonHeader,
  args: { name: "Krishna Desai", role: "Sales Manager", detail: "On par for a promotion in Q1 2026", status: "on-track" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-559" } },
  decorators: [(S) => <div style={{ width: 900 }}><S /></div>],
} satisfies Meta<typeof PersonHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

