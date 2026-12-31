## Before implementation

1. Sketch the smallest useful call site. Identify the user task, the native alternative, and a plausible second use. Name one request that should stay in product code. If a shared abstraction is premature, keep the solution local.
2. List observable outcomes for the default, stressed content and applicable interaction states. Define the DOM, ref and accessible name contracts. Choose which behavior belongs to the platform, Base UI, this component and the caller.
3. Write a failing behavior test for the change. For visual changes, establish the example and comparison criteria first. Use the existing component README and contract below as the starting point when available.

## Build and demonstrate

- Work in the component directory. Use index.tsx, scoped CSS in the ns-components layer, a named example per state in examples.tsx, a component test, README.md and contract.json. Set data-ns to the directory name. Document when to use the component, an alternative and a public import.
- Exercise the call site in consumer/usage.tsx. Declare the individual export in packages/ui/package.json. Record the client boundary, exact direct runtime imports apart from React, and measured gzip budgets with modest headroom. Explain any increase with evidence.
- Run focused tests, inspect the lab, then run the review brief. The integrator runs pnpm check and inspects the screenshots and import report. Record what was actually verified.
