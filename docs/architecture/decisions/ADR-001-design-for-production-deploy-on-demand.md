# ADR-001. Design for production, deploy on demand

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill for SCRUM-101 on 19 Dec 2026.*

**Status:** Accepted by the founder, 19 Dec 2026 (D25)

**Requirements served:** NFR-017, NFR-033, NFR-036, NFR-040, INF-16, SR-095, SR-096

## Context

Quorum Club is a fictional company used to show professional practice. Running the full production design all the time would cost £130 to £170 a month with no users. Building a cut-down "demo architecture" would mean two designs, and the cut-down one would be the one that gets shown.

## Options

| Option | For | Against |
| --- | --- | --- |
| **A. One production design; profiles differ only by configuration (chosen)** | One set of diagrams and code; the demo proves the real design; cost only on demo days | Teardown and pre-flight need discipline |
| B. Run production all the time | Always available | £130 to £170 a month for no users |
| C. A separate, smaller demo design | Cheapest to run | Two designs drift; the demo stops proving anything |

## Decision

Option A. Four profiles: **production** (documented and checked in CI, not run), **demo** (the same infrastructure code in the test account plus the audit account, created before a demonstration and destroyed after), **showcase** (static page and recorded walkthrough, always on) and **local** (laptop). A profile may change only sizes, counts, retention, removal on teardown, allow-list values, budgets and tags. **Security controls never differ** (SR-095). Only the founder deploys or tears down, for each run.

## Consequences

- Code reads the environment in exactly two guards (`app/src/environment-guards.ts`); a unit test enforces it.
- CI builds and checks both the production and demo templates.
- Demo audit copies use Object Lock governance mode with 1-day retention (R-18, accepted risk pending).
- Costs: about £2 to £5 a month idle, plus about £6 to £8 a day while the demo is up (estimate; confirmed when the CDK code exists).
