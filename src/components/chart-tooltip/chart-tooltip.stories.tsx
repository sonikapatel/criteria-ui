import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChartTooltip } from "./chart-tooltip";

const meta = {
  title: "Charts/Chart Tooltip",
  component: ChartTooltip,
  args: { title: "Week of 11/10", subtitle: "Dip in Sentiment", body: "Check in with Krishna about lack of accountability on the launch plan.", actionLabel: "View check-in" },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-115" }, layout: "padded" },
} satisfies Meta<typeof ChartTooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithoutAction: Story = { args: { actionLabel: undefined } };
