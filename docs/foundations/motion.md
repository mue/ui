---
title: Motion
description: Short, and only to show what changed.
---

- 150ms for colour and focus.
- 200ms for menus and dialogs appearing.
- 300ms with `ease-out-expo` for something that moves, such as the line under a tab.
- 450ms with `ease-out-expo` for the mark in a sidebar, which travels further. Most of that time is the soft landing.
- 400ms with `ease-in-out` for a change to the whole background, such as choosing a filter. Fade from one look to the next instead of snapping.

To fade between CSS filters, list the same functions in the same order in both states and set the unused ones to no effect, such as `sepia(0%)`. Browsers can't blend lists that differ.

Components stop animating when someone has asked their system to reduce motion. Do the same with `motion-reduce:` in your own.

## Highlights that move

When a mark shows which of a few things is chosen, slide it to the new one. It says "this moved from there to here", which a jump doesn't.

- Use one mark for the row or grid, never one per item that fades. [`useGlide`](../components/motion.md) moves it. Put it behind the words, so nothing is covered on the way.
- In menus and grids of small buttons, let one hover highlight follow the pointer or the arrow keys with `Trail`. It fades in where the pointer enters, and doesn't fly in from its last place.
- Don't do this for things people press once in a while, in long lists of cards, or on the photo.
- Nothing runs while it stands still, and moving it must not draw the component again.
- An arrow in a link or button moves 2px the way it points, with `nudgeStyles`. Use the same everywhere, and nothing else on hover but colour.
- A small sign that something worked, such as a tick, may pop in with `popStyles`. One per action.

## Changing pages

When a sidebar opens another page, the mark, the old page and the new one should read as one movement.

- Move the mark at once, before building the new page. A page that takes a moment to draw must not hold it back.
- Give the words and icons their chosen colours only where the mark covers them, so they change as it passes. Changing them on click gives away the answer before the mark arrives.
- The title changes at once and never moves. It is how people know they are in the right place, and with a magnifier it may be all they can see.
- The old page fades out in 60ms, without moving. Build the new one after 40ms, so the page is hardly ever empty.
- The new page fades in over 200ms with `ease-out-expo`, as one piece. Bringing in its groups one after another looks good in a demo, but makes someone looking for a setting wait for the lower ones.
- It moves a few pixels, and the direction says where people went:
  - **Further down the sidebar:** it rises 6px. **Further up:** it comes down 6px.
  - **Deeper into a section:** it comes from the right, 8px. **Back:** from the left. Swap them in right-to-left languages.
  - **Another tab on the same page:** only the panel moves, from the side its tab is on. The old one doesn't fade first.
- Going back returns to where people were on that page. Every other page starts at the top.
- Never make people wait: everything can be clicked while it moves, and another click takes over. The page should be readable as soon as it was without any of this.

## Lists

- When rows change places, slide them to their new spot in 300ms. New rows fade in over 250ms and removed ones leave a little faster, in 180ms.
- When ticking something off moves it, react to the tick at once but wait about half a second before moving the row. That leaves time to see it, and to untick a mistake.
- A list that only goes up and down is dragged only up and down, and never outside itself. When let go, the row slides into place.
- Put finished things in their own section below, which can be folded away.
