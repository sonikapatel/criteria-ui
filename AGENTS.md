# AGENTS.md

All instructions for AI agents working in this repo are in [CLAUDE.md](CLAUDE.md). Read it first.

Quick version:
- This is `@criteria/ui`, the React version of the Check-Ins Design System in Figma. Figma is the source of truth.
- Use library components (see the Component guide in CLAUDE.md and `components.manifest.json`) before writing any UI.
- Use only token classes (`bg-surface-action`, `p-16`, `type-body-2-medium`); never raw colors or px values.
- Props mirror Figma property names. Code Connect templates are `.figma.ts` files next to each component.
- Before finishing: `npm run typecheck`, `npx eslint src`, `npx vitest run`, `npm run figma:parse`.
- Never push, publish or handle credentials; the owner does that.
