# Changelog

This project follows [semantic versioning](https://semver.org). Before 1.0, a minor version may include breaking changes, and they are listed here.

## 0.9.1

The space around `packActionStyles` that can be pressed no longer covers a checkbox inside it.

## 0.9.0

- `PackCard`: `picture` takes the place of the icon, so a theme can use the same card as everything else in the marketplace.
- `packActionStyles` is 28px instead of 36px. It can still be pressed a little outside its edge.
- How to keep text readable on a photo.

## 0.8.0

- New in `motion`: `useCarryingGlide` changes the colour of words exactly where the mark covers them. `crossFade` blends from one look to the next, such as a theme. `nudgeStyles` moves an arrow a little when its link or button is pointed at.
- `Menu` and `Select` have one highlight that slides from item to item. The arrow of a `Select` turns when it is open.
- `Trail` finds items inside other positioned elements, and shows itself when something in its area already has the focus.
- `theme.css` stops transitions while `crossFade` takes its picture of the page.
- Motion says how pages change, and navigation how a sidebar's highlight moves.

## 0.7.0

- `PackCard`: `mark` is a second corner, at the top left. Favourites go there, and `action` at the top right is for adding.
- New: `packActionStyles`, the round button both corners use.
- `--text-heading` is 17px, so section headings stand apart from the 14px names below them.

## 0.6.0

- New: `motion`, for highlights that move instead of jumping. `useGlide` slides what marks the selected item to its new place, `Trail` is one highlight that follows the pointer or the focus, and `popStyles` lets a small sign appear.
- `Segmented` and `Tabs` slide their mark from one option to the next.
- **Changed:** `tabStyles` no longer draws the line. Put a `TabLine` in the active tab, with one `useGlide()` for the row.

## 0.5.0

- New: `DialogFrame` and `DialogTitle`, for a dialog whose contents don't fit `Dialog`, such as a form or a full screen picture. `Dialog` is built on it and hasn't changed. The extension had its own copy.

## 0.4.0

- `IconButton` shows its label as a tooltip. Remove any `Tooltip` with the same words around it; one that is left still shows only once.
- **Changed:** a disabled `IconButton` uses `aria-disabled` and keeps its place in the tab order. It ignores clicks and keys.
- Disabled buttons, chips and menu items show the `not-allowed` pointer instead of ignoring it, and no longer change on hover. Leave the `href` out of a disabled link: it isn't blocked for you any more.
- `Tooltip` works without a `TooltipProvider`, and stays away when a click moves the focus.
- `Select`: options can have a `note`, and the tick keeps its own column.
- `Segmented`: options can have a `tooltip`.
- `Dialog` puts the focus on itself when it opens, not on its close button.
- Patterns for resetting settings, picking colours, messages, error pages and where to draw lines.

## 0.3.1

Where the move handle appears on plain text and on cards.

## 0.3.0

- New: `PackCard`, with `PackTile` and `PackIcon`, for marketplace packs. The extension and the website each had their own copy.
- New: `cardStyles`, for any card that opens something.

## 0.2.13

Double-clicking widgets to edit them.

## 0.2.12

What search menus show before anything is typed.

## 0.2.11

Widgets whose contents change, and how the move handle appears.

## 0.2.10

The handle for moving widgets.

## 0.2.9

How lists move, and renaming cards.

## 0.2.8

New pattern for widgets.

## 0.2.7

How to fade changes to the whole background.

## 0.2.6

Items in a searchable menu can be clicked again. They were styled as disabled.

## 0.2.5

Long menus use the product's own scrollbar instead of the browser's default one.

## 0.2.4

What to say when content can't be shown.

## 0.2.3

How sliders and right-click menus behave.

## 0.2.2

New pattern for feedback: what an action may change, and how long messages stay.

## 0.2.1

New patterns for navigation, and for numbers and charts.

## 0.2.0

- `Menu` takes links and separators, and can stay open after a choice.
- `chipStyles` styles a link as a chip.
- `IconButton` uses the variant and size it is given. Ghost and primary ones used to get the secondary outline.
- `Dialog` puts focus back where it was when it closes.
- Focus shows clearly on primary and destructive buttons.
- Fields use 16px text on touch screens, so iOS doesn't zoom in.
- `Skeleton` shows on muted surfaces.

## 0.1.1

Small icon buttons have a 16px icon, like the regular size.

## 0.1.0

First release: the theme, and Button, Chip, Dialog, Field, Input, Menu, Panel, Segmented, Select, Skeleton, Tabs and Tooltip.
