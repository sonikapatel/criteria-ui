import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectionPanel } from "./selection-panel";

const meta = {
  title: "Settings/Selection Panel",
  component: SelectionPanel,
  args: { heading: "Managers", items: ["Jim Halpert · 4", "Stanley J. Hudson · 1", "Temp Temp · 2", "Francis Swayze · 1"] },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-747" } },
  decorators: [(S) => <div style={{ width: 444 }}><S /></div>],
} satisfies Meta<typeof SelectionPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

