# Implementation Plan: Client Follow-up Tracker

**Branch**: `001-client-follow-up-tracker` | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Summary

Build a single-page browser app for Relationship Managers and Team Leads. It will support
follow-up creation, due-date sorting, overdue highlighting, creator-only edit/close/reopen
actions, and a team overdue view. Plain HTML, CSS, and JavaScript will use browser localStorage
for persistence without a backend or database.

## Technical Context

**Language/Version**: HTML5, CSS3, modern JavaScript (ES2020+)

**Primary Dependencies**: None; browser-provided APIs only

**Storage**: Browser localStorage

**Testing**: Dependency-free browser DOM tests plus manual quickstart validation

**Target Platform**: Modern desktop and mobile web browsers

**Project Type**: Single-page web application

**Performance Goals**: State changes and list updates complete within one user interaction

**Constraints**: Plain HTML, CSS, and JavaScript; no backend, database, authentication, or email
reminders

**Scale/Scope**: 3 sample RMs, 1 Team Lead, and 10 sample follow-ups

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Simple for non-technical users:** PASS - one page and familiar form/list interactions.
- **Testable requirements:** PASS - acceptance scenarios map to browser behavior.
- **Input validation:** PASS - required names, notes, and valid dates are checked before writes.
- **Feature testing:** PASS - browser tests cover the main flows and error cases.
- **Clear documentation:** PASS - quickstart and UI contract document behavior.
- **Smallest solution:** PASS - no framework or backend is introduced.
- **Scope:** PASS - authentication and email reminders remain excluded.

## Project Structure

### Documentation (this feature)

```text
specs/001-client-follow-up-tracker/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── ui-contract.md
└── tasks.md
```

### Source Code (repository root)

```text
index.html
styles.css
app.js
tests/
└── app.test.js
```

**Structure Decision**: Use a small static web application with one test file. Feature
documentation remains in `specs/001-client-follow-up-tracker/`.

## Complexity Tracking

No constitution violations require complexity exceptions.
