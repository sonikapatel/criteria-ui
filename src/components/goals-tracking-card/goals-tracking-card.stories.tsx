import type { Meta, StoryObj } from "@storybook/react-vite";
import { GoalsTrackingCard } from "./goals-tracking-card";
const meta = { title: "Cards/Goals Tracking Card", component: GoalsTrackingCard, parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-568" } }, decorators: [(S) => <div style={{ width: 1200 }}><S /></div>] } satisfies Meta<typeof GoalsTrackingCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
