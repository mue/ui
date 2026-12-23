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

## Lists

- When rows change places, slide them to their new spot in 300ms. New rows fade in over 250ms and removed ones leave a little faster, in 180ms.
- When ticking something off moves it, react to the tick at once but wait about half a second before moving the row. That leaves time to see it, and to untick a mistake.
- A list that only goes up and down is dragged only up and down, and never outside itself. When let go, the row slides into place.
- Put finished things in their own section below, which can be folded away.
