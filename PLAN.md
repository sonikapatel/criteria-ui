# @criteria/ui: Figma design system → agent-ready React library (fresh start)

## Context
The Check-Ins Design System in Figma (file `uKAEbgZB4J49d3jKedh4T0`, page `41:44`) has 65 components. The goal is a private GitHub repo with a React library that Claude and other agents can read, use and build with correctly:
- the same tokens and the same component and prop names as Figma;
- Storybook as the catalog;
- a Code Connect file per component.

The first attempt (`Desktop/Projects/check-ins-ui`) was stopped. It stays untouched, including its 33 unreviewed component folders, which are kept for later review. This plan starts a new repo.

## Interview answers
| Topic | Decision |
|---|---|
| Repo | New folder `~/Desktop/Projects/check-ins-ui-v2`, private GitHub repo (you create it and push) |
| Package | `@criteria/ui` |
| Font | Bundle Figtree (`@fontsource-variable/figtree`) |
| Theme | Light by default; dark when `class="dark"` is on `<html>`; Storybook toggle |
| Icons | Font Awesome 6 Free Solid, same names as Figma's `Glyph` (`icon="circle-check"`) |
| First batch | Foundations + Actions |
| Scope | All 65, in dependency order |
| Figma fixes | I make the safe ones; renames that touch instances need your OK one by one |

## Audit (fresh read, today)
**Already strong:**
- **Colors:** 91 color variables with Light and Dark modes. Every variable has a web code name, a description and a specific scope (none is "all scopes").
- **Spacing, radius and stroke:** collections exist and are used everywhere.
- **Text:** 39 Figtree text styles. Every text layer uses one except the icon glyphs.
- **Shadows:** 6 Elevation styles, bound to local variables.
- **Descriptions:** all 65 components have a structured description.
- **No hard-coded values inside components.** The only unbound fills, strokes, radii and padding are on the purple outline frames Figma draws around variant sets, which are not UI.
- **No remote-library bindings.**

**To fix, by priority** (C = matters for code, A = matters for agents)
1. **P1 (A, C) Inconsistent property vocabulary.** Agents guess props from patterns.
   - Size names: Button, Icon Button and Badge use `sm/md`; Page Header uses `Large/Medium`; Section Header uses `Small/Large`. Proposal: `sm/md/lg` everywhere.
   - Selected states: Tab uses `Active` where Nav Item, Goal Tile and Option Card use `Selected`. Proposal: `Selected`.
   - Variant axis names differ: `Variant`, `Tone`, `Type`, `Status`, `Mode` and `Nav`. App Shell's `Nav` should be `Mode` to match Side Navigation.
   - These renames touch instances, so **you approve them.**
2. **P1 (C) Focus variants grow by 4px** (Button Focus is 80×50 vs 76×46), so the layout jumps on focus. In code the focus ring is drawn inside the button and its size stays fixed. Proposal: match that in Figma. *(you approve)*
3. **P2 (C, A) Numbered properties:** `X label 1–4`, `Column 1–4`, `Show series 2/3`, `Show reply 3`, `Show tag 3/4`, `Link 1/2`. Figma can stay as it is. In code they become lists (`xLabels`, `columns`, `series`, `replies`, `tags`, `links`), and Code Connect maps each numbered field into the list.
4. **P2 (A) Generic layer names:** "Line" in Area Chart, Sparkline, Person Status Card and Chart Card. Rename to "Trend line" and "Divider". *(safe, I do it)*
5. **P3 (C) 11 colors are identical in Light and Dark:** Border/action, success, error, neutral and info; Surface/inverse-hover and inverse-selected; Text/Icon on-inverse and on-inverse-subtle. The inverse ones make sense, since the sidebar stays dark. Worth confirming the five Border ones are intended.
6. **P3 Normal and acceptable:**
   - Icon glyphs have no text style; code renders SVG icons by name.
   - Rings, charts and sparklines have no auto layout because they're drawings.
   - The Side Navigation product name says "Nucleus", which looks like a placeholder.

**Most important for code:** items 2 and 3. **Most important for agents:** item 1, plus the descriptions (already done).

## How it's built (plain language)
- **Stack:**
  - Vite in library mode, React 19 and TypeScript.
  - Tailwind 4, configured in CSS with no JS config.
  - shadcn/ui on Radix, restyled to your tokens.
  - Storybook 10 with docs, accessibility, themes, tests and the MCP add-on, so agents can query stories.
  - `@figma/code-connect` v2.
- **Tokens from Figma:**
  - The variables are read through the Figma MCP and saved as `tokens/figma-tokens.json`, the source of truth.
  - A script generates `tokens.css` (`:root` holds Light, `.dark` holds Dark), the Tailwind theme and one `type-*` class per text style.
  - Re-syncing later is one command.
- **Class names = Figma names**, lowercase with `/` → `-`: `bg-surface-action`, `text-text-secondary`, `p-16`, `rounded-12`, `type-body-2-medium`, `shadow-elevation-3`. Tailwind's default colors and sizes are switched off, so off-system values can't be used.
- **Props = Figma properties:**
  - Property names become camelCase: `Show leading icon` → `showLeadingIcon`.
  - Values become lowercase-kebab: `On track` → `"on-track"`.
  - Hover, Pressed and Focus are real browser states; `Disabled` becomes `disabled`.
  - Numbered properties become lists.
- **Per component:** a folder holding the component (JSDoc from the Figma description), stories (every variant, light and dark), `*.figma.ts` (a Code Connect template, the current format), and tests.
- **For agents:**
  - `CLAUDE.md`: setup, hard rules, a "which component for which job" guide, and the recipe for adding components.
  - `AGENTS.md` pointing to CLAUDE.md.
  - A generated `components.manifest.json`: every component's Figma node, props, variants and usage.
  - The Storybook MCP.
- **Reuse:** the token script, theme layer, Icon and Button already proven in `check-ins-ui` are copied in as starting points and checked again against Figma. The component descriptions in `Criteria Check-Ins/docs/component-docs/` feed the JSDoc.
- **Code Connect publishing** needs an Organization or Enterprise Figma plan. The files are written and validated locally; you publish when your plan allows. I never handle tokens.

## Build order and checkpoints
0. Set up the repo; write PLAN.md and CLAUDE.md; apply safe Figma fix #4; commit.
1. Export tokens. **Checkpoint 1: table mapping shadcn's theme variables to your tokens, before any theme code.** Then the theme layer and a token gallery. Commit.
2. Icon + Button. **Checkpoint 2: Button next to Figma in light and dark, plus `button.figma.ts`.**
3. Foundations + Actions: Icon Button, Badge, Tag, Status Label, Tab, Tab Bar, Icon Box, Divider, Overlay.
4. The rest in dependency order:
   - **Parts using only the basics:** nav item, headers, tiles, rings, chat bits, wizard bits, board bits.
   - **Composites:** Side Navigation, Section Header, charts, cards, panels.
   - **Top level:** App Shell, Chat Header, Score cards, Setup Accordion, Chart Card, Learn More Modal, Goals Tracking Card.
   - Each component is checked against Figma and committed as it lands.
5. Manifest, final CLAUDE.md, package build. **Checkpoint 3: before any push to GitHub or Code Connect publish.** You create the repo, sign in and push.

## Rules while working
- Long stretches with frequent commits.
- Stop only at the 3 checkpoints, or for a Figma rename that needs your OK.
- Never handle passwords or tokens.
- Explanations stay in plain language.

## Verification
- Typecheck, lint and unit tests pass, and the Storybook accessibility tests (headless Chromium) pass on every story.
- Visual check per component: Storybook light and dark next to a Figma screenshot of the same variants. Colors are checked against the token JSON.
- `npx figma connect parse` validates every `.figma.ts` offline.
- `npm run build`, then `npm pack --dry-run`, then install the tarball in a scratch app and render Button in both themes.
