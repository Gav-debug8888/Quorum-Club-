# ADR-007. Relational database: RDS PostgreSQL with forced row-level security

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill for SCRUM-101 on 19 Dec 2026.*

**Status:** Accepted (records D1, D17, DQ-12 and C-65)

**Requirements served:** NFR-004, NFR-019, NFR-021, INF-04, INF-05, INF-11, INF-12, SR-001, SR-088

## Context

Club separation is the failure that would end the company. It must be enforced below the application (NFR-019), with insert-only history (INF-05) and point-in-time recovery (INF-04).

## Options

| Option | For | Against |
| --- | --- | --- |
| **A. One RDS PostgreSQL database, a club ID on every club table, forced row-level security (chosen)** | Separation enforced by the database; one place for data, search and embeddings; cheap at this scale | Every query depends on the club being set correctly (covered by DQ-12 and the isolation suite) |
| B. A database per club | Strong separation | Cost and operations grow with every club |
| C. DynamoDB | Serverless | No row-level security; separation would live only in code |

## Decision

Option A. PostgreSQL 16 with pgvector, single zone until 25 clubs. The app role owns no tables and cannot bypass row-level security; migrations use a separate role. Minutes search (INF-12) and rule embeddings (INF-11) live in club-owned tables under the same rules.

## Consequences

- The isolation suite connects as the app role and fails first if that role can bypass the rules (SR-088).
- Move to multi-zone at 25 clubs (NFR-001 review).
