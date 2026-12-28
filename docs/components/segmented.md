---
title: Segmented
description: Picks one of a few options that are always in view.
---

```tsx
import { Segmented } from '@mue/ui/segmented';

<Segmented
  label="Theme"
  value={theme}
  onChange={setTheme}
  options={[
    { value: 'light', label: 'Light', icon: <SunIcon /> },
    { value: 'dark', label: 'Dark', icon: <MoonIcon /> },
  ]}
/>;
```

## Usage

**Do**

- Use it for two to five options with labels of one or two words.
- Apply the choice straight away.
- Give an option that only shows an icon a `tooltip`, and a label for screen readers.

**Don't**

- Use it to move between pages or sections. Use [tabs](tabs.md).

## Long labels

Options move to a second row when they don't fit, because words are often longer in other languages. An even number of them then sits in two equal columns, so one is never left on its own. Never shorten them or let the group scroll. Leave room for a second row, and try it in a narrow space with a longer language such as Turkish or German.

## Accessibility

It is a group of radio buttons, so the arrow keys move between options.

## Props

| Prop       | Value                                 | Default  |
| ---------- | ------------------------------------- | -------- |
| `label`    | `string`, names the group             | required |
| `value`    | The chosen value                      | required |
| `options`  | `{ value, label, icon?, tooltip? }[]` | required |
| `onChange` | `(value) => void`                     | required |
