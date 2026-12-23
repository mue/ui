# Mue UI

The Mue design system: design tokens and React components shared by the [extension](https://github.com/mue/mue), [website](https://github.com/mue/website) and photo library.

```bash
bun add github:mue/ui#v0.2.1 radix-ui lucide-react tw-animate-css
```

```css
@import 'tailwindcss';
@import 'tw-animate-css';
@import '@mue/ui/theme.css';
```

Start with [getting started](docs/getting-started.md), then see the [foundations](docs/foundations) and [components](docs/components).

## Developing

```bash
bun install
bun run check   # formatting, lint, types and tests
```

To release, update `version` and `CHANGELOG.md`, merge, then push a matching `v*` tag. Each product updates by changing the tag it installs.
