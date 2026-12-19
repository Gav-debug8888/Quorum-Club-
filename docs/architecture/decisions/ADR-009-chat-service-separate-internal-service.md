# ADR-009. Chat orchestration: a separate internal chat service

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill for SCRUM-101 on 19 Dec 2026.*

**Status:** Accepted by the founder, 19 Dec 2026 (D29, C-76). Supersedes the "called directly by the API" part of D17 and the "runs inside the main ECS app" sentence of ADR-008.

**Requirements served:** FR-024 to FR-029, NFR-007, NFR-016, NFR-035, INF-11, SR-038, SR-039, SR-079 to SR-084, P7

## Context

ADR-008 put the chatbot inside the main API task. One ECS task has one task role, so the whole API, including every route that handles club data, would hold permission to call Bedrock. The AI zone would be a label on a diagram, not a boundary, and turning the chatbot off would mean a configuration change inside the main application.

## Options

| Option | For | Against |
| --- | --- | --- |
| Keep the chatbot inside the API | Cheapest; one service | Every API route can call Bedrock; no separate blast radius; kill switch inside the main app |
| **Separate internal ECS service (chosen)** | Only this service's role can call Bedrock and its guardrail; no public route; scaled to zero as the kill switch; its own logs, limits and alarms | One more task definition and service; about £8 to £16 a month for one or two small tasks |
| Lambda function per question | No idle cost | Cold starts for a conversational feature; a second runtime style for the same request path |

## Decision

Same codebase, separate service for separation, as the admin portal already is (D6, P7). The chat service is its own ECS Fargate service in the private tier, reached only from the API over an internal load balancer listener or service discovery, never from the internet. The API authenticates the user, looks up the membership (DQ-12), checks the question limits (FR-029) and then calls the chat service with the club ID and user ID it decided. The chat service never reads a club ID from the question or from model output. It reads rule extracts from the database through its own database role, under the same forced row-level security, with the club set by `SET LOCAL` for the transaction. Only the chat service's task role may call Bedrock and Bedrock Guardrails.

## Consequences

- The AI zone is a real trust boundary on the diagrams: the chat service, the Bedrock endpoint (ADR-012) and the model.
- Kill switch (NFR-035): scale the service to zero; the API then shows "the assistant is unavailable".
- A new isolation test: a Northgate call to the chat service cannot return a Harbourside extract, even with a forged club ID in the question.
- Cost: about £8 to £16 a month in production, inside the £250 modelled ceiling (NFR-017). Built in slice 4 (D28).
