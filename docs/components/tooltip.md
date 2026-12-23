---
title: Tooltip
description: Names an icon button when you point at it or focus it.
---

```tsx
import { Tooltip, TooltipProvider } from '@mue/ui/tooltip';

<TooltipProvider>
  <Tooltip label="Remove">
    <IconButton label="Remove">
      <Trash2Icon />
    </IconButton>
  </Tooltip>
</TooltipProvider>;
```

## Usage

**Do**

- Keep it to a few words.
- Put one `TooltipProvider` around the whole app.

**Don't**

- Put anything in it that people need. Touch screens don't show tooltips.

## Accessibility

Shows on keyboard focus as well as on hover, and Escape hides it.

## Props

| Prop    | Value                            | Default  |
| ------- | -------------------------------- | -------- |
| `label` | `ReactNode`                      | required |
| `side`  | `top`, `right`, `bottom`, `left` | `bottom` |
