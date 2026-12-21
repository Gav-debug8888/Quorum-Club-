# ADR-009. Chat orchestration: a separate internal chat service

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill for SCRUM-101 on 19 Dec 2026.*

**Status:** Accepted by the founder, 19 Dec 2026 (D29, C-76). Supersedes the "called directly by the API" part of D17 and the "runs inside the main ECS app" sentence of ADR-008. **Revised by the founder, 19 Dec 2026:** the API, not the chat service, retrieves the rule extracts, so the chat service holds no database credentials (SR-038, SR-079; gap G-1 in HLD v3.0). **Revised again, 21 Dec 2026** (DQ-18, DQ-20, DQ-21, DQ-25): no club or user ID is sent, the chat service makes the embeddings, and the off switches are settings the API checks.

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

Same codebase, separate service for separation, as the admin portal already is (D6, P7). The chat service is its own ECS Fargate service in the private tier, reached only from the API over an internal load balancer listener or service discovery, never from the internet. The API authenticates the user, looks up the membership (DQ-12), checks the off switches and the question limits (SR-100, FR-029) and then calls the chat service. The chat service receives only the question, the extracts and a random request ID, never a club or user ID (SR-097). The API retrieves at most 5 rule extracts in the member's own request transaction, under forced row-level security with the club set by `SET LOCAL` (SR-079), checks each extract's club again (SR-109), and sends the question and those extracts to the chat service. To make the search possible, the chat service first turns the question into numbers (an embedding) and hands them back. It does the same for rule text sent by the upload job, which saves the result under the club's row rules (DQ-21). The chat service holds no database or file credentials and has no network route to the database (SR-038). Only the chat service's task role may call Bedrock and Bedrock Guardrails.

**Revision note (19 Dec 2026):** the first version of this decision gave the chat service its own database role. That broke SR-038 (no database or file credentials) and SR-079 (retrieval in the request's own club-scoped transaction). The founder chose to move retrieval into the API instead of rewording those requirements.

**Revision note (21 Dec 2026, SCRUM-109):** the first revision left no component allowed to embed the question, and still sent IDs the chat service did not need. The threat model closed both.

## Consequences

- The AI zone is a real trust boundary on the diagrams: the chat service, the Bedrock endpoint (ADR-012) and the model.
- Kill switch (NFR-035, SR-100): Admin settings for one club or everyone, checked by the API on every question; if they cannot be read the chatbot is off. Scaling the service to zero is the backstop. It switches itself off if an extract belongs to another club (SR-109). In each case the API shows "the assistant is unavailable".
- Isolation tests: a Northgate request never retrieves a Harbourside extract, even with "use Harbourside" in the question (SR-079); the chat service's security group and task role give it no path to the database or the file store (SR-038).
- The API's database role reads the rule extracts table under the same row rules as every other club table. The chat service is reached only from the API and the upload job.
- While the chat service is scaled to zero, new rules can be uploaded but not embedded; the job is re-run afterwards.
- Cost: about £8 to £16 a month in production, inside the £250 modelled ceiling (NFR-017). Built in slice 4 (D28).
