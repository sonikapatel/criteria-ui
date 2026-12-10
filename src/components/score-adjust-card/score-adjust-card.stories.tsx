import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScoreAdjustCard } from "./score-adjust-card";
const meta = { title: "Check-In/Score Adjust Card", component: ScoreAdjustCard, parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=72-808" } }, decorators: [(S) => <div style={{ width: 458 }}><S /></div>] } satisfies Meta<typeof ScoreAdjustCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
