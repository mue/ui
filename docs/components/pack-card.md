---
title: Pack card
description: A photo pack, quote pack or preset in the marketplace.
---

```tsx
import { PackCard, packTitleStyles } from '@mue/ui/pack-card';

<PackCard
  name="Istanbul"
  src="/istanbul.png"
  colour="#6c7a92"
  title={
    <a href="/packs/istanbul" className={packTitleStyles}>
      Istanbul
    </a>
  }
  byline="by Alex Sparkes"
  caption="Photo pack · 10 photos"
/>;
```

Use `PackTile` for the small version in a list, and `PackIcon` for the icon alone. `cardStyles` gives anything else that opens the same lift on hover.

## Usage

**Do**

- Put the link or button that opens the pack in `title`, with `packTitleStyles`. It makes the whole card clickable.
- Use `action`, at the top right, for adding the pack without opening it. Show a tick there once it has been added.
- Use `mark`, at the top left, for what people note about a pack without adding it, such as a favourite.
- Give both corners `packActionStyles`, and keep them in the same place everywhere, even when a card only has one.
- Use `footer` for the controls of a pack that is already installed.
- Use `dimmed` for a pack that is turned off.

**Don't**

- Put more than one button in `action` or `mark`.
- Leave out `name`. Its initials show when there is no icon or it can't be loaded.

## Accessibility

The icon is hidden from screen readers, because the title names the pack. Links in `byline` need `relative z-1` to sit above the link that covers the card.

## Props

| Prop      | Value                     | Default  |
| --------- | ------------------------- | -------- |
| `name`    | `string`                  | required |
| `title`   | `ReactNode`               | required |
| `src`     | `string`                  | optional |
| `colour`  | `string`                  | optional |
| `byline`  | `ReactNode`               | optional |
| `caption` | `ReactNode`               | optional |
| `mark`    | `ReactNode`               | optional |
| `action`  | `ReactNode`               | optional |
| `footer`  | `ReactNode`               | optional |
| `dimmed`  | `boolean`                 | `false`  |
| `image`   | An image component        | `img`    |
| `...`     | Every `article` attribute | optional |
