---
title: Size and shape
description: Three control heights and two corner sizes.
---

| Token               | Value | Use                                     |
| ------------------- | ----- | --------------------------------------- |
| `--size-control-sm` | 32px  | Chips and buttons inside other controls |
| `--size-control`    | 36px  | Buttons, fields and selects             |
| `--size-control-lg` | 44px  | The main action on a landing page       |
| `--radius-control`  | 10px  | Buttons and fields                      |
| `--radius-panel`    | 12px  | Panels, menus and dialogs               |

Controls on the same line should be the same height. Never make something people click smaller than 24 by 24 pixels.

Use them with Tailwind as `h-(--size-control)` and `rounded-(--radius-control)`.
