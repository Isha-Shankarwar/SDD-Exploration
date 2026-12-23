# Browser UI Contract

This browser-only feature has no external API.

## Create Follow-up

**Inputs:**

- `clientName`: required, non-blank
- `dueDate`: required valid ISO calendar date
- `note`: required, non-blank

**Success:** Save an open follow-up with the active RM as `creatorId`, clear the form, and display
it in the sorted RM list.

**Failure:** Keep the form open and show field-specific messages.

## RM Follow-up List

**Rows:** Open follow-ups created by the active RM, sorted ascending by `dueDate`.

**Overdue:** A row with `dueDate < localToday` has an overdue label and visual highlight.

## Team Overdue View

**Rows:** All open follow-ups where `dueDate < localToday`, across every RM.

**Empty state:** A clear message appears when no overdue follow-ups exist.

**Sorting:** Ascending `dueDate`, then stable creation order.

## Edit

**Allowed actor:** Creator RM only.

**Editable fields:** `clientName`, `dueDate`, `note`.

**Failure:** Deny unauthorized actions and leave the record unchanged.

## Close

**Allowed actor:** Creator RM only.

**Success:** Change status to `closed` and remove from active and overdue views.

## Reopen

**Allowed actor:** Creator RM only.

**Success:** Change status to `open` and return the record to the active sorted list.
