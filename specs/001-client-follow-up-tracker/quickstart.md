# Quickstart: Client Follow-up Tracker

## Prerequisites

- A modern browser
- Optional local static-file server

## Run

1. Start a static server from the repository root:

   ```bash
   python3 -m http.server 4173
   ```

2. Open `http://localhost:4173`.
3. Confirm that sample data has loaded: 3 RMs, 1 Team Lead, and 10 follow-ups.

## Validate Core Flows

1. Add a follow-up with client name, due date, and note.
2. Verify ascending due-date order.
3. Attempt to save with any required field missing and verify field-specific errors.
4. Use a past due date and verify the overdue highlight.
5. Edit and close a follow-up as its creator.
6. Reopen the closed follow-up as its creator.
7. Switch to Team Lead mode and verify all open overdue items across RMs.
8. Reload and verify valid saved follow-ups remain available.

## Automated Tests

Open `http://localhost:4173/tests.html` after starting the static server. The browser test
page runs coverage for sorting, overdue calculation, required-field validation, ownership denial,
closing, reopening, team overdue filtering, and localStorage fallback/persistence.
