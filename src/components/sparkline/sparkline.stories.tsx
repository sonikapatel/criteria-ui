import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sparkline } from "./sparkline";

const meta = {
  title: "Charts/Sparkline",
  component: Sparkline,
  args: { trend: "up", label: "Sentiment rising over 5 weeks" },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-487" }, layout: "padded" },
  decorators: [(S) => <div style={{ width: 336 }}><S /></div>],
} satisfies Meta<typeof Sparkline>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-24" style={{ width: 336 }}>
      <Sparkline trend="up" label="Rising" />
      <Sparkline trend="down" label="Falling" />
      <Sparkline data={[3, 5, 4, 6, 5, 8, 7]} label="Custom data" />
    </div>
  ),
};
