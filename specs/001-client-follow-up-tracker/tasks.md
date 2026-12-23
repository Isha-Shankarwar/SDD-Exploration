# Tasks: Client Follow-up Tracker

**Input**: Design documents from `/specs/001-client-follow-up-tracker/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ui-contract.md

**Organization**: Tasks are grouped by user story to support independent implementation and test
delivery.

## Phase 1: Setup (Shared Infrastructure)

- [x] T001 Create the static app entry point in index.html
- [x] T002 [P] Add the responsive page structure and styles in styles.css
- [x] T003 [P] Create the browser test entry point in tests/app.test.js

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared state, sample data, validation, and storage used by every user story.

- [x] T004 Implement sample profiles and 10 follow-ups in app.js according to
  data-model.md `Relationship Manager`, `Team Lead`, and `Follow-up`
- [x] T005 Implement versioned localStorage loading and fallback seed initialization in app.js
- [x] T006 Implement local calendar-date and required-field validation helpers in app.js, citing
  data-model.md `Follow-up.clientName`, `Follow-up.dueDate`, and `Follow-up.note`
- [x] T007 Implement shared follow-up state helpers for active RM identity and open/closed status
  in app.js, citing data-model.md `Follow-up.creatorId` and `Follow-up.status`
- [x] T008 [P] Add core test cases for sample data, validation, and localStorage fallback in
  tests/app.test.js

**Checkpoint**: Shared state and validation are ready; user story work can begin.

---

## Phase 3: User Story 1 - Record a Client Follow-up (Priority: P1) MVP

**Goal**: Allow the active RM to create a validated follow-up with a client name, due date, and
note.

**Independent Test**: Submit a valid follow-up and verify it appears for the active RM; submit
missing client name, due date, or note and verify no record is saved.

### Tests for User Story 1

- [x] T009 [P] [US1] Test valid follow-up creation and creator assignment in tests/app.test.js
- [x] T010 [P] [US1] Test missing and whitespace-only required fields in tests/app.test.js

### Implementation for User Story 1

- [x] T011 [US1] Add the follow-up form with client name, due date, and note fields in index.html
- [x] T012 [US1] Implement create-follow-up behavior and field-specific errors in app.js, citing
  data-model.md `Follow-up.clientName`, `Follow-up.dueDate`, and `Follow-up.note`
- [x] T013 [US1] Assign the active RM as creator and persist the follow-up in app.js, citing
  data-model.md `Follow-up.creatorId`
- [x] T014 [US1] Add concise create success and validation feedback styles in styles.css

**Checkpoint**: User Story 1 is complete and independently testable.

---

## Phase 4: User Story 2 - Prioritize Follow-ups by Due Date (Priority: P1)

**Goal**: Show the active RM's open follow-ups earliest-first and highlight overdue items.

**Independent Test**: Seed follow-ups with past, today, and future dates; verify ascending order
and overdue highlighting.

### Tests for User Story 2

- [x] T015 [P] [US2] Test ascending due-date sorting and stable ordering in tests/app.test.js
- [x] T016 [P] [US2] Test past-date overdue highlighting and today/future non-overdue behavior in
  tests/app.test.js

### Implementation for User Story 2

- [x] T017 [US2] Implement open follow-ups for the active RM sorted by due date in app.js
- [x] T018 [US2] Implement local-current-date overdue calculation in app.js
- [x] T019 [US2] Render the due-date-sorted RM list with overdue labels and empty state in
  index.html and app.js
- [x] T020 [P] [US2] Style overdue and normal rows consistently in styles.css

**Checkpoint**: User Stories 1 and 2 work independently and together.

---

## Phase 5: User Story 3 - Monitor Overdue Team Follow-ups (Priority: P2)

**Goal**: Let the Team Lead inspect every open team follow-up past its due date.

**Independent Test**: Seed multiple RMs with open overdue, closed overdue, today, and future
follow-ups; verify the overdue view contains only open past-due records.

### Tests for User Story 3

- [x] T021 [P] [US3] Test team overdue filtering across multiple RMs in tests/app.test.js
- [x] T022 [P] [US3] Test team overdue empty state in tests/app.test.js

### Implementation for User Story 3

- [x] T023 [US3] Add the Team Lead view switch and overdue view container in index.html
- [x] T024 [US3] Filter open team follow-ups by past due date and ascending due date in app.js,
  citing data-model.md `Follow-up.status` and `Follow-up.dueDate`
- [x] T025 [US3] Render team overdue rows, creator names, and an empty state in app.js
- [x] T026 [P] [US3] Style the team view and overdue empty state in styles.css

**Checkpoint**: Team overdue monitoring works independently of RM editing flows.

---

## Phase 6: User Story 4 - Edit or Close a Follow-up (Priority: P2)

**Goal**: Permit only the creating RM to edit, close, or reopen a follow-up.

**Independent Test**: Attempt edit, close, and reopen as creator and another RM; verify only creator
actions change the record.

### Tests for User Story 4

- [x] T027 [P] [US4] Test creator-only edit and close behavior in tests/app.test.js
- [x] T028 [P] [US4] Test creator-only reopen behavior and status transitions in tests/app.test.js,
  citing data-model.md `Follow-up.status`

### Implementation for User Story 4

- [x] T029 [US4] Add edit, close, and reopen controls with creator visibility in index.html
- [x] T030 [US4] Implement owner-checked edit and close state transitions in app.js, citing
  data-model.md `Follow-up.creatorId`, `Follow-up.status`, and `Follow-up.updatedAt`
- [x] T031 [US4] Implement creator-only reopen state transition in app.js, citing
  data-model.md `Follow-up.status` and `Follow-up.updatedAt`
- [x] T032 [US4] Validate edited client name, due date, and note before saving in app.js, citing
  data-model.md `Follow-up.clientName`, `Follow-up.dueDate`, and `Follow-up.note`
- [x] T033 [P] [US4] Style edit, close, reopen, and unauthorized-feedback states in styles.css

**Checkpoint**: All user stories are independently complete and integrated.

---

## Phase 7: Polish & Cross-Cutting Concerns

- [x] T034 [P] Improve responsive layout and keyboard focus styles in styles.css
- [x] T035 [P] Add clear localStorage reset or recovery feedback in app.js
- [x] T036 [P] Expand tests for reload persistence and invalid stored data in tests/app.test.js
- [x] T037 Run the quickstart validation guide in
  specs/001-client-follow-up-tracker/quickstart.md
- [x] T038 Review feature documentation for consistency with implemented behavior in
  specs/001-client-follow-up-tracker/

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Starts immediately.
- **Foundational (Phase 2)**: Depends on Setup; blocks every user story.
- **User Stories (Phase 3+)**: Depend on Foundational and may proceed in P1/P2 priority order.
- **Polish (Phase 7)**: Starts after all selected user stories are complete.

### User Story Dependencies

- **User Story 1 (P1)**: Independent after the foundation.
- **User Story 2 (P1)**: Independent of US1 but consumes follow-ups created through shared state.
- **User Story 3 (P2)**: Independent of editing flows and uses shared follow-up state.
- **User Story 4 (P2)**: Independent of team monitoring; uses shared state and validation.

### Within Each User Story

- Write test tasks first and confirm they fail before implementation.
- Implement data/state behavior before UI integration.
- Complete story validation before beginning lower-priority work.

## Parallel Opportunities

- T002 and T003 can run in parallel with T001.
- T008 can run in parallel with T004-T007 after file ownership is assigned.
- In each story, test tasks marked [P] can run together.
- CSS tasks may proceed in parallel with app.js tasks where file changes do not conflict.
- US2 and US3 can be implemented in parallel after the Phase 2 checkpoint.

## Parallel Example: User Story 1

```text
T009 Test valid follow-up creation
T010 Test missing required fields
T011 Create follow-up form markup
T014 Add create and validation feedback styles
```

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phases 1-2.
2. Complete Phase 3.
3. Validate creation and required-field behavior independently.

### Incremental Delivery

1. Complete Setup and Foundation.
2. Add User Story 1 and validate.
3. Add User Story 2 and validate.
4. Add User Story 3 and validate.
5. Add User Story 4 and validate.
6. Finish cross-cutting polish.

## Notes

- [P] tasks use different files or independent work units.
- [Story] labels map tasks to spec user stories.
- MVP scope is User Story 1.

## Phase 8: Convergence

- [ ] T039 Prevent editing closed follow-ups in app.js state logic and test the reopen-before-edit lifecycle per data-model.md `Follow-up.status` (partial)
