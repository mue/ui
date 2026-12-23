---
title: Settings
description: How a page of settings is put together.
---

- Group related settings in one panel, with a heading above it. Each row has its name on the left and its control on the right.
- Apply every change straight away. Don't add a Save button.
- Use a switch for on or off, a [segmented control](../components/segmented.md) for two to five options and a [select](../components/select.md) for more.
- Name the setting by what it does when it's on. Add a description only if the name isn't enough.
- Show Reset next to a setting only once it has been changed.
- Prefer a longer page over another level to click through.
- Leave room below the last group, so people can tell they have reached the end. See [navigation](navigation.md).

## Sliders

- Use one where the exact number matters less than seeing the effect, such as blur. Put the number beside it, so people can also type it.
- At rest, show only a 4px line filled with `foreground`, so a page of sliders stays calm.
- When it is hovered, dragged or focused, fill the line with `brand` and show a 14px handle. On touch screens, show both all the time.
- While the pointer is over it, tint the part between the handle and the pointer, to show where a click would land.
- Make the area that can be clicked at least 20px tall, even though the line is thin.

## Search menus

- Never open onto an empty box. Offer something to pick before anything is typed: the current choice, and a shortcut such as **Use my location**.
- Say what to type in the search box, such as "Type a town or city", not only "Search".
- When nothing matches, repeat what was typed: No places called "zzq".
- Line the menu up with its field.
