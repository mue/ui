---
title: Settings
description: How a page of settings is put together.
---

- Group related settings in one panel, with a heading above it. Each row has its name on the left and its control on the right.
- Apply every change straight away. Don't add a Save button.
- Use a switch for on or off, a [segmented control](../components/segmented.md) for two to five options and a [select](../components/select.md) for more.
- Name the setting by what it does when it's on. Add a description only if the name isn't enough.
- Once a setting has been changed, fade in a quiet icon button to reset it, just before the control and named "Reset Widget zoom". Keep its place free from the start, so neither the name nor the control moves.
- When a row has several controls, put a small label above each one. Two menus that both say "Normal" explain nothing.
- Draw a line only between the rows of a list, or where scrolling content passes under something fixed. Spacing separates everything else.
- Prefer a longer page over another level to click through.
- A row that opens another page can be clicked anywhere, its value and arrow included. It stays on one line, and a long value is cut short.
- Pick times and dates with Mue's own pickers, never the browser's fields, which don't follow the theme.
- Leave room below the last group, so people can tell they have reached the end. See [navigation](navigation.md).

## Choosing by picture

- Where people judge a choice by eye, use picture cards with the name on the photo. Mark each chosen one with a 2px `brand` ring and a tick.
- When all are chosen to start with, grey out the ones turned off. Don't let the last one be turned off.
- When there are too many to show, put a search box above what's chosen. It opens with the ready-made choices as small picture chips.

## Sliders

- Use one where the exact number matters less than seeing the effect, such as blur. Put the number beside it, so people can also type it.
- Change the page on every step of the drag, with no fade behind it. Fades are for changes made with one click.
- At rest, show only a 4px line filled with `foreground`, so a page of sliders stays calm.
- When it is hovered, dragged or focused, fill the line with `brand` and show a 14px handle. On touch screens, show both all the time.
- While the pointer is over it, tint the part between the handle and the pointer, to show where a click would land.
- Make the area that can be clicked at least 20px tall, even though the line is thin.

## Colours

- Use the same parts for one colour and for a gradient: an area for shade, a bar for hue, a box for the code, the eyedropper where the browser has one, and a few suggested and recent colours.
- Show a gradient as one bar with a handle for each colour. Clicking the bar adds one. Dragging one away, Delete or a button removes it.
- Set an angle by turning a dial that snaps every 15°, with the number beside it.
- Show every change on the photo straight away.

## Pictures people add

- Use `cardStyles` from the [pack card](../components/pack-card.md) with the picture filling the top, and its size and folder below the name.
- Choosing a card shows that picture straight away. Mark the one on the page with a 2px `brand` ring.
- Put a checkbox at the top left, shown on hover, on focus and on touch screens. Put a menu with **Remove** at the top right.
- Once something is ticked, choosing a card ticks it too. The bar above then says how many are selected, offers **Select all** and **Remove**, and stays in view while people scroll.
- Show an upload's progress in that bar, and add each picture as it arrives. Never replace the page with a spinner.

## Lists people add to

- Show what they have as rows to rename and remove. Below them, a field to add any other, then the ready-made ones as suggestions to add with one click.
- Don't show a fixed set of switches, which says these are the only choices.

## Choosing what to include

- Use checkboxes in a dialog where people tick what goes along, such as sharing a setup. Draw them 18px with a 6px corner, filled with `brand` when ticked. Never leave them to the browser.
- When one choice rules out others, turn those off where they are. Never remove them, because the dialog would change size under the pointer.

## Resetting everything

- Ask with what it does: "Reset Mue?".
- List what will be removed and what will stay, and offer a backup in the same place.

## Search menus

- Never open onto an empty box. Offer something to pick before anything is typed: the current choice, and a shortcut such as **Use my location**.
- Say what to type in the search box, such as "Type a town or city", not only "Search".
- When nothing matches, repeat what was typed: No places called "zzq".
- Line the menu up with its field.
