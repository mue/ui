---
title: Numbers and charts
description: Showing statistics so they can be read at a glance.
---

## Numbers

- Put the number first at 20px and 600, with what it counts below it in `muted-foreground`.
- Group related numbers in one [panel](../components/panel.md) and separate them with space, instead of drawing lines between them or giving each its own card.
- Format numbers and dates for the person's language.
- Write both forms of a count: "1 day" and "2 days".

## Progress

Use a straight bar, 8px tall, `brand` on `secondary`. Say what is left in words next to it, and give it the `progressbar` role with its value.

## Charts

- Use bars to compare amounts, such as activity by hour. Lengths are easier to compare than the slices of a circle.
- One set of data uses `brand` and needs no legend. Text stays in the text colours, never the colour of the bar.
- Start bars at zero, round only their top corners, and leave space between them.
- Label a few points along the axis, not every one. Show the exact figure in a [tooltip](../components/tooltip.md), and give the same figures to screen readers as a list.
- When there is nothing to show, say so in the space the chart would take.
