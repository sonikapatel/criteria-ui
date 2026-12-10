import type { Meta, StoryObj } from "@storybook/react-vite";

import { SettingRow } from "./setting-row";

const meta = {
  title: "Settings/Setting Row",
  component: SettingRow,
  args: { title: "Choose who receives Executive Intelligence Reports", body: "Executives will receive an email each week with organization-wide insights.", actionLabel: "No one" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-735" } },
  decorators: [(S) => <div style={{ width: 912 }}><S /></div>],
} satisfies Meta<typeof SettingRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

