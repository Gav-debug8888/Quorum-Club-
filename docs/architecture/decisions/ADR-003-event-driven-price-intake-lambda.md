# ADR-003. Event-driven price intake: AWS Lambda behind API Gateway

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill for SCRUM-101 on 19 Dec 2026.*

**Status:** Accepted (records C-68 and INF-10)

**Requirements served:** FR-035 to FR-038, FR-049, INF-10, SR-050, SR-051, C-68

## Context

The partner price feed sends prices a few times a day. It must be write-only (FR-037), checked (FR-036) and separate from the main app (INF-10). An always-on container for this would cost £8 to £12 a month for a few seconds of work.

## Options

| Option | For | Against |
| --- | --- | --- |
| **A. API Gateway plus one Lambda function (chosen)** | About £1 a month; isolated from the app; per-partner keys and rate limits at the gateway | A second runtime model to test |
| B. Another ECS service | Same runtime as the app | Always on for rare work |
| C. A route in the main app | Simplest | Puts a partner entry point inside the club data service, against INF-10 |

## Decision

Option A. One Lambda function, called only through API Gateway with per-partner keys. It writes to the shared reference schema only and can read no club data. Prices over the 20% move limit go to the hold queue (ADR-004).

## Consequences

- The function's role can insert prices and send to one queue, nothing else.
- This was the only Lambda function in the design; new ones need an ADR. ADR-013 adds a second, for opening uploaded files.
