---
title: Type
description: Lexend Deca, in a small set of sizes.
---

Lexend Deca is the only typeface. Load the 400, 500, 600 and 700 weights, or the browser will fake the bold ones.

| Token            | Size | Use                              |
| ---------------- | ---- | -------------------------------- |
| `--text-title`   | 28px | The title of a page or section   |
| `--text-heading` | 17px | The heading above a group        |
| `--text-body`    | 14px | Controls and most text in an app |
| `--text-label`   | 13px | Descriptions and field labels    |
| `--text-caption` | 12px | Counts, captions and tooltips    |

Use them with Tailwind as `text-(length:--text-body)`. Marketing pages can go larger.

- Write in sentence case. Don't set labels in capitals.
- Use 500 for labels and controls, 600 for headings and 700 for titles.
- Add `tabular-nums` to numbers that change or line up.

## Section headings

A heading has to look like it belongs above what follows, not like one more label in it.

- Set it at `--text-heading`, 600, with `letter-spacing: -0.01em`. It has to be clearly larger than the names in the rows or cards below it, which are 14px. In a narrow panel use 15px.
- Leave 12px below it and about 32px above it, so it's plain which group it names.
- What sits beside it stays quieter. A way to see more is a text link, "See all", on the same baseline. Use a button only for something that acts on the group.
