import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusLabel, type Status } from "./status-label";

const statuses: Status[] = ["on-track", "completed", "at-risk", "off-track", "in-progress", "not-started"];
const meta = {
  title: "Foundations/Status Label",
  component: StatusLabel,
  args: { status: "on-track", showLabel: true },
  argTypes: { status: { control: "select", options: statuses } },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-66" } },
} satisfies Meta<typeof StatusLabel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {statuses.map((s) => <StatusLabel key={s} status={s} />)}
      <div className="flex gap-8">{statuses.map((s) => <StatusLabel key={s} status={s} showLabel={false} />)}</div>
    </div>
  ),
};
