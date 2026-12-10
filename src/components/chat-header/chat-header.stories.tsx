import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChatHeader } from "./chat-header";
import { NoticeBar } from "@/components/notice-bar";
const meta = { title: "Chat/Chat Header", component: ChatHeader, args: { title: "Weekly Check-In" }, parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-89" } }, decorators: [(S) => <div style={{ width: 728 }}><S /></div>] } satisfies Meta<typeof ChatHeader>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Shared: Story = {};
export const Private: Story = { args: { notice: <NoticeBar privacy="private" badgeLabel="Only you" description="Your answers stay private until you choose to share them." /> } };
