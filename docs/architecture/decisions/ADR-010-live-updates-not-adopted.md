# ADR-010. Live updates: not adopted

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill for SCRUM-101 on 19 Dec 2026.*

**Status:** Accepted by the founder, 19 Dec 2026 (D30, C-77)

**Requirements served:** the founder's design rule "no service without a requirement" (19 Dec 2026), NFR-017

## Context

A live-update service (WebSockets or server-sent events) would push vote turnout and new trades to open pages. No functional or non-functional requirement asks for it: FR-016 and FR-017 need turnout and results to be correct when shown, not pushed.

## Options

| Option | For | Against |
| --- | --- | --- |
| **Page refresh (chosen)** | Nothing to run; every read goes through the same authorisation and row-level security | A member reloads to see new turnout |
| WebSockets through API Gateway or the load balancer | Turnout updates without reload | A long-lived connection per member, its own authorisation on connect, a fan-out that must never cross clubs, cost and a new threat surface, for no requirement |

## Decision

Not adopted. Pages show data as of the request, with an "as of" time where it matters (FR-006).

## Consequences

- Re-open only with a new requirement and a security review of the push path (which club each message reaches).
