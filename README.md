<h1 align="center">Mue UI</h1>

<p align="center">The Mue design system: tokens and React components shared by every Mue product.</p>

<p align="center">
  <a href="https://muetab.com/docs/design">Documentation</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://discord.gg/zv8C9F8">Discord</a>
</p>

Used by the [extension](https://github.com/mue/mue), [website](https://github.com/mue/website) and photo library.

## Installing

```bash
bun add github:mue/ui#v0.8.0 radix-ui lucide-react tw-animate-css
```

```css
@import 'tailwindcss';
@import 'tw-animate-css';
@import '@mue/ui/theme.css';
```

Start with [getting started](docs/getting-started.md), then see the [foundations](docs/foundations) and [components](docs/components).

## Development

```bash
bun install
bun run check   # formatting, lint, types and tests
```

## Releasing

Update `version` and `CHANGELOG.md`, merge, then push a matching `v*` tag. Each product updates by changing the tag it installs.

## Contributing

Read the [contributing guidelines](https://github.com/mue/.github/blob/main/CONTRIBUTING.md) and [Code of Conduct](https://github.com/mue/.github/blob/main/CODE_OF_CONDUCT.md). For help, join us on [Discord](https://discord.gg/zv8C9F8).

## License

[BSD-3-Clause](LICENSE)
