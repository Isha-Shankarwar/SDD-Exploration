# Phase 0 Research: Client Follow-up Tracker

## Decision: Plain HTML, CSS, and JavaScript

**Decision:** Implement the app as static files without frameworks or build dependencies.

**Rationale:** This satisfies the requested technology constraint and keeps setup simple.

**Alternatives considered:** React or another framework would add dependencies and build tooling
without a requirement that justifies it. A backend would violate the browser-only scope.

## Decision: Browser localStorage

**Decision:** Store sample profiles and follow-ups in localStorage using a versioned JSON value.

**Rationale:** localStorage provides persistence without a server or database.

**Alternatives considered:** sessionStorage does not preserve data across browser restarts;
IndexedDB is more complex than needed for approximately 10 records.

## Decision: Fixed sample RM identity

**Decision:** Keep one active RM identity in app state until reload. Reload restores the configured
sample RM identity.

**Rationale:** It enables ownership behavior without authentication.

**Alternatives considered:** Visible profile switching was not selected because it is unnecessary
for the clarified no-login behavior.

## Decision: Local calendar-date overdue rule

**Decision:** Compare due dates as ISO date strings to the browser's current local calendar date.
A date earlier than today is overdue; today and future dates are not overdue.

**Rationale:** This avoids time-of-day timezone errors for date-only values.

**Alternatives considered:** Timestamp comparisons could mark today's items incorrectly depending
on time zone and time of day.

## Decision: JavaScript field validation

**Decision:** Validate client name and note as trimmed non-empty strings and due date as a real ISO
calendar date. Return field-specific messages and block invalid writes.

**Rationale:** It enforces business rules consistently and provides understandable feedback.

**Alternatives considered:** HTML validation alone is insufficient for testable business rules and
is supplemented rather than replaced.

## Decision: Dependency-free browser tests

**Decision:** Use a small browser test script that invokes pure state helpers and asserts rendered
DOM behavior.

**Rationale:** It provides feature coverage without adding framework or package dependencies.

**Alternatives considered:** Browser automation tooling was rejected for the initial plan due to
setup complexity and no existing project test infrastructure.
