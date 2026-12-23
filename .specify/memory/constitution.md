<!--
Sync Impact Report:
- Version change: unversioned template -> 1.0.0
- Modified principles: none -> I. Simple for Non-Technical Users
- Modified principles: none -> II. Testable Requirements
- Modified principles: none -> III. Input Validation
- Modified principles: none -> IV. Comprehensive Feature Testing
- Modified principles: none -> V. Clear and Current Documentation
- Added sections: Additional Constraints; Development Workflow
- Removed sections: none
- Follow-up TODOs: RATIFICATION_DATE is unknown and is marked TODO in the constitution
-->

# SDD-Exploration Constitution

## Core Principles

### I. Simple for Non-Technical Users

The app MUST use clear language, familiar workflows, minimal configuration, and predictable
feedback. Features MUST avoid exposing implementation details unless a non-technical user needs
them to complete a task.

**Rationale:** Lowering cognitive load keeps the app usable and reduces support and error rates.

### II. Testable Requirements

Every requirement MUST state observable acceptance criteria with a pass/fail condition before
implementation begins. Acceptance criteria MUST specify the relevant input, behavior, and
expected result.

**Rationale:** Testable acceptance criteria define scope and prevent disagreement about whether a
feature is complete.

### III. Input Validation

All user inputs MUST be validated for type, format, range, length, and allowed values at the
applicable system boundary. Invalid inputs MUST be rejected with safe, understandable feedback,
and valid data MUST NOT be accepted through an alternate unvalidated path.

**Rationale:** Consistent validation prevents corrupt state, ambiguous failures, and avoidable
security risks.

### IV. Comprehensive Feature Testing

Every feature MUST have automated tests covering normal behavior, relevant error cases, and
required acceptance criteria. A change MUST NOT be considered complete while its tests are failing
or when the introduced behavior lacks test coverage.

**Rationale:** Feature-level tests preserve existing behavior and give maintainers objective
evidence that requirements work.

### V. Clear and Current Documentation

Code MUST be documented where intent, constraints, or usage is not obvious. Public behavior,
configuration, and setup instructions MUST remain accurate after related changes.

**Rationale:** Documentation enables non-technical users and maintainers to understand and operate
the app without unnecessary investigation.

## Additional Constraints

- Implementation MUST prefer the smallest solution that satisfies the accepted requirements.
- New dependencies MUST be added only when they provide a clear benefit over the existing stack.
- User-facing messages MUST be concise, actionable, and free of raw implementation errors.
- Changes involving user input MUST include validation and relevant test coverage.

## Development Workflow

- Requirements MUST be reviewed against their acceptance criteria before implementation.
- Test cases MUST cover the acceptance criteria and be runnable with standard project commands.
- Implementation review MUST verify simplicity, input validation, test coverage, documentation,
  and adherence to the governance rules in this constitution.
- Documentation MUST be updated in the same change as the behavior it describes.

## Governance

This constitution supersedes conflicting project practices. Amendments MUST document the proposed
change, update the Sync Impact Report, and be approved before the amended constitution takes effect.

Constitution versions MUST follow semantic versioning:

- MAJOR: incompatible governance or principle removals/redefinitions.
- MINOR: a new principle or section, or materially expanded guidance.
- PATCH: clarifying or wording-only changes.

All pull requests and reviews MUST verify compliance with the principles and workflow quality gates.
Unresolved compliance exceptions MUST be documented with a specific owner and resolution plan.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): set the original adoption date
| **Last Amended**: 2026-12-23
