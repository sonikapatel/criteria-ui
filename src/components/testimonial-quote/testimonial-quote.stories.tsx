import type { Meta, StoryObj } from "@storybook/react-vite";

import { TestimonialQuote } from "./testimonial-quote";

const meta = {
  title: "Content/Testimonial Quote",
  component: TestimonialQuote,
  args: { quote: "I shared personal challenges with Bo and my manager followed up the same week.", attribution: "Team Member — Criteria Corp" },
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-369" } },
  decorators: [(S) => <div style={{ width: 560 }}><S /></div>],
} satisfies Meta<typeof TestimonialQuote>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

