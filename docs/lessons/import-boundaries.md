# Measure CSS and JavaScript separately

Applies to all

## Evidence

In a minified esbuild 0.28.2 browser build with React external, a named re-export of a styled Button through a file also exporting Dialog and Combobox kept all three CSS files. Button alone was 3,297 bytes of compressed JS and the named re-export was 3,299. A plain object holding the same three exports retained 58,458 bytes even when the consumer selected only Button. These measurements came from a small pre-project fixture. Bundler behavior can change.

## Decision

Use direct subpaths, explicit component CSS imports and CSS side-effect metadata. Keep discovery and registries in tooling. Check actual consumer output for both file types whenever the package layout or bundler changes.

## Verification

After building, append an import of ../button/button.css to the emitted text/index.js in a disposable checkout. Run node harness/audit.ts and expect the sibling boundary check to fail. Rebuild to restore the generated files. Re-evaluate the policy if a production consumer needs a different bundler or distribution format.
