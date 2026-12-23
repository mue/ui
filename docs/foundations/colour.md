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
| `brand-ink`                             | Orange text, links and icons                    |
| `destructive`, `destructive-foreground` | Actions that delete something                   |
| `ring`                                  | Keyboard focus                                  |

## Text on orange

Text on orange is always dark. White on Mue orange has a contrast of about 3:1, below the 4.5:1 that small text needs. Dark text has about 6:1.

## Orange text

Mue orange is too light to read as small text on white. Use `brand-ink`, which is darker in the light theme and lighter in the dark one.
