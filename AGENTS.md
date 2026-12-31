# Newswim UI

For design system work use the repository skill [newswim-ui](.agents/skills/newswim-ui/SKILL.md). It links the design principles, implementation and review guidance, and lessons from earlier work. Read the references relevant to the task. They are plain Markdown and work in a fresh clone without installing dependencies.

## Local conventions

- Use pnpm. See [README.md](README.md) for setup and commands. Use inclusive technical language consistent with IEEE 3400-2025.
- Separate logical steps, control flow, CSS rules and test phases with blank lines. Keep closely related short declarations together. Use `pnpm lint:fix` for mechanical spacing and review the result.
- When delegating, pass along the skill path, user task, acceptance cases and file ownership. Coordinate shared edits and avoid concurrent builds in a single checkout.
- Review the integrated diff and run `pnpm check` for code changes. Report evidence and remaining gaps. Keep generated reports local and packages unpublished.
