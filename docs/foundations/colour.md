---
title: Colour
description: Named by job, so one name works in light and dark.
---

Always use a token, never a hex value.

| Token                                   | Use                                             |
| --------------------------------------- | ----------------------------------------------- |
| `background`, `foreground`              | The page and its main text                      |
| `card`                                  | Panels                                          |
| `popover`                               | Menus, tooltips and other floating surfaces     |
| `muted`                                 | Fields and quiet fills                          |
| `secondary`                             | The hover fill, and the selected item in a list |
| `muted-foreground`                      | Descriptions, labels and icons                  |
| `border`                                | Outlines and dividers                           |
| `input`                                 | The track of a switch or slider                 |
| `primary`, `primary-foreground`         | The main action                                 |
| `brand-ink`                             | Accent text, links and icons                    |
| `destructive`, `destructive-foreground` | Actions that delete something                   |
| `ring`                                  | Keyboard focus                                  |

## Text on orange

Text on orange is always dark. White on Mue orange has a contrast of about 3:1, below the 4.5:1 that small text needs. Dark text has about 6:1.

## Orange text

Mue orange is too light to read as small text on white. Use `brand-ink`, which is darker in the light theme and lighter in the dark one.

## When people choose their own accent

In Mue people can replace orange with any colour. Mue then sets `brand`, `brand-ink`, `primary`, `primary-foreground` and `ring`, in both themes. So a component that uses those tokens follows by itself, and one with a fixed orange doesn't.

- A fill is moved towards black or white until it has a contrast of 3:1 with the card behind it, and `brand-ink` and `ring` until they have 4.5:1.
- Text on the accent is black or white, whichever is easier to read. Use `primary-foreground`, never a fixed colour.
- Don't use the accent alone to say that something is wrong. Use `destructive`.

## Text on a photo

Darken the whole photo behind its title, not only the edge the text starts from. A header or a cover uses `rgb(10 10 10)`, from 90% behind the text to no less than 45% on the far side, and white text. Check it with a busy, bright photo such as a city at night.
