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
- `useCarryingGlide({ item })` is `useGlide` for a mark with a colour of its own. While it moves, words are in their chosen colour only where the mark covers them.
- `nudgeStyles.forward`, `back` and `out` go on an arrow. It moves 2px when the link or button around it is pointed at.
- `crossFade(change)` blends the whole page from one look to the next, such as light to dark.
- `popStyles` lets a small sign appear, such as a tick. Give the sign a new `key` to play it again.

## Usage

**Do**

- Make the area `relative isolate`, so the marks stay behind the words.
- Use `follow="focus"` in menus, where the highlight follows the arrow keys too. Menu items leave out their own highlight inside such an area.

**Don't**

- Use it in long lists of cards, or on the photo. See [motion](../foundations/motion.md).

## Changing colour under the mark

```tsx
const glide = useCarryingGlide({ item: 'button', colour: 'var(--background)' });

<nav className="relative isolate">
  {pages.map((page) => (
    <button key={page} aria-current={page === current ? 'page' : undefined}>
      {page === current && (
        <span ref={glide} data-glide className={cn(glideStyles, 'inset-0 -z-1 bg-foreground')} />
      )}
      {page}
    </button>
  ))}
</nav>;
```

`area` is the element around all of them, `nav` unless you say otherwise. `icon` gives icons a colour of their own. The mark must be a solid colour, because the real words are behind it. Don't use it around inputs: it draws copies of what is inside.

`glideStyles`, `popStyles` and `nudgeStyles` are also in `@mue/ui/motion-styles`, for pages drawn on the server.

## Accessibility

The marks are hidden from screen readers, so say what is chosen with `aria-pressed`, `aria-current` or a radio. They don't move when someone has asked for less motion: the length comes from the element's own CSS transition, so switching that off is enough. Everything with `data-glide` can be stopped at once. `crossFade` only changes the page when someone wants less motion, or when the body has the class `no-animations`.

## Props of Trail

| Prop        | Value                            | Default   |
| ----------- | -------------------------------- | --------- |
| `item`      | A selector for what it can go to | required  |
| `follow`    | `pointer` or `focus`             | `pointer` |
| `className` | Its shape and colour             | optional  |
