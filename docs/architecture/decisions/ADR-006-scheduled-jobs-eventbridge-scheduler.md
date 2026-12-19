# ADR-006. Scheduled jobs: EventBridge Scheduler starting internal tasks

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill for SCRUM-101 on 19 Dec 2026.*

**Status:** Accepted (records INF-08 and SR-082)

**Requirements served:** FR-016, FR-041, NFR-013, INF-08, SR-082, SR-092

## Context

Votes close at a UK-time deadline across clock changes (FR-016, NFR-013); the retention job and price freshness checks run on a schedule. Jobs must never use a public route or a row-rule bypass.

## Options

| Option | For | Against |
| --- | --- | --- |
| **A. EventBridge Scheduler starting an ECS task (chosen)** | Managed; time zones built in; one-time schedules per vote | Another service |
| B. A timer inside the app | No new service | Runs once per copy, or not at all after a restart |
| C. Cron on a server | Familiar | A server to run |

## Decision

Option A. Each schedule starts an internal ECS task with its own role. The task takes the club from the object it acts on, sets it with `SET LOCAL`, and is safe if run late or twice. The vote deadline is also enforced by the database when a vote is cast (SR-092).

## Consequences

- One-time schedules are created when a vote opens and removed when it closes.
