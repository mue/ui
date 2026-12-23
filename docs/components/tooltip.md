---
title: Tooltip
description: Names an icon button when you point at it or focus it.
---

```tsx
import { Tooltip, TooltipProvider } from '@mue/ui/tooltip';

<TooltipProvider>
  <Tooltip label="Remove">
    <button className="…">
      <Trash2Icon />
    </button>
  </Tooltip>
</TooltipProvider>;
```

## Usage

**Do**

- Keep it to a few words.
- Put one `TooltipProvider` around the whole app, so moving along a row of buttons shows each name at once.
- Give every button that is only an icon a tooltip. [IconButton](button.md) has one already.

**Don't**

- Put anything in it that people need. Touch screens don't show tooltips.

## Accessibility

Shows on keyboard focus as well as on hover, and Escape hides it. It stays away when a click moves the focus.

## Props

| Prop    | Value                            | Default  |
| ------- | -------------------------------- | -------- |
| `label` | `ReactNode`                      | required |
| `side`  | `top`, `right`, `bottom`, `left` | `bottom` |
