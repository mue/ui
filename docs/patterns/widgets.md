---
title: Widgets
description: How things on the new tab page behave.
---

## Widget or navbar button

- Something people read, or come back to, is a widget. It stays on the page and can be moved, resized and added more than once.
- Something people press once, such as refresh, is a button: it is moved like a widget and shows only an icon.
- The icon says what one press does: a picture for a new photo, quotation marks for a new quote. Arrows are for reloading the page, or both. Icons don't spin.

## Cards

Notes, todo lists and other widgets with controls sit on a glass card, so they stay readable on any photo.

- Give the card a title, and let people rename it by clicking it or from its right-click menu. Two cards called "Notes" are hard to tell apart.
- Show the card's own buttons on hover or focus, and always on touch screens. Put the same actions in its right-click menu.
- Grow with the contents up to about half the screen, then scroll.

## Showing and hiding

- What fades in also fades out. Maximising fades the widgets away and leaves its own button where it was.
- Don't fade when animations are off or the device asks for less motion.

## Adding and moving

- A new widget must not cover another or push the clock out of place. Line it up with others of its kind and use the nearest free space.
- When something moves to a new place in an update, take its contents along. Never leave people with an empty copy.
- Hovering a widget shows a small white pill with a move icon. On plain text (clock, date, greeting, message, quote, text countdown) hovering anywhere shows it, just above the visible letters rather than the top of their box.
- On cards only the top edge shows the pill, half on the card and half off it, so it stays out of the way while people type.
- The pill fades and grows in over 250ms and fades out over 200ms. Nothing should pop onto the photo.
- The pill waits a moment before it shows, so it doesn't flash as the pointer passes, and leaves soon after the pointer does. Dragging it snaps and makes room exactly as it does in the layout editor.
- Double-clicking a widget edits it, except on its text fields, links and buttons, where a double click already means something.
- Dragging is never the only way. **Edit** in the right-click menu moves widgets with buttons and arrow keys, for keyboards and touch screens.

## Things from the marketplace

People shouldn't have to visit a shop. Show marketplace items on the page where that kind of thing is chosen, after Mue's own.

- Use the same card, picture and button as Mue's own items. Add who made it, and nothing else that sets it apart.
- Give them their own heading, "From the marketplace", so it's clear Mue didn't make them all.
- Show two rows, with a search box beside the heading that looks through everything of that kind. Put the button that opens Discover below the list, where people are once they have looked.
- A picture shows the real thing from saved data. It never asks another site before someone agrees.
- Adding takes one click. Ask first only when there is something to decide, such as a site it will contact.
- Stay on the page after adding, so people can add more.
- While a list loads, show its shapes. If it can't load, leave Mue's own items as they are.
- Nothing is fetched until the page that needs it opens.

## Contents that change

- Don't leave things ticking. Show seconds only when people ask for them.
- Works straight away: a countdown starts with New Year, a world clock with three cities, and news with one source.
- Show the last headlines while offline. When there is nothing to show, say why, and offer a way forward.
- Say when something people pick is sent anywhere, next to the setting.
