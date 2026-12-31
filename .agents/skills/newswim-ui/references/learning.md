# Feeding evidence into the next task

Use a regression test for reproducible failures. Amend a principle or work order when the default decision changes. Write a scoped lesson when a non-obvious trade-off can affect another task. Progress updates and one-off workarounds belong in the change summary.

For a lesson, add or revise a Markdown file in lessons/ with a descriptive title and an unformatted line such as `Applies to client, dialog`. Use `all`, `static`, `client`, or a kebab-case component name. A match on any scope includes the lesson once in both briefs.

- **Evidence** describes the smallest reproducer, observed result and limits.
- **Decision** states what a future contributor should do differently.
- **Verification** gives a check and a condition for revisiting the decision.

Use level-two headings for those three sections. Run `pnpm test brief` and check one matching and one unrelated brief. Merge duplicates. Retire outdated lessons when a test or updated principle fully captures their value.
