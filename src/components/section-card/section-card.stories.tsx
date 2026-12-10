import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionCard } from "./section-card";

const meta = {
  title: "Cards/Section Card",
  component: SectionCard,
  args: { title: "Next week’s Goals", body: "Krishna is working on redefining the check-in flow with the design team." },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-68" } },
} satisfies Meta<typeof SectionCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithFooter: Story = { args: { overline: "BLOCKERS", detail: "Multiple dependencies for clearance", linkLabel: "More details", linkHref: "#" } };
export const WithContent: Story = {
  args: { title: "Energy Levels", body: undefined },
  render: (a) => (
    <SectionCard {...a}>
      <div className="flex h-96 items-center justify-center rounded-8 bg-surface-primary text-text-secondary type-body-4-regular">Chart / custom content</div>
    </SectionCard>
  ),
};
