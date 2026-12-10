import type { Meta, StoryObj } from "@storybook/react-vite";
import tokens from "../../tokens/figma-tokens.json";
import typeStyles from "../../tokens/type-styles.json";

const meta = { title: "Foundations/Tokens", parameters: { layout: "padded" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
const slug = (s: string) => s.toLowerCase().replace(/ /g, "").replace(/\//g, "-");

const groups = [...new Set(Object.keys(tokens.color).map((k) => k.split("/")[0]))];

/** Every Figma color variable. Toggle the theme in the toolbar to see Dark values. Class = Figma path. */
export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-32">
      {groups.map((g) => (
        <section key={g}>
          <h2 className="type-heading-3-semibold mb-12">{g}</h2>
          <div className="grid grid-cols-4 gap-12">
            {Object.entries(tokens.color)
              .filter(([k]) => k.startsWith(g + "/"))
              .map(([k, c]) => (
                <div key={k} className="flex items-center gap-8">
                  <div className="size-40 rounded-8 ring-1 ring-inset ring-border-subtle" style={{ background: `var(${c.css})` }} />
                  <div>
                    <div className="type-label-3-semibold">{k}</div>
                    <code className="type-body-4-regular text-text-tertiary">{c.css}</code>
                  </div>
                </div>
              ))}
          </div>
        </section>
      ))}
    </div>
  ),
};

export const Typography: Story = {
  render: () => (
    <table className="border-separate [border-spacing:24px_8px]"><tbody>
      {typeStyles.map((t) => (
        <tr key={t.className}>
          <td><code className="type-body-4-regular text-text-tertiary">{t.className}</code></td>
          <td className={t.className}>{t.figma}</td>
        </tr>
      ))}
    </tbody></table>
  ),
};

export const SpacingAndRadius: Story = {
  render: () => (
    <div className="flex gap-48">
      <div className="flex flex-col gap-4">
        {tokens.spacing.slice(0, 14).map((s) => (
          <div key={s} className="flex items-center gap-12">
            <code className="type-body-4-regular w-80">{`p-${s}`}</code>
            <div className="h-12 bg-surface-action" style={{ width: s }} />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-16">
        {tokens.radius.filter((r) => r === "full" || (r as number) <= 32).map((r) => (
          <div key={r} className="flex flex-col items-center gap-4">
            <div className="size-56 bg-surface-info ring-1 ring-inset ring-border-info" style={{ borderRadius: `var(--radius-${r})` }} />
            <code className="type-body-4-regular">{`rounded-${r}`}</code>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const Elevation: Story = {
  render: () => (
    <div className="flex gap-32 p-24">
      {Object.keys(tokens.effect).map((e) => (
        <div key={e} className="size-96 rounded-12 bg-surface-raised flex items-center justify-center type-label-3-medium" style={{ boxShadow: `var(--${slug(e)})` }}>{`shadow-${slug(e)}`}</div>
      ))}
    </div>
  ),
};
