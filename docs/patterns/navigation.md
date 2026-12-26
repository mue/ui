---
title: Navigation
description: Showing people where they are.
---

## Sidebars

- Group pages under short headings. The heading of the open group uses `foreground`, and everything else that isn't open uses `muted-foreground`.
- Indent the pages in a group and draw a one pixel `border` line down their left side. Mark the open page with a two pixel `brand` line on top of it, 20px tall, and `foreground` text.
- Where a sidebar has icons and no nested pages, as in the extension's settings, fill the open row with `secondary`, mixed with 8% `foreground` so it can be seen moving, and colour its icon `brand-ink` instead.
- Mark only one thing. A filled heading and a marked page together look like two choices.
- Slide the mark to the page that opens. See [changing pages](../foundations/motion.md).
- One faint highlight follows the pointer, with `Trail` in `secondary` at 60%. Let the rows touch, with a pseudo-element over the gap, or it fades out between them.
- Set `aria-current="page"` on the open page.

## Scrolling

- Tabs for a whole page go on to a second line when they don't fit, as on a phone. Don't scroll them sideways or fade them at the edge: that hides some of them.
- A sidebar taller than the screen scrolls by itself, with its search box fixed above the list. It must never run over the footer.
- Start with the open page in view.
- Every scrollbar in a product looks the same, menus included. Style it once for the whole page. Don't set `scrollbar-width` or `scrollbar-color` on a single list: in Chrome that turns the page's own scrollbar style off.
- Leave at least 32px below the last thing on a page that scrolls, so it is clear that it has ended.

## Tabs

Use [tabs](../components/tabs.md) for a few views of the same thing, and a sidebar for more than about five pages.
