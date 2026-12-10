import type { Meta, StoryObj } from "@storybook/react-vite";

import { PageDots } from "./page-dots";

const meta = {
  title: "Onboarding/Page Dots",
  component: PageDots,
  args: { active: 1, count: 3 },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-368" } },
} satisfies Meta<typeof PageDots>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = { render: () => <div className="flex flex-col gap-12">{[1, 2, 3].map((a) => <PageDots key={a} active={a} />)}</div> };
