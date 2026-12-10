import type { Meta, StoryObj } from "@storybook/react-vite";
import { RecipientRow } from "@/components/recipient-row";
import { TableHeaderRow } from "./table-header-row";

const meta = {
  title: "Tables/Table Header Row",
  component: TableHeaderRow,
  args: { columns: ["Role", "User", "Check-In Chat", "Team"] },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-658" } },
  decorators: [(S) => <div style={{ width: 912 }}><S /></div>],
} satisfies Meta<typeof TableHeaderRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { render: (a) => <table className="w-full"><thead><TableHeaderRow {...a} /></thead></table> };
export const WithRows: Story = {
  render: (a) => (
    <table className="w-full">
      <thead><TableHeaderRow {...a} /></thead>
      <tbody>
        <RecipientRow name="Pamela Beesly" title="Sales Manager" team="1" roleLabel="Manager" />
        <RecipientRow name="Jim Halpert" title="Sales Rep" team="2" enabled={false} roleLabel="Employee" />
      </tbody>
    </table>
  ),
};
