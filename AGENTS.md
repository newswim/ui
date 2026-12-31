# Working in Newswim UI

Read README.md for local setup. Use pnpm and inclusive technical language consistent with IEEE 3400-2025.

## Before editing

Run `pnpm brief <name>` for the target component. For new work, identify the boundary, e.g. `pnpm brief tooltip client` or `pnpm brief heading static`. Use `pnpm brief all` for shared work and read the affected component briefs when changing their contracts. If dependencies are unavailable, read [principles](harness/principles.md), the [work order](harness/component.md), the relevant boundary guide and scoped lessons directly.

Start with the intended consumer code, the smallest acceptable behavior and an example that should remain outside the abstraction. Include these decisions in the working plan or handoff. Do not require a separate document or approval for routine work.

## During implementation

Follow the brief. Leave a blank line between distinct steps, even when both are one-line statements. Keep closely related declarations together. Space CSS rules and separate preparation, actions and assertions in tests. Run `pnpm lint:fix` for mechanical spacing and inspect the result.

When work is delegated, give each contributor the task, component directory, brief command, acceptance cases and limits on shared edits. Ask for evidence and unresolved decisions. The integrator coordinates changes to shared tokens, manifests, the consumer fixture and lockfile. Avoid concurrent writes to dist and reports in a shared checkout.

## Before handoff

Run `pnpm brief <name> --review` and use it to review the diff independently of the implementation plan. Apply the same review yourself when working alone. Fix substantive issues and repeat affected checks. Run `pnpm check` on the integrated result. Never weaken checks to obtain a pass. Keep generated reports local and packages unpublished.

Return the public API impact, evidence, unverified cases, and any change to future decisions. Use the [lesson process](harness/learning.md) only for durable findings.
