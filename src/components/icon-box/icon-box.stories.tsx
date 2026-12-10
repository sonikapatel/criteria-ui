import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconBox } from "./icon-box";

const tones = ["info", "success", "error", "warning"] as const;
const meta = {
  title: "Foundations/Icon Box",
  component: IconBox,
  args: { icon: "circle-check", tone: "info" },
  argTypes: { tone: { control: "inline-radio", options: tones } },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-59" } },
} satisfies Meta<typeof IconBox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = { render: (a) => <div className="flex gap-12">{tones.map((t) => <IconBox key={t} {...a} tone={t} />)}</div> };
