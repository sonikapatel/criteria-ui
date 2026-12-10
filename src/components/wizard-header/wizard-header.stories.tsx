import type { Meta, StoryObj } from "@storybook/react-vite";

import { WizardHeader } from "./wizard-header";

const meta = {
  title: "Onboarding/Wizard Header",
  component: WizardHeader,
  args: { title: "Who receives Weekly Check-Ins?", subtitle: "280 employees", step: 2, totalSteps: 4 },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-710" } },
  decorators: [(S) => <div style={{ width: 960 }}><S /></div>],
} satisfies Meta<typeof WizardHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

