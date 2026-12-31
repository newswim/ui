---
name: newswim-ui
description: Design, implement or review Newswim UI components, Base UI wrappers, shared tokens and consumption patterns in newswim/ui. Use when deciding what belongs in the design system or recording a reusable design finding.
---

# Newswim UI

Start with the [design principles](references/principles.md). Read the affected component's README, examples and contract under `packages/ui/src/<name>/` when they exist. A new control should earn its API through the consuming code. For instance, passing an icon as a child lets an app choose the icon library without making Button depend on a registry.

## Choose references for the task

- **Design or implement a primitive.** Use the [component guide](references/component.md). For markup and layout see [static primitives](references/static.md). For controls, focus management and portals see [interactive primitives](references/client.md).
- **Document or review a component.** Follow the [live documentation guide](references/documentation.md) for the README, examples and published page.
- **Style a component or change a theme.** Use the [foundations guide](references/foundations.md). Trace the token through the relevant component CSS and both color schemes.
- **Review a change.** Follow the [review questions](references/review.md) and the relevant boundary guide. For dependency changes see the [import experiment](references/lessons/import-boundaries.md).
- **Pass a finding forward.** Use the [learning guide](references/learning.md) to decide where the finding belongs and how another contributor can verify it.

Look in [lessons](references/lessons/) for `Applies to` lines matching the component, static or client boundary, or all components. Read only the applicable entries. For a compact view of existing component guidance, `pnpm brief button` and `pnpm brief button --review` are optional shortcuts from the repository root.
