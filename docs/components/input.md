---
title: Input
description: One line of text, or several with Textarea.
---

```tsx
import { Input, Textarea } from '@mue/ui/input';

<Input aria-label="Search packs" type="search" />
<Textarea aria-label="Message" rows={4} />
```

## Usage

**Do**

- Set `type`, so phones show the right keyboard.
- Use the placeholder for an example, not for instructions.

**Don't**

- Leave it without a name. Put it in a [field](field.md) or give it an `aria-label`.

## Accessibility

Both take every attribute of the HTML element.

## Props

| Prop  | Value                                 | Default  |
| ----- | ------------------------------------- | -------- |
| `...` | Every `input` or `textarea` attribute | optional |
