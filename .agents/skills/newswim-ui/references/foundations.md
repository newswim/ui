# Foundations and themes

The public entry point is `@newswim/foundations/tokens.css`. Keep it consumable from plain HTML. The source is `packages/foundations/tokens.css`. Load it once, ahead of component CSS. The app owns brand values and global attributes. Scope overrides to the smallest region that should change.

## Choose the right scope

- Reuse a semantic token when the role is the same. The filled button pairs `--ns-action` with `--ns-on-action`. The outline variant draws `--ns-action` on `--ns-surface`. Test both pairings when changing either palette.
- Keep size and color independent. A tighter control belongs to the density settings. Avoid changing its text contrast or accessible target merely because its container is narrow.
- Keep placement, wrapping, scroll limits and viewport constraints with the component. A dialog can cap its width at 28rem. Its title should follow the theme's type and spacing choices.
- Before adding a visual value, try inheritance, an existing role or removing the decoration. If a theme needs a new role, define it once in foundations and show a scoped override. A single use alone is no reason to hard-code a visual decision or create a token for every declaration.

## Existing roles

Defaults live in `packages/foundations/tokens.css`. Override them on the document or on the closest theme scope.

- Use a complete `font` shorthand for each typography role. Apply `--ns-body`, `--ns-label` or `--ns-title` directly. Each role sets its own family. The default title size scales with its parent. Keep spacing separate.
- Use `--ns-strong-weight` for emphasis within an existing role, such as a selected option that keeps the list's body type.
- Choose gaps and padding from `--ns-space-2xs` through `--ns-space-lg`. Use `--ns-control-inset` for density-sensitive horizontal padding.
- `--ns-focus-width` and `--ns-disabled-opacity` control shared interaction states. `--ns-border-subtle`, `--ns-hover-tint` and `--ns-pressed-tint` derive their default colors from the element's foreground.
- Use `--ns-backdrop` for the modal scrim. Set `--ns-shadow-popup` or `--ns-shadow-modal` to `none` for a flat theme.

## Verify overrides

Preview light and dark surfaces, default and compact density, RTL and long labels. Try a local override inside a contrasting parent. Body-level overlays inherit from their portal container. Check the actual popup as well as its trigger. A global theme can live on the document element. For a scoped theme choose a suitable portal container or propagate the scope explicitly.
