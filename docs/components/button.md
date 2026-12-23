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

`IconButton` needs a `label`. Screen readers announce it, and it shows as a [tooltip](tooltip.md), so don't wrap one in a tooltip of your own unless the words differ.

An `IconButton` that is `disabled` can still be focused and pointed at, so people can find out what it is, but it does nothing. The pointer turns to `not-allowed` over every disabled button. A disabled link also needs its `href` left out.

## Props

| Prop      | Value                                          | Default     |
| --------- | ---------------------------------------------- | ----------- |
| `variant` | `primary`, `secondary`, `ghost`, `destructive` | `secondary` |
| `size`    | `sm`, `md`, `lg`                               | `md`        |
| `asChild` | `boolean`, styles the child element instead    | `false`     |
| `label`   | `string`, `IconButton` only                    | required    |
| `tooltip` | `boolean`, `IconButton` only                   | `true`      |
| `side`    | Where its tooltip shows, `IconButton` only     | `bottom`    |
