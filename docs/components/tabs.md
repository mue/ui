---
title: Tabs
description: Moves between views of the same thing.
---

```tsx
import { TabPanel, Tabs } from '@mue/ui/tabs';

<Tabs
  label="Packs"
  value={tab}
  onChange={setTab}
  tabs={[
    { value: 'all', label: 'All', count: 49 },
    { value: 'photos', label: 'Photos' },
  ]}
>
  <TabPanel value="all">…</TabPanel>
  <TabPanel value="photos">…</TabPanel>
</Tabs>;
```

## Usage

**Do**

- Keep labels to one or two words.
- Put the view people need most first.

**Don't**

- Hide something people must see behind a tab.
- Use it for tabs that are links. Style the links with `tabStyles` and `tabStateStyles`.

## Accessibility

The arrow keys move between tabs, and Tab goes on to the panel.

## Props

| Prop       | Value                        | Default  |
| ---------- | ---------------------------- | -------- |
| `label`    | `string`, names the list     | required |
| `value`    | The open tab                 | required |
| `tabs`     | `{ value, label, count? }[]` | required |
| `onChange` | `(value) => void`            | required |
