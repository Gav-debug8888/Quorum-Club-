# ADR-005. Streaming ingestion: not adopted

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill for SCRUM-101 on 19 Dec 2026.*

**Status:** Accepted by the founder, 19 Dec 2026

**Requirements served:** FR-035 to FR-038, NFR-017, NFR-025

## Context

A data stream (for example Kinesis) suits high-volume, continuous events. The founder asked for one platform per kind of workload, and no service without a requirement.

## Options

| Option | For | Against |
| --- | --- | --- |
| **A. No stream (chosen)** | Nothing to run or pay for | None today |
| B. Kinesis for price intake | Shows streaming skills | Daily partner prices are low volume; no requirement needs ordering or replay at scale; adds cost and operations |

## Decision

Option A. No stream in the design. Price intake uses ADR-003 and ADR-004.

## Consequences

Revisit if a requirement appears for live market prices across many clubs, event replay for analytics, or more than about 100 events a second sustained.
