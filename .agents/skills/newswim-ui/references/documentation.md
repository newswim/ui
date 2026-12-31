# Live documentation

The site at [Newswim UI](https://newswim.github.io/ui/) uses the same examples as the browser tests. The lab discovers components by directory. Keep the public import in the README and the consumer fixture in sync.

## Add a page

- Start the component README with a single `# Name` and a short paragraph about when to use it. Include a practical alternative.
- Add one fenced `tsx` sample using the public subpath. Make it copyable with its imports. The page adds the Usage heading and copy button.
- Include `## API` and `## Accessibility` with a paragraph beneath each. Describe defaults, caller responsibilities, keyboard behavior and appropriate labeling. Add another level-two section when needed. Separate blocks with blank lines. The site renders paragraphs and inline code, with no arbitrary HTML.
- Export named examples from `examples.tsx`. Each runs once in the selected example theme. Give it a short meaningful name and use local state for any interaction it demonstrates. Keep portaled content in the example scope.

## Review a page

Open `pnpm dev` and navigate to the component. Try an opposite site and example scheme, then compact RTL at 240 px. Inspect the open state and surrounding controls. Keep site selectors off example children. Exercise the real public components for documentation controls where they fit.

Check the snippet, keyboard instructions and import sizes. `pnpm check` generates the measurements before building the site. A local checkout without a report shows the contract limits. The Pages workflow publishes only the tested `lab/dist` from main.
