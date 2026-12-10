import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScoreScale } from "./score-scale";

const meta = {
  title: "Check-ins/Score Scale",
  component: ScoreScale,
  args: { label: "Mood", defaultValue: 4, hint: "Bo suggested 4 · unchanged" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=72-664" } },
  decorators: [(S) => <div style={{ width: 300 }}><S /></div>],
} satisfies Meta<typeof ScoreScale>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

