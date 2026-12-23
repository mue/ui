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

Items can be links, and `'separator'` draws a line between groups. To keep the menu open after a choice, call `event.preventDefault()` in `onSelect`.

## Usage

**Do**

- Use it for actions people need less often.
- Put a destructive action last.
- Order a right-click menu the same everywhere: Edit, Duplicate, Undo, then a line and Delete. Offer the same actions somewhere visible too.

**Don't**

- Use it to pick a value. Use a [select](select.md).

## Accessibility

Opens with Enter, Space or the down arrow, and typing jumps to an item.

## Props

| Prop      | Value                                                                                      | Default  |
| --------- | ------------------------------------------------------------------------------------------ | -------- |
| `trigger` | A button                                                                                   | required |
| `items`   | `{ label, onSelect or href, icon?, target?, destructive?, disabled? }[]`, or `'separator'` | required |
| `align`   | `start`, `center`, `end`                                                                   | `end`    |
