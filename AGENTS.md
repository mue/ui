# Mue UI

Shared tokens and React components, installed from a git tag by the Mue extension, website and photo library. `bun run check` is the check to run before calling work done.

- Source ships as it is: there is no build step. Each file in `src/` is its own entry, `@mue/ui/<name>`.
- Add a component only when two products need it. Keep app concerns out: no i18n, settings, routing or analytics. Take every visible string as a prop.
- The extension has Tailwind's preflight off, so set `box-border`, `border-0`, `m-0`, `bg-transparent` and `[font-family:inherit]` where the browser's defaults would show.
- Show focus with `ring`, not `outline`: the extension removes outlines everywhere.
- Use the size, radius, type and shadow tokens as `h-(--size-control)` and `text-(length:--text-body)`. A custom name like `text-body` is silently dropped by class merging, and a test checks for this.
- Don't use `dark:`. Add a token with a value for each theme.
- Files that use hooks, state or Radix start with `'use client'`.
- Each component has a page in `docs/components/` with usage, accessibility and props, and a line in `llms.txt`. Update them, and `CHANGELOG.md`, with the code.
- A design decision made in one product belongs here too: update the matching page in `docs/patterns/` even when no component changes.
- No code comments. Conventional commits.
