# Foundations and themes

The public entry point is `@newswim/foundations/tokens.css`. Keep it consumable from plain HTML. The source is `packages/foundations/tokens.css`. Load it once, ahead of component CSS. The app owns brand values and global attributes. Scope overrides to the smallest region that should change.

## Choose the right scope

- Reuse a semantic token when the role is the same. The filled button pairs `--ns-action` with `--ns-on-action`. The outline variant draws `--ns-action` on `--ns-surface`. Test both pairings when changing either palette.
- Keep size and color independent. A tighter control belongs to the density settings. Avoid changing its text contrast or accessible target merely because its container is narrow.
- If only one component needs a different value, keep it local until another use justifies a public contract. Document the role, fallback and override point of each new public token.

## Verify overrides

Preview light and dark surfaces, default and compact density, RTL and long labels. Try a local override inside a contrasting parent. Body-level overlays inherit from their portal container. Check the actual popup as well as its trigger. A global theme can live on the document element. For a scoped theme choose a suitable portal container or propagate the scope explicitly.
