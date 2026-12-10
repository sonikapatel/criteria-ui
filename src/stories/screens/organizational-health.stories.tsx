import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AppShell,
  ChartCard,
  FocusCard,
  GreetingHeader,
  LineChart,
  MantraCard,
  MetricTile,
  SectionHeader,
} from "../../index";

/**
 * Executive report · Organizational health. Built only from @criteria/ui components and tokens,
 * from Figma frame 63:25967.
 */
function OrganizationalHealth() {
  return (
    <AppShell nav="collapsed" navigation={{ value: "dashboard" }}>
      <GreetingHeader
        showAvatar={false}
        title="Happy Monday, Jordan!"
        subtitle="Here’s the pulse of the organization and your leadership team this week."
      />

      <div className="grid grid-cols-2 gap-24">
        <FocusCard
          title="Your focus right now"
          body="Engineering participation dropped to 61% after the reorg. Align with your VPs on a recovery plan before the quarterly business review."
          actionLabel="Draft QBR notes with Bo"
          onAction={() => {}}
          onMenu={() => {}}
        />
        <MantraCard
          title="This week’s mantra"
          mantra="“Culture is what happens when no one is in the room. Make the room bigger.”"
          page={2}
        />
      </div>

      <section className="flex flex-col gap-16 rounded-16 bg-surface-page p-16 ring-1 ring-inset ring-border-subtle">
        <SectionHeader
          size="large"
          title="Organizational Health"
          tabs={{
            label: "Scope",
            items: [
              { value: "direct", label: "Direct reports" },
              { value: "org", label: "Organization" },
            ],
            defaultValue: "org",
          }}
        />
        <div className="grid grid-cols-4 gap-24">
          <MetricTile metric="Participation" value="82%" trend="up" trendLabel="▲ 4% vs prior 30 days" />
          <MetricTile metric="Average mood" value="3.8 / 5" trend="neutral" trendLabel="No change since prior 30 days" />
          <MetricTile metric="Readiness score" value="3.6 / 5" trend="down" trendLabel="▼ 0.2 vs prior 30 days" />
          <MetricTile metric="Teams at risk" value="3 of 24" trend="down" trendLabel="Engineering · Support · Sales West" />
        </div>
        <ChartCard
          title="Organization trends"
          tabs={{
            label: "Time range",
            items: [
              { value: "30", label: "Past 30 days" },
              { value: "90", label: "Past 90 days" },
              { value: "365", label: "Past 365 days" },
            ],
            defaultValue: "30",
          }}
          summary="Customer Success leads at 96% participation after launching peer recognition. Engineering and Support show workload strain 3 weeks running — issues surfaced about 3 weeks earlier than last quarter’s survey."
        >
          <LineChart
            label="Mood, participation and readiness from September to December"
            xLabels={["Sep", "Oct", "Nov", "Dec"]}
            series={[
              { label: "Mood", data: [0.4, 2.25, 3.1, 2, 4.25] },
              { label: "Participation", data: [2.75, 1.6, 0.5, 2.75, 2.5] },
              { label: "Readiness", data: [1.26, 2.41, 3.01, 3.91, 3.26] },
            ]}
          />
        </ChartCard>
      </section>
    </AppShell>
  );
}

const meta = {
  title: "Screens/Organizational Health",
  component: OrganizationalHealth,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=63-25967" },
  },
} satisfies Meta<typeof OrganizationalHealth>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
