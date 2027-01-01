# Newswim UI

A shared React 19 design system with CSS foundations, independently importable components and tools for reviewing each addition. Both workspace packages are private during development.

[Browse the documentation and live examples](https://newswim.github.io/ui/).

## Start here

Use Node 24 or 26 and pnpm 12.4.2. From the repository root run

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium --only-shell
pnpm check
pnpm dev
```

On Linux use `pnpm exec playwright install --with-deps chromium --only-shell` if browser libraries are missing. Open the local URL printed by Vite. Try the compact, right-to-left and narrow-frame controls. The same examples run in Chromium under Vitest.

## Consume within the workspace

Build once with `pnpm build`. Load the foundations once in the application, then import components by subpath. The app bundler must support CSS imports. Override semantic tokens in application CSS and place global theme attributes on the document element so body-level portals inherit them.

```tsx
import '@newswim/foundations/tokens.css'
import { Button } from '@newswim/ui/button'
import { Text } from '@newswim/ui/text'

export function DraftActions() {
  return (
    <div>
      <Text tone="muted">Draft saved</Text>
      <Button type="submit">Publish</Button>
    </div>
  )
}
```

[Text](packages/ui/src/text/README.md) is a static span. [Label](packages/ui/src/label/README.md) styles a native label for form controls. [Switch](packages/ui/src/switch/README.md) styles a native checkbox for on/off settings. [Button](packages/ui/src/button/README.md), [Checkbox](packages/ui/src/checkbox/README.md), [Combobox](packages/ui/src/combobox/README.md), [Dialog](packages/ui/src/dialog/README.md) and [Tooltip](packages/ui/src/tooltip/README.md) delegate interactive behavior to [Base UI](https://base-ui.com/react/handbook/composition). Keep common vocabulary in [foundations](packages/foundations/tokens.css). Products own page layouts, fonts, branding, integrations and domain-specific workflows. Introduce a shared pattern when real applications need the same behavior.

## Documentation

The Vite lab is the documentation site. Run `pnpm dev` for local development. Search with Ctrl+K or Command+K. The site and examples follow the browser color scheme until you choose a theme. The header changes the site theme. The Dark switch changes every example independently of the site. Both choices are saved locally. A shared URL with an explicit example theme takes precedence over the saved example setting.

The [documentation guide](.agents/skills/newswim-ui/references/documentation.md) describes the page format. Each component supplies its README, named examples and import contract. The site uses the most recent local import report when available. Run `pnpm check` to refresh the measurements and inspect the built pages.

Pull requests run the existing lab build and browser checks. After a successful push to `main`, GitHub Actions uploads that same `lab/dist` directory and deploys it to GitHub Pages. Generated assets stay out of version control. The site uses relative assets and hash links so a deep link works under `/ui/`.

## Agent guidance

The [Newswim UI skill](.agents/skills/newswim-ui/SKILL.md) is the persistent design guide for this repository. Open it directly or invoke `$newswim-ui` in a supporting agent. [AGENTS.md](AGENTS.md) points contributors to the same source. Neither requires a build or package installation.

- Read the [design principles](.agents/skills/newswim-ui/references/principles.md) for shared decisions.
- Use the [component](.agents/skills/newswim-ui/references/component.md) and [foundations](.agents/skills/newswim-ui/references/foundations.md) guides for implementation.
- Consult the [review questions](.agents/skills/newswim-ui/references/review.md) and [lessons](.agents/skills/newswim-ui/references/lessons/) for prior evidence. Follow the [learning guide](.agents/skills/newswim-ui/references/learning.md) when a finding should change future work.

Optionally, print a component-specific selection of these references with `pnpm brief button`, `pnpm brief button --review` or `pnpm brief tooltip client` for a new interactive component.

## Development and code health

| Command            | Result                                                                 |
| ------------------ | ---------------------------------------------------------------------- |
| `pnpm test button` | Run focused component tests                                            |
| `pnpm test brief`  | Check lesson structure, routing and generated briefs                   |
| `pnpm test`        | Run the guidance and browser component suites                          |
| `pnpm format`      | Apply Oxfmt                                                            |
| `pnpm lint:fix`    | Apply Oxlint fixes including blank lines, then run Oxfmt               |
| `pnpm build`       | Compile modules and declarations and copy component CSS                |
| `pnpm audit:ui`    | Check a typed consumer and the import graph after building             |
| `pnpm review`      | Build the lab and run Vitest layout checks with Playwright screenshots |
| `pnpm check`       | Run the complete CI sequence including all four Vitest projects        |

Separate distinct steps with blank lines. Leave related short declarations together. Oxlint loads the Stylistic spacing rule for TypeScript and TSX. Review CSS rule spacing and changes of intent within a series of short statements by eye.

CI uploads the import report and screenshots. These are diagnostic tools for reviewing the result.

## What the checks establish

- Oxlint checks source rules and cycles. TypeScript emits separate ESM modules. The consumer fixture checks the generated declarations and representative public props.
- The audit bundles each public subpath independently with esbuild, externalizing React and React DOM. It checks direct imports, sibling leakage, client directives and separate gzip budgets for JavaScript and CSS. Review `reports/imports.json` for the actual byte counts. Inputs include modules eliminated during tree shaking. These measurements exclude global tokens and are specific to this build.
- Vitest uses Playwright Chromium for interactions. Every example must render its component, fit in a 480 px light frame and a 240 px dark compact RTL frame, and pass scoped axe checks. Add explicit tests for popups, focus and other behavior outside the frame.
- Playwright captures the lab at 1280 and 375 px and checks for horizontal page overflow. It opens Dialog, Combobox and Tooltip and verifies the documentation search, clipboard, mobile menu and independent theme controls. Inspect the PNGs for visual changes. No pixel comparison or screen reader verification is implied. Verify real product flows and assistive technology behavior before claiming [WCAG conformance](https://www.w3.org/TR/WCAG22/).
