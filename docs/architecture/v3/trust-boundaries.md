# Quorum Club boundary crossings v1.0, 19 Dec 2026

*Fictional company for training purposes. Fake data only.*

Part of HLD v3.0 (SCRUM-110). Each row is one place where data crosses a trust boundary on the HLD runtime page or the data flows. The test column names the evidence that will prove the control. **No control here is marked met:** every status is "designed" until its test or configuration check exists and passes.

Boundaries: internet; edge; public tier; private tier; AI zone; isolated tier; outside providers; audit account; and each club (the club wall).

| Ref | From | To | What crosses (class) | Control | Test or check that proves it | Status |
| --- | --- | --- | --- | --- | --- | --- |
| BX-01 | Member's browser | Website (edge) | Requests and pages (club-private, personal) | HTTPS only, WAF rate limits, secure session cookie (SR-094) | Edge configuration check; WAF rule test | Designed |
| BX-02 | Website | Cognito | Sign-in (personal) | Managed login; the app never receives a password (DQ-14); MFA for Treasurers (SR-087) | Pool configuration check; MFA test in CI | Designed |
| BX-03 | Website and API | Database | Club rows (club-private) | Club from the membership lookup; `SET LOCAL`; forced row rules; app role cannot bypass (SR-001, SR-075, SR-088) | Isolation suite, first test as the app role; Northgate versus Harbourside cases | Designed (the suite today checks only the database connection) |
| BX-04 | Any session | Another club's data | Nothing should cross | 404 identical to a missing record; security event; alert within 5 minutes (NFR-034) | Isolation suite denied-path cases; alarm test | Designed |
| BX-05 | Website and API | S3 club files | One file (club-private) | Per-club prefix; signed link for one object, short-lived (SR-032) | Isolation test: a Northgate link for a Harbourside key is refused | Designed |
| BX-06 | Staff browser | Admin portal (edge) | Management data (staff-only) | Own host and distribution, WAF IP allow-list from slice 3 (DQ-15); passkeys (NFR-023) | WAF test from an address outside the list; pool check | Designed |
| BX-07 | Admin portal | Database | Club content only with a grant (club-private) | Grant for one club, one user, one reason, time-limited, logged, shown to the club (SR-019, SR-020) | Isolation test: staff read without a grant is refused | Designed |
| BX-08 | Partner | API Gateway and price intake | Prices (shared) | Per-partner key, rate limits, inbound only; no club data returned (SR-049, SR-051) | Contract test: no club data in any response or error | Designed |
| BX-09 | Website and API | Chat service (AI zone) | Question, at most 5 rule extracts, club ID, user ID (club-private) | Club decided by the API only; limits checked first (FR-029). Service-to-service control not yet written (G-4) | To define in SCRUM-109 | **Gap G-4** |
| BX-10 | Website and API | Database | Rule extracts (club-private) | Read in the member's own request transaction under forced row rules, club set by `SET LOCAL` (SR-079). The chat service has no credentials or route to the database (SR-038, ADR-009) | Isolation test: Harbourside rules seeded to match a Northgate question are never returned (SR-079); security group and task role check for the chat service (SR-038) | Designed |
| BX-11 | Chat service | Bedrock (through the endpoint) | Question and at most 5 extracts; answer (club-private) | Endpoint policy limited to the chat role and chosen models (ADR-012); Guardrails on both sides (D27); prompt minimisation (SR-081); no training on club data (NFR-007); invocation logging off (SR-084) | Endpoint policy check; evaluation suite (SR-081); configuration rule for SR-084 | Designed |
| BX-12 | Chat service | Member's browser (through the API) | Answer and the rule used (club-private) | Answer escaped and never run (LLM05); counts only logged (SR-047) | Output-encoding test with an answer that contains markup | Designed |
| BX-13 | Private tier | Internet (NAT) | Cognito key fetch, SES calls (personal for email) | HTTPS-only egress by security group (DQ-13) | Security group check | Designed |
| BX-14 | Jobs and consumers | Database | Club rows (club-private) | Club from the object acted on; no bypass role; internal tasks only (SR-082) | Job test run late and twice: one result, right club | Designed |
| BX-15 | Database | Audit account | Audit entries (audit: IDs and hashes) | Per-club chain (SR-090); Object Lock; separate account | Nightly chain check; demo smoke test that the copy arrives | Designed |
| BX-16 | Consumers | SES | Notices (personal) | Each email built from one club's data only (FR-039, open) | To define with the notification work | Open |
| BX-17 | CI | Demo account | Infrastructure templates | Only the founder deploys, per run (ADR-001); same templates as production (SR-095) | Environment parity test; template check on every profile | Designed |
