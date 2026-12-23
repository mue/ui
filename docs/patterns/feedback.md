---
title: Feedback
description: Telling people what happened without getting in the way.
---

## Change only what was asked for

- An action shouldn't change something else people are looking at. Installing a photo pack adds the pack. It doesn't swap the background they are enjoying.
- When a change will show later, say when, and offer to do it now: "Installed. You'll see it the next time you open a tab." with a **Show now** button.
- Don't promise something that won't happen, such as a new photo while a favourite is pinned.
- Undo what the action set up along the way. Removing a pack that was never shown puts the previous source back.

## Messages

- Use a short message that goes away by itself to confirm something. Use a [dialog](../components/dialog.md) only when people must decide before carrying on.
- Keep a message with a button up for at least 8 seconds, so there is time to read it and reach the button. Others can go after 2 to 3 seconds.
- Put it at the bottom in the middle, on `popover` with a 12px corner, below any open window. On a phone, keep it above the bottom bar.
- Draw its action as a small button beside the words, not as coloured text.
- Stack up to three, spread them out on hover, and pause their timers while people read.
- Offer **Undo** instead of asking "Are you sure?", wherever it can be undone.
- Never put something people need to keep, such as an error to report, only in a message that disappears.

## When everything stops

- Say what is safe first: "Your settings and notes are still saved."
- Put the most likely fix in the only `primary` button: **Reload**.
- Then offer to send a report, to copy the details and to get help. Keep the details folded away.
- Leave starting again for last, with a backup.

## When something can't be shown

- Say so where the content would have been, never with an empty box: "bbc.co.uk can't be shown here".
- Name what failed, give the reason in one plain line, and offer a way forward, such as **Open site**.
- If the check could be wrong, let people carry on with **Show anyway**, and remember their choice.
- Only say something failed when you know it did. When a check has no clear answer, show the content as usual.
