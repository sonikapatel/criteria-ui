import type { Meta, StoryObj } from "@storybook/react-vite";

import { AreaChart } from "./area-chart";

const meta = {
  title: "Charts/Area Chart",
  component: AreaChart,
  args: { label: "Energy levels over four weeks" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-459" } },
  decorators: [(S) => <div style={{ width: 900 }}><S /></div>],
} satisfies Meta<typeof AreaChart>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithTooltip: Story = {
  args: { selectedIndex: 1, tooltip: { title: "Week of 11/8", subtitle: "Dip in Sentiment", body: "Check in with Krishna about the launch plan.", actionLabel: "View check-in" } },
  decorators: [(S) => <div style={{ paddingTop: 80 }}><S /></div>],
};
