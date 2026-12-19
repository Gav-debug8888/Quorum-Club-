# Quorum Club architecture review

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill.* Each round continues the challenge numbering. Round 5 is first, then round 4; round 3 follows unchanged. Rounds 1 and 2 (C-01 to C-43) are recorded in the requirements change log and the Confluence Decisions log.

---

# Round 5 (design for production, varied stack, AI chatbot), 19 Dec 2026

**Status: accepted by the founder on 19 Dec 2026 (D25 to D31; D29 to D31 added after the v3.0 plan).** C-57 (model and region) stays open, proposed in ADR-011.

**Reviewed:** the founder's rule "design for production, deploy on demand", the request for one justified platform per kind of workload, and the request to show the AI chatbot fully in the design; against HLD v2.4 (PR #10), requirements v0.11 (PR #12) and security round 4 (PR #11).

## R5.1 Challenges

| ID | Affects | Challenge | Severity | Proposed change | Who decides |
| --- | --- | --- | --- | --- | --- |
| C-73 | Every diagram, NFR-017, NFR-036, INF-16 | **The design did not say which parts are production and which are a demo,** so a reader could not tell what is running, and a demo could drift into a separate, weaker design. | Medium | One production design; profiles differ only by configuration; security identical in every profile (ADR-001). | Founder: **accepted as D25** |
| C-74 | INF-07, INF-09, FR-036, SR-083 | **Asynchronous work has no home.** Scan, extraction, embeddings, email and held prices would run inside requests or in ad hoc background code, with no retry record. | Medium | SQS queues with dead-letter queues, messages carrying IDs only, consumers taking the club from the object (ADR-004). Under £1 a month. | Founder: **accepted as D26** |
| C-75 | INF-11, FR-028, NFR-016 | **The chatbot design names no guardrail service,** so prompt attacks and investment-advice answers rely on the prompt and our own code alone. | Medium | Bedrock Guardrails on the prompt and the answer, plus read-only tools through the user's own session, output escaped and never run, no prompt or answer text stored (ADR-008). | Founder: **accepted as D27** |

| C-76 | INF-11, NFR-035, SR-038 | **The chatbot ran inside the API task,** so every API route held permission to call Bedrock and the AI zone was not a real boundary. | Medium | A separate internal chat service with its own role, no public route, scaled to zero as the kill switch (ADR-009). About £8 to £16 a month. | Founder: **accepted as D29** |
| C-77 | FR-015 to FR-017 | **A live-update service was asked for** in the v3.0 brief, but no requirement needs one, and a push path is a new way to reach the wrong club. | Low | Not adopted; pages refresh (ADR-010). | Founder: **accepted as D30** |
| C-78 | DQ-13, NFR-007, INF-11 | **Model calls left through the NAT gateway,** and the database shared subnets with a route out. | Medium | Three tiers with the database isolated; one Bedrock runtime interface endpoint for the chat service only (ADR-012). About £6 to £14 a month. Security to confirm the DQ-13 change. | Founder: **accepted as D31** |

**Checked and kept:** ECS Fargate for long-running services, with EKS rejected (ADR-002); one Lambda function for price intake (ADR-003); EventBridge Scheduler (ADR-006); PostgreSQL with forced row-level security (ADR-007). No stream: no requirement needs one (ADR-005).

## R5.2 Decisions

| ID | Decision | Answer | Status | From |
| --- | --- | --- | --- | --- |
| D25 | Design for production, deploy on demand | One production design; four profiles differing only by configuration; security identical; only the founder deploys or tears down | Accepted 19 Dec 2026 | C-73, ADR-001 |
| D26 | Asynchronous work | Amazon SQS with dead-letter queues | Accepted 19 Dec 2026 | C-74, ADR-004 |
| D27 | Chatbot guardrails | Bedrock Guardrails on prompts and answers | Accepted 19 Dec 2026 | C-75, ADR-008 |
| D28 | When the chatbot is built | Designed now, built in slice 4 | Accepted 19 Dec 2026 | ADR-008 |
| D29 | Chat orchestration | A separate internal chat service; only it may call Bedrock. Revised 19 Dec 2026: the API retrieves the rule extracts, so the chat service holds no database credentials (SR-038, SR-079) | Accepted 19 Dec 2026; revised the same day | C-76, ADR-009 |
| D30 | Live updates | Not adopted; pages refresh | Accepted 19 Dec 2026 | C-77, ADR-010 |
| D31 | Network tiers and model traffic | Public, private and isolated tiers; one Bedrock runtime endpoint; otherwise DQ-13 unchanged | Accepted 19 Dec 2026; security to confirm | C-78, ADR-012 |

## R5.3 Hand-offs

- **To security (SCRUM-109):** threat model the AI path first (OWASP LLM Top 10, MITRE ATLAS), the new queues, and the trust boundary crossings; new requirements start at SR-097.
- **To the product owner:** INF-07, INF-09 and INF-11 can name the queue and guardrail needs in the next requirements version.
- **Next for the architect (SCRUM-101):** HLD v3.0 with the profiles table, service register, the AI zone, DF-5 and J5, after PR #10 is merged; planned with the founder first.

---

# Round 4 (requirements v0.9), 17 Dec 2026

**Status: proposed. Nothing here is decided until the founder confirms it.**

**Reviewed:** `docs/requirements/requirements.md` v0.9 in full (personas, release one scope, FR-001 to FR-053, NFR-001 to NFR-039 with their tests, INF-01 to INF-21, goals, assumptions, Q1 to Q19, D1 to D20, DQ-01 to DQ-15), against HLD v2.3 (`hld.md`, `quorum-club-hld.drawio`), journey J1 and data flow DF-1, `docs/security-review.md` v0.3, the slice 1 brief (`docs/briefs/slice-1-brief.md`) and what pull request #5 (SCRUM-37) builds. Method: the generic TOGAF enterprise architect skill with the Quorum Club layer.

**What changed since round 3:** security round 2 (DQ-12 to DQ-15) moved the club decision to a membership lookup on every request, put members on Cognito managed login (Plus tier), brought back one NAT gateway and added an admin IP allow-list. v0.9 gave every NFR a test. The first code exists: a Fastify and TypeScript skeleton with a CI pipeline (pull request #5, not yet merged).

## R4.1 Summary

v0.9 is consistent and traceable: every FR and NFR has a backlog item, every NFR has a target and a test, and nothing breaks a principle. **No High items.** The design can go ahead with slice 1.

The findings fall into four groups:
- **Wording that lags DQ-12 and DQ-14** (C-59, C-60): two requirements still describe the old design.
- **Rules the design relies on but nobody has written down** (C-61, C-62, C-64, C-66, C-67): MFA when a role changes, where a vote deadline is enforced, backup retention, audit chain shape, staff lock-out.
- **Slice 1 build risks** (C-63, C-65): the isolation suite connects as a database superuser, and the local database image has no pgvector and no pinned major version.
- **Cost and operations** (C-68 to C-72): production has almost no headroom under £170, a domain name is undecided, and several launch steps only the founder can do are not on any list.

## R4.2 Cost check

Round 3's estimate for production was £100 to £170 a month; HLD v2.3 puts it at £130 to £170 after the NAT gateway returned (DQ-13). **The top of that range is the whole £170 share.** List-price estimates, not quotes:

| Added after HLD v2.3 or not yet costed | Estimate a month | Slice |
| --- | --- | --- |
| Admin portal as its own always-on ECS task (D18) | £8 to £12 | S3 |
| Partner price service, if it is another always-on ECS task (INF-10) | £8 to £12 (about £1 as a function) | S4 |
| API Gateway for the partner API and a second WAF rule set | £5 to £10 | S4 |
| Cognito Plus on the members pool, scaling per active user (DQ-14, R-14) | £20 to £25 at 1,500 users; roughly £200 to £250 at NFR-003's 10× | S1 onwards |

So by slice 4 production is likely **£150 to £200**. Per club (15 members each) the whole platform costs about **£2.50 a month at 100 clubs** and about **£0.55 at 1,000 clubs**: Cognito Plus is about 25p per club and grows with paying clubs, so the real exposure is fixed cost while there are few clubs. This is C-68.

## R4.3 Challenges

Severity: **High** changes the design or breaks a promise; **Medium** needs a decision or a new requirement; **Low** note it and revisit.

| ID | Affects | Challenge | Severity | Proposed change | Who decides |
| --- | --- | --- | --- | --- | --- |
| C-59 | FR-003, FR-051, DQ-12, Q1 | **FR-003 says every user belongs to exactly one club**, but FR-051 lets a member leave (then they belong to none) and DQ-12 talks of "one active membership". The membership function SCRUM-32 builds needs the precise rule. | Medium | Reword FR-003: "A person has at most one active membership (club and role) at a time. After leaving or removal they have none; past memberships are kept. A club always has at least one Treasurer." **Recommendation: accept.** | Product owner |
| C-60 | FR-004, DQ-14, INF-01 | **FR-004 "Password reset by email"** reads as an app feature, but under DQ-14 the app never handles passwords; Cognito's managed login does the reset. Staff have no passwords at all. | Low | Reword FR-004: "Members reset their password on the identity service's own pages; the app has no password screens. Staff recover access as set out in C-67." **Recommendation: accept.** | Product owner |
| C-61 | FR-002, FR-005, FR-050, SR-010 to SR-015 | **MFA is required for Treasurers, but the role lives in the database and MFA lives in Cognito.** When a Member becomes Treasurer (FR-005 hand-over, FR-050 first Treasurer), nothing says they must enrol MFA before acting, or how the API knows they used it. | Medium | Rule: Treasurer actions require a session whose sign-in used MFA (checked from the verified token's authentication method on every Treasurer call). A new Treasurer is sent to enrol before any Treasurer action works; the hand-over completes only once they have. Add to FR-002 and FR-005. **Recommendation: accept**; security to confirm the check. | Product owner; security to confirm |
| C-62 | FR-015, FR-016, INF-08, NFR-013 | **The vote deadline must not depend on the close job running on time.** A scheduled task can start a minute or more late. If casting a vote only checks "is the vote still open", a vote cast after the deadline but before the job runs would count. | Medium | Casting or changing a vote checks the deadline itself in the database (`now() < deadline`), whatever the close job has done. The close job only records the result. Add to FR-016 and the DF-3 data flow. **Recommendation: accept.** | Architect; product owner to reword FR-016 |
| C-63 | Slice 1 brief, SCRUM-10, SCRUM-14, NFR-019, pull request #5 | **The isolation suite connects as the database superuser.** In pull request #5, `DATABASE_URL` uses `POSTGRES_USER`, which the PostgreSQL image creates as a superuser. Superusers ignore row-level security even when it is forced, so Northgate versus Harbourside tests run that way would not test the row rules at all. | Medium | From SCRUM-10, the suite connects as the app role, and its first test asserts that role is not a superuser, has no BYPASSRLS and owns no tables; a separate migration role creates the schema. Add this to the SCRUM-10 and SCRUM-14 compliance checklist. **Recommendation: accept.** | Architect; security to confirm |
| C-64 | NFR-006, NFR-008, NFR-021, NFR-037, FR-041, FR-042 | **Backup retention is not set, so deletion never really finishes.** Daily backups and point-in-time recovery keep deleted club content and erased personal details for as long as the backups live. NFR-008 promises deletion within 90 days of close. | Medium | Set backup retention to 35 days (the managed database's maximum for point-in-time recovery) and daily snapshots no longer than that, so deleted data leaves every backup within 90 days of close. Restores into the recovery environment re-apply deletions made since the backup. Add to NFR-006 and NFR-008, and to the privacy notice. **Founder accepted, 17 Dec 2026**, subject to Q7 advice. Trade-off accepted: nothing older than 35 days can be restored. | Founder; product owner; security |
| C-65 | D16, D17, INF-04, INF-11, pull request #5 | **The PostgreSQL major version is not decided, and the local image has no pgvector.** Pull request #5 uses `postgres:16-alpine`. D17 needs pgvector in the same database. If local, CI and RDS differ in version or extensions, migrations and row-rule tests can pass locally and fail in AWS. | Low | Decide one major version for local, CI and RDS (recommend 16, which RDS supports with pgvector) and use an image that includes pgvector locally from the first migration. **Recommendation: accept.** | Founder |
| C-66 | NFR-024, SR-023 to SR-025, B-026 | **The audit hash chain's shape is not decided.** One chain for the whole platform makes every audit write wait for the last one (all clubs contend) and ties clubs' records together. | Low | One chain per club, plus a daily platform-level hash of each club's latest link copied to the audit account. **Recommendation: accept.** | Architect; security to confirm |
| C-67 | NFR-023, NFR-031, DQ-02, DQ-15, INF-01 | **The founder can be locked out of the admin portal.** Staff sign in with passkeys only, the admin host has an IP allow-list from slice 3, and one person holds every staff role. A lost passkey or a changed home IP address leaves no staff access, and there is no written recovery path. | Medium | At least two registered passkeys per staff account (one kept offline); a written recovery runbook using the AWS console (behind its own hardware-key MFA) to update the allow-list or reset a staff user; each recovery use alerts and is logged. Add to NFR-028 and NFR-035. **Founder accepted, 17 Dec 2026.** No VPN or access service at launch: AWS Client VPN (about £55 to £80 a month) and Verified Access (about £150) do not fit the budget, a self-run VPN server adds the most exposed component, and a third-party access service is a new data path needing a security review. None removes lock-out. **Re-review trigger:** more than 3 staff, or external auditors more than once a quarter. | Founder; security |
| C-68 | NFR-017, NFR-003, R-14, INF-01, INF-10, Business model page | **Production has almost no headroom, and the ceiling is not tied to revenue.** See R4.2: about £150 to £200 by slice 4 against £170. Per-user Cognito cost scales with paying clubs, so it is not the danger; fixed cost at low club numbers is. The Business model page has no price, so nothing checks cost against revenue. | Medium | (1) Keep the £250 ceiling as the year-one limit funded before revenue. (2) Add unit-cost targets to NFR-017 against the placeholder starter price of **£15 per club a month** (founder, 17 Dec 2026): running costs covered by subscriptions from about 20 paying clubs, and running cost per club under 10% of the starter price (£1.50) by 200 clubs; check both at the 25-club review and each quarter after. (3) Keep Cognito Plus (DQ-14). (4) Partner price service as a function; re-cost before the first deploy (B-077) and at the end of each slice. **Founder accepted all of it, 17 Dec 2026 (D24, NFR-017 in v0.10).** | Founder; architect |
| C-69 | INF-03, INF-09, INF-21, FR-039, DQ-15 | **No domain name is decided.** The website, the admin host (allow-listed by host name), Cognito managed login and SES's authenticated sender would all use one. | Medium | **Founder decided, 17 Dec 2026: AWS default addresses, no custom domain for now.** CloudFront's default address for the website and a path or second distribution for the admin portal, Cognito's prefix sign-in domain, SES in its sandbox sending only to verified addresses (fake users only). Revisit before any real launch (Q7); a domain then needs certificates, DNS, SES production access and a "fictional" label. Correction: the development user pool does not need a domain, so this did not block SCRUM-7. | Founder |
| C-70 | Release one, NFR-028, NFR-035, B-072 | **Several launch steps only the founder can do are on no list:** SES production access and DNS records, Bedrock model access, AWS service quotas, branch protection and secret scanning on GitHub, and the domain. | Low | A founder launch checklist in the roadmap, with each step's slice. **Recommendation: accept.** | Architect |
| C-71 | NFR-034, NFR-028, PER-04 | **Alerts "reach the incident owner within 5 minutes", but no channel or hours are set.** With one person, an out-of-hours cross-club alert could wait until morning. | Low | Name the channel (email plus phone notification) and say which alerts page out of hours (cross-club denial, audit chain break, break-glass use). **Founder accepted, 17 Dec 2026 (NFR-034 in v0.10).** | Founder |
| C-72 | Diagrams, roadmap, slice 2 | **Slice 2 has no journeys or data flows yet, and there is no roadmap file.** The isolation tests for trades and votes are built from DF-2 and DF-3. | Low | Draw J2, J3, DF-2 (including C-66) and DF-3 (including C-62) before the slice 2 brief, and write `docs/architecture/roadmap.md` with the founder checklist (C-70). | Architect |

**Checked and fine:**
- The release one scope, out-of-scope list and P2 (record, never hold) agree everywhere.
- DQ-12's membership lookup fits one application with a shared database; one indexed lookup per request is negligible at NFR-003's 10× scale.
- One NAT gateway in one zone matches the single-zone database (C-55): an outage of that zone stops both, within NFR-001's 99.0%.
- Every NFR test can run in local development, CI or the test account created when needed, except the load test (NFR-003), which needs the test account for a day: about £5.
- Pull request #5 follows D16 (TypeScript, Fastify, Vitest, PostgreSQL in Docker) and keeps secrets out of the repository.

## R4.4 Decisions needed

My recommendation is listed first in each row.

| # | Decision | Recommendation | Alternative |
| --- | --- | --- | --- |
| 1 | Backup retention (C-64) | **Accepted 17 Dec 2026:** 35 days for point-in-time recovery and snapshots; restores re-apply later deletions | Longer retention treated as "beyond use" (needs Q7 legal advice) |
| 2 | Staff lock-out recovery (C-67) | **Accepted 17 Dec 2026:** two passkeys per staff account (one offline) and a written console recovery runbook; no VPN at launch; re-review at more than 3 staff or quarterly external auditors | VPN or access service (cost and a new path); drop the admin IP allow-list (weakens DQ-15) |
| 3 | Cost headroom (C-68) | **Placeholder starter price £15 per club a month (founder, 17 Dec 2026).** Keep £250 as the pre-revenue ceiling and Cognito Plus; add the break-even (about 20 clubs) and 10% per-club (by 200 clubs) targets; partner service as a function; re-cost per slice | Raise the production share now, or move members to Cognito Essentials (reverses part of DQ-14) |
| 4 | Domain (C-69) | **Decided 17 Dec 2026:** AWS default addresses for now; revisit before any real launch | Buy a domain (about £10 a year) |
| 5 | PostgreSQL version (C-65) | PostgreSQL 16 with pgvector everywhere | 17, if RDS in London supports it with pgvector when slice 1 deploys |

C-59 to C-62, C-63, C-66 and C-70 to C-72 need no founder decision beyond accepting the round: the product owner and architect apply them.

## R4.5 Proposed requirement changes (for the product owner's v0.10)

- **FR-003:** at most one active membership, none after leaving (C-59).
- **FR-004:** reset on the identity service's own pages; no app password screens (C-60).
- **FR-002 and FR-005:** Treasurer actions need an MFA sign-in; a new Treasurer enrols before acting (C-61).
- **FR-016:** the deadline is checked when a vote is cast, not only by the close job (C-62).
- **NFR-006 and NFR-008:** backup retention and deletion in restores (C-64).
- **NFR-017:** keep £250 as the year-one pre-revenue ceiling; add break-even at about 20 clubs and cost per club under 10% of the £15 starter price by 200 clubs, checked at the 25-club review and quarterly; re-cost per slice (C-68).
- **NFR-028, NFR-034 and NFR-035:** staff recovery runbook, alert channel and out-of-hours alerts (C-67, C-71).
- **Slice 1 brief:** add C-63 and C-65 to the compliance checklist for SCRUM-10, SCRUM-14 and SCRUM-34.

## R4.6 Hand-off to security

Please confirm C-61 (how the API checks that a Treasurer signed in with MFA), C-63 (app-role checks in the isolation suite), C-64 (backup retention and erasure), C-66 (per-club audit chains) and C-67 (staff recovery path).

## R4.7 Diagram changes and what to draw next

- **HLD v2.4** after the decisions: page 2 shows the deadline check in the vote path (C-62) and per-club audit chains (C-66); page 4 shows the domain hosts (C-69), backup retention (C-64) and the partner service as a function (C-68).
- **Before the slice 2 brief:** J2 record a trade, J3 propose and vote, DF-2 trades and audit, DF-3 votes and the scheduled close, and `docs/architecture/roadmap.md`.

## R4.8 Assumptions and open items

- Cost figures are list-price estimates; check them in the AWS Pricing Calculator.
- Still open from earlier rounds: C-57 (model and region, before slice 4), Q7 (legal advice), Q19 (pre-launch budget), R-12 to R-14 (not yet accepted).
- Pull request #5 is reviewed as it stood on 17 Dec 2026, before merge.

**Next role:** the founder decides the five items in R4.4, then **secure design** confirms the items in R4.6, then the product owner makes requirements v0.10.

---


# Round 3 (requirements v0.6), 14 Dec 2026

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill on 14 Dec 2026.* **Status: accepted. On 14 Dec 2026 the founder accepted all five decisions in section 4 as recommended; they are recorded as D15 to D20 in requirements v0.7 and the Confluence Decisions log.**

**Reviewed:** `docs/requirements/requirements.md` v0.6, against HLD v2.1 (`quorum-club-hld.drawio`, `hld.md`), `docs/security-review.md` v0.2, principles P1 to P10, and the £250 a month cost ceiling (Q8).

**Earlier rounds:** C-01 to C-31 (round 1) and C-32 to C-43 (round 2) were settled by decisions D1 to D14 and are recorded in the requirements change log and the Confluence Decisions log. This round starts at C-44.

## R3.1 Summary

v0.6 is a clear improvement. The personas, release one scope and infrastructure needs trace well to the requirements, and nothing in it breaks a principle.

The main finding is that **the £250 ceiling and HLD v2.1 do not fit together as drawn.** Two parts of the design are priced well above the budget, and production is only affordable with three deliberate choices. Two High items need a decision before the slice 1 brief:
- the vector store behind the chatbot (C-44)
- the application stack (C-46)

Neither changes what the product does. Both change what Claude Code is told to build.

## R3.2 Cost check against the £250 ceiling

These are estimates from AWS list prices for eu-west-2 at year-one volume (100 clubs, 1,500 users), converted roughly to pounds. **They are not quotes.** Check them in the AWS Pricing Calculator before slice 1 infrastructure is built.

| Production component (HLD page 4) | Estimate a month | Note |
| --- | --- | --- |
| RDS PostgreSQL, small instance, single zone, with point-in-time recovery | £15 to £20 | Point-in-time recovery to within about 5 minutes is included, so NFR-021 costs nothing extra. Running in two zones roughly doubles the cost. |
| ECS Fargate, 2 small tasks running all the time | £15 to £25 | |
| Application Load Balancer | £15 to £20 | Fixed cost per load balancer, so one should serve both the website and the admin portal (C-48). |
| **NAT gateway** | **£30 to £40** | Hidden cost. Not on HLD page 4. Avoidable (C-45). |
| CloudFront and WAF (one rule set) | £10 to £15 | A second rule set for the partner API adds about £5 to £8. |
| Cognito | £0 to £25 | Free up to 10,000 monthly users on the Essentials tier. The breached-password check (SR-012) is a paid tier, about £20 to £25 at 1,500 users (C-50). |
| CloudWatch, Secrets Manager, KMS, AWS Backup, SES, API Gateway | £15 to £25 | Depends on how long logs are kept. Set log retention from day one. |
| **Production subtotal** | **£100 to £170** | Budget is £140. |
| **Bedrock Knowledge Base on its default vector store (OpenSearch Serverless)** | **about £150 to £300** | **Several times the £50 chatbot budget on its own** (C-44). |

## R3.3 Challenges

Severity: **High** changes the design or breaks a promise; **Medium** needs a decision or a new requirement; **Low** note it and revisit.

| ID | Affects | Challenge | Severity | Proposed change | Who decides |
| --- | --- | --- | --- | --- | --- |
| C-44 | INF-11, NFR-016, NFR-017, HLD pages 2 and 4 | **The chatbot's vector store costs more than its whole budget.** A Bedrock Knowledge Base on its default store (OpenSearch Serverless) has a minimum monthly charge far above £50. The HLD shows "Bedrock with a knowledge base" without naming the store. | High | Store the rule embeddings in the existing PostgreSQL database (the pgvector extension), in a club-owned table under the same row rules as everything else. The API runs retrieval with the user's session (NFR-022) and calls a Bedrock model directly. **Recommendation: accept.** It costs close to nothing extra, and it makes isolation stronger: the database row rules protect chatbot retrieval too, instead of relying on a separate metadata filter (SR-035 style). The alternative is a Bedrock Knowledge Base on a cheaper vector store, which has to be checked for availability in London and still filters by metadata only. | Founder, on architect's recommendation; security to confirm |
| C-45 | INF-02, INF-17, NFR-017, HLD page 4 | **A NAT gateway is the largest hidden cost** (about 25% of the production budget), and HLD page 4 doesn't show how the private tasks reach AWS services. | Medium | Reach AWS services through VPC endpoints (S3 gateway endpoint, which is free, plus interface endpoints only where needed), with no NAT gateway at launch. Outbound internet access is only needed for the breached-password check if it is done in the app (C-50). Add the network path to HLD page 4. **Recommendation: accept.** | Architect; security to confirm |
| C-46 | All build briefs, `CLAUDE.md` | **The application stack is undecided.** There is no language, web framework, migration tool, test tools or infrastructure-as-code tool. `CLAUDE.md` says "follow what's in the repository", but the repository has no code. Claude Code would have to guess, and slice 1 depends on a specific pattern: setting the club for each request's database session. | High | Decide before the slice 1 brief. **Recommendation:** TypeScript throughout: Node.js with Fastify for the API, server-rendered pages for the website and admin portal, PostgreSQL migrations with a forward-only tool, Vitest for unit tests, integration tests against a real PostgreSQL in Docker (row rules can't be tested with mocks), and AWS CDK in TypeScript for infrastructure. One language keeps a one-person team and one AI coding agent consistent. Record it as D16 and fill in the commands in `CLAUDE.md`. | Founder |
| C-47 | INF-16, NFR-036, NFR-017 | **Four AWS accounts don't fit £60 for development and test.** A full copy of production in each of a development and a test account (load balancer, database, NAT) would cost around £100 to £200 on its own. | Medium | Develop locally (Docker PostgreSQL and a development Cognito user pool, at no cost). Keep **one non-production account** for test, created when it's needed and shut down overnight and at weekends. Keep production and the audit account separate as required. Change NFR-036 from "separate development, test, production" to "local development, a non-production test account, production, and the audit archive". **Recommendation: accept.** | Founder; security to confirm |
| C-48 | INF-03, NFR-023, NFR-025 | **"A separate admin front end on its own entry point" doesn't say how separate.** A second load balancer adds about £15 to £20 a month, while sharing everything weakens NFR-023. | Medium | Run the admin portal as its own ECS service (its own container, IAM role and database role, and a staff-only Cognito user pool), behind the **same** load balancer and CloudFront distribution, on its own host name with its own WAF rules. **Recommendation: accept.** It keeps the separation that matters (identity, permissions and code path) without paying twice for the load balancer. | Architect; security to confirm |
| C-49 | INF-02, INF-08, FR-016 | **Several application copies plus scheduled vote closing could close a vote twice, or not at all.** FR-016 asks for "safe if the job runs late or twice", but INF-08 doesn't say what runs the job. | Medium | A single managed scheduler (Amazon EventBridge Scheduler, which handles UK time zones and clock changes) starts one close job per vote. The close is idempotent in the database: a conditional insert of the result row, so a second run does nothing. Add the scheduler to HLD page 2. **Recommendation: accept.** | Architect |
| C-50 | INF-01, SR-012, NFR-017 | **The breached-password check is either a paid Cognito tier or an outbound call from the app.** Neither is costed or drawn on the HLD. | Medium | Option A: the Cognito Plus tier (about £20 to £25 a month at 1,500 users, and it also adds risk-based sign-in). Option B: a pre-sign-up check in the app against a k-anonymity breached-password service (free, but needs outbound internet and a new outside dependency). **Recommendation: B for launch**, because it fits the budget and only a hash prefix leaves the platform. Move to A when budget allows. | Founder; security to confirm |
| C-51 | Q9, FR-015 to FR-017, FR-043, PER-03 | **The quorum denominator is undefined when membership changes during a vote.** Q9 says votes already cast stand and new members can't vote. It doesn't say whether a member who leaves without voting still counts towards the quorum, which can decide whether a vote passes. | Medium | Proposed rule: the eligible list is fixed when the proposal opens. At close, the quorum denominator is the eligible members who are still members, plus any leavers who had already voted. Record the eligible list with the proposal. Add this to FR-043. **Recommendation: accept**, so a leaver can't block quorum by leaving. | Founder (product owner to word the requirement) |
| C-52 | G-01, G-03, G-04, INF-18, FR-047 | **Goal targets can't be measured if the counters arrive "Later".** INF-18 is scheduled for Later, but G-01, G-03 and G-04 need counts from the first club onwards. Counters can't be rebuilt afterwards without staff reading club content (NFR-030). | Medium | Write the event counters from slice 2 (a small insert alongside each trade, vote and opening-holdings event). Only the monthly summary report (FR-047) waits. Move INF-18 to S2. **Recommendation: accept.** | Product owner |
| C-53 | INF-12, FR-022, SR-035 | **Searching minutes needs text extracted from uploaded files,** which isn't listed as a need. A separate search service would break the budget. | Medium | Use PostgreSQL full-text search on extracted text, stored in a club-owned table under the row rules (this meets SR-035). Text extraction runs in the existing worker after the malware scan. Add the extraction step to INF-07 and INF-12. **Recommendation: accept.** | Architect |
| C-54 | NFR-002, NFR-011, PER-02 | **The "2 seconds" target doesn't say which device or network,** and the main Member persona uses a phone. | Low | Measure NFR-002 on a mid-range phone over a throttled 4G connection, as well as on desktop. | Product owner |
| C-55 | NFR-001, NFR-006, NFR-017 | **Single-zone or two-zone database.** 99.0% allows about 7 hours of downtime a month, and the recovery time is 4 hours. A single-zone database meets both at half the cost of two zones. | Low | Single zone at launch. Move to two zones when the company reaches 25 clubs, the same review point as the cost ceiling. **Recommendation: accept.** | Founder |
| C-56 | NFR-039, NFR-037, release one | **Pre-launch costs sit outside the £250 running-cost ceiling.** The penetration test and legal advice (Q7) are one-off costs, with no budget line. | Low | Record a separate one-off pre-launch budget question for the founder before slice 4. | Founder |
| C-57 | NFR-007, C-09, INF-11 | **The model region is still open.** Not every Bedrock model runs in London. The EU cross-region inference profiles keep data in the EU, which meets NFR-007 ("UK or EU"), but the data leaves the UK. | Low | Decide at slice 4 from the models available then. Prefer one hosted in London. If an EU profile is needed, record it in the privacy notice. | Founder, at slice 4 |
| C-58 | Decisions table | **Cognito has no D number.** | Low | Record it as **D15: Amazon Cognito, two user pools (members and staff)** in the requirements decision table (product owner's file). | Product owner |

**Checked and fine:**
- Personas PER-01 to PER-06 trace to roles and stories.
- The release one out-of-scope list matches FR-013 and P2 (record, never hold).
- NFR-003 (10× without a rebuild) fits one application with a shared database.
- NFR-005 (7-year audit log) and deletion don't conflict, because audit entries hold only IDs and hashes (NFR-029).
- NFR-021 needs no extra cost.

## R3.4 Decisions needed before design continues

My recommendation is listed first in each row.

| # | Decision | Recommendation | Alternative |
| --- | --- | --- | --- |
| 1 | Chatbot vector store (C-44) | pgvector in the existing database, under row rules | Bedrock Knowledge Base with a cheaper store, if available in London |
| 2 | Application stack (C-46) | TypeScript, Fastify, server-rendered pages, forward-only migrations, Vitest, PostgreSQL in Docker for tests, AWS CDK | Another language the founder prefers. It must support a per-request database session setting and integration tests against real PostgreSQL. |
| 3 | Network and environments (C-45, C-47, C-48, C-55) | No NAT gateway (VPC endpoints); local development plus one test account created when needed; admin portal as its own service behind a shared load balancer; single-zone database until 25 clubs | Full four-account copies, which would need a higher cost ceiling |
| 4 | Breached-password check (C-50) | Check in the app against a k-anonymity service at launch | Cognito Plus tier, about £20 to £25 a month |
| 5 | Quorum denominator when members leave (C-51) | Eligible list fixed at opening; non-voting leavers drop out of the denominator | Keep leavers in the denominator |

The other items (C-49, C-52, C-53, C-54, C-56 to C-58) need no founder decision. The product owner and architect apply them in v0.7 and HLD v2.2.

## R3.5 Proposed requirement changes (for the product owner's v0.7)

- **FR-043:** add the eligible-list and quorum-denominator rule (C-51).
- **NFR-002:** add the phone and 4G test condition (C-54).
- **NFR-036:** change the environment list to local development, a non-production test account, production and the audit archive (C-47).
- **INF-07 and INF-12:** add text extraction after the malware scan, and PostgreSQL full-text search under the row rules (C-53).
- **INF-11:** add the vector store as embeddings in PostgreSQL under the row rules (C-44).
- **INF-18:** move from Later to S2 (C-52).
- **Decisions table:** add D15 Cognito (C-58), and D16 for the stack once it's decided.

## R3.6 Diagram changes and what to draw next

**HLD v2.2** (after the decisions):
- Page 2: add the scheduler, event counters, and the vector store inside PostgreSQL.
- Page 3: chatbot retrieval protected by the row rules.
- Page 4: VPC endpoints with no NAT, the admin service on a shared load balancer, two Cognito user pools, and a single non-production account.

**Next diagrams, in build order:**

| Order | Diagram | File | Why now |
| --- | --- | --- | --- |
| 1 | **Journey J1: join a club and see my club's dashboard** (Tara invites Sam; Sam signs in; the dashboard shows Northgate only; failure paths: an expired invitation, and a Harbourside link opened by a Northgate member) | `user-journeys.drawio` | This is slice 1. It shows exactly where the club is decided and checked. |
| 2 | **Data flow level 0** (all actors, stores and trust boundaries, with data classes on every flow) | `data-flows.drawio` | Security's review of v0.6 works from this. |
| 3 | **Data flow DF-1: sign-in to dashboard** (Cognito token, then API sets the club on the database session, then row rules, then response; plus the denied cross-club request, which returns "not found" and raises an alert) | `data-flows.drawio` | This is the isolation path behind every later feature, and the Club A versus Club B tests are built from it. |
| 4 | J2 record a trade, J3 propose and vote; DF-2 trades and audit, DF-3 votes and scheduled close | both | These come in slice 2, after slice 1 is built. |

## R3.7 Assumptions and open items

- The cost figures are list-price estimates (see section 2) and need checking in the AWS Pricing Calculator.
- Bedrock model availability in London is still unchecked (C-57).
- Q7 legal advice and NFR-008 retention are still open.
- DQ-10 in the security table still lists Q8 as open. Security closes it in its review.

**Next role:** the founder decides the five items in section 4, then **secure design** reviews v0.6 together with these challenges (C-44, C-45, C-47, C-48 and C-50 each ask security to confirm).
