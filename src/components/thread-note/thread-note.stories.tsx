import type { Meta, StoryObj } from "@storybook/react-vite";

import { ThreadNote } from "./thread-note";

const meta = {
  title: "Chat/Thread Note",
  component: ThreadNote,
  args: { text: "Your check-in is complete for week of 12/10/2025." },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-647" } },
  decorators: [(S) => <div style={{ width: 728 }}><S /></div>],
} satisfies Meta<typeof ThreadNote>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

