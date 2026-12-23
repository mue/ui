---
title: Field
description: A label, a hint and an error for any input or select.
---

```tsx
import { Field } from '@mue/ui/field';
import { Input } from '@mue/ui/input';

<Field label="Website address" error={invalid && 'Enter a full address'}>
  <Input type="url" value={url} onChange={(event) => setUrl(event.target.value)} />
</Field>;
```

## Usage

**Do**

- Keep the label visible. A placeholder disappears as soon as someone types.
- Say how to fix a mistake: "Enter a full address", not "Invalid".

**Don't**

- Show an error before someone has finished typing.

## Accessibility

The label, hint and error are linked to the input for you, and an error is announced when it appears.

## Props

| Prop    | Value                          | Default  |
| ------- | ------------------------------ | -------- |
| `label` | `ReactNode`                    | required |
| `hint`  | `ReactNode`                    | optional |
| `error` | `ReactNode`, replaces the hint | optional |
