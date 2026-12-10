import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppShell } from "./app-shell";
import { PageHeader } from "@/components/page-header";

const meta = {
  title: "Layout/App Shell",
  component: AppShell,
  args: { nav: "collapsed" },
  parameters: { layout: "fullscreen", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-267" } },
  render: (a) => (
    <AppShell {...a}>
      <PageHeader title="Page title" subtitle="Page content goes in the 1200px column." />
    </AppShell>
  ),
} satisfies Meta<typeof AppShell>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};
export const Expanded: Story = { args: { nav: "expanded" } };
