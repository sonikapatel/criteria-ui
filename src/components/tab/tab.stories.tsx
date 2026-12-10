import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tab } from "./tab";

const meta = {
  title: "Navigation/Tab",
  component: Tab,
  args: { label: "Tab", active: false },
  decorators: [(S) => <div role="tablist" aria-label="Example" className="inline-flex gap-8 rounded-8 bg-surface-primary p-8"><S /></div>],
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-179" } },
} satisfies Meta<typeof Tab>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  parameters: { pseudo: { hover: [".is-hover"] } },
  render: () => (
    <>
      <Tab label="Default" />
      <Tab label="Hover" className="is-hover" />
      <Tab label="Active" active />
    </>
  ),
};
