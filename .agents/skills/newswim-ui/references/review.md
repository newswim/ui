## Review the proposed API

Read the actual diff and public consumer example first. Try to disprove the implementation's assumptions.

1. Could native markup or composition remove a prop, dependency or wrapper? Try a second context with different content or density. Identify any app-specific policy that escaped into the shared layer.
2. Follow one realistic task through the DOM and keyboard order. Test a failure or boundary state. Compare the result with the documented semantics and the relevant boundary guide.
3. Check the active state in the built lab, including content outside the example frame. Inspect both schemes, long content, compact RTL, narrow layout and visible focus as applicable. Check whitespace and logical grouping in source. Identify what requires human judgment.
4. Inspect new CSS literals. Which express layout constraints? Which would force a product to override a component selector to change typography, spacing, color or elevation? Verify those choices through a scoped theme.
5. Compare changed exports, package inputs and JS and CSS sizes against the previous contract. Investigate new dependencies even when budgets pass.

## Handoff

Report actionable findings with file locations, impact and a reproducer. Distinguish observed behavior, automated checks and work still unverified. If a finding changes future decisions, add a regression test or revise a scoped lesson with evidence. Omit routine history. The integrator resolves findings and repeats affected checks before delivery.
