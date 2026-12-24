# Threat model handover from HLD v3.0, 19 Dec 2026

*Fictional company for training purposes. Fake data only.*

**Answered, 21 Dec 2026:** the AI path is modelled in the [threat model v1](../../security/2026-12-21_threat-model_v1.md), and G-2 to G-5 are decided (DQ-18 to DQ-26). This page is kept as the record of what was handed over. Section 4 is still to be modelled.

From the enterprise architect to security, as input for the threat model (SCRUM-109). This is not a threat model: it lists the elements, boundaries and open design questions to model, AI path first. Nothing here is rated or marked met.

## 1. Scope to model first: the AI assistant path

Source pages: HLD p2 and p3, data flows L0, L1 and DF-5, journey J5, `trust-boundaries.md` BX-09 to BX-12.

| Element | Type | Boundary | Notes |
| --- | --- | --- | --- |
| Website and API | Process | Private tier | Decides the club; checks limits (FR-029); retrieves at most 5 rule extracts (SR-079); calls the chat service |
| Chat service | Process | AI zone | Guardrails and model call; no database or file credentials (ADR-009, SR-038) |
| Rule extracts and embeddings | Store | Isolated tier | Club-owned, forced row rules (SR-079) |
| Bedrock runtime endpoint | Interface | AI zone | Policy: chat role and chosen models (ADR-012) |
| Bedrock model and Guardrails | Outside service | AI zone | Model and region not chosen (C-57, ADR-011) |
| Embedding at upload | Process | Private tier | Who calls Bedrock for embeddings is open (G-2) |
| Treasurer's rules upload | Entry point | Internet | Source of indirect prompt injection (LLM01, LLM04) |
| Member's question | Entry point | Internet | Direct prompt injection, other-club requests, advice requests |

## 2. Design questions security must settle

| Ref | Question | Architect's recommendation |
| --- | --- | --- |
| G-1 | Chat service database access. | **Decided by the founder, 19 Dec 2026:** the API retrieves the extracts; the chat service holds no database credentials. ADR-009 and the diagrams are updated. Security to confirm the tests in SR-038 and SR-079 still fit. |
| G-2 | Only the chat service's role may call Bedrock (ADR-009), but embeddings are made at upload in a queue consumer. | A chat service task started from the queue makes the embeddings. |
| G-3 | SR-046 asks for per-club and global kill switches; ADR-009 gives scale to zero only. | A per-club flag checked by the API, plus scale to zero as the global switch. |
| G-4 | The chat service trusts the club ID sent by the API. | Security group from the API only, plus a signed, short-lived internal token naming club and user, checked by the chat service. |
| G-5 | DQ-13 said no interface endpoints at launch; ADR-012 adds one for Bedrock runtime. | Confirm the change; it narrows model traffic to one role and keeps it off the NAT gateway. |
| C-57 | Model and region. | eu-west-2 without cross-region inference if available; otherwise an EU inference profile in the privacy notice (NFR-007). |

## 3. Candidate threats to rate (AI path)

Starting list only, mapped to the method the threat model will use.

| Element or flow | STRIDE | OWASP LLM | Candidate threat |
| --- | --- | --- | --- |
| Question into the chat service | Tampering, elevation | LLM01 | A question tells the model to ignore its rules or name another club |
| Rules upload into extracts | Tampering | LLM01, LLM04 | A Treasurer's rules document carries hidden instructions that later answers follow |
| Retrieval in the API | Information disclosure | LLM02, LLM08 | Harbourside extracts returned to a Northgate question, for example through a retrieval query that ignores the session club |
| API to chat service | Spoofing, tampering | Not applicable | Another task in the private tier calls the chat service with a forged club ID (G-4) |
| Answer to the browser | Tampering | LLM05 | Answer contains markup or a link that runs in the page |
| Model call | Denial of service | LLM10 | Many questions or long prompts exhaust the £50 chatbot budget (NFR-016) |
| System prompt | Information disclosure | LLM07 | A question extracts the system prompt or the guardrail configuration |
| Model and provider | Information disclosure | LLM03 | Data leaves the UK or EU, or is used for training (NFR-007) |
| Answer content | Repudiation, misinformation | LLM09 | A wrong answer about quorum or deadlines is relied on without the cited rule |
| Chat service permissions | Elevation | LLM06 | A later write tool (FR-027) is added without the evaluation suite passing |
| Endpoint and role | Elevation | Not applicable | Another role uses the Bedrock endpoint or the chat role's credentials |

## 4. Then the rest of the system

In order: club separation on every other path (HLD p3; BX-03 to BX-07, BX-14), the audit chain and deletion ledger (DF-2; BX-15), vote integrity (DF-3), the partner feed (BX-08), staff access (BX-06, BX-07), email (BX-16), and the delivery path (BX-17).

## 5. What the threat model should hand back to the architect

- Decisions on G-2 to G-5, so ADR-009 and the diagrams can be updated in one change.
- Any new boundary crossing or control to draw on HLD p2, p3 or DF-5.
- The test for each control, to fill the test column in `trust-boundaries.md`.
