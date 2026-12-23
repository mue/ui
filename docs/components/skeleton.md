---
title: Skeleton
description: Holds the space while something loads.
---

```tsx
import { Skeleton } from '@mue/ui/skeleton';

<Skeleton className="h-9 w-40" />;
```

## Usage

**Do**

- Match the size of what will appear, so nothing jumps.

**Don't**

- Use it for waits under about half a second. It only flickers.

## Accessibility

Hidden from screen readers. Tell them something is loading with `aria-busy` on the region.

## Props

| Prop        | Value         | Default  |
| ----------- | ------------- | -------- |
| `className` | Sets the size | optional |
