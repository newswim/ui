# Newswim UI

A shared React 19 design system with CSS foundations and independently importable components. This repository starts with two reference implementations and the tools for reviewing each addition. Both workspace packages are private during development.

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

[Text](packages/ui/src/text/README.md) is a static span. [Button](packages/ui/src/button/README.md) delegates interactive behavior to [Base UI](https://base-ui.com/react/handbook/composition). Keep common vocabulary in [foundations](packages/foundations/tokens.css). Products own page layouts, fonts, branding, integrations and domain-specific workflows. Introduce a shared pattern when real applications need the same behavior.

## Develop and review

| Command                     | Result                                                               |
| --------------------------- | -------------------------------------------------------------------- |
| `pnpm brief button`         | Retrieve the work order, import contract and relevant lessons        |
| `pnpm brief tooltip client` | Plan a new interactive primitive                                     |
| `pnpm test button`          | Run focused interaction tests                                        |
| `pnpm test`                 | Run all component tests and example checks                           |
| `pnpm format`               | Apply Oxfmt                                                          |
| `pnpm build`                | Compile modules and declarations and copy component CSS              |
| `pnpm audit:ui`             | Check a typed consumer and the dependency graph of each built export |
| `pnpm review`               | Build the lab and capture desktop and mobile PNGs in reports/screens |
| `pnpm check`                | Run the complete CI sequence, including build, audit and review      |

Read the [component work order](docs/component.md) and [agent instructions](AGENTS.md). Add substantive findings to [scoped lessons](docs/lessons). CI validates their structure and uploads the import report and screenshots for review.

## What the checks establish

- Oxlint checks source rules and cycles. TypeScript emits separate ESM modules. The consumer fixture checks the generated declarations and representative public props.
- The audit bundles each public subpath independently with esbuild, externalizing React and React DOM. It checks direct imports, sibling leakage, client directives and separate gzip budgets for JavaScript and CSS. Review `reports/imports.json` for the actual byte counts. Inputs include modules eliminated during tree shaking. These measurements exclude global tokens and are specific to this build.
- Vitest uses Playwright Chromium for interactions. Every example must render its component, fit in a 480 px light frame and a 240 px dark compact RTL frame, and pass scoped axe checks. Add explicit tests for popups, focus and other behavior outside the frame.
- Playwright captures the lab at 1280 and 375 px and checks for horizontal page overflow. Inspect the PNGs for visual changes. No pixel comparison or screen reader verification is implied. Verify real product flows and assistive technology behavior before claiming [WCAG conformance](https://www.w3.org/TR/WCAG22/).
