---
title: Panel
description: A card that groups related things.
---

```tsx
import { Panel, PanelRows } from '@mue/ui/panel';

<Panel>One block of content</Panel>
<PanelRows>
  <div>First row</div>
  <div>Second row</div>
</PanelRows>
```

## Usage

**Do**

- Use `PanelRows` for a list of similar things, such as settings.
- Put the heading above the panel.

**Don't**

- Put a panel inside a panel.

## Accessibility

It has no role of its own. Add a heading or an `aria-label` to the section around it.

## Props

| Prop  | Value                 | Default  |
| ----- | --------------------- | -------- |
| `...` | Every `div` attribute | optional |
