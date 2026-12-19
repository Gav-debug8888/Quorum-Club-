# ADR-008. AI chatbot: Bedrock, a pgvector knowledge base and Bedrock Guardrails

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill for SCRUM-101 on 19 Dec 2026.*

**Status:** Accepted by the founder, 19 Dec 2026 (D27 guardrails, D28 build in slice 4, C-75); model and region still open (C-57). **Partly superseded by ADR-009** (the chat service is a separate internal service, D29); model and region proposed in ADR-011

**Requirements served:** FR-024, FR-027 to FR-029, NFR-007, NFR-016, NFR-026, INF-11, SR-038, SR-039, SR-079 to SR-084, D17, DQ-08

## Context

Members ask questions about their club's rules (FR-024, FR-028, FR-029). The chatbot is read-only at launch, must never answer from another club's rules, gives no investment advice and stores no question text (DQ-08). The design named Bedrock and the pgvector knowledge base (D17) but no guardrail service.

## Options

| Choice | Options | Chosen and why |
| --- | --- | --- |
| Model service | Bedrock; a model API outside AWS | **Bedrock**, called directly by the chat service inside the app: data stays in our AWS account and region (NFR-007) |
| Knowledge base | pgvector table under row-level security (D17); Bedrock Knowledge Bases | **pgvector**: the club filter is enforced by the database, not by a metadata filter the request supplies |
| Guardrails | Bedrock Guardrails; only our own checks | **Bedrock Guardrails on the prompt and the answer** (prompt attacks, investment advice, personal data), in addition to our checks |
| Tools | None; read-only tools; write tools | **At launch, one read-only tool: retrieval of the club's own rules.** Any later read-only tool (for example minutes or holdings, out of scope for release one) goes through the same API with the user's own session (SR-038). Write actions only after the evaluation suite passes (FR-027) |
| Conversation records | Store prompts and answers; IDs and counts only | **IDs, counts, guardrail outcomes and refusals only**; no prompt or answer text (DQ-08) |

## Decision

The chat service runs inside the main ECS app (superseded by ADR-009: it is a separate internal ECS service). For each question: the club comes from the server-side membership lookup (DQ-12); limits are checked before the model is called (FR-029); the prompt passes Bedrock Guardrails; at most 5 extracts are retrieved from the club's current rules under row-level security (SR-079, SR-081); the model is called; the answer passes Bedrock Guardrails and is escaped before display, never run. The chatbot is designed now and **built in slice 4**.

## Consequences

- New security requirements for guardrails, output handling and the evaluation suite come from the threat model (SCRUM-109), starting at SR-097.
- Model invocation logging stays off (SR-084). A kill switch turns the chatbot off in under 5 minutes (NFR-035).
- **Open (C-57):** which model and embeddings model run in eu-west-2 without cross-region inference. Decide before slice 4.
