# UI Components — shadcn/ui

## Rules

- **shadcn/ui is the only UI component library.** Do not create custom UI components from scratch.
- Always use existing shadcn/ui components (e.g. `Button`, `Input`, `Dialog`, `Card`, etc.) for all UI elements.
- If a needed component is not yet installed, add it via the CLI: `npx shadcn@latest add <component>`.
- Do not wrap shadcn/ui components in unnecessary abstractions — use them directly.

## Component Location

- Installed shadcn/ui components live in `components/ui/`. Do not modify these files unless absolutely necessary.
- App-level compositions (combining multiple shadcn/ui primitives) go in `components/`, outside of `ui/`.

## Styling

- Use Tailwind CSS utility classes for layout and spacing adjustments.
- Do not add custom CSS classes or override shadcn/ui internals unless there is no other option.
