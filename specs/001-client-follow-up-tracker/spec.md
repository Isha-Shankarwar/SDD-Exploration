# Feature Specification: Client Follow-up Tracker

**Feature Branch**: `001-client-follow-up-tracker`

**Created**: 2026-12-23

**Status**: Draft

**Input**: User description: "Client follow-up tracker for Relationship Managers and Team Leads"

## Clarifications

### Session 2026-12-23

- Q: Should the follow-up note be required or optional? → A: Required
- Q: What happens after a follow-up is closed? → A: Allow reopening
- Q: How should the current RM be identified in this no-login app? → A: The same RM until the app restarts

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Record a Client Follow-up (Priority: P1)

As a Relationship Manager, I can add a follow-up with a client name, due date, and note so that
client commitments are recorded in one place and are not missed.

**Why this priority**: Recording commitments is the foundation of the feature and delivers direct
value even before monitoring views are used.

**Independent Test**: Create a follow-up with valid required fields and verify that it appears in
the RM's list with the entered client name, due date, and note.

**Acceptance Scenarios**:

1. **Given** an RM is adding a follow-up, **When** they enter a client name, due date, and note,
   **Then** the follow-up is saved and shown in their follow-up list.
2. **Given** an RM is adding a follow-up, **When** they omit the client name or due date,
   **Then** the follow-up is not saved and the missing fields are identified.
3. **Given** an RM is adding a follow-up, **When** they omit the note,
   **Then** the follow-up is not saved and the missing note is identified.
4. **Given** an RM has entered a follow-up, **When** they save it, **Then** the follow-up is
   associated with that RM as its creator.

---

### User Story 2 - Prioritize Follow-ups by Due Date (Priority: P1)

As a Relationship Manager, I can view my follow-ups in ascending due-date order so that I know
which commitments require attention first.

**Why this priority**: A sorted list converts stored commitments into an actionable daily
workflow.

**Independent Test**: Create or sample follow-ups with multiple due dates and verify that the RM
list is ordered from earliest to latest due date.

**Acceptance Scenarios**:

1. **Given** an RM has follow-ups with different due dates, **When** they open their follow-up
   list, **Then** open follow-ups are displayed with the earliest due date first.
2. **Given** an open follow-up has a due date before the current date, **When** the RM opens the
   list, **Then** the follow-up is visually highlighted as overdue.
3. **Given** an open follow-up has a due date of today or later, **When** the RM opens the list,
   **Then** the follow-up is not highlighted as overdue.

---

### User Story 3 - Monitor Overdue Team Follow-ups (Priority: P2)

As a Team Lead, I can view all overdue follow-ups across the team so that I can identify
commitments needing early intervention.

**Why this priority**: Team-wide visibility provides oversight after individual tracking is
available.

**Independent Test**: Add overdue and non-overdue follow-ups for multiple RMs and verify that the
Team Lead view includes only open overdue follow-ups across the team.

**Acceptance Scenarios**:

1. **Given** overdue open follow-ups exist for multiple RMs, **When** the Team Lead opens the
   overdue view, **Then** all such follow-ups are displayed.
2. **Given** a follow-up is closed or has a due date today or later, **When** the Team Lead opens
   the overdue view, **Then** that follow-up is not displayed.
3. **Given** the overdue view is open, **When** follow-ups have different due dates, **Then** they
   are displayed in ascending overdue-age or due-date order.

---

### User Story 4 - Edit or Close a Follow-up (Priority: P2)

As the RM who created a follow-up, I can edit or close it so that commitments remain accurate and
completed work leaves the active queue.

**Why this priority**: Ownership rules keep follow-up records maintained by the person responsible
for the commitment.

**Independent Test**: Attempt edit and close actions as the creator and as another RM and verify
that only the creator succeeds.

**Acceptance Scenarios**:

1. **Given** an RM is the creator of a follow-up, **When** they edit its client name, due date,
   or note, **Then** the updated values are saved.
2. **Given** an RM is the creator of a follow-up, **When** they close it, **Then** it is removed
   from active and overdue views.
3. **Given** an RM did not create a follow-up, **When** they attempt to edit or close it,
   **Then** the action is denied and the follow-up remains unchanged.
4. **Given** an RM is the creator of a closed follow-up, **When** they reopen it,
   **Then** it returns to their active follow-up list.

### Edge Cases

- A due date in the past is allowed and is immediately identified as overdue when the follow-up
  remains open.
- A due date of today is not overdue.
- A client name containing only whitespace is treated as missing.
- A note containing only whitespace is treated as missing.
- An invalid or unrecognized due-date value is rejected with a clear date format correction.
- Closing an already closed follow-up is prevented or reported as already completed.
- A closed follow-up can be reopened only by the RM who created it.
- A Team Lead with no overdue team follow-ups sees an explicit empty state.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow an RM to create a follow-up with a client name, due date, and note.
- **FR-002**: System MUST reject saving a follow-up unless it has a non-blank client name, valid
  due date, and non-blank note.
- **FR-003**: System MUST associate each follow-up with the RM who created it.
- **FR-004**: System MUST display an RM's open follow-ups sorted by due date from earliest to latest.
- **FR-005**: System MUST highlight open follow-ups whose due date is before the current date.
- **FR-006**: System MUST allow only the creating RM to edit or close that follow-up.
- **FR-007**: System MUST allow a Team Lead to view all open follow-ups whose due date is before
  the current date across the team.
- **FR-008**: System MUST exclude closed follow-ups from active and overdue views.
- **FR-009**: System MUST provide sample data representing 3 RMs, 1 Team Lead, and 10 follow-ups.
- **FR-010**: System MUST provide clear, understandable feedback for validation failures and
  unauthorized edit or close attempts.
- **FR-011**: System MUST allow only the creating RM to reopen a closed follow-up, returning it
  to active status.
- **FR-012**: System MUST keep the selected sample RM identity fixed for the app session and use
  that identity for follow-up creation and ownership checks until the app restarts.

### Key Entities *(include if feature involves data)*

- **Follow-up**: A client commitment with a client name, due date, required note, creator,
  and open or closed status.
- **Relationship Manager**: A user role that creates and manages only the follow-ups they created.
- **Team Lead**: A user role that monitors overdue follow-ups across all RMs.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: An RM can create a valid follow-up and see it in the due-date-sorted list in under
  1 minute.
- **SC-002**: 100% of saved follow-ups have a non-blank client name, valid due date, and non-blank
  note.
- **SC-003**: 100% of open follow-ups past their due date are visibly identified as overdue.
- **SC-004**: A Team Lead can find every open overdue follow-up for the team in one view.
- **SC-005**: 100% of cross-RM edit and close attempts are denied.
- **SC-006**: At least 90% of test participants can identify the first commitment to handle from
  the due-date-sorted list without assistance.

## Assumptions

- The app represents the 3 RMs and 1 Team Lead with in-app sample profiles, while authentication
  and login remain out of scope.
- The current sample RM identity remains fixed until the app restarts; restarting establishes
  which sample RM is active.
- "Past its due date" means the due date is before the current calendar date; due today is not
  overdue.
- Closing a follow-up moves it out of active and overdue views; the creating RM may reopen it.
- Ascending due-date order is sufficient for overdue ordering.
- Sample data is used only to demonstrate and test the feature and can be replaced or reset.
