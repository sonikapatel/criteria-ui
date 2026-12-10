import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { Pagination } from "./pagination";

const meta = {
  title: "Tables/Pagination",
  component: Pagination,
  args: { pageCount: 10, meta: "Page 1 of 10 · Show 10 per page" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-679" } },
  decorators: [(S) => <div style={{ width: 912 }}><S /></div>],
} satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Interactive: Story = {
  render: function Render(a) {
    const [p, setP] = React.useState(1);
    return <Pagination {...a} page={p} onPageChange={setP} meta={`Page ${p} of 10 · Show 10 per page`} />;
  },
};
