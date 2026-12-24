---
title: Motion helpers
description: Highlights that move to the next thing instead of jumping.
---

```tsx
import { glideStyles, popStyles, Trail, useGlide } from '@mue/ui/motion';

const glide = useGlide();

<div className="relative isolate grid grid-cols-3">
  <Trail item="button" />

  {places.map((place) => (
    <button key={place} className="relative" onClick={() => choose(place)}>
      {place === chosen && (
        <span
          ref={glide}
          data-glide
          aria-hidden
          className={cn(glideStyles, 'inset-0 -z-1 bg-brand')}
        />
      )}
      {place}
    </button>
  ))}
</div>;
```

- `useGlide()` marks what is **chosen**. Draw one mark inside the chosen item with this as its `ref`. When another is chosen, its mark starts where the last one was.
- `Trail` marks what is **pointed at**. It goes first in the area it covers.
- `popStyles` lets a small sign appear, such as a tick. Give the sign a new `key` to play it again.

## Usage

**Do**

- Make the area `relative isolate`, so the marks stay behind the words.
- Use `follow="focus"` in menus, where the highlight follows the arrow keys too. Menu items leave out their own highlight inside such an area.

**Don't**

- Use it in long lists of cards, or on the photo. See [motion](../foundations/motion.md).

## Accessibility

The marks are hidden from screen readers, so say what is chosen with `aria-pressed`, `aria-current` or a radio. They don't move when someone has asked for less motion: the length comes from the element's own CSS transition, so switching that off is enough. Everything with `data-glide` can be stopped at once.

## Props of Trail

| Prop        | Value                            | Default   |
| ----------- | -------------------------------- | --------- |
| `item`      | A selector for what it can go to | required  |
| `follow`    | `pointer` or `focus`             | `pointer` |
| `className` | Its shape and colour             | optional  |
