---
title: Dialog
description: Asks for a decision before anything else can happen.
---

```tsx
import { Dialog } from '@mue/ui/dialog';

<Dialog
  open={open}
  onClose={close}
  title="Reset Mue?"
  description="This deletes all your settings."
  closeLabel="Close"
  footer={
    <>
      <Button onClick={close}>Cancel</Button>
      <Button variant="destructive" onClick={reset}>
        Reset
      </Button>
    </>
  }
/>;
```

## Usage

**Do**

- Name the action in the title and on the button.
- Offer undo instead where you can. It interrupts less.

**Don't**

- Open a dialog from another dialog.
- Use it for news or tips.

## Accessibility

Focus moves into the dialog and back to where it was. Escape and a click outside both close it.

## Props

| Prop          | Value                            | Default  |
| ------------- | -------------------------------- | -------- |
| `open`        | `boolean`                        | required |
| `onClose`     | `() => void`                     | required |
| `title`       | `string`                         | required |
| `closeLabel`  | `string`, names the close button | required |
| `description` | `ReactNode`                      | optional |
| `footer`      | `ReactNode`, the buttons         | optional |

## Frame

`DialogFrame` is the overlay, focus handling and animation without a layout, for contents that don't fit `Dialog`, such as a form around the buttons or a full screen picture. It has no background or padding, so set them with `className`. Always put a `DialogTitle` inside, with `sr-only` when the title is shown another way.

```tsx
import { DialogFrame, DialogTitle } from '@mue/ui/dialog';

<DialogFrame open={open} onClose={close} className="bg-background p-5">
  <DialogTitle className="sr-only">Add a link</DialogTitle>
  <form>…</form>
</DialogFrame>;
```

It also takes the props of Radix's `Dialog.Content`. Pass `aria-describedby={undefined}` when it has no description.

| Prop               | Value                                              | Default  |
| ------------------ | -------------------------------------------------- | -------- |
| `open`             | `boolean`                                          | required |
| `onClose`          | `() => void`                                       | required |
| `dismissible`      | `boolean`, whether a click outside closes it       | `true`   |
| `overlayClassName` | `string`, classes for the overlay behind the frame | optional |
