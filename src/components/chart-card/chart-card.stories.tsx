import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChartCard } from "./chart-card";
import { LineChart } from "@/components/line-chart";
import { AreaChart } from "@/components/area-chart";

const meta = {
  title: "Charts/Chart Card",
  component: ChartCard,
  args: {
    title: "Energy Levels",
    summaryOverline: "Over the past 4 weeks",
    summary: "Krishna is energized by clear strategic direction and dips when priorities shift mid-sprint.",
  },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-572" } },
  decorators: [(S) => <div style={{ width: 1000 }}><S /></div>],
} satisfies Meta<typeof ChartCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {
  args: { tabs: { label: "Range", items: [{ value: "30", label: "Past 30 days" }, { value: "90", label: "Past 90 days" }], defaultValue: "30" } },
  render: (a) => <ChartCard {...a}><LineChart label="Mood, progress and readiness" /></ChartCard>,
};
export const Area: Story = {
  render: (a) => <ChartCard {...a}><AreaChart label="Energy over four weeks" /></ChartCard>,
};
