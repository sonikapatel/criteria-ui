import type { Meta, StoryObj } from "@storybook/react-vite";

import { SearchField } from "./search-field";

const meta = {
  title: "Forms/Search Field",
  component: SearchField,
  args: { placeholder: "Search by user name, department name, or team name" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-657" } },
  decorators: [(S) => <div style={{ width: 400 }}><S /></div>],
} satisfies Meta<typeof SearchField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Focused: Story = { play: async ({ canvas }) => { (await canvas.findByRole("searchbox")).focus(); } };
