# Quorum Club high-level design (HLD) v3.1, 21 Dec 2026

*Fictional company for training purposes. Fake data only.*

Quorum Club is designed for production, built by me, and deployed on demand for demonstration. This folder holds the full production design. The demo profile deploys the same design with smaller sizes (ADR-001).

| Item | Value |
| --- | --- |
| Owner | Enterprise architect (Quorum Club) |
| Status | Draft for the founder's review; not signed off |
| Jira | SCRUM-110 (B-092), under SCRUM-101 and epic SCRUM-28 |
| Sources | Requirements v0.12; decisions D1 to D31; ADR-001 to ADR-013; security review SR-001 to SR-096; threat model v1 (SR-097 to SR-110); architecture review rounds 1 to 5 |
| Supersedes | `../hld.md` v2.4.1, `../data-flows.md` v1.2.1, `../user-journeys.md` v1.2.1 (kept for history) |

## Files in this set

| File | Contents |
| --- | --- |
| `hld.drawio` | Five pages: system context, runtime tiers, club data separation, AWS accounts and deployment, deployment profiles |
| `data-flows.drawio` (v2.1) | Level 0, level 1, DF-1 to DF-3 (carried over from v1.2.1), DF-5 AI assistant |
| `user-journeys.drawio` (v2.1) | J1 to J3 (carried over from v1.2.1), J5 ask the AI assistant |
| `data-entities.md` | Data entity catalogue: owner, class, store, retention (NFR-027, SR-009) |
| `trust-boundaries.md` | Every boundary crossing: what crosses, the control, and the test that proves it |
| `traceability.md` | Requirement, component, diagram, ADR and test |
| `threat-model-handover.md` | Input for the threat model (SCRUM-109), AI path first |
| `png/` | One preview image per diagram page |

## Change history

| Version | Date | Change |
| --- | --- | --- |
| 3.1 | 21 Dec 2026 | Threat model decisions DQ-18 to DQ-26 ([threat model v1](../../security/2026-12-21_threat-model_v1.md), SCRUM-109): no club or user ID to the chat service; embeddings made by the chat service; off switches; files opened in a Lambda function with no internet route (ADR-013); one-zone Bedrock endpoint; DNS lookups limited to an approved list (SR-110, not drawn). Changed pages: HLD 2 and 3, level 1, DF-5, J5. Other pages keep their v3.0 or v2.0 label. |
| 3.0 | 19 Dec 2026 | New folder `v3/`. Runtime drawn as public, private and isolated tiers (ADR-012). The chat service is its own internal service in an AI zone with its own trust boundary and no database credentials; the API retrieves the rule extracts (ADR-009, revised). One Bedrock runtime endpoint (ADR-012). Live updates not adopted (ADR-010). Model region proposed, not decided (ADR-011). Deployment profiles drawn (ADR-001). New level 1 data flow, DF-5 (AI assistant, mapped to the OWASP Top 10 for LLM applications) and J5. New catalogues: data entities, boundary crossings, traceability, threat-model handover. |
| 2.4.1 | 19 Dec 2026 | Presentation standard (SCRUM-108). See `../hld.md`. |

## Runtime design

One application on AWS in London (eu-west-2), in one VPC across two zones.

| Tier | Holds | Route out |
| --- | --- | --- |
| Edge (outside the VPC) | CloudFront and AWS WAF for the website; a second distribution and WAF for the admin portal, with an IP allow-list from slice 3 (DQ-15); API Gateway for partners | Not applicable |
| Public tier | Application Load Balancer (routes by host name); one NAT gateway | Internet |
| Private tier | ECS Fargate services: website and API, admin portal, chat service, internal jobs and queue consumers; the price intake Lambda | NAT gateway, HTTPS only (DQ-13); S3 gateway endpoint; Bedrock runtime endpoint (chat service only). The chat service has no route to the database. |
| Isolated tier | RDS PostgreSQL with forced row-level security and pgvector; in its own subnets, the file-opening Lambda (ADR-013) | None, except the S3 gateway endpoint for the file-opening function, limited to our buckets |
| AI zone | Chat service and the Bedrock runtime endpoint inside the VPC; Bedrock model and Guardrails outside it | Only through the endpoint |
| Audit account | S3 Object Lock audit copy, per-club chain hashes, deletion ledger; organisation CloudTrail | Not applicable |

**Where the club is decided:** in the website and API service, on every request, from the caller's one active membership (DQ-12, SR-075). The chat service is never told the club: it gets the question and at most 5 rule extracts the API has read under row rules and checked again (SR-097, SR-109). Jobs take the club from the object they act on (ADR-004, SR-082). No service takes a club from a URL, a body, a header the client sets, a token claim, a question or model output.

## Component catalogue

| Component | Runs on | Tier | Purpose | Requirements | Decision |
| --- | --- | --- | --- | --- | --- |
| Website and API | ECS Fargate | Private | Member and Treasurer pages and API; decides the club; role checks; retrieves rule extracts for the chat service | FR-001 to FR-029, FR-039 to FR-044, FR-050 to FR-053, NFR-019, NFR-024 | ADR-002, D16 |
| Admin portal | ECS Fargate, own host name | Private | Club and account management, Admin prices, grant-based staff reads | FR-030 to FR-034, FR-038, FR-045, FR-046, FR-049, NFR-023, NFR-030 | ADR-002, D6, D23 |
| Chat service | ECS Fargate, no public route | Private, AI zone | Guardrails, model call and embeddings; read-only; no database or file credentials (SR-038) | FR-025 to FR-029, NFR-016, NFR-022, NFR-026 | ADR-009 |
| Bedrock runtime endpoint | VPC interface endpoint | Private, AI zone | Private path to the model; policy limited to the chat role and chosen models | NFR-007, INF-11 | ADR-012 |
| Bedrock model and Guardrails | AWS managed | AI zone | Answers from rule extracts; checks question and answer | FR-025, FR-028, NFR-007 | ADR-008, ADR-011, D27 |
| File opening | Lambda, own subnets | Isolated | Opens one uploaded file and returns its text; no internet route, no database login (SR-102) | FR-022 to FR-024, INF-07 | ADR-013 |
| Internal jobs and queue consumers | ECS Fargate tasks | Private | Vote close, file scan, saving extracted text and embeddings, email, held prices, audit copy | FR-016, FR-023, FR-039, NFR-013 | ADR-004, ADR-006 |
| Price intake | API Gateway and Lambda | Edge, private | Validates partner prices; holds moves over 20% | FR-035 to FR-037, FR-045, FR-049 | ADR-003 |
| Database | RDS PostgreSQL | Isolated | Club data under forced row rules; rule embeddings (pgvector) | NFR-004, NFR-019, INF-04, INF-05 | ADR-007, D17 |
| Club files | S3, per-club prefixes | Managed | Minutes, rules, trade documents through short-lived signed links | FR-012, FR-021 to FR-024, INF-07 | D6 |
| Queues | SQS with dead-letter queues | Managed | IDs only, never content | INF-08 | ADR-004, D26 |
| Scheduler | EventBridge Scheduler | Managed | Starts internal tasks at vote deadlines, UK time | FR-016, NFR-013, INF-08 | ADR-006 |
| Identity | Cognito, two user pools | Outside services | Members on managed login (Plus); staff on passkeys | FR-002, FR-004, NFR-023, INF-01 | D15, DQ-14 |
| Email | SES | Outside services | Invites and notices; sandbox until a domain exists | FR-001, FR-039, INF-09 | D23 |
| Secrets and keys | Secrets Manager, KMS | Managed | Secrets and encryption keys | INF-13, NFR-018 | CLAUDE.md rule 9 |
| Logs and alarms | CloudWatch | Managed | Operational logs without club content; security alarms | NFR-014, NFR-034, INF-14 | SR-059 |
| Backups | AWS Backup | Managed | 35-day retention | NFR-006, NFR-021, SR-089 | D21 |
| Audit copy | S3 Object Lock, audit account | Audit account | Locked 7-year copy, per-club chains, deletion ledger | NFR-005, INF-06, SR-089, SR-090 | D18 |

## Deployment profiles

| Aspect | Production | Demo | Showcase | Local |
| --- | --- | --- | --- | --- |
| What it is | The full design, documented and checked in CI | The same infrastructure code with demo settings | A static page and a recorded walkthrough | The laptop: the app and PostgreSQL in Docker |
| When it runs | Not run | Created before a demonstration, destroyed after | Always on | While developing |
| Where | Production account plus the audit account | Test account (D18) plus the audit account | Static hosting only; no app, API or database | No cloud account; development user pool |
| Sizes and counts | Two tasks per service, two zones for tasks | One small task per service | None | One process |
| Data | Real clubs after launch only | Seeded fake clubs: Northgate and Harbourside | No club data | Seeded fake clubs |
| Retention | Backups 35 days; audit copy 7 years, compliance mode | Removed on teardown; audit copy governance mode, 1 day (R-18) | None | None |
| Chatbot | Built in slice 4 (D28) | As production once built | Shown in the video only | As production once built |
| **Security controls** | **Identical (SR-095)** | **Identical** | **Nothing to sign in to** | **Identical; the test sign-in service is allowed only here and in tests** |
| Who deploys | The founder, at a real launch only | The founder, deciding each run | The founder | The founder |
| Cost (estimate) | About £165 to £230 a month | £2 to £5 a month idle, £6 to £8 a day while up | Pence | None |

A profile may change only sizes, counts, retention, removal on teardown, allow-list values, budgets and tags (ADR-001). The code reads the profile only in `app/src/environment-guards.ts`, enforced by `app/tests/unit/environment-parity.test.ts` (SR-095).

## Diagram pages

| File and page | Shows |
| --- | --- |
| HLD 1. System context | Four roles, the platform, partner feed, Cognito, SES, the club's broker (not connected) and the AI zone as its own boundary. |
| HLD 2. Runtime tiers | Internet, edge, the three tiers, the AI zone inside the private tier, Bedrock outside it, outside services and the audit account. The chat service has no line to the database. |
| HLD 3. Club data separation | Seven layers, each enforcing the club wall on its own; rule extracts are read at layer 3, and layer 5 is the chat service. Proven by the isolation suite (SCRUM-14). |
| HLD 4. AWS accounts and deployment | GitHub and CI, the founder as the only deployer, production (designed, not run), demo and the audit account; showcase and local outside AWS. |
| HLD 5. Deployment profiles | The table above, with the security row highlighted. |
| Data flows, level 0 | One process, every outside entity, data class on each flow; the model behind its own boundary. |
| Data flows, level 1 | Processes P1 to P5 and stores D1 to D7. P5 sits in the AI zone. |
| Data flows DF-1 to DF-3 | Carried over from v1.2.1 with new headers: sign-in and the denied request; trades and the audit chain; votes and the scheduled close. |
| Data flows DF-5 | The AI assistant in nine steps (step 4 in two parts), denied paths, detection, and the OWASP Top 10 for LLM applications mapping. |
| Journeys J1 to J3 | Carried over from v1.2.1 with new headers. |
| Journey J5 | Sam asks the assistant; four failure paths (another club, advice, limit reached, switched off). |

## Gaps and open items

| Item | What is missing | Recommendation | Who decides |
| --- | --- | --- | --- |
| G-1. Chat service database access | **Decided by the founder, 19 Dec 2026.** The first ADR-009 gave the chat service a database role, against SR-038 and SR-079. | The API retrieves the extracts in the member's own request and passes them on; the chat service holds no database credentials. ADR-009 revised in PR #16; diagrams updated. | Done |
| G-2. Who creates embeddings | **Decided by the founder, 21 Dec 2026 (DQ-21).** | The chat service turns questions and rule text into numbers and hands them back; the API searches and the upload job saves, under row rules. | Done |
| G-3. Per-club kill switch | **Decided by the founder, 21 Dec 2026 (DQ-20, DQ-25).** | Admin-only settings per club and for everyone, checked by the API; scale to zero as the backstop; automatic switch-off on a club mismatch (SR-100, SR-109). | Done |
| G-4. API to chat service trust | **Decided by the founder, 21 Dec 2026 (DQ-18).** | Network rule; no club or user ID sent; no signed token until a write action is planned (SR-097). | Done |
| G-5. DQ-13 change | **Decided by the founder, 21 Dec 2026 (DQ-19).** | One endpoint, one zone until 25 clubs, on the conditions in SR-099. | Done |
| C-57. Model and region | Not decided (ADR-011, proposed). | eu-west-2 without cross-region inference if the chosen model is there; otherwise an EU inference profile recorded in the privacy notice. | Founder, before slice 4 |
| DF-4, DF-6, J4, J6 | Files and search, staff access, read minutes, staff access journey. | Draw before slice 3. | Architect |
| Q20 | PostgreSQL version with pgvector. | Newest version RDS supports with pgvector, before the first migration. | Architect, then founder |
