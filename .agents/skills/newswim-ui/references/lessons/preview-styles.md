# Check the host page when an open overlay looks wrong

Applies to client

## Evidence

Dialog passed its isolated dark-theme check. In the built lab, a global heading rule gave the open title 2.55:1 contrast. A separate rule intended for the preview checkboxes shrank a text input to 16 CSS pixels. Both selectors came from lab/lab.css. The initial example scan saw only the trigger.

## Decision

Scope lab controls to the lab's own markup. Keep the example and its portal free to render native children. If a selector leaks, check the neighboring rules before changing component specificity or tokens.

## Verification

Run `pnpm review` and inspect the open Dialog screenshot. The review suite checks title styling and a focused field that fits its value. If the lab moves to isolated documents, revisit how the portal container inherits its theme before retiring these checks.
