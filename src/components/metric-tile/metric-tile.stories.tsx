import type { Meta, StoryObj } from "@storybook/react-vite";
import { MetricTile } from "./metric-tile";

const meta = {
  title: "Cards/Metric Tile",
  component: MetricTile,
  args: { metric: "Check-ins Completion", value: "50%", trend: "neutral" },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-113" }, layout: "padded" },
} satisfies Meta<typeof MetricTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  render: (a) => <div className="flex gap-16">{(["neutral", "up", "down"] as const).map((t) => <MetricTile key={t} {...a} trend={t} />)}</div>,
};
