import type { Meta, StoryObj } from "@storybook/react-vite";
import { StepStatus } from "./step-status";

const meta = {
  title: "Onboarding/Step Status",
  component: StepStatus,
  args: { type: "incomplete" },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-99" } },
} satisfies Meta<typeof StepStatus>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = { render: () => <div className="flex gap-32"><StepStatus /><StepStatus type="complete" /></div> };
