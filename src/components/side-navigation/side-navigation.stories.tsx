import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { SideNavigation } from "./side-navigation";

const meta = {
  title: "Navigation/Side Navigation",
  component: SideNavigation,
  args: { mode: "expanded", value: "dashboard" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-171" } },
  decorators: [(S) => <div style={{ height: 560 }}><S /></div>],
} satisfies Meta<typeof SideNavigation>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Collapsed: Story = { args: { mode: "collapsed" } };
export const Interactive: Story = {
  render: function Render() {
    const [mode, setMode] = React.useState<"expanded" | "collapsed">("expanded");
    const [value, setValue] = React.useState("dashboard");
    return <SideNavigation mode={mode} onModeChange={setMode} value={value} onValueChange={setValue} />;
  },
};
