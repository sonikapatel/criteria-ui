import type { Meta, StoryObj } from "@storybook/react-vite";

import { DayHeader } from "./day-header";

const meta = {
  title: "Board/Day Header",
  component: DayHeader,
  args: { date: "Nov 10, 2025", weekday: "Monday" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-758" } },
} satisfies Meta<typeof DayHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

