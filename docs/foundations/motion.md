---
title: Motion
description: Short, and only to show what changed.
---

- 150ms for colour and focus.
- 200ms for menus and dialogs appearing.
- 300ms with `ease-out-expo` for something that moves, such as the line under a tab.
- 400ms with `ease-in-out` for a change to the whole background, such as choosing a filter. Fade from one look to the next instead of snapping.

To fade between CSS filters, list the same functions in the same order in both states and set the unused ones to no effect, such as `sepia(0%)`. Browsers can't blend lists that differ.

Components stop animating when someone has asked their system to reduce motion. Do the same with `motion-reduce:` in your own.

## Highlights that move

When a mark shows which of a few things is chosen, slide it to the new one. It says "this moved from there to here", which a jump doesn't.

- Use one mark for the row or grid, never one per item that fades. [`useGlide`](../components/motion.md) moves it. Put it behind the words, so nothing is covered on the way.
- In menus and grids of small buttons, let one hover highlight follow the pointer or the arrow keys with `Trail`. It fades in where the pointer enters, and doesn't fly in from its last place.
- Don't do this for things people press once in a while, in long lists of cards, or on the photo.
- Nothing runs while it stands still, and moving it must not draw the component again.
- A small sign that something worked, such as a tick, may pop in with `popStyles`. One per action.

## Lists

- When rows change places, slide them to their new spot in 300ms. New rows fade in over 250ms and removed ones leave a little faster, in 180ms.
- When ticking something off moves it, react to the tick at once but wait about half a second before moving the row. That leaves time to see it, and to untick a mistake.
- A list that only goes up and down is dragged only up and down, and never outside itself. When let go, the row slides into place.
- Put finished things in their own section below, which can be folded away.
