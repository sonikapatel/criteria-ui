import type { Meta, StoryObj } from "@storybook/react-vite";
import { PageHeader } from "./page-header";

const meta = {
  title: "Layout/Page Header",
  component: PageHeader,
  args: { title: "Page title", size: "large" },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-515" } },
} satisfies Meta<typeof PageHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Full: Story = { args: { overline: "HI AMY,", subtitle: "Supporting description for this page.", actionLabel: "Edit" } };
export const Medium: Story = { args: { size: "medium", subtitle: "Supporting description for this page." } };
