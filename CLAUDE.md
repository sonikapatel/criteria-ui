# Check-Ins UI: instructions for agents

`@criteria/ui` is the React version of the **Check-Ins Design System** in Figma
(file `uKAEbgZB4J49d3jKedh4T0`, page `41:44`, "Check-Ins New"). Figma is the source of truth:
token names, component names, prop names and usage rules all come from it.

> Status: being built. See PLAN.md for the build order. Sections marked *(filled in during build)* are completed as components land.

## Stack
Vite (library mode) · React 19 · TypeScript · Tailwind CSS 4 (`@theme` in CSS, no JS config) · shadcn/ui patterns on Radix (`radix-ui`) · Storybook 10 · Figma Code Connect · Font Awesome 6 Free Solid icons · Figtree font (bundled).

## Using the library in an app
```tsx
import "@criteria/ui/styles.css"; // tokens, Figtree, component styles
import { Button, Badge } from "@criteria/ui";
```
- Light theme is the default. Add `class="dark"` to `<html>` for dark mode. Never pass colors as props.

## Checkpoints (when an agent must stop and wait for the owner)
1. The plan, before any code is written.
2. The table mapping shadcn's theme variables to the tokens, before theme code.
3. The first component, Button, compared with Figma in light and dark, with its Code Connect file.
4. Anything about to leave the computer: a push to GitHub, publishing Code Connect, publishing the package.

Outside these, work in long stretches and commit often. Never handle the owner's passwords or tokens: sign-ins and publishing are done by the owner.
*Status: 1–3 approved.*

## Hard rules
1. **Use a library component before writing UI.** Look it up in `components.manifest.json` or Storybook. Never re-create a Button, Badge, card and so on by hand.
2. **Only tokens, never raw values.** No hex colors, no px values, no Tailwind default palette (`bg-blue-500`) and no arbitrary values (`p-[13px]`). Tailwind's default color, spacing and radius scales are switched off.
3. **Class names = Figma variable path, lowercase, `/` → `-`:**
   - Color `Surface/action` → `bg-surface-action`; `Text/secondary` → `text-text-secondary`; `Border/subtle` → `border-border-subtle`; `Icon/action` → `text-icon-action`.
   - Spacing `spacing-16` → `p-16`, `gap-16`, `mt-16` (16 px). Radius `radius-12` → `rounded-12`; `radius-full` → `rounded-full`.
   - Text styles `Body/Body-2/Medium` → `type-body-2-medium`. Effects `Elevation/3` → `shadow-elevation-3`.
4. **Props mirror Figma properties:**
   - Property names become camelCase: `Show leading icon` → `showLeadingIcon`.
   - Variant values become lowercase-kebab: `On track` → `"on-track"`.
   - Hover, Pressed and Focus are real browser states, not props. Figma `State=Disabled` → `disabled`.
   - Numbered Figma properties (`Column 1–4`, `X label 1–4`, `Show tag 3`) become arrays (`columns`, `xLabels`, `tags`).
5. **Icons:** `<Icon icon="circle-check" size={16} />`, using Font Awesome 6 Free Solid names exactly as typed in Figma's `Glyph` property.
6. **Read each component's JSDoc** (it is the Figma description). Its *Usage guidelines* list the do's and don'ts.

## Where things are
| Path | What |
|---|---|
| `tokens/figma-tokens.json` | Raw export of Figma variables, text styles and effects (source of truth) |
| `src/styles/tokens.css` | Generated CSS variables: `:root` = Light, `.dark` = Dark. Run `npm run tokens` to regenerate |
| `src/styles/index.css` | Tailwind `@theme` mapping, shadcn theme bridge, type utilities |
| `src/components/<name>/` | `<name>.tsx`, `index.ts`, `.stories.tsx`, `.figma.ts` (Code Connect template), `.test.tsx` |
| `components.manifest.json` | Every component: Figma node, props, variants, tokens, usage |
| `docs/figma/` | Figma descriptions as data |

## Commands
`npm run storybook` · `npm test` · `npm run typecheck` · `npm run lint` · `npm run build` · `npm run figma:parse` (checks Code Connect files offline; publishing is done by a person, never an agent)

## Component guide
*(filled in during build: which component to use for which job)*

## Adding or changing a component (the recipe every component follows)
`src/components/button/` is the reference implementation. Copy its shape.

1. **Read Figma first** (file `uKAEbgZB4J49d3jKedh4T0`). Read the component's property definitions, its variants and the color variable, text style, padding, gap, radius and stroke bound to each layer in each variant. Don't guess values from screenshots. The description lives in `docs/figma/docs-*.json`, keyed by node id (`s` summary, `v` variants, `a` anatomy, `p` props, `do`, `dont`, `t` tokens).
2. **Folder** `src/components/<kebab-name>/` holding:
   - `<kebab-name>.tsx`: the component. Use `forwardRef` when it wraps one DOM element. Spread `...props` and `className` onto the root, merged with `cn()`. Put `data-slot="<kebab-name>"` on the root. Variants go through `cva`.
   - `index.ts`: `export * from "./<kebab-name>";`
   - `<kebab-name>.stories.tsx`: `title: "<Group>/<Figma Name>"`, `parameters.design` with the Figma URL, a `Playground`, one story per meaningful variant and an `AllVariants` matrix. Forced hover and focus come from `parameters.pseudo`, as in Button's stories.
   - `<kebab-name>.figma.ts`: a Code Connect **template** (`import figma from "figma"`, `figma.selectedInstance`, `` figma.code`...` ``). Never use `.figma.tsx` or `figma.connect()`. Map every variant value. Nested components come from `getInstanceSwap(...)` or `findInstance(...)` plus `.executeTemplate()`, never hard-coded. Icon names are read through `executeTemplate().metadata?.props?.icon`.
   - `<kebab-name>.test.tsx`: behaviour (render, roles and names, props → classes, events, disabled).
3. **JSDoc on the component**: the Figma summary, Do and Don't, and `@figma <url>`. JSDoc on every prop names the Figma property it comes from.
4. **Props**: follow the hard rules above. Text properties become string props with the Figma default as the default value. Boolean `Show x` properties become `showX`. Instance-swap icons become an icon-name string (`icon`, `leadingIcon`). Content regions that hold other components become `children` or a named `ReactNode` prop.
5. **Compose, don't copy**: when Figma nests Badge, Button or Icon inside a component, render the library component.
6. **Accessibility**: use real elements (`button`, `a`, `nav`, `ul`, `h2`…). Interactive parts get names, icon-only buttons get `aria-label`, and selected or active states set `aria-selected`, `aria-current` or `aria-pressed` as fits. Storybook's a11y test must pass.
7. **Check**: run `npm run typecheck`, `npx eslint src`, `npx vitest run`, and `npm run figma:parse`.
8. **Export**: run `npm run index` (src/index.ts is generated from the component folders).
