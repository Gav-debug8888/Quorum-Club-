# Slice 1 build brief for Claude Code

*Fictional company for training purposes. Fake data only. Written by the product owner on 14 Dec 2026 from the approved backlog (v0.2, Jira SCRUM-17 to SCRUM-99). Read `CLAUDE.md` first: its rules win over anything here. If this brief disagrees with `CLAUDE.md` or the documents it names, stop and say so.*

**Changed 19 Dec 2026 (SCRUM-105):** the rule "design for production, deploy on demand" (security review section 18, SR-095 and SR-096; requirements v0.11). Ticket 3 follows SR-096, ticket 15 builds shared CDK constructs with per-profile settings, and the test sign-in service note follows SR-095. Nothing else changed.

## Goal

**Tara (Treasurer, Northgate Investment Club) invites Sam. Sam signs in and sees Northgate's dashboard, and nothing from Harbourside Savers Club, on any path.**

The goal is proved by:
- journey J1 (`docs/architecture/user-journeys.drawio`)
- data flow DF-1 (`docs/architecture/data-flows.drawio`)
- the Club A versus Club B isolation suite, running on every change

Slice 1 is done when every ticket below is merged by the founder and the slice 1 release gate in `docs/security-review.md` (section 11, plus 16.7) passes.

## Starting point

- The repository holds documents only: no application code, package file or pipeline.
- `CLAUDE.md` mentions an existing login page, dashboard and "create proposal" form. They are not in this repository, so build them fresh.
- `CLAUDE.md` commands are still `<fill in>`. The first ticket fills them in.

## Fixed decisions (do not revisit without a recorded decision)

| Area | Decision |
| --- | --- |
| Stack (D16) | TypeScript, Node.js and Fastify, server-rendered pages, forward-only PostgreSQL migrations, Vitest, integration and isolation tests against real PostgreSQL in Docker (never mock the database for RLS), AWS CDK in TypeScript |
| Identity (D15, DQ-12, DQ-14) | Cognito members pool with managed login on the Plus tier. The app never receives a password. The token carries identity only. On every request the API resolves the caller's one active membership through a narrow database function and runs `SET LOCAL app.club_id` in the same transaction. No club or role claims, no pre-token function. |
| Data | `club_id` on every club-owned table. Row-level security switched on and **forced**. The app's database role owns no tables and cannot bypass RLS. Migrations run under a separate role. |
| Not found | Another club's record, or a missing one, gets the same 404. The cross-club case also writes a security event and raises an alert. |
| Environments (D18, SR-086, SR-095) | Local development: PostgreSQL in Docker plus a development Cognito user pool. The cloud test account is the **demo** profile: the same infrastructure code as production, created only when the founder deploys it for a demonstration (`docs/demo/demo-plan.md`). Security is identical in every profile; only `app/src/environment-guards.ts` may decide anything from the environment. |
| Network (DQ-13) | Private subnets, one NAT gateway (HTTPS-only egress), the S3 gateway endpoint, no interface endpoints. CDK code only: **the founder deploys**. |

## Tickets, in build order

One branch per ticket, named `SCRUM-<n>-short-description`, and one pull request per ticket with the Jira key in its title. Each ticket's full acceptance criteria, including its "must NOT" cases, are in its Jira description and in `docs/backlog/backlog-draft.md`.

| # | Jira | Backlog | What to build | Key security requirements |
| --- | --- | --- | --- | --- |
| 1 | SCRUM-37 | B-057 | **Project skeleton and pipeline:**<br>• Fastify plus TypeScript app, lint and typecheck, Vitest, Docker Compose PostgreSQL.<br>• A GitHub Actions workflow running lint, typecheck, unit tests and the (empty) isolation suite.<br>• Secret scanning, a dependency lockfile and audit, and an SBOM.<br>• Fill in the commands in `CLAUDE.md`. | SR-064, SR-065, SR-066 |
| 2 | SCRUM-10 | B-006 | **Schema and RLS:**<br>• Clubs, members and memberships, plus a sample holdings table for the dashboard.<br>• Forced RLS with default deny.<br>• App, migration and seed roles.<br>• A shared reference schema for later prices.<br>• A pipeline check that fails on any club table without a forced policy. | SR-001, SR-002, SR-004, SR-006 |
| 3 | SCRUM-34 | B-009 | **Seed script:**<br>• Loads Northgate and Harbourside with fake members (`@example.test`) and sample holdings.<br>• Puts canary strings in free-text fields.<br>• Runs only in local, development, test and demo; refuses in production, using `assertSeedAllowed` in `app/src/environment-guards.ts`.<br>• Holds no production credentials; never copies data between profiles. | SR-096 (replaces SR-067), NFR-033 |
| 4 | SCRUM-32 | B-007 | **Membership resolution and club context:**<br>• A narrow `SECURITY DEFINER` function returning only the caller's active membership, then `SET LOCAL` per transaction, cleared after, never left on a pooled connection.<br>• The dashboard reads the signed-in user's club from the database (J1 step 13). | SR-003, SR-004, SR-075 |
| 5 | SCRUM-14 | B-010 | **Isolation suite in CI, built from DF-1:**<br>• Generated route-by-route Northgate versus Harbourside tests.<br>• Database-level tests with app code skipped.<br>• The 1,000 interleaved requests test.<br>• Removal mid-session.<br>• The H-42 denied path returning 404 plus a security event.<br>This suite grows with every later ticket. | SR-005, SR-075, NFR-019 |
| 6 | SCRUM-6 | B-005 | **Role matrix (deny by default):**<br>• Member, Treasurer, Auditor and Admin.<br>• A test per role and route, generated from the route list.<br>• "Create proposal" is Treasurer only (J1 F3: a Member gets 403). | SR-017, SR-005 |
| 7 | SCRUM-7 | B-001 | **Sign-in with Cognito managed login:**<br>• Authorisation code flow with PKCE.<br>• Verify the token's signature, issuer, audience and expiry.<br>• Secure, HttpOnly, SameSite session cookie.<br>• Idle and absolute timeouts.<br>• Treasurers must have MFA before acting.<br>• CDK for the development user pool (founder deploys). | SR-010 to SR-015, SR-078 |
| 8 | SCRUM-30 | B-002 | **Invitations:**<br>• Single use, 72 hours, bound to one club, role and email.<br>• Stored as a hash, 5 attempts.<br>• Neutral responses.<br>• Pending invitations listed and revocable.<br>• Locally, email goes to a mail catcher in Docker; SES comes later. | SR-018, SR-013, SR-076 |
| 9 | SCRUM-31 | B-003 | **Membership management:**<br>• Remove a member, hand over the Treasurer role, leave a club.<br>• Never remove the last Treasurer.<br>• Removal takes effect on the next request. | SR-016, SR-075 |
| 10 | SCRUM-35 | B-011 | **Cache headers:**<br>• Club data is marked `no-store` or private.<br>• Never cached across users. | SR-037 |
| 11 | SCRUM-33 | B-008 | **Data entity catalogue:**<br>• A catalogue giving each table an owner and a class.<br>• A build check that fails on any unclassified table. | SR-009 |
| 12 | SCRUM-39 | B-059 | **Logs:**<br>• Two log streams, with no personal data or club content in operational logs.<br>• A canary search after the test suite. | SR-059 |
| 13 | SCRUM-38 | B-058 | **Web and API baseline to ASVS Level 2:**<br>• Security headers and CSRF protection.<br>• Schema validation, rejecting unknown fields.<br>• Rate limits.<br>• Generic errors carrying a request ID.<br>• An API specification as the route source of truth. | SR-053 to SR-058 |
| 14 | SCRUM-40 | B-075 | **Probe lock-out:** 5 cross-club denials in 10 minutes ends the session and flags the account. | SR-077, SR-060 |
| 15 | SCRUM-36, SCRUM-41, SCRUM-42 | B-056, B-076, B-077 | **CDK code for the cloud:**<br>• One set of shared constructs, with a settings file per profile (production and demo). Settings may change only sizes, counts, retention, removal on teardown, allow-list values, budgets and tags, never a security control.<br>• Production and audit account structure; the demo profile in the test account plus the audit account.<br>• Private network with one NAT gateway.<br>• Budgets: the modelled production split (£170 production, £30 development and test, £50 chatbot) and one £50 actual-spend budget with alerts at 80% and 100% (NFR-017).<br>• Required tags on every resource, a one-command demo teardown and a leftover-resource check (NFR-040).<br>• `cdk synth` plus template checks for **both** profiles in CI.<br>Code and checks only. **The founder deploys and tears down, for each run.** | SR-063, SR-068, SR-086, SR-095, NFR-017, NFR-040 |

SCRUM-15 (diagrams) and SCRUM-16 (Confluence) are not for Claude Code.

## Must NOT happen (whole slice)

- A club ID read from a URL, body, header, token claim or chatbot input.
- Any password reaching the app, its logs or its traces.
- A response that reveals whether another club, member or record exists.
- An `UPDATE` or `DELETE` grant on history tables for the app role. These are not built yet, but leave none in place.
- Real personal data, real money flows or broker code.
- A secret in the repository or in output.
- A merge, a push to `main` or a deployment. The founder does all three.

## Out of scope for slice 1

- Trades, votes and proposal storage. The proposal form only checks the role; storing proposals is slice 2.
- Prices, files, the admin portal, the chatbot and SES sending.
- Deploying any cloud environment. The demo profile is written in ticket 15, but only the founder deploys it.

## Decision for the founder before ticket 7

Claude Code can write the CDK for the development Cognito user pool, but must not deploy it. Before sign-in can be tested end to end, the founder needs to:
- run `cdk deploy` for the development pool in the development AWS account
- put the pool ID and client ID in a local `.env` file

Until then, tickets 1 to 6 run against a test token issuer in the integration tests, which only ever run locally. The test issuer must:
- be wired in only by the test setup, through `buildApp({ appEnv, testTokenIssuer })`
- be refused at start-up in **every cloud profile** (demo and production) and in development; it is allowed only in local and test (SR-095, SC-42). `assertTestIssuerAllowed` in `app/src/environment-guards.ts` already does this (SCRUM-104)

## Report back on each ticket

For each ticket, report:
- what changed
- the test output, including failures
- the isolation suite result
- anything that could not be checked
- any decision needed
