# Check surrounding controls while the list is open

Applies to combobox

## Evidence

In Chromium, the open Combobox passed an axe scan scoped to its example. Scanning the whole lab with the same list open reported `aria-hidden-focus` on surrounding controls. A plain Base UI 1.10.0 combobox between two groups of buttons reproduced the finding. Its focus manager hides surrounding content from assistive technology while leaving a keyboard path out of the input.

## Decision

Keep the page finding visible in the review. Avoid removing Base UI's accessibility attributes or disabling neighboring controls to silence the scan. Tab and Shift+Tab closed the list and moved focus to visible controls in Chromium. Screen-reader navigation still needs verification.

## Verification

Open Export format in the built lab. Run axe on the document with the list open and again after tabbing to the next field. Repeat in reverse. Check with a screen reader that the active option is announced and neighboring controls become available on dismissal. Revisit this decision when Base UI's focus management changes or assistive technology testing reveals a blocked path.
