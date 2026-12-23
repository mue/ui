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

## Accessibility

It is a group of radio buttons, so the arrow keys move between options.

## Props

| Prop       | Value                                 | Default  |
| ---------- | ------------------------------------- | -------- |
| `label`    | `string`, names the group             | required |
| `value`    | The chosen value                      | required |
| `options`  | `{ value, label, icon?, tooltip? }[]` | required |
| `onChange` | `(value) => void`                     | required |
