import type { Meta, StoryObj } from "@storybook/react-vite";

import { WizardFooter } from "./wizard-footer";

const meta = {
  title: "Onboarding/Wizard Footer",
  component: WizardFooter,
  args: { showBack: true, continueDisabled: false },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-329" } },
  decorators: [(S) => <div style={{ width: 960 }}><S /></div>],
} satisfies Meta<typeof WizardFooter>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const ContinueDisabled: Story = { args: { continueDisabled: true } };
export const FirstStep: Story = { args: { showBack: false } };
