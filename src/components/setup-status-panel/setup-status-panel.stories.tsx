import type { Meta, StoryObj } from "@storybook/react-vite";

import { SetupStatusPanel } from "./setup-status-panel";

const meta = {
  title: "Onboarding/Setup Status Panel",
  component: SetupStatusPanel,
  args: { progress: 25 },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-245" } },
  decorators: [(S) => <div style={{ width: 384 }}><S /></div>],
} satisfies Meta<typeof SetupStatusPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Ready: Story = {
  args: { progress: 100, steps: [{ label: "Org Setup", value: "10,000 employees" }, { label: "Who receives Check-Ins?", value: "104 employees" }, { label: "Who receives reports?", value: "12 managers" }] },
};
