import type { Meta, StoryObj } from "@storybook/react-vite";
import { NavItem } from "./nav-item";

const meta = {
  title: "Navigation/Nav Item",
  component: NavItem,
  args: { label: "Dashboard", icon: "table-cells-large", mode: "expanded", selected: false },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-84" }, backgrounds: { disable: true } },
  decorators: [(S) => <nav aria-label="Main" className="rounded-12 bg-surface-inverse p-16" style={{ width: "fit-content", minWidth: 240 }}><S /></nav>],
} satisfies Meta<typeof NavItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  parameters: { pseudo: { hover: [".is-hover"] } },
  render: () => (
    <div className="flex gap-24">
      {(["expanded", "collapsed"] as const).map((m) => (
        <ul key={m} className="flex flex-col gap-4">
          <li><NavItem mode={m} label="Dashboard" icon="table-cells-large" /></li>
          <li><NavItem mode={m} label="Check-ins" icon="comments" count={3} className="is-hover" /></li>
          <li><NavItem mode={m} label="Goals" icon="route" selected count={2} /></li>
        </ul>
      ))}
    </div>
  ),
};
