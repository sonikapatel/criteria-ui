import type { Meta, StoryObj } from "@storybook/react-vite";

import { LineChart } from "./line-chart";

const meta = {
  title: "Charts/Line Chart",
  component: LineChart,
  args: { label: "Mood, progress and readiness over four weeks" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-434" } },
  decorators: [(S) => <div style={{ width: 900 }}><S /></div>],
} satisfies Meta<typeof LineChart>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const OneSeries: Story = { args: { series: [{ label: "Mood", data: [2, 3, 3.5, 3, 4.2] }] } };
