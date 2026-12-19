# Quorum Club high-level design (HLD) v2.4.1, 19 Dec 2026

> **Superseded by HLD v3.0** (19 Dec 2026, SCRUM-110): see [`v3/hld.md`](v3/hld.md). This file and `quorum-club-hld.drawio` are kept for history.

Quorum Club is a hypothetical company made up for Project Build Room. Its clubs, customers and data are fictional.

Diagram file: `quorum-club-hld.drawio` (four pages; open in draw.io or diagrams.net).
Sources: `docs/requirements/requirements.md` v0.10, decisions D1 to D24 and DQ-12 to DQ-17, `docs/security-review.md` (rounds 2 and 3), `docs/architecture/architecture-review.md` (rounds 3 and 4), Confluence Decisions log. Jira: SCRUM-15.

Related diagrams: `user-journeys.drawio` (J1) and `data-flows.drawio` (level 0, DF-1, DF-2, DF-3).

## What changed in v2.4.1

Presentation only (SCRUM-108): one restrained palette (light grey steps, white stores, dark slate outlines, dark slate for where the club is decided), red dashed outlines only for trust boundaries, failure paths as white boxes with a heavier outline, and plain-text labels with no arrow or other symbols. No shape moved; no content, ID or decision changed. Page 3's "tenant wall" is now the "club wall", to use one term throughout.

## What changed in v2.4

Applies architecture review round 4 (D21 to D24, founder, 17 Dec 2026) and security review round 3 (SR-087 to SR-094, DQ-16 and DQ-17):
- **Page 2:**
  - The database refuses a vote cast after its deadline, in the same statement (`now() < deadline`, SR-092, C-62). The close job only records the result.
  - The audit hash chain is per club (SR-090, C-66).
  - The audit account holds a nightly record of each club's latest chain hash and the deletion ledger, which is applied on every restore (SR-089).
  - Treasurer actions need MFA enrolled (DQ-16, SR-087).
  - The admin portal has its own CloudFront address and WAF (D23), and staff register two passkeys each (D22).
  - The chatbot's "question not stored" moved into its box.
- **Page 4:**
  - Two CloudFront distributions on AWS default addresses, no custom domain (D23). The Cognito prefix domain and the SES sandbox send to verified fake addresses only.
  - Backups and point-in-time recovery are kept 35 days (D21). Every restore applies the deletion ledger first (SR-089).
  - Price intake runs as a function (C-68).
  - New box: staff access recovery by a named cloud administrator with a hardware key, alerted by phone (D22, SR-091).
  - The cost note is re-costed against the £15 placeholder price (D24, NFR-017).
- **Pages 1 and 3:** header only.
- **Layout:** the API-to-event-counters and ECS-to-RDS lines no longer cross boxes.

## What changed in v2.3

Applies security review round 2 (DQ-12 to DQ-15, accepted 14 Dec 2026):
- **Page 1:** Members sign in on Cognito's own pages (managed login, Plus tier), so the app never handles passwords (DQ-14, replaces D19).
- **Page 2:** The token carries identity only; the API looks up the caller's membership on every request (DQ-12). The admin portal has an IP allow-list (DQ-15). The scheduler starts an internal close-vote job, never a public route (SR-082). The prompt holds at most 5 rule extracts (SR-081).
- **Page 3:** Layer 1 now shows an identity-only token, and layer 2 the membership lookup.
- **Page 4:** One NAT gateway with HTTPS-only egress, plus the S3 gateway endpoint, replaces the VPC endpoints (DQ-13, reverses part of D18). The WAF has an admin-host IP allow-list. Production cost estimate £130 to £170 a month, within the new £170 share.

## What changed in v2.2

Applies architecture review round 3 (decisions D15 to D20, accepted 14 Dec 2026):
- **Page 1:** Cognito shown with two user pools (D15). Q8 is answered (£250 a month).
- **Page 2:** Chatbot retrieval moves into the API and reads rule extracts from the database under the row rules (D17), not from the file store. A managed scheduler closes votes once (C-49). Event counters start in slice 2 (C-52). The admin portal is its own service (D18). The file store adds malware scanning.
- **Page 3:** Layer 5 (chatbot retrieval) is now protected by the database row rules. References corrected (NFR-015, NFR-033, FR-039).
- **Page 4:** No NAT gateway, with VPC endpoints instead (D18). One shared load balancer routing by host name. Single-zone database until 25 clubs, with pgvector. Bedrock is called by the API with no knowledge-base store (D17). EventBridge Scheduler is added. Local development plus one test account created when needed (D18). Production cost estimate of £100 to £140 a month.

## What changed in v2.1

- Identity is decided: Amazon Cognito (Decisions log, 14 Dec 2026). Pages 1, 2 and 4 now name it.
- The old `architecture.drawio` attachment was removed from the Company story page.

## What changed since v1 (`architecture.drawio`, 10 Nov)

- Chatbot is read-only at launch; Treasurer vote opening is a later feature (security decision, 6 Dec 2026).
- Trust boundaries, a legend, version, assumptions and open questions on every page.
- Added the separate audit account, event counters, identity and email services, and the partner price API as its own entry point.
- New pages for club data separation and the AWS deployment.

## Pages

| Page | Shows | Read it for |
| --- | --- | --- |
| 1. System context | The four roles, the platform, and outside systems (identity, email, partner price feed, Bedrock). The club's broker is drawn as deliberately not connected. | What is inside and outside the product. |
| 2. High-level design | Edge, application and data tiers inside the AWS production account; outside services; the separate audit account. Key controls are written on each component. | How the parts fit and where the controls sit. |
| 3. Club data separation | A Northgate request passing through six layers (sign-in, API, database row rules, file store, chatbot retrieval, staff access), each enforcing the wall on its own, proven by SCRUM-14. | The one failure that would end the company, and how it is prevented. |
| 4. AWS deployment | Proposed managed services in eu-west-2 (CloudFront and WAF, ALB, ECS Fargate, API Gateway, RDS PostgreSQL with row-level security, S3, Cognito, Bedrock, SES, Secrets Manager, CloudWatch, AWS Backup), the separate audit account (S3 Object Lock, CloudTrail) and dev/test accounts. | Where each component runs. |

## Assumptions

- AWS service names on page 4 implement decisions D6, D15, D17 and D18.
- Bedrock model availability in London still needs checking (C-57).
- Prices are shared reference data, not club data.
- Cost figures are list-price estimates; check them in the AWS Pricing Calculator.

## Open questions and decisions needed

| Item | Recommendation | Who decides |
| --- | --- | --- |
| Bedrock model and region (C-57) | Prefer a model hosted in London; otherwise an EU inference profile recorded in the privacy notice | Founder, at slice 4 |
| Custom domain, certificates and SES production access | AWS defaults until a real launch is in view (D23); decide with Q7 | Founder |
| PostgreSQL major version with pgvector (Q20) | Pick the newest version RDS supports with pgvector, before the first migration (SCRUM-10) | Architect, then founder |
| Q7 regulated-activity advice | Get qualified advice before any real launch | Founder |
| Q19 one-off pre-launch budget | Set before slice 4 | Founder |
