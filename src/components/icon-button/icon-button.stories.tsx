import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton } from "./icon-button";

const meta = {
  title: "Actions/Icon Button",
  component: IconButton,
  args: { icon: "paper-plane", label: "Send", variant: "primary", size: "sm" },
  argTypes: { variant: { control: "inline-radio", options: ["primary", "secondary", "ghost"] }, size: { control: "inline-radio", options: ["sm", "md"] } },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-463" } },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const GhostClose: Story = { args: { variant: "ghost", icon: "xmark", label: "Close" } };
export const AllVariants: Story = {
  parameters: { pseudo: { hover: [".is-hover"] } },
  render: () => (
    <div className="grid grid-cols-3 gap-16">
      {(["primary", "secondary", "ghost"] as const).flatMap((v) =>
        (["Default", "Hover", "Disabled"] as const).map((s) => (
          <IconButton key={v + s} variant={v} icon="paper-plane" label={`${v} ${s}`} disabled={s === "Disabled"} className={s === "Hover" ? "is-hover" : ""} />
        )),
      )}
    </div>
  ),
};
