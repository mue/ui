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
