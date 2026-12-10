import type { Meta, StoryObj } from "@storybook/react-vite";

import { AddProjectSlot } from "./add-project-slot";

const meta = {
  title: "Board/Add Project Slot",
  component: AddProjectSlot,
  args: { label: "Add completed project" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-768" } },
  decorators: [(S) => <div style={{ width: 217 }}><S /></div>],
} satisfies Meta<typeof AddProjectSlot>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

