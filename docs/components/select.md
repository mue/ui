---
title: Select
description: Picks one option from a list that opens.
---

```tsx
import { Select } from '@mue/ui/select';

<Select
  label="Sort"
  value={sort}
  onChange={setSort}
  options={[
    { value: 'newest', label: 'Newest' },
    { value: 'name', label: 'Name' },
  ]}
/>;
```

## Usage

**Do**

- Use it for six or more options, or where space is tight.
- Put the options in an order people can predict.
- Use `note` for a word about one option, such as "Default". It sits at the end of the row, apart from the tick.

**Don't**

- Use it for two to five short options. A [segmented control](segmented.md) shows them all at once.

## Accessibility

Opens with Enter, Space or the arrow keys, and typing jumps to an option.

## Props

| Prop          | Value                                  | Default  |
| ------------- | -------------------------------------- | -------- |
| `value`       | The chosen value                       | required |
| `options`     | `{ value, label, note?, disabled? }[]` | required |
| `onChange`    | `(value) => void`                      | required |
| `label`       | `string`, when not inside a field      | optional |
| `placeholder` | `string`                               | optional |
