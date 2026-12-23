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
