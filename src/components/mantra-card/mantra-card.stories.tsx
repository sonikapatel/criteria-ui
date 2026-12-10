import type { Meta, StoryObj } from "@storybook/react-vite";

import { MantraCard } from "./mantra-card";

const meta = {
  title: "Home/Mantra Card",
  component: MantraCard,
  args: { mantra: "“Your temperament is your weather. Live by 78 degrees and sunny everyday.”", page: 2 },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-400" } },
  decorators: [(S) => <div style={{ width: 384 }}><S /></div>],
} satisfies Meta<typeof MantraCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

