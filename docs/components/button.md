---
title: Button
description: Starts an action. Also comes as an icon button, and can style a link.
---

```tsx
import { Button, IconButton } from '@mue/ui/button';

<Button variant="primary">Save</Button>
<Button>Cancel</Button>
<IconButton label="Remove"><Trash2Icon /></IconButton>
<Button asChild><a href="/docs">Read the docs</a></Button>
```

## Usage

**Do**

- Use one `primary` button per view, for the action most people came to do.
- Say what it does: "Reset Mue", not "OK".
- Use `destructive` only for the step that actually deletes something.

**Don't**

- Use a button to go to another page. Wrap a link with `asChild`.
- Use an icon button for something people won't recognise from the icon. Give it a text label.

## Accessibility

`IconButton` needs a `label`, which screen readers announce. Show the same words in a [tooltip](tooltip.md).

## Props

| Prop      | Value                                          | Default     |
| --------- | ---------------------------------------------- | ----------- |
| `variant` | `primary`, `secondary`, `ghost`, `destructive` | `secondary` |
| `size`    | `sm`, `md`, `lg`                               | `md`        |
| `asChild` | `boolean`, styles the child element instead    | `false`     |
| `label`   | `string`, `IconButton` only                    | required    |
