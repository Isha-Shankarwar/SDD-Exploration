# Data Model: Client Follow-up Tracker

## Follow-up

| Field | Type | Required | Validation |
|---|---|---:|---|
| id | String | Yes | Unique, generated for new records |
| clientName | String | Yes | Trimmed length greater than zero |
| dueDate | String | Yes | Valid ISO `YYYY-MM-DD` calendar date |
| note | String | Yes | Trimmed length greater than zero |
| creatorId | String | Yes | Existing Relationship Manager ID |
| status | String | Yes | `open` or `closed` |
| createdAt | String | Yes | ISO timestamp |
| updatedAt | String | Yes | ISO timestamp |

**Lifecycle:**

```text
open -> closed -> open
```

- Only `creatorId` may edit or close an open follow-up.
- Only `creatorId` may reopen a closed follow-up.
- Editing a closed follow-up is not allowed unless it is reopened first.
- Closing or reopening updates `status` and `updatedAt`.

## Relationship Manager

| Field | Type | Required |
|---|---|---:|
| id | String | Yes |
| name | String | Yes |

Three sample RMs are included.

## Team Lead

| Field | Type | Required |
|---|---|---:|
| id | String | Yes |
| name | String | Yes |

One sample Team Lead is included.

## Storage Shape

```json
{
  "version": 1,
  "activeRmId": "rm-1",
  "profiles": {
    "relationshipManagers": [
      {"id": "rm-1", "name": "Sample RM 1"}
    ],
    "teamLead": {"id": "lead-1", "name": "Sample Team Lead"}
  },
  "followUps": []
}
```

Invalid localStorage JSON or unsupported schema versions fall back to sample data.
