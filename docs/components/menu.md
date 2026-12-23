---
title: Menu
description: A list of actions that opens from a button.
---

```tsx
import { Menu } from '@mue/ui/menu';

<Menu
  trigger={
    <IconButton label="More">
      <EllipsisIcon />
    </IconButton>
  }
  items={[
    { label: 'Duplicate', onSelect: duplicate },
    { label: 'Remove', onSelect: remove, destructive: true },
  ]}
/>;
```

## Usage

**Do**

- Use it for actions people need less often.
- Put a destructive action last.

**Don't**

- Use it to pick a value. Use a [select](select.md).

## Accessibility

Opens with Enter, Space or the down arrow, and typing jumps to an item.

## Props

| Prop      | Value                                                   | Default  |
| --------- | ------------------------------------------------------- | -------- |
| `trigger` | A button                                                | required |
| `items`   | `{ label, onSelect, icon?, destructive?, disabled? }[]` | required |
| `align`   | `start`, `center`, `end`                                | `end`    |
