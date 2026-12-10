import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { TabBar } from "./tab-bar";

const meta = {
  title: "Navigation/Tab Bar",
  component: TabBar,
  args: {
    label: "Time range",
    items: [
      { value: "week", label: "This week" },
      { value: "month", label: "This month" },
      { value: "year", label: "Year" },
    ],
  },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-180" } },
} satisfies Meta<typeof TabBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const KeyboardNavigation: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("tab", { name: "This week" }));
    await userEvent.keyboard("{ArrowRight}");
    await expect(c.getByRole("tab", { name: "This month" })).toHaveAttribute("aria-selected", "true");
  },
};
