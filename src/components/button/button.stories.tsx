import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";

const meta = {
  title: "Actions/Button",
  component: Button,
  args: { label: "Button", variant: "primary", size: "sm", shape: "rounded" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "ghost"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    shape: { control: "inline-radio", options: ["rounded", "pill"] },
    leadingIcon: { control: "text" },
    trailingIcon: { control: "text" },
  },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-407" } },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Primary: Story = { args: { variant: "primary" } };
export const Secondary: Story = { args: { variant: "secondary", label: "Edit" } };
export const Ghost: Story = { args: { variant: "ghost", label: "Cancel" } };
export const WithIcons: Story = { args: { label: "Send", leadingIcon: "paper-plane", trailingIcon: "chevron-right", size: "md" } };
export const Pill: Story = { args: { shape: "pill", label: "Send to Sam" } };
export const Disabled: Story = { args: { disabled: true, label: "Continue" } };

const variants = ["primary", "secondary", "ghost"] as const;
const states = ["Default", "Hover", "Pressed", "Focus", "Disabled"] as const;
const stateClass = { Default: "", Hover: "is-hover", Pressed: "is-pressed", Focus: "is-focus", Disabled: "" };

/** Every Figma variant: rows = Variant × State, columns = Size × Shape. Hover/Pressed/Focus are forced on for display. */
export const AllVariants: Story = {
  parameters: { pseudo: { hover: [".is-hover"], active: [".is-pressed"], focusVisible: [".is-focus"] }, layout: "padded" },
  render: () => (
    <table className="border-separate [border-spacing:16px_12px] type-label-3-medium text-text-secondary">
      <thead>
        <tr>
          <th className="text-left">Variant / State</th>
          {["sm · Rounded", "md · Rounded", "sm · Pill", "md · Pill"].map((h) => (
            <th key={h} className="text-left">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {variants.flatMap((v) =>
          states.map((s) => (
            <tr key={v + s}>
              <td className="pr-16 whitespace-nowrap">{`${v} / ${s}`}</td>
              {(["rounded", "pill"] as const).flatMap((shape) =>
                (["sm", "md"] as const).map((size) => (
                  <td key={shape + size}>
                    <Button variant={v} size={size} shape={shape} label="Button" disabled={s === "Disabled"} className={stateClass[s]} />
                  </td>
                )),
              )}
            </tr>
          )),
        )}
      </tbody>
    </table>
  ),
};
