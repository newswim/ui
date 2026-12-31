## Design decisions

- Start with a consumer example. Keep a capability shared when it solves the same task across products. Leave navigation, copy, analytics and domain policy with the caller.
- Compose behavior on one semantic element. Prefer native HTML. Use children or slots for content, including icons. Model mutually exclusive states with unions and keep variant dimensions independent. Avoid flags tied to particular screens.
- Keep rendering pure. Derive values from inputs. Localize state and effects to the interaction that needs them. Prefer explicit dependencies over global providers.
- Use shared semantic tokens and CSS for visual choices. Respect the space available to the component, text scaling, direction, contrast and motion preferences. A change of brand or density should not require a component fork.
- Protect independent imports. Keep static markup free of client behavior. Give each component its own public subpath and CSS. Keep registries in development tools.
- Write for the next reader. Use small functions and blank lines around logical steps, control flow, declarations spanning several lines, and returns. Keep a short group of related statements together.
