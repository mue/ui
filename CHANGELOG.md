# Changelog

This project follows [semantic versioning](https://semver.org). Some versions may contain breaking changes, so look carefully!

## 0.9.4

- The settings pattern now says how to let people choose by picture.

## 0.9.3

- `Segmented` with an even number of options now wraps into two equal columns, instead of leaving one on a row of its own.
- The settings and widgets patterns cover rows that open a page, times and dates, lists people add to, buttons with a single action and hiding widgets.

## 0.9.2

- `Segmented` now puts options on a second row when they don't fit, so longer words in other languages no longer run off the edge.

## 0.9.1

- The expanded press area of `packActionStyles` now sits behind the card contents so it does not cover or block a checkbox.

## 0.9.0

- Added `picture` to `PackCard`, so themes and other visual packs can replace the default icon while keeping the same card layout.
- Changed `packActionStyles` to 28px, with a 6px press area around it.
- Added a guide on how to keep text readable when it appears over a photo.

## 0.8.0

- New features added to `motion`: `useCarryingGlide` changes the colour of words where the mark covers them. `crossFade` blends from one look to the next (such as switching themes). `nudgeStyles` moves an arrow a little when its link or button is pointed at.
- `Menu` and `Select` now have one highlight that slides from item to item. The arrow of a `Select` alsoturns when it is open.
- `Trail` now finds items inside other positioned elements, and shows itself when something in its area already has the focus.
- `theme.css` now stops transitions while `crossFade` takes its picture of the page.
- Motion documentation has been updated to explain how pages change, and navigation now documents how a sidebar's highlight moves.

## 0.7.0

- `mark` has been added to the top left corner of `PackCard`. Favourites go there, and `action` at the top right is for adding.
- Added `packActionStyles`, which is the round button both corners use.
- `--text-heading` is now 17px, so section headings stand apart from the 14px names below them.

## 0.6.0

- `motion` has been added for highlights that move instead of jumping: `useGlide` slides what marks the selected item to its new place, `Trail` is a highlight that follows the pointer or the focus, and `popStyles` lets a small sign appear.
- Added `Segmented` and `Tabs` which slide their mark from one option to the next.
- `tabStyles` no longer draws the line. `TabLine` should be used in the active tab, with one `useGlide()` for the row.

## 0.5.0

- `DialogFrame` and `DialogTitle` have been added to extend `Dialog`, allowing for interfaces such as a form or a full screen picture.

## 0.4.0

- `IconButton` now shows its label as a tooltip. Remove any `Tooltip` with the same words around it.
- A disabled `IconButton` now uses `aria-disabled` and keeps its place in the tab order.
- Disabled buttons, chips and menu items now show the `not-allowed` pointer instead of ignoring it, and no longer change on hover.
- `Tooltip` now works without a `TooltipProvider`, and stays away when a click moves the focus.
- `Select` options can now have a `note`, and the tick keeps its own column.
- `Segmented` options can now have a `tooltip`.
- `Dialog` now puts the focus on itself when it opens, not on its close button.
- Added patterns for resetting settings, picking colours, messages, error pages and where to draw lines.

## 0.3.1

- Documented where the widget move handle appears (above plain text widgets and along the top edge of cards).

## 0.3.0

- Added `PackCard`, `PackTile` and `PackIcon` to give marketplace items the same card and icon UI in the extension and website.
- Added `cardStyles` to give clickable cards a shared layout and hover style.

## 0.2.13

Documented that double-clicking a widget opens it for editing, except when the click is on a control or link.

## 0.2.12

Documented what searchable menus should offer before the user types.

## 0.2.11

Documented how widgets should behave when their content updates.

## 0.2.10

Documented how the move handle lets people reposition widgets, including a keyboard-accessible alternative to dragging.

## 0.2.9

Documented how list items animate when they change position and how people can rename widget cards.

## 0.2.8

Added widget design guidance for cards, adding and moving widgets, and choosing between a widget and one-time actions.

## 0.2.7

Documented how to fade between background appearances when a setting changes.

## 0.2.6

Fixed searchable menus incorrectly styling selectable options as disabled, which prevented those options from being selected again.

## 0.2.5

Fixed long menus to use the product's scrollbar styling instead of the browser default.

## 0.2.4

Documented how to explain why content cannot be shown and what the user can do next.

## 0.2.3

Documented how setting sliders and right-click menus should look and behave.

## 0.2.2

Added guidance for confirming actions, showing temporary messages, and explaining errors without losing important information.

## 0.2.1

Added design guidance for sidebar and tab navigation, and for presenting numbers and charts clearly.

## 0.2.0

- `Menu` now supports links and separators, and can stay open after a choice.
- Added `chipStyles` to style a link as a chip.
- Fixed `IconButton` to honor its variant and size, including ghost and primary styles.
- `Dialog` now returns keyboard focus to the element that opened it when it closes.
- Primary and destructive buttons now show a clear focus indicator.
- Form fields now use at least 16px text on touch screens to prevent iOS from zooming in.
- `Skeleton` now uses muted surfaces so loading placeholders are easier to distinguish.

## 0.1.1

Fixed small `IconButton`s to use a 16px icon, matching the regular size.

## 0.1.0

Initial release of the theme with `Button`, `Chip`, `Dialog`, `Field`, `Input`, `Menu`, `Panel`, `Segmented`, `Select`, `Skeleton`, `Tabs` and `Tooltip` components.
