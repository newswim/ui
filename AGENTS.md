# Working in Newswim UI

Read README.md and run `pnpm brief <name>` before changing a component. For a new primitive, pass its intended boundary, for example `pnpm brief tooltip client`. For shared tooling or tokens, read `pnpm brief all`. The brief includes the work order and relevant lessons.

- Use pnpm, TypeScript, Oxlint, Oxfmt and Vitest. Use inclusive technical language consistent with IEEE 3400-2025.
- Keep transformations pure, side effects local and dependencies explicit. Preserve the separate CSS-only foundations and React entry points. Never introduce a package-wide client boundary or a runtime component registry.
- When work is delegated, assign one component directory per contributor. Agree on the public API and acceptance cases first. The integrator owns shared tokens, manifests, the consumer fixture, lockfile and final verification. Report cross-cutting needs before changing shared contracts.
- Each contributor returns files changed, tests run, remaining risks and evidence for any durable lesson. The integrator checks the assembled graph and reviews screenshots. Avoid concurrent writes to generated dist and reports directories in the same checkout.
- Use `pnpm test <name>` for a focused run and `pnpm check` for integration. Never loosen budgets or exclude failures merely to get a passing check. Keep generated output local. Do not publish packages as part of component work.
