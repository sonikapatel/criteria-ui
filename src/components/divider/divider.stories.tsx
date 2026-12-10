import type { Meta, StoryObj } from "@storybook/react-vite";
import { Divider } from "./divider";

const meta = {
  title: "Layout/Divider",
  component: Divider,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-773" } },
  decorators: [(S) => <div style={{ width: 320 }} className="flex flex-col gap-12 type-body-3-regular text-text-secondary"><span>Above</span><S /><span>Below</span></div>],
} satisfies Meta<typeof Divider>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};
