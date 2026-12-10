import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProgressRing } from "./progress-ring";

const meta = {
  title: "Onboarding/Progress Ring",
  component: ProgressRing,
  args: { progress: 50, showLabel: true },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-85" } },
} satisfies Meta<typeof ProgressRing>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  render: () => <div className="flex flex-col gap-12">{[0, 25, 50, 75, 100].map((p) => <ProgressRing key={p} progress={p} />)}</div>,
};
