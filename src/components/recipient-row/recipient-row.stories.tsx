import type { Meta, StoryObj } from "@storybook/react-vite";

import { RecipientRow } from "./recipient-row";

const meta = {
  title: "Tables/Recipient Row",
  component: RecipientRow,
  args: { name: "Pamela Beesly", title: "Sales Manager", team: "1", enabled: true, roleLabel: "Manager" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-667" } },
  decorators: [(S) => <div style={{ width: 912 }}><table className="w-full"><tbody><S /></tbody></table></div>],
} satisfies Meta<typeof RecipientRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Disabled: Story = { args: { enabled: false } };
