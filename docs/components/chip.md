---
title: Chip
description: Turns a filter on or off.
---

```tsx
import { Chip } from '@mue/ui/chip';

<Chip selected={nature} onClick={() => setNature(!nature)}>
  Nature
</Chip>;
```

For a chip that is a link, put `chipStyles(selected)` on the link.

## Usage

**Do**

- Use several together, where more than one can be on.

**Don't**

- Use it to start an action. Use a [button](button.md).

## Accessibility

Announced as a button that is pressed or not pressed.

## Props

| Prop       | Value     | Default |
| ---------- | --------- | ------- |
| `selected` | `boolean` | `false` |
