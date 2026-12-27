---
title: Getting started
description: Add the package to a React and Tailwind 4 project.
---

## Install

Pin a release to avoid breaking changes.

```bash
bun add github:mue/ui#v0.2.3 radix-ui lucide-react tw-animate-css
```

## Import the theme

```css
@import 'tailwindcss';
@import 'tw-animate-css';
@import '@mue/ui/theme.css';
```

Put `class="dark"` on the `html` or `body` element for the dark theme.

## Using components

```tsx
import { Button } from '@mue/ui/button';

<Button variant="primary">Save</Button>;
```

## Framework settings

- **Next.js:** add `transpilePackages: ['@mue/ui']` to the Next config.
- **Vite with React Compiler:** plugins skip `node_modules` by default, so allow this package through.
- **Developing the package next to a product:** a local folder install brings a second copy of React, which breaks hooks. Set `resolve.dedupe` to `['react', 'react-dom']`.

## Without Tailwind's base styles

The components set their own borders, margins and fonts, so they also work where Tailwind's preflight is off, as in the extension.
