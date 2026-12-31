# Component work order

1. Identify the user task, native HTML alternative and second plausible consumer. Keep application state, routing, icon choices, business rules and translations in the product. Describe what the primitive will leave out.
2. Specify semantics, accessible name, DOM and ref contract, keyboard behavior, focus movement and restoration, controlled state and failure cases as applicable. Write a failing behavior test before implementing a change. Use native elements where practical. For complex interactions check the installed Base UI types and documentation.
3. Create a kebab-case directory under `packages/ui/src`. Use Text as the static reference or Button for a client primitive. Keep state local and derive values from inputs. Preserve composition, handlers and refs. Use semantic CSS variables, logical properties and low-specificity rules in the ns-components layer. Scope selectors with `data-ns` equal to the directory name.
4. Include `index.tsx`, its imported CSS, `<name>.test.tsx`, `examples.tsx`, `README.md` and `contract.json`. Each named example is a parameterless React component. Include default, stressed content and relevant states. The lab and browser suite discover them automatically. Document intended use, alternatives, constraints and one public import.
5. Expose only the new subpath in `packages/ui/package.json`. Add a consumer example in `consumer/usage.tsx`. Record the client boundary, exact direct runtime imports apart from React, and measured gzip limits with modest headroom. Start with zero limits to print the first measured sizes. Explain changes to existing limits with before and after results.
6. Run `pnpm check`. Inspect the screenshots and use the lab with keyboard, zoom and relevant assistive technologies. Exercise portals outside the example frame separately. Report skipped checks honestly. Include the changed public API, test outcomes, JS and CSS sizes, open questions and any reusable finding in the handoff.

## When an experiment changes what we know

Capture a lesson only when evidence changes a future implementation or review decision. Prefer a regression test or a guard that fails on the previous behavior. Update the work order if the default process changes.

Add or revise a Markdown file in `docs/lessons/`. Use a short descriptive title and an unformatted line such as `Applies to client, dialog`. Scopes are additive and can include all, static, client or exact component names. Use the headings Evidence, Decision and Verification at level two. Include a reproducer, applicability limits and a reason to revisit. Merge duplicates and retire obsolete guidance. Routine progress belongs in the change summary.
