import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { OptionCard } from "./option-card";

const meta = {
  title: "Onboarding/Option Card",
  component: OptionCard,
  args: { title: "HRIS Integration", description: "Automatically sync employees, managers, teams and departments from your HRIS.", icon: "link", selected: false },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-287" } },
  decorators: [(S) => <div style={{ minWidth: 280 }}><S /></div>],
} satisfies Meta<typeof OptionCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Group: Story = {
  render: function Render() {
    const [v, setV] = React.useState("hris");
    const opts = [
      { id: "hris", title: "HRIS Integration", icon: "link" as const },
      { id: "manual", title: "Manual Entry", icon: "user" as const },
      { id: "csv", title: "CSV Upload", icon: "folder" as const },
    ];
    return (
      <div role="radiogroup" aria-label="Setup method" className="grid grid-cols-3 gap-16" style={{ width: 872 }}>
        {opts.map((o) => <OptionCard key={o.id} name="method" title={o.title} icon={o.icon} description="Set up your organization this way." selected={v === o.id} onSelect={() => setV(o.id)} />)}
      </div>
    );
  },
};
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const Selected: Story = { args: { selected: true } };
