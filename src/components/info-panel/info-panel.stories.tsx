import type { Meta, StoryObj } from "@storybook/react-vite";

import { InfoPanel } from "./info-panel";

const meta = {
  title: "Onboarding/Info Panel",
  component: InfoPanel,
  args: {},
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-106" } },
  decorators: [(S) => <div style={{ width: 744 }}><S /></div>],
} satisfies Meta<typeof InfoPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

