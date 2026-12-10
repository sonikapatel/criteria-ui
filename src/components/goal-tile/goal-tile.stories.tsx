import type { Meta, StoryObj } from "@storybook/react-vite";

import { GoalTile } from "./goal-tile";

const meta = {
  title: "Goals/Goal Tile",
  component: GoalTile,
  args: { goal: "Design Systems", date: "Week of 11/1", status: "completed", selected: false },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-99" } },
  decorators: [(S) => <div style={{ width: 348 }}><S /></div>],
} satisfies Meta<typeof GoalTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  parameters: { pseudo: { hover: [".is-hover"] } },
  render: () => (
    <div className="flex flex-col gap-8">
      <GoalTile />
      <GoalTile className="is-hover" goal="Coaching" status="in-progress" />
      <GoalTile selected goal="Hiring plan" status="at-risk" />
    </div>
  ),
};
