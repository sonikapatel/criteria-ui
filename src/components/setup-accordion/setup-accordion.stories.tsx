import type { Meta, StoryObj } from "@storybook/react-vite";
import { SetupAccordion } from "./setup-accordion";
const meta = { title: "Setup/Setup Accordion", component: SetupAccordion, args: { progress: "incomplete" }, parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-187" } }, decorators: [(S) => <div style={{ width: 792 }}><S /></div>] } satisfies Meta<typeof SetupAccordion>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Collapsed: Story = {};
export const CollapsedComplete: Story = { args: { progress: "complete" } };
export const Expanded: Story = { args: { defaultOpen: true } };
export const ExpandedComplete: Story = { args: { defaultOpen: true, progress: "complete" } };
