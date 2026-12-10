import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon } from "./icon";

const meta = {
  title: "Foundations/Icon",
  component: Icon,
  args: { icon: "circle-check", size: 16, color: "primary" },
  argTypes: { size: { control: "inline-radio", options: [12, 16, 20, 24, 32] } },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=25-63" } },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Sizes: Story = {
  render: (a) => (
    <div className="flex items-end gap-16">
      {([12, 16, 20, 24, 32] as const).map((s) => <Icon key={s} {...a} size={s} />)}
    </div>
  ),
};
export const Colors: Story = {
  render: (a) => (
    <div className="flex gap-16">
      {(["primary", "secondary", "tertiary", "action", "success", "warning", "error", "disabled"] as const).map((c) => (
        <Icon key={c} {...a} color={c} size={24} label={c} />
      ))}
    </div>
  ),
};
