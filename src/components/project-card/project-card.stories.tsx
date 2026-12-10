import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProjectCard } from "./project-card";

const meta = {
  title: "Board/Project Card",
  component: ProjectCard,
  args: { links: [{ label: "Criteria UI Library", href: "#" }, { label: "Criteria Platform Library", href: "#" }] },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-761" } },
  decorators: [(S) => <div style={{ width: 217 }}><S /></div>],
} satisfies Meta<typeof ProjectCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const NoThumbnail: Story = { args: { showThumbnail: false } };
