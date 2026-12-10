import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScoreSummaryCard } from "./score-summary-card";
const meta = { title: "Check-In/Score Summary Card", component: ScoreSummaryCard, args: { state: "review" }, parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=72-729" } }, decorators: [(S) => <div style={{ width: 728 }}><S /></div>] } satisfies Meta<typeof ScoreSummaryCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Review: Story = {};
export const Confirmed: Story = { args: { state: "confirmed" } };
