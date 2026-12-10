import type { Meta, StoryObj } from "@storybook/react-vite";

import { PersonStatusCard } from "./person-status-card";

const meta = {
  title: "Cards/Person Status Card",
  component: PersonStatusCard,
  args: { description: "Engagement up 3 weeks running · 4 of 4 check-ins in" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-514" } },
  decorators: [(S) => <div style={{ width: 365 }}><S /></div>],
} satisfies Meta<typeof PersonStatusCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const NotAchieving: Story = { args: { status: "not-achieving", description: "Engagement down 2 weeks running · 2 of 4 check-ins in" } };
