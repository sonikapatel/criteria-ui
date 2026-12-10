import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tag } from "./tag";

const tones = ["info", "warning", "success", "neutral", "error"] as const;
const meta = {
  title: "Foundations/Tag",
  component: Tag,
  args: { label: "23 check-ins", tone: "info" },
  argTypes: { tone: { control: "inline-radio", options: tones } },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-498" } },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = { render: (a) => <div className="flex gap-8">{tones.map((t) => <Tag key={t} {...a} tone={t} />)}</div> };
