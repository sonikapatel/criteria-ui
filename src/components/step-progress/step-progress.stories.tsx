import type { Meta, StoryObj } from "@storybook/react-vite";

import { StepProgress } from "./step-progress";

const meta = {
  title: "Onboarding/Step Progress",
  component: StepProgress,
  args: { step: 1, total: 4 },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-297" } },
  decorators: [(S) => <div style={{ width: 480 }}><S /></div>],
} satisfies Meta<typeof StepProgress>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllSteps: Story = { render: () => <div className="flex flex-col gap-16">{[1, 2, 3, 4].map((s) => <StepProgress key={s} step={s} />)}</div> };
