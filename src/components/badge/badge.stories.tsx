import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./badge";

const tones = ["info", "neutral", "success", "warning", "error"] as const;
const meta = {
  title: "Foundations/Badge",
  component: Badge,
  args: { label: "Shared with Sam", tone: "info", size: "sm" },
  argTypes: { tone: { control: "inline-radio", options: tones }, size: { control: "inline-radio", options: ["sm", "md"] } },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-485" } },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  render: (a) => (
    <div className="flex flex-col gap-12">
      {(["sm", "md"] as const).map((s) => (
        <div key={s} className="flex gap-8">
          {tones.map((t) => <Badge key={t} {...a} tone={t} size={s} />)}
        </div>
      ))}
    </div>
  ),
};
