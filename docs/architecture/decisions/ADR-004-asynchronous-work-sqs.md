# ADR-004. Asynchronous work: Amazon SQS with dead-letter queues

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill for SCRUM-101 on 19 Dec 2026.*

**Status:** Accepted by the founder, 19 Dec 2026 (D26, C-74)

**Requirements served:** FR-001, FR-036, FR-039, INF-07, INF-09, SR-080, SR-082, SR-083

## Context

Several jobs should not run inside a user's request and must retry safely: the malware scan, then text extraction, then rule embeddings after an upload (INF-07, SR-083, SR-080); invitation and notification emails (FR-001, FR-039); prices held for an Admin to check (FR-036). The design had no queue, so these would run in the request or in ad hoc background code.

## Options

| Option | For | Against |
| --- | --- | --- |
| **A. SQS queues with dead-letter queues (chosen)** | Managed; retries and dead-letter handling built in; pennies a month at this volume; reached through the existing NAT gateway | One more service to configure and monitor |
| B. Background work inside the app | No new service | Lost on restart; a slow job slows requests; no retry record |
| C. A database job table | Same database | Polling, locking and retry logic to build and test |

## Decision

Option A. One queue per job type (file processing, email, price hold), each with a dead-letter queue and an alarm. A message carries object IDs only, never club content. The consumer takes the club from the object and sets it with `SET LOCAL`, exactly as scheduled jobs do (SR-082), and is safe to run twice.

## Consequences

- The consumer that reads the queue does not open uploaded files itself; it hands them to a function with no internet route (ADR-013).
- Messages are encrypted with KMS; queue policies allow only the named producer and consumer roles.
- Dead-letter messages raise an alert to the incident owner (NFR-034).
- New isolation tests: a message for a Northgate object never changes Harbourside data.
