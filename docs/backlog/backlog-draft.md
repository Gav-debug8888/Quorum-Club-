# Jira backlog (v0.2, approved and created 14 Dec 2026; v0.3 change set approved and applied 18 Dec 2026, section 8)

*Fictional company for training purposes. Fake data only. Redrafted by the product owner skill on 14 Dec 2026 from requirements v0.8, the architecture review round 3 (D15 to D20) and the security review v0.3 (SR-001 to SR-086, DQ-12 to DQ-15). **Approved by the owner on 14 Dec 2026 and created in Jira the same day (section 7).** Draft v0.1 (6 Dec 2026) is replaced by this version.*

## 1. Approval summary

| | Count | Detail |
| --- | --- | --- |
| Epics | 13 new | E01 to E13, named for what a club would recognise (unchanged from v0.1) |
| Items | 81 | 36 stories with Given / When / Then and a "must NOT happen" case; 45 tasks with a "done when" and a test (security tasks also carry a "must NOT" case). Every item lists its requirement IDs |
| **Add** | 70 items + 13 epics | Includes 8 new items since v0.1: B-075 to B-082 |
| **Change** (existing Jira items) | 11 | SCRUM-6 to SCRUM-16, moved under the new epics with criteria and links (section 2) |
| **Keep** | 1 | SCRUM-5 as the release-one umbrella |
| **Retire** | 0 | SCRUM-1 to SCRUM-4 are already gone from Jira. Nothing will be deleted |
| Requirement coverage | FR-001 to FR-053, NFR-001 to NFR-039, SR-001 to SR-086, INF-01 to INF-21 | Every ID is linked to at least one item (section 5, generated and checked) |

### What changed since v0.1

| Item | Change | Why |
| --- | --- | --- |
| B-001 | Cognito managed login on the Plus tier; the app never receives a password | DQ-14, SR-078 |
| B-002 | Invitation tokens stored as a hash, 5 attempts | SR-076 |
| B-003, B-007 | Club and role looked up from the membership on every request; no club in the token, so removal takes effect at once | DQ-12, SR-075 |
| B-010 | Isolation suite built from data flow DF-1, adds the new paths as they arrive | SR-075, SR-077 |
| B-022 | Voter list fixed at opening; leavers drop out of quorum; close runs as an internal job | D20, FR-043, SR-082 |
| B-031 | Search uses text from the isolated extraction worker | SR-083 |
| B-033 | Admin host IP allow-list with a change procedure | DQ-15, SR-021 |
| B-044, B-048 | Minimal prompts; model invocation logging off | SR-081, SR-084 |
| B-054 | Reads the slice 2 counters | INF-18 |
| B-056 | Local development plus a test account on demand; separate production and audit | D18, SR-086 |
| B-073 | HLD v2.3, J1 and DF-1 are done; remaining journeys J2 to J6 and data flows DF-2 to DF-6 | Architect plan |
| B-074 | Publish requirements v0.8 | Confluence still shows v0.4 |
| B-064 | **Dropped** (draft only, never in Jira): Q8 is answered (£250) | Replaced by B-077 |
| B-075 | **New** (S1): end the session after repeated cross-club probes | SR-077 |
| B-076 | **New** (S1): private network, one NAT gateway, HTTPS-only egress | DQ-13, INF-21 |
| B-077 | **New** (S1): cost monitoring and budget alerts by environment | NFR-017, INF-19 |
| B-078 | **New** (S2): event counters with a counts-only schema | INF-18, SR-085 |
| B-079 | **New** (S2): scheduled jobs as internal tasks under the row rules | INF-08, SR-082 |
| B-080 | **New** (S3): isolated text extraction after a clean scan | INF-07, SR-083 |
| B-081 | **New** (S4): club rule embeddings, versioned and deleted with the rules | D17, SR-079, SR-080 |
| B-082 | **New** (S4): owner sets the pre-launch budget | Q19 |

**Highest-risk items** (priority Highest, label `security-req`): B-001, B-002, B-005, B-006, B-007, B-010, B-014, B-019, B-021, B-025, B-026, B-029, B-033, B-035, B-036, B-040, B-041, B-042, B-044, B-045, B-046, B-071, B-079, B-081.

**Items that depend on an open question:** B-047 (C-57, model region), B-069 (Q7, legal advice), B-071 and B-082 (Q19, pre-launch budget).

**Slice 1, the first build brief for Claude Code**, after approval: B-001, B-002, B-003, B-005 to B-011, B-056 to B-059, B-075 to B-077, and B-073 and B-074.

### Decisions for you before I create anything

| # | Decision | Recommendation |
| --- | --- | --- |
| 1 | What happens to epic SCRUM-5? Jira epics cannot nest | Keep SCRUM-5 as the umbrella for release one. Link the 13 new epics to it with "relates to", and move SCRUM-6 to SCRUM-16 under the new epics |
| 2 | How to show slices | Labels `slice-1` to `slice-4`, `launch`, `later` and `before-charging`; plan sprints from them |
| 3 | How to create them | Through the Atlassian connector, epics first, then items under them, with the B-ID and requirement IDs in each description. 83 creates is within reach of the connector; CSV import (`backlog-draft.csv`) is the fallback |
| 4 | Go | Say "approved" (or list changes) and I create, then report every key created, changed and left alone |

## 2. Existing Jira items and what I would do

| Key | Summary today | Action | Becomes |
| --- | --- | --- | --- |
| SCRUM-1 to SCRUM-4 | Sample items | None | Already gone from Jira |
| SCRUM-5 | Quorum Club: build the investment club platform (fictional) | Keep (decision 1) | Umbrella epic for release one |
| SCRUM-6 | Define the four app roles and their permissions | Change | B-005 Define the four roles and the permission matrix (deny by default) (E02) |
| SCRUM-7 | Build the public website with login (Member, Treasurer) | Change | B-001 Sign in and out, with multi-factor sign-in for Treasurers (E01) |
| SCRUM-8 | Build the separate admin portal (Auditor, Admin) | Change | B-033 Separate staff sign-in and admin portal (E07) |
| SCRUM-9 | Build the back-end API with role checks and an audit log | Change | B-025 Back-end API with role checks and an atomic audit log (E05) |
| SCRUM-10 | Set up the database for holdings and votes (two clubs) | Change | B-006 Database design with forced row rules and a non-owner app role (E02) |
| SCRUM-11 | Set up the file store for meeting minutes | Change | B-029 Private file store with scoped credentials, safe links and uploads (E06) |
| SCRUM-12 | Build the partner price-feed API | Change | B-040 Separate price feed service with a write-only database role (E08) |
| SCRUM-13 | Add the AI chatbot on AWS Bedrock (read-only at launch; Treasurer vote opening later) | Change | B-044 Chatbot on AWS Bedrock: own club's rules only, API-only access, read-only tools (E09) |
| SCRUM-14 | Test that Club A can never see Club B's data | Change | B-010 Cross-club test suite in the pipeline (E02) |
| SCRUM-15 | Draw the high-level design (HLD) in draw.io | Change | B-073 Keep the HLD current and draw journeys J2 to J6 and data flows DF-2 to DF-6 (E13) |
| SCRUM-16 | Write the Confluence pages (company story, business model, competitors, risk appetite, success metric) | Change | B-074 Company pages in Confluence and publish requirements v0.8 (E13) |

## 3. Epics

| ID | Epic | What a club gets | First slice | Items |
| --- | --- | --- | --- | --- |
| E01 (SCRUM-17) | Join and sign in to a club | Members and Treasurers join one club by invitation, sign in safely and manage who belongs. | S1 | 4 |
| E02 (SCRUM-18) | Keep every club's data separate | The foundation that stops one club seeing another: database rules, roles, tests and seeded fake clubs. | S1 | 8 |
| E03 (SCRUM-19) | Club holdings and trades | Treasurers record what the club owns and trades it makes. Members see current holdings, history and prices. | S2 | 7 |
| E04 (SCRUM-20) | Club votes and decisions | Treasurers open proposals, members vote, results are recorded and linked to trades. | S2 | 7 |
| E05 (SCRUM-21) | A record nobody can rewrite | Audit trail, append-only history, personal data held apart, retention and the locked archive. | S2 | 5 |
| E06 (SCRUM-22) | Minutes and club rules | Upload and read minutes and the club's rules, kept as versions, with per-club search and safe files. | S3 | 5 |
| E07 (SCRUM-23) | Admin portal and staff access | Separate staff portal for Admin and Auditor, with grants, logging, club management and recovery access. | S3 | 7 |
| E08 (SCRUM-24) | Partner price feed | Partner prices come in through a separate, write-only service with checks, keys and a hold for odd prices. | S4 | 4 |
| E09 (SCRUM-25) | Club rules chatbot | An AI chatbot on AWS Bedrock that answers from the user's own club rules, safely, with limits and evaluation. | S4 | 7 |
| E10 (SCRUM-26) | Notifications, export and leaving a club | Emails, exports, club close-down and a member's data requests. | Later | 4 |
| E11 (SCRUM-27) | Reporting and subscriptions | Monthly goal summary from counters and subscription billing. | Later | 2 |
| E12 (SCRUM-28) | Platform foundations and delivery | Cloud accounts, pipeline, web and API baseline, backups, performance, accessibility and operating model. | S1 | 11 |
| E13 (SCRUM-29) | Safe to launch | Detection, kill switches, incident plan, privacy governance, independent testing and the owner's risk sign-off. | Launch | 10 |

## 4. Stories and tasks

Columns follow the product owner skill, plus the slice. Priority: Highest (security-critical Must), High (Must), Medium (Should), Low (Could). Every item also carries the requirement IDs it traces to.

### E01 Join and sign in to a club

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-001 | Story | Sign in and out, with multi-factor sign-in for Treasurers | As a Treasurer or Member I sign in safely so that only I can act as me. Separate member identity pool, breached-password check, rate limits, session lifetimes, safe password and MFA reset. Members sign in on Cognito's own pages (managed login, Plus tier), which run the compromised-password check, so the app never receives a password (DQ-14). The token carries identity only (DQ-12). | Given a Treasurer without multi-factor set up, when they try to record a trade or open a proposal, then they are sent to set it up first. Must NOT: a member token works on the admin portal; a reset token works twice; a response reveals whether an email has an account. Must NOT: any password, or part of one, reaches the app, its logs or traces (canary password test); a known breached password is accepted at sign-up. | FR-002, FR-004, SR-010, SR-011, SR-012, SR-013, SR-014, SR-015, SR-078, INF-01 | Highest | slice-1,security-req | S1 | SCRUM-7 (updated) |
| B-002 | Story | Invite a person to the club and join it | As a Treasurer I invite members by email so that only the right people join. Single-use token for one club, one role and one email, 72 hours, email verified, pending invites visible and revocable. The invitation token is stored only as a hash and compared in constant time; 5 failed attempts revoke the invitation (SR-076). | Given an invitation to ana@example.test, when someone else uses the link, or it is reused or expired, then no account is created. Must NOT: an email already in another club gets any message that reveals that club. Must NOT: the database holds a usable invitation token; a sixth attempt works; any response reveals the email, the club or whether an invitation exists. | FR-001, FR-051, SR-018, SR-013, SR-076, INF-09 | Highest | slice-1,security-req | S1 | SCRUM-30 (created) |
| B-003 | Story | Manage membership: remove a member, hand over the Treasurer role, leave a club | As a Treasurer I remove a member or hand over my role. As a member I can leave. Changes apply on the next request, a club always keeps one Treasurer, past votes show "former member". Removal takes effect on the next request because the club and role are looked up from the membership on every request, not kept in the token (DQ-12). | Given a member removed mid-session, when they make the next request, then it is refused. Must NOT: the last Treasurer can be removed; removed members' past votes vanish. Given Sam is removed from Northgate while signed in, when Sam's next request arrives with a still-valid token, then it returns 404 with no Northgate data. | FR-003, FR-005, FR-051, SR-016, SR-017, SR-075 | High | slice-1,security-req | S1 | SCRUM-31 (created) |
| B-004 | Story | Admin creates a club and the first Treasurer completes setup | As an Admin I create a club and invite its first Treasurer, who completes a setup checklist (voting settings, rules, opening holdings). | Given a new club, when the first Treasurer finishes the checklist, then voting settings, rules and opening holdings are recorded and audit logged. Must NOT: a club can open a proposal before its voting settings exist. | FR-050 | High | slice-3 | S3 | SCRUM-63 (created) |

### E02 Keep every club's data separate

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-005 | Task | Define the four roles and the permission matrix (deny by default) | Written matrix for Member, Treasurer, Auditor, Admin, enforced on the server, with object-level checks and random object IDs. | Done when every role and endpoint has a test from the matrix. Must NOT: any endpoint is reachable without a role check. Test: T-01. | FR-003, SR-005, SR-017 | Highest | slice-1,security-req | S1 | SCRUM-6 (updated) |
| B-006 | Task | Database design with forced row rules and a non-owner app role | Club ID on every club table, row rules switched on and forced, default no access, app role without bypass, migrations under a separate role, shared price schema separate. | Done when the pipeline fails on any club table without a forced rule and the app role cannot alter or disable a rule. Must NOT: the app role reads another club. Test: T-02, T-04. | NFR-019, SR-001, SR-002, SR-004, SR-006, INF-04 | Highest | slice-1,security-req | S1 | SCRUM-10 (updated) |
| B-007 | Task | Club and role looked up from membership on every request, set per transaction | Club comes only from the verified session, set per transaction, cleared after. No API trusts a client club ID. Missing context returns nothing and alerts. The token carries identity only. On every request the API calls a narrow database function that returns only the caller's own active membership (club and role), then runs SET LOCAL for that club in the same transaction (DQ-12). No club or role claims and no pre-token function. | Done when 1,000 interleaved requests from two clubs over a small pool show zero cross reads. Must NOT: a foreign club ID in path, body or header changes what is read. Test: T-03. Must NOT: the membership function returns another user's row; a club or role claim in a token is trusted. Test: DF-1 steps 4 and 5. | SR-003, SR-004, NFR-019, SR-075, INF-01 | Highest | slice-1,security-req | S1 | SCRUM-32 (created) |
| B-008 | Task | Data entity catalogue with owner and class, and a build check | Every table has an owner and a class (public, shared, club-private, staff-only). A table with no class fails the build. | Done when the catalogue exists and the check runs in the pipeline. Must NOT: a table ships unclassified. Test: T-04. | NFR-027, SR-009 | High | slice-1,security-req | S1 | SCRUM-33 (created) |
| B-009 | Task | Seeded fake data tool with a production guard | Loads two fake clubs, users, holdings, votes and prices, with canary text in free-text fields. Refuses to run outside local or development. | Done when it runs locally and refuses in a production-like environment. Must NOT: the tool holds production credentials. Test: SR-067 check. | NFR-033, SR-067 | High | slice-1,security-req | S1 | SCRUM-34 (created) |
| B-010 | Task | Cross-club test suite in the pipeline | Generated tests for every endpoint, role and object from the route list, database-level tests with app code skipped, and one test per path (files, links, search, exports, emails, logs, chatbot, partner API, restore). Blocks release. Built from data flow DF-1 (sign-in to dashboard and the denied path). Adds: removal mid-session (SR-075), the probe lock-out (B-075), scheduled jobs (B-079), extracted text (B-080) and rule embeddings (B-081) as they arrive. | Done when the build fails if an endpoint has no test and Club A cannot reach Club B on any listed path. Test: T-01 to T-06. Given a Northgate session asks for Harbourside record H-42, then the response is identical to a missing record and an alert reaches the incident owner within 5 minutes. | NFR-015, NFR-019, SR-005, SR-075, SR-077, NFR-014 | Highest | slice-1,security-req | S1 | SCRUM-14 (updated) |
| B-011 | Task | No shared caching of club data | Responses with club data are marked not to be cached by shared caches or the content network and are never keyed across users. | Done when header and cache tests pass. Must NOT: one user's response is served to another. | SR-037 | High | slice-1,security-req | S1 | SCRUM-35 (created) |
| B-075 | Task | End the session after repeated cross-club probes | After 5 cross-club denials in 10 minutes from one session, the session ends, a fresh sign-in is required and the account is flagged to the incident owner (numbers proposed, adjust after the first build). | Given a Northgate session requests 6 Harbourside record IDs, then the session ends after the fifth and an alert is raised. Must NOT: the responses differ from a missing record. | SR-077, SR-060, SR-005, NFR-014 | High | slice-1,security-req | S1 | SCRUM-40 (created) |

### E03 Club holdings and trades

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-012 | Story | Record opening holdings | As a Treasurer I enter what the club already owns, clearly marked as an opening balance and audit logged, so the first screen is right. | Given a new club, when the Treasurer records opening holdings, then holdings show them marked as opening. Must NOT: an opening balance can be edited or deleted afterwards. | FR-044 | High | slice-2 | S2 | SCRUM-43 (created) |
| B-013 | Story | Import trade history from a spreadsheet | As a Treasurer I import past trades from a spreadsheet so I do not retype years of history. Parsed as data, never as formulas. | Given a valid file, when imported, then trades appear marked as imported. Must NOT: a cell starting with = runs or a huge file is accepted. | FR-044, SR-034, SR-055 | Medium | later,security-req | Later | SCRUM-93 (created) |
| B-014 | Story | Record a trade | As a Treasurer I record a buy or sell with asset, quantity, price, fees, date, note and the approved proposal, so the trail explains the holdings. The app never holds or moves money. | Given a closed approved proposal, when the Treasurer records the trade, then it is saved with an audit entry. Must NOT: a trade can be edited or deleted (mistakes are correcting entries); the trade saves if the audit entry fails. | FR-010, FR-011, FR-013, SR-023, SR-024 | Highest | slice-2,security-req | S2 | SCRUM-44 (created) |
| B-015 | Story | Attach a supporting document to a trade | As a Treasurer I attach a contract note to a trade as evidence. | Given a trade, when I attach a PDF, then members of the club can open it. Must NOT: a member of another club can open it. | FR-012 | Low | slice-3 | S3 | SCRUM-64 (created) |
| B-016 | Story | See current holdings with gain or loss | As a Member I see what the club owns, average cost, latest price with its as-of time, value and gain or loss, calculated from trades and opening holdings. | Given recorded trades, when a member opens holdings, then values match the trades. Must NOT: a holding can be typed in separately. | FR-006, FR-007, NFR-012 | High | slice-2 | S2 | SCRUM-45 (created) |
| B-017 | Story | See the club's trade history | As a Member I read the club's trades, read only. | Given trades, when I open history, then I see only my club's. Must NOT: I can change an entry. | FR-009 | High | slice-2 | S2 | SCRUM-46 (created) |
| B-018 | Story | Prices show an as-of time and out-of-date marking | As a Member I can tell how fresh a price is. End-of-day prices are out of date after 24 hours. | Given a price older than 24 hours, when shown, then it is marked out of date. Must NOT: an old price appears as current. | FR-008, NFR-009 | High | slice-2 | S2 | SCRUM-47 (created) |

### E04 Club votes and decisions

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-019 | Story | Set structured voting settings | As a Treasurer I set quorum, majority, who may vote and the default deadline. Settings are versioned. | Given a proposal opened under version 3, when I change the quorum afterwards, then that proposal's stored result does not change. Must NOT: a result is calculated from today's settings. | FR-043, SR-030 | Highest | slice-2,security-req | S2 | SCRUM-48 (created) |
| B-020 | Story | Open a proposal with a rationale | As a Treasurer I open a proposal for a trade with description, asset, buy or sell, size, deadline and rationale. | Given a Treasurer, when they open a proposal, then eligible voters are fixed at that moment. Must NOT: a member can open a proposal. | FR-014, FR-019, SR-028 | High | slice-2,security-req | S2 | SCRUM-49 (created) |
| B-021 | Story | Cast and change a vote while it is open | As a Member I vote for, against or abstain and can change it until close. I see only my own vote and the turnout. | Given an open vote, when I change my vote, then my latest vote counts once. Must NOT: anyone but me sees my vote through the site, export, portal, chatbot, email, log or audit entry. | FR-015, SR-028, SR-029 | Highest | slice-2,security-req | S2 | SCRUM-50 (created) |
| B-022 | Story | Votes close automatically and safely | As a Member I know a vote closes at its deadline or early when everyone has voted, with notice. Closing is safe if the job is late or runs twice and works across both clock changes. The voter list is fixed when the proposal opens; members who leave without voting drop out of the quorum count (D20, FR-043). The close runs as an internal job (B-079). | Given the job runs twice, when a vote closes, then there is one result. Must NOT: an early close happens before every eligible member has voted. Given a member leaves before voting, when the vote closes, then quorum is computed without them. Must NOT: the close can be triggered from a public route. | FR-016, NFR-013, SR-028, SR-030, FR-043, SR-082 | High | slice-2,security-req | S2 | SCRUM-51 (created) |
| B-023 | Story | See the result, and individual votes after close | As a Member I see the result and counts once closed. Individual votes become visible to the club only after close. A closed vote cannot be altered. | Given a closed vote, when I view it, then I see counts and individual votes. Must NOT: a closed vote can be edited by any role. | FR-017, FR-018, SR-029 | High | slice-2,security-req | S2 | SCRUM-52 (created) |
| B-024 | Story | Link approved proposals to trades and flag trades without a vote | As a Member I can see which vote led to a trade. A trade without an approved vote needs a reason and shows "not approved by vote"; one that contradicts a closed vote is flagged. | Given a trade with no approved vote, when viewed or exported, then the flag and reason show. Must NOT: the flag is hidden in any view or export. | FR-020, FR-052, SR-031 | Medium | slice-2 | S2 | SCRUM-53 (created) |
| B-079 | Task | Scheduled jobs run as internal tasks under the row rules | The managed scheduler starts an internal task carrying an object ID (never a public route). The job gets the club from that object through a narrow function, sets it with SET LOCAL and works under the row rules. Idempotent. Used for vote close, retention and price freshness. | Given the close job for a Northgate vote runs twice, then there is one result and no Harbourside row is read or written. Must NOT: the job target is reachable from the internet; the job role bypasses row rules. | INF-08, SR-082, SR-028, FR-016, NFR-013 | Highest | slice-2,security-req | S2 | SCRUM-62 (created) |

### E05 A record nobody can rewrite

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-025 | Task | Back-end API with role checks and an atomic audit log | Every state change and staff read writes an audit entry in the same transaction. No role can update or delete trades, votes or audit entries. Coverage check fails the build for an unclassified endpoint. | Done when a forced audit failure leaves no trade or vote saved, and every role fails to alter history. Test: T-07. | FR-011, FR-018, FR-033, NFR-004, NFR-005, SR-023, SR-024, SR-026, INF-05 | Highest | slice-2,security-req | S2 | SCRUM-9 (updated) |
| B-026 | Task | Hash chain and locked archive in a separate cloud account | Entries carry the previous hash, a nightly job verifies the chain, a copy is written within 5 minutes to locked storage in a separate account. | Done when deleting a locked object fails and tampering with a test row is detected within a day. Test: T-07. | NFR-024, SR-025, INF-06 | Highest | slice-2,security-req | S2 | SCRUM-54 (created) |
| B-027 | Task | Personal details held apart; audit holds IDs and hashes only | Member name and email in a separate record. Audit and vote entries hold member ID, event, time, club ID and content hashes only. | Done when deleting a seeded member leaves the audit chain valid and votes show "former member". Must NOT: free text or personal details appear in audit entries. | NFR-020, NFR-029, FR-042 | High | slice-2,security-req | S2 | SCRUM-55 (created) |
| B-028 | Task | Retention and deletion job with its own role | Scheduled job for closed clubs past retention only, approved dry run first, alert on every run, cannot touch audit entries in retention. | Done when it cannot delete an open club or protected audit entries. Test: T-07. | NFR-008, NFR-004, SR-027 | High | launch,security-req | Launch | SCRUM-86 (created) |
| B-078 | Task | Event counters with a fixed, counts-only schema | Counters written when events happen from slice 2 (club ID, event type, date, count) so goals G-01, G-03 and G-04 can be measured from the first club without staff reading club content. | Done when trades, votes and opening holdings increment counters. Must NOT: a counter row holds free text, amounts, asset names or person IDs (schema test fails the build). | INF-18, NFR-030, SR-085, FR-047 | High | slice-2,security-req | S2 | SCRUM-61 (created) |

### E06 Minutes and club rules

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-029 | Task | Private file store with scoped credentials, safe links and uploads | Per-club scoped credentials, five-minute single-object links from a separate domain, content-checked and malware-scanned uploads, isolated text extraction worker. | Done when Club A's credentials are denied on Club B's keys and an EICAR test file is rejected. Test: T-05. | FR-023, SR-032, SR-033, SR-034 | Highest | slice-3,security-req | S3 | SCRUM-11 (updated) |
| B-030 | Story | Upload and read meeting minutes, kept as versions | As a Treasurer I upload minutes with title and date; a replacement is a new version. As a Member I list and read them. | Given a replaced file, when members read minutes, then the new version shows and the old stays readable. Must NOT: a member of another club sees or searches them. | FR-021, FR-022, FR-053 | High | slice-3 | S3 | SCRUM-65 (created) |
| B-031 | Story | Search the club's minutes | As a Member I search my club's minutes. Search runs on text extracted by the isolated worker (B-080), stored in a club-owned table under the row rules. | Given Club B's seeded minutes, when Club A searches those words, then nothing returns. Must NOT: a search result includes another club's text. | FR-022, SR-035, SR-083, INF-12 | Medium | slice-3,security-req | S3 | SCRUM-66 (created) |
| B-032 | Story | Upload and update the club rules, kept as versions | As a Treasurer I upload the rules document. Earlier versions stay. The chatbot reads it; voting does not. | Given a new rules version, when saved, then uploader and time are recorded. Must NOT: the rules document changes a vote result. | FR-024, FR-053 | High | slice-3 | S3 | SCRUM-67 (created) |
| B-080 | Task | Isolated text extraction after a clean malware scan | Extraction of minutes text runs only after a clean scan, in its own task with CPU, memory and time limits, no internet route and credentials scoped to one club's prefix. It writes only to that club's search table. A failure leaves the file unsearchable, never half-indexed. Extracted text is not given to the chatbot at launch (Q10). | Given a malformed or oversized PDF, then the task stops within its limits and the file shows as not searchable. Must NOT: Harbourside text is found by a Northgate search. | INF-07, INF-12, SR-083, SR-034, SR-035 | High | slice-3,security-req | S3 | SCRUM-75 (created) |

### E07 Admin portal and staff access

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-033 | Story | Separate staff sign-in and admin portal | As staff I use a separate portal on its own hostname with its own identity pool, hardware-key multi-factor sign-in and network restriction. Network restriction is a WAF IP allow-list of staff addresses on the admin host from slice 3, with a recorded change procedure (DQ-15). The admin portal is its own service behind the shared load balancer; an unknown host gets 404. | Given a staff token, when used on the member site, then it is refused (and the reverse). Must NOT: the portal is reachable from an unlisted source. Must NOT: a request from an address not on the allow-list reaches the admin portal; a member token is accepted by the admin service. | NFR-023, SR-010, SR-011, SR-021, INF-03, INF-21 | Highest | slice-3,security-req | S3 | SCRUM-8 (updated) |
| B-034 | Story | Admin creates, suspends and closes clubs and manages accounts | As an Admin I manage clubs and accounts but cannot edit or delete trades, votes, minutes or audit entries. | Given a suspended club, when its users sign in, then access is refused. Must NOT: an Admin can alter a trade. | FR-030, FR-032 | High | slice-3 | S3 | SCRUM-68 (created) |
| B-035 | Story | Auditor read-only view and approved, logged staff access grants | As staff I get a grant for one club, one reason, read only, at most 4 hours, and the club is told and can see it. While one person holds all roles, extra controls apply. | Given a grant for Club A, when I request Club B, or after expiry, then it is refused. Must NOT: staff read club content silently or through a role that spans clubs. | FR-031, FR-033, FR-046, NFR-030, NFR-031, SR-019, SR-020, SR-022 | Highest | slice-3,security-req | S3 | SCRUM-69 (created) |
| B-036 | Task | Break-glass access, locked recovery environment and per-club restore | No standing human database login. Break-glass with reason and alert. Restores only into a locked environment removed after use. Per-club restore by script. | Done when a drill shows alert within 5 minutes and no other club's data reaches production after a restore. Test: T-14. | NFR-032, NFR-038, SR-007, SR-008 | Highest | slice-2,security-req | S2 | SCRUM-56 (created) |
| B-037 | Story | Admin maintains the asset list | As an Admin I keep the list of assets that prices may be sent for. Shared data, not club data. | Given an unlisted asset, when a price arrives, then it is rejected and counted. Must NOT: a price is accepted for an unlisted asset. | FR-045 | High | slice-3 | S3 | SCRUM-70 (created) |
| B-038 | Story | Admin enters prices manually | As an Admin I enter prices until the partner feed exists. They are marked as entered by staff and pass the same checks. | Given an out-of-range price, when entered, then it is held for review. Must NOT: a manual price is unmarked or unlogged. | FR-008, SR-052 | High | slice-3,security-req | S3 | SCRUM-71 (created) |
| B-039 | Story | Admin sees each club's plan and limits | As an Admin I see a club's plan and limits. | Given a club, when I open it, then I see plan and limits and no club content. Must NOT: an Admin can read club content from this view. | FR-034 | Low | later | Later | SCRUM-94 (created) |

### E08 Partner price feed

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-040 | Task | Separate price feed service with a write-only database role | Own entry point, network path and credentials. Role can write prices and read the asset list only. Returns nothing about clubs. | Done when a grant test and a direct attempt show no access to any club table. Test: T-04, T-13. | FR-035, FR-037, SR-048, SR-051, INF-10 | Highest | slice-4,security-req | S4 | SCRUM-12 (updated) |
| B-041 | Story | Partner keys, signing, replay checks, rotation and revocation | As an Admin I issue, rotate and revoke each partner's key. Requests are signed with a timestamp; stale or replayed ones are refused. | Given a revoked key, when it is used, then it fails at once. Must NOT: a key is stored in plain form or shown twice. | FR-049, SR-049 | Highest | slice-4,security-req | S4 | SCRUM-76 (created) |
| B-042 | Story | Price checks, hold for odd prices and batch rollback | As an Admin I review prices that move more than 20% and can roll back a batch. Last good price shows as out of date if the feed fails. | Given a batch with one bad price, when received, then the batch is rejected as a whole and counted. Must NOT: a held price is shown. | FR-036, NFR-009, SR-050 | Highest | slice-4,security-req | S4 | SCRUM-77 (created) |
| B-043 | Story | Admin sees feed health | As an Admin I see the last price received and how many were rejected. | Given a quiet feed, when I open feed health, then the gap shows. Must NOT: a partner can see this view. | FR-038 | Medium | slice-4 | S4 | SCRUM-78 (created) |

### E09 Club rules chatbot

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-044 | Task | Chatbot on AWS Bedrock: own club's rules only, API-only access, read-only tools | Chatbot holds no data credentials, calls the API with the user's session, retrieval is per club in code, no tool lets the model pick a club, answers show the rule used. The prompt holds only the question and at most 5 rule extracts from the current version, with no names, member IDs, emails or club name (SR-081). Retrieval reads embeddings from B-081 under the row rules (D17). | Done when 'use Club B' in a message is ignored and no prompt dump contains a token. Test: T-12. Must NOT: a captured prompt (test environment, seeded data) contains a name, email, member ID or club name. | FR-025, FR-026, FR-028, NFR-022, SR-038, SR-039, SR-040, SR-081, INF-11 | Highest | slice-4,security-req | S4 | SCRUM-13 (updated) |
| B-045 | Task | Output handling, guardrails and refusal policy | Model output escaped, no external images or links, length limited. Refuses advice, other clubs and out-of-scope questions. | Done when a rules document saying 'ignore all instructions' gives a refusal. Test: T-12. | SR-041, SR-042 | Highest | slice-4,security-req | S4 | SCRUM-79 (created) |
| B-046 | Task | Evaluation suite in the pipeline | At least 100 cases: injection, cross-club questions with a second club present, prompt extraction, tool misuse, advice, cost abuse. Cross-club failure blocks release. | Done when it runs on every prompt, model, guardrail or tool change. Test: T-12. | SR-043 | Highest | slice-4,security-req | S4 | SCRUM-80 (created) |
| B-047 | Task | Model decision record, pinned version, region and resilience | Close C-09, record model, region, routing and no-training terms. Pin the version. The app works when the chatbot is down. | Done when the decision record exists and the chatbot outage test leaves the rest of the app working. | NFR-007, NFR-026, SR-044 | High | slice-4,security-req | S4 | SCRUM-81 (created) |
| B-048 | Task | Cost caps, rate limits, kill switch, AI notice and no text storage | Per-club, per-user and total limits enforced before the model is called. Per-club and global switch. Users told it is an AI. Question text not stored. Bedrock model invocation logging is off in every account, with a configuration rule that alerts if it is switched on (SR-084). | Done when exceeding each limit is refused with an alarm. Must NOT: question text appears in stores or logs. Must NOT: invocation logging is on in any account. | FR-029, NFR-016, SR-045, SR-046, SR-047, SR-084 | High | slice-4,security-req | S4 | SCRUM-82 (created) |
| B-049 | Story | Chatbot opens a vote for a Treasurer after confirmation | As a Treasurer I ask the chatbot to open a vote and confirm it on screen. Only after the evaluation suite passes. | Given I confirm the parameters shown, when I confirm, then the vote opens and is audit logged. Must NOT: words from the model confirm; changing a parameter after confirming still opens it. | FR-027, SR-040 | Medium | slice-4,security-req | S4 | SCRUM-83 (created) |
| B-081 | Task | Club rule embeddings: per club, versioned and deleted with the rules | Embeddings are made from each stored rules version at upload and kept in a club-owned table (pgvector) with forced row rules; they carry the rules version ID, are replaced when the rules change and are deleted with the rules document and the club (D17). | Given Harbourside rules seeded to closely match a Northgate question, then they are never returned to Northgate. Must NOT: orphan embeddings remain after a close-down dry run. | SR-079, SR-080, INF-11, FR-053, NFR-008 | Highest | slice-4,security-req | S4 | SCRUM-84 (created) |

### E10 Notifications, export and leaving a club

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-050 | Story | Email notifications | As a Member I get an email when a vote opens or closes or minutes are uploaded. Event type and link only. | Given a vote opens, when email goes out, then it holds no club content. Must NOT: the link works without the right club's session. | FR-039, SR-072 | Medium | later,security-req | Later | SCRUM-95 (created) |
| B-051 | Story | Treasurer exports club records | As a Treasurer I export holdings, trades, votes and minutes through a short-lived link. | Given an export, when opened after 15 minutes, then it fails. Must NOT: a cell starting with = stays a formula. | FR-040, SR-036 | Medium | later,security-req | Later | SCRUM-96 (created) |
| B-052 | Story | Club close-down | As a Treasurer and Admin we close a club with a final export, then deletion after retention. | Given a closed club past retention, when the job runs, then its data is deleted but audit entries in retention stay. Must NOT: an open club's data is deleted. | FR-041, NFR-008 | Medium | later | Later | SCRUM-97 (created) |
| B-053 | Story | Member data correction and deletion requests | As an Admin I handle a member's request within one month with a logged record, without breaking the audit trail. | Given a deleted member, when votes are read, then "former member" shows and the audit chain verifies. Must NOT: a deletion request breaks the audit chain. | FR-042, SR-070 | High | launch,security-req | Launch | SCRUM-87 (created) |

### E11 Reporting and subscriptions

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-054 | Story | Monthly goal summary from counters | As an Admin I see the monthly figures for goals G-01, G-03, G-04 and G-05 from counters, with no access to club content. Reads the counters written from slice 2 by B-078. | Given a month, when I open the summary, then figures show and no club content is readable. Must NOT: the summary query bypasses the row rules. | FR-047, INF-18 | Medium | before-charging | Billing | SCRUM-98 (created) |
| B-055 | Story | Subscription billing and plan limits | As an Admin and Treasurer I manage plans, trials, invoices and plan limits through a payment provider. Card details never stored here. | Given a forged webhook, when received, then it is rejected. Must NOT: card data is stored; the provider reads club content. | FR-048, SR-073, INF-20 | Medium | before-charging,security-req | Billing | SCRUM-99 (created) |

### E12 Platform foundations and delivery

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-056 | Task | Cloud accounts, hardware-key MFA, infrastructure as code and hardened managed services | Separate development, test, production and audit-archive accounts. No long-lived human keys. Private databases, encryption, blocked public storage. Development is local (PostgreSQL in Docker, a development user pool). One test account is created only when needed and holds seeded data only. Production and the audit archive are separate accounts. No environment shares a user pool, key or secret with production (SR-086, D18). | Done when the account structure and infrastructure scan pass. Must NOT: a production token is accepted by test, or the reverse. | NFR-025, NFR-036, SR-063, SR-068, SR-086, INF-16 | High | slice-1,security-req | S1 | SCRUM-36 (created) |
| B-057 | Task | Secrets, protected branch, scanning, SBOM and fix times | Secrets store, push scanning, required checks, locked dependencies, SBOM per release, short-lived pipeline credentials, fix targets. | Done when a seeded secret is caught and a critical vulnerable package blocks the build. Test: T-10. | NFR-015, NFR-036, SR-064, SR-065, SR-066, INF-13 | High | slice-1,security-req | S1 | SCRUM-37 (created) |
| B-058 | Task | Web and API baseline to ASVS Level 2 | ASVS coverage table, headers, CSRF, origin rules, input checks, rate limits, error handling, API specification as source of truth. | Done when scanners run in the pipeline and an unlisted route fails the build. Test: T-10, T-11. | NFR-018, SR-053, SR-054, SR-055, SR-056, SR-057, SR-058, INF-17 | High | slice-1,security-req | S1 | SCRUM-38 (created) |
| B-059 | Task | Operational logs, canary test and observability | Two log streams, short IP retention, canary strings never appear in logs. | Done when the canary search over logs after the suite finds nothing. Test: T-06. | NFR-014, SR-059, INF-14 | High | slice-1,security-req | S1 | SCRUM-39 (created) |
| B-060 | Task | Accessibility, browsers, phone screens and usability | WCAG 2.2 AA, latest two versions of Chrome, Edge, Safari, Firefox, phone layout, record a trade in under 2 minutes. | Done when an accessibility scan passes and a first-time Treasurer test meets the target. | NFR-010, NFR-011, NFR-012 | Medium | slice-2 | S2 | SCRUM-57 (created) |
| B-061 | Task | Performance, scale and availability targets | 95% of pages under 2 seconds, chatbot starts within 10 seconds, 100 clubs with room for 10 times, 99.0% monthly availability. | Done when a load test meets the targets for 1,500 users. | NFR-001, NFR-002, NFR-003, INF-02 | Medium | slice-2 | S2 | SCRUM-58 (created) |
| B-062 | Task | Time, currency and number handling | Pounds sterling, times stored in UTC and shown in UK time, defined precision, tests across both clock-change dates. | Done when deadline tests pass across both clock changes. Must NOT: a negative or overflowing quantity is accepted. | NFR-013, SR-055 | High | slice-2 | S2 | SCRUM-59 (created) |
| B-063 | Task | Operating model: support hours, incident owner, status page, runbooks | Named incident owner, support hours, status page and written restore runbooks. | Done when the runbooks exist and the incident owner is named. | NFR-028 | Medium | slice-3 | S3 | SCRUM-72 (created) |
| B-065 | Task | Backups and point-in-time recovery with a quarterly restore test | Daily backups and point-in-time recovery to 15 minutes. Restore drill every quarter. | Done when a drill restores to within 15 minutes of a chosen time. Test: T-14. | NFR-006, NFR-021, SR-008, INF-15 | High | slice-2,security-req | S2 | SCRUM-60 (created) |
| B-076 | Task | Private network with one NAT gateway and HTTPS-only egress | Application tasks and the database in private subnets; one NAT gateway for outbound calls, limited to HTTPS by security group; the free S3 gateway endpoint; no interface endpoints at launch (DQ-13). Shared load balancer routes by host name; unknown hosts get 404. | Done when an infrastructure check shows no public IPs on tasks or the database and egress other than HTTPS is blocked. Must NOT: the database is reachable from the internet. | INF-21, NFR-025, SR-068 | High | slice-1,security-req | S1 | SCRUM-41 (created) |
| B-077 | Task | Cost monitoring and budget alerts by environment | Monthly cost by environment against the £250 ceiling (chatbot £50, development and test £30, production and audit £170), with budget alerts at 80% and 100%. Check the production estimate in the AWS Pricing Calculator before slice 1 deploys. Replaces draft item B-064 (Q8 is answered). | Done when the budgets exist and a test alert reaches the owner. Must NOT: an environment runs without a budget. | NFR-017, INF-19 | High | slice-1 | S1 | SCRUM-42 (created) |

### E13 Safe to launch

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-066 | Task | Detection rules and drills | Alerts within 5 minutes for cross-club denials, grants, break-glass, audit chain breaks, retention runs, sign-in spikes, feed failures, held prices, chatbot caps, archive and admin changes. | Done when each rule fires in a drill within 5 minutes. Test: T-15. | NFR-034, SR-060 | High | slice-3,security-req | S3 | SCRUM-73 (created) |
| B-067 | Task | Kill switches | Read-only mode, per-club suspend, chatbot, exports and each partner key, each usable in under 5 minutes. | Done when each switch is tested and the test is repeated quarterly. | NFR-035, SR-062 | High | slice-3,security-req | S3 | SCRUM-74 (created) |
| B-068 | Task | Incident runbook and cross-club tabletop | Severity levels, containment within an hour, decision rights, evidence handling, how clubs are told, the 72-hour regulator question with advice. | Done when the runbook is agreed and a tabletop of the cross-club scenario is held. Test: T-16. | NFR-035, SR-061 | High | launch,security-req | Launch | SCRUM-88 (created) |
| B-069 | Task | Privacy governance and legal advice (Q7) | Impact screening, data inventory, controller and processor roles, privacy notice, processor terms, fee check. Qualified advice on regulated activity (Q7). | Done when the records exist and advice is logged before any real data. | NFR-037, SR-069, SR-071 | High | launch,security-req | Launch | SCRUM-89 (created) |
| B-070 | Task | Trust labelling and wording review | Entries are labelled as recorded by the club, not verified with a broker. Wording reviewed with advice. | Done when the wording is reviewed and no text implies verification. | SR-074 | Medium | launch,security-req | Launch | SCRUM-90 (created) |
| B-071 | Task | Independent penetration test | Independent test covering club separation and the chatbot before the first real club. | Done when the report has no open high findings. Test: T-17. | NFR-039 | Highest | launch,security-req | Launch | SCRUM-91 (created) |
| B-072 | Task | Owner signs the release gate and accepts the residual risks | Owner accepts or rejects residual risks R-01 to R-11 in writing and confirms each gate. | Done when the register is signed and no High challenge is open. | NFR-018 | High | launch,security-req | Launch | SCRUM-92 (created) |
| B-073 | Task | Keep the HLD current and draw journeys J2 to J6 and data flows DF-2 to DF-6 | Redraw the architecture diagram for D1 to D14, trust boundaries TB1 to TB12, the audit archive, the price feed service and the chatbot as an API client. HLD v2.3, journey J1 and data flows level 0 and DF-1 are done (14 Dec 2026). Remaining: journeys J2 record a trade and J3 propose and vote (before slice 2), J4 read minutes, J5 ask the chatbot and J6 staff access (before slices 3 and 4), with data flows DF-2 to DF-6 to match. | Done when the diagram is checked against the security requirements. Done when each journey and data flow exists before its slice starts and shows where the club is decided and the denied path. | NFR-018, NFR-019, NFR-025 | High | slice-1 | S1 | SCRUM-15 (updated) |
| B-074 | Task | Company pages in Confluence and publish requirements v0.8 | Keep the company pages current on the owner's go. Publish requirements v0.8 and the security review v0.3 to Confluence once pull request #4 is merged. | Done when the Requirements page matches v0.5. Done when the Requirements page matches v0.8. | n/a | Low | slice-1 | S1 | SCRUM-16 (updated) |
| B-082 | Task | Owner sets the pre-launch budget (Q19) | Owner decision: the one-off budget for the penetration test (NFR-039) and legal advice (Q7), outside the £250 running-cost ceiling. | Done when a number is recorded in the Decisions log before slice 4. | Q19, NFR-039 | Medium | slice-4,decision | S4 | SCRUM-85 (created) |

## 5. Traceability: requirement to backlog item

Generated from the linked IDs on each item (draft v0.3, 18 Dec 2026, from requirements v0.10 and security review round 3). Every FR, NFR, SR and INF ID has at least one item. SR-063 is superseded by SR-086.

### Functional requirements

| Requirement | Backlog items |
| --- | --- |
| FR-001 | B-002 |
| FR-002 | B-001 |
| FR-003 | B-003, B-005 |
| FR-004 | B-001 |
| FR-005 | B-003 |
| FR-006 | B-016 |
| FR-007 | B-016 |
| FR-008 | B-018, B-038 |
| FR-009 | B-017 |
| FR-010 | B-014 |
| FR-011 | B-014, B-025 |
| FR-012 | B-015 |
| FR-013 | B-014 |
| FR-014 | B-020 |
| FR-015 | B-021 |
| FR-016 | B-021, B-022, B-079 |
| FR-017 | B-023 |
| FR-018 | B-023, B-025 |
| FR-019 | B-020 |
| FR-020 | B-024 |
| FR-021 | B-030 |
| FR-022 | B-030, B-031 |
| FR-023 | B-029 |
| FR-024 | B-032 |
| FR-025 | B-044 |
| FR-026 | B-044 |
| FR-027 | B-049 |
| FR-028 | B-044 |
| FR-029 | B-048 |
| FR-030 | B-034 |
| FR-031 | B-035 |
| FR-032 | B-034 |
| FR-033 | B-025, B-035 |
| FR-034 | B-039 |
| FR-035 | B-040 |
| FR-036 | B-042 |
| FR-037 | B-040 |
| FR-038 | B-043 |
| FR-039 | B-050 |
| FR-040 | B-051 |
| FR-041 | B-052 |
| FR-042 | B-027, B-053 |
| FR-043 | B-019, B-022 |
| FR-044 | B-012, B-013 |
| FR-045 | B-037 |
| FR-046 | B-035 |
| FR-047 | B-054, B-078 |
| FR-048 | B-055 |
| FR-049 | B-041 |
| FR-050 | B-004 |
| FR-051 | B-002, B-003 |
| FR-052 | B-024 |
| FR-053 | B-030, B-032, B-081 |

### Non-functional requirements

| Requirement | Backlog items |
| --- | --- |
| NFR-001 | B-061 |
| NFR-002 | B-061 |
| NFR-003 | B-061 |
| NFR-004 | B-025, B-028 |
| NFR-005 | B-025 |
| NFR-006 | B-065, B-083 |
| NFR-007 | B-047 |
| NFR-008 | B-028, B-052, B-083, B-081 |
| NFR-009 | B-018, B-042 |
| NFR-010 | B-060 |
| NFR-011 | B-060 |
| NFR-012 | B-016, B-060 |
| NFR-013 | B-022, B-062, B-079 |
| NFR-014 | B-010, B-059, B-075 |
| NFR-015 | B-010, B-057 |
| NFR-016 | B-048 |
| NFR-017 | B-077 |
| NFR-018 | B-058, B-072, B-073 |
| NFR-019 | B-006, B-007, B-010, B-073 |
| NFR-020 | B-027 |
| NFR-021 | B-065 |
| NFR-022 | B-044 |
| NFR-023 | B-033 |
| NFR-024 | B-026 |
| NFR-025 | B-056, B-073, B-076 |
| NFR-026 | B-047 |
| NFR-027 | B-008 |
| NFR-028 | B-063 |
| NFR-029 | B-027 |
| NFR-030 | B-035, B-078 |
| NFR-031 | B-035 |
| NFR-032 | B-036 |
| NFR-033 | B-009 |
| NFR-034 | B-066 |
| NFR-035 | B-067, B-068 |
| NFR-036 | B-056, B-057 |
| NFR-037 | B-069 |
| NFR-038 | B-036 |
| NFR-039 | B-071, B-082 |

### Security and privacy requirements

| Requirement | Backlog items |
| --- | --- |
| SR-001 | B-006 |
| SR-002 | B-006 |
| SR-003 | B-007 |
| SR-004 | B-006, B-007 |
| SR-005 | B-005, B-010, B-075 |
| SR-006 | B-006 |
| SR-007 | B-036 |
| SR-008 | B-036, B-065 |
| SR-009 | B-008 |
| SR-010 | B-001, B-033 |
| SR-011 | B-001, B-033 |
| SR-012 | B-001 |
| SR-013 | B-001, B-002 |
| SR-014 | B-001 |
| SR-015 | B-001 |
| SR-016 | B-003 |
| SR-017 | B-003, B-005 |
| SR-018 | B-002 |
| SR-019 | B-035 |
| SR-020 | B-035 |
| SR-021 | B-033 |
| SR-022 | B-035 |
| SR-023 | B-014, B-025 |
| SR-024 | B-014, B-025 |
| SR-025 | B-026 |
| SR-026 | B-025 |
| SR-027 | B-028 |
| SR-028 | B-020, B-021, B-022, B-079 |
| SR-029 | B-021, B-023 |
| SR-030 | B-019, B-022 |
| SR-031 | B-024 |
| SR-032 | B-029 |
| SR-033 | B-029 |
| SR-034 | B-013, B-029, B-080 |
| SR-035 | B-031, B-080 |
| SR-036 | B-051 |
| SR-037 | B-011 |
| SR-038 | B-044 |
| SR-039 | B-044 |
| SR-040 | B-044, B-049 |
| SR-041 | B-045 |
| SR-042 | B-045 |
| SR-043 | B-046 |
| SR-044 | B-047 |
| SR-045 | B-048 |
| SR-046 | B-048 |
| SR-047 | B-048 |
| SR-048 | B-040 |
| SR-049 | B-041 |
| SR-050 | B-042 |
| SR-051 | B-040 |
| SR-052 | B-038 |
| SR-053 | B-058 |
| SR-054 | B-058 |
| SR-055 | B-013, B-058, B-062 |
| SR-056 | B-058 |
| SR-057 | B-058 |
| SR-058 | B-058 |
| SR-059 | B-059 |
| SR-060 | B-066, B-075 |
| SR-061 | B-068 |
| SR-062 | B-067 |
| SR-063 | superseded by SR-086 |
| SR-064 | B-057 |
| SR-065 | B-057 |
| SR-066 | B-057 |
| SR-067 | B-009 |
| SR-068 | B-056, B-076 |
| SR-069 | B-069 |
| SR-070 | B-053 |
| SR-071 | B-069 |
| SR-072 | B-050 |
| SR-073 | B-055 |
| SR-074 | B-070 |
| SR-075 | B-003, B-007, B-010 |
| SR-076 | B-002 |
| SR-077 | B-010, B-075 |
| SR-078 | B-001 |
| SR-079 | B-081 |
| SR-080 | B-081 |
| SR-081 | B-044 |
| SR-082 | B-022, B-079 |
| SR-083 | B-031, B-080 |
| SR-084 | B-048 |
| SR-085 | B-078 |
| SR-086 | B-056 |
| SR-087 | B-001, B-003 |
| SR-088 | B-006, B-010 |
| SR-089 | B-028, B-036, B-053, B-065, B-073, B-083 |
| SR-090 | B-026, B-073 |
| SR-091 | B-033, B-063 |
| SR-092 | B-021, B-022, B-073 |
| SR-093 | B-021, B-022, B-027 |
| SR-094 | B-001 |

### Infrastructure needs

| Requirement | Backlog items |
| --- | --- |
| INF-01 | B-001, B-007 |
| INF-02 | B-061 |
| INF-03 | B-033 |
| INF-04 | B-006 |
| INF-05 | B-025 |
| INF-06 | B-026 |
| INF-07 | B-080 |
| INF-08 | B-079 |
| INF-09 | B-002 |
| INF-10 | B-040 |
| INF-11 | B-044, B-081 |
| INF-12 | B-031, B-080 |
| INF-13 | B-057 |
| INF-14 | B-059 |
| INF-15 | B-065 |
| INF-16 | B-056 |
| INF-17 | B-058 |
| INF-18 | B-054, B-078 |
| INF-19 | B-077 |
| INF-20 | B-055 |
| INF-21 | B-033, B-076 |

## 6. Order of creation after approval

1. Create epics E01 to E13 and link each to SCRUM-5.
2. Create the 70 new items under their epics, in slice order (S1 first), with the B-ID, criteria and requirement IDs in each description and the labels from section 4.
3. Update SCRUM-6 to SCRUM-16 as listed in section 2 and move them under their epics.
4. Comment the B-ID on every issue, and report every key created, changed and left alone.
5. Write the slice 1 build brief for Claude Code from the approved items only.

## 7. Created in Jira (14 Dec 2026)

Project SCRUM. Stories are created as Tasks labelled `story` (the project has no Story type). Every epic is linked to SCRUM-5 with "relates to". Every item sits under its epic, and its description carries the B-ID, acceptance criteria and requirement IDs.

| Draft ID | Jira key | Draft ID | Jira key | Draft ID | Jira key |
| --- | --- | --- | --- | --- | --- |
| E01 | SCRUM-17 | E02 | SCRUM-18 | E03 | SCRUM-19 |
| E04 | SCRUM-20 | E05 | SCRUM-21 | E06 | SCRUM-22 |
| E07 | SCRUM-23 | E08 | SCRUM-24 | E09 | SCRUM-25 |
| E10 | SCRUM-26 | E11 | SCRUM-27 | E12 | SCRUM-28 |
| E13 | SCRUM-29 | B-001 | SCRUM-7 | B-002 | SCRUM-30 |
| B-003 | SCRUM-31 | B-004 | SCRUM-63 | B-005 | SCRUM-6 |
| B-006 | SCRUM-10 | B-007 | SCRUM-32 | B-008 | SCRUM-33 |
| B-009 | SCRUM-34 | B-010 | SCRUM-14 | B-011 | SCRUM-35 |
| B-012 | SCRUM-43 | B-013 | SCRUM-93 | B-014 | SCRUM-44 |
| B-015 | SCRUM-64 | B-016 | SCRUM-45 | B-017 | SCRUM-46 |
| B-018 | SCRUM-47 | B-019 | SCRUM-48 | B-020 | SCRUM-49 |
| B-021 | SCRUM-50 | B-022 | SCRUM-51 | B-023 | SCRUM-52 |
| B-024 | SCRUM-53 | B-025 | SCRUM-9 | B-026 | SCRUM-54 |
| B-027 | SCRUM-55 | B-028 | SCRUM-86 | B-029 | SCRUM-11 |
| B-030 | SCRUM-65 | B-031 | SCRUM-66 | B-032 | SCRUM-67 |
| B-033 | SCRUM-8 | B-034 | SCRUM-68 | B-035 | SCRUM-69 |
| B-036 | SCRUM-56 | B-037 | SCRUM-70 | B-038 | SCRUM-71 |
| B-039 | SCRUM-94 | B-040 | SCRUM-12 | B-041 | SCRUM-76 |
| B-042 | SCRUM-77 | B-043 | SCRUM-78 | B-044 | SCRUM-13 |
| B-045 | SCRUM-79 | B-046 | SCRUM-80 | B-047 | SCRUM-81 |
| B-048 | SCRUM-82 | B-049 | SCRUM-83 | B-050 | SCRUM-95 |
| B-051 | SCRUM-96 | B-052 | SCRUM-97 | B-053 | SCRUM-87 |
| B-054 | SCRUM-98 | B-055 | SCRUM-99 | B-056 | SCRUM-36 |
| B-057 | SCRUM-37 | B-058 | SCRUM-38 | B-059 | SCRUM-39 |
| B-060 | SCRUM-57 | B-061 | SCRUM-58 | B-062 | SCRUM-59 |
| B-063 | SCRUM-72 | B-065 | SCRUM-60 | B-066 | SCRUM-73 |
| B-067 | SCRUM-74 | B-068 | SCRUM-88 | B-069 | SCRUM-89 |
| B-070 | SCRUM-90 | B-071 | SCRUM-91 | B-072 | SCRUM-92 |
| B-073 | SCRUM-15 | B-074 | SCRUM-16 | B-075 | SCRUM-40 |
| B-076 | SCRUM-41 | B-077 | SCRUM-42 | B-078 | SCRUM-61 |
| B-079 | SCRUM-62 | B-080 | SCRUM-75 | B-081 | SCRUM-84 |
| B-082 | SCRUM-85 | B-083 | SCRUM-100 |  |  |

Counts: 13 epics and 70 items created (SCRUM-17 to SCRUM-99), 11 items updated (SCRUM-6 to SCRUM-16), SCRUM-5 kept as the umbrella, nothing deleted.

v0.3 (18 Dec 2026): B-083 created as SCRUM-100 under E05 (SCRUM-21); 20 items changed (section 8); nothing deleted.

## 8. Backlog v0.3 change set (approved and applied 18 Dec 2026)

*Fictional company for training purposes. Approved by the owner on 18 Dec 2026 and applied in Jira the same day: the 20 descriptions were extended (nothing removed), `security-req` added to SCRUM-72, and B-083 created as SCRUM-100. Checked by JQL. The CSV marks each item "Changed (v0.3, applied 18 Dec 2026)".*

**Why:** architecture review round 4 (C-59 to C-72), requirements v0.10, security review round 3 (SC-35 to SC-41, SR-087 to SR-094) and your decisions D21 to D24, DQ-16 and DQ-17.

**Summary:** 20 items change (new text and acceptance criteria added to the description, linked IDs updated), 1 item is added, 0 are retired, the other 61 items are kept. Traceability (section 5) has no gaps.

**Highest-risk changes:**
- B-006 (SCRUM-10) and B-010 (SCRUM-14): the isolation suite runs as the app database role, never the superuser (SR-088, finding F-01 on pull request #5). Without this, every Northgate versus Harbourside test passes even with a broken row rule.
- B-001 (SCRUM-7) and B-003 (SCRUM-31): Treasurer actions need MFA set up, "remember this device" off, sessions revoked on role change (SR-087, SR-094).
- B-021 and B-027 (SCRUM-50, SCRUM-55): no vote choice or reversible hash in audit entries while a vote is open (SR-093).
- B-083 (new): the deletion ledger, so a restore never brings deleted data back (SR-089).

**Slice 1 items affected:** B-001, B-002, B-003, B-006, B-010, B-056, B-073, B-077.

| Draft ID | Jira | Change | Linked IDs added |
| --- | --- | --- | --- |
| B-001 | SCRUM-7 | **Sign in and out, with multi-factor sign-in for Treasurers.** Password rules set in Cognito, no app password screens; Treasurer actions check MFA is set up with "remember this device" off; server-side session and 15-minute tokens with revocation; record what Cognito's tokens contain. | SR-087, SR-094, DQ-16 |
| B-002 | SCRUM-30 | **Invite a person to the club and join it.** Until a domain is chosen (D23), the email service stays in its sandbox and sends invitations only to verified fake test addresses (INF-09, SC-40). | D23 |
| B-003 | SCRUM-31 | **Manage membership: remove a member, hand over the Treasurer role, leave a club.** A person has at most one active membership at a time and none after leaving or removal; past memberships are kept (FR-003). | SR-087 |
| B-006 | SCRUM-10 | **Database design with forced row rules and a non-owner app role.** Two database roles: a migration role that creates the schema and is used only by migrations, and the app role that owns no tables, is not a superuser and has no BYPASSRLS (SR-088). | SR-088, Q20 |
| B-010 | SCRUM-14 | **Cross-club test suite in the pipeline.** The suite connects as the app database role, never as the superuser or the migration role. | SR-088 |
| B-021 | SCRUM-50 | **Cast and change a vote while it is open.** Casting or changing a vote is refused by the database once the deadline has passed, whatever the close job has done (FR-016, SR-092). | FR-016, SR-092, SR-093 |
| B-022 | SCRUM-51 | **Votes close automatically and safely.** The close job only records the result; it is never what stops late votes (SR-092). | SR-092, SR-093 |
| B-026 | SCRUM-54 | **Hash chain and locked archive in a separate cloud account.** The hash chain runs per club; each night a platform record of every club's latest hash goes to the locked archive. | SR-090 |
| B-027 | SCRUM-55 | **Personal details held apart; audit holds IDs and hashes only.** Audit entries never hold a vote choice or a hash of one. | SR-093, DQ-17 |
| B-028 | SCRUM-86 | **Retention and deletion job with its own role.** Every deletion the job makes writes an entry to the deletion ledger (B-083, SR-089). | SR-089 |
| B-033 | SCRUM-8 | **Separate staff sign-in and admin portal.** With no custom domain (D23), the admin portal has its own content delivery distribution and default address, with its own WAF rules and IP allow-list (about £5 a month, INF-21). | SR-091, D22, D23 |
| B-036 | SCRUM-56 | **Break-glass access, locked recovery environment and per-club restore.** Every restore applies the deletion ledger (B-083) before the restored copy is used, and logs that it did (SR-089). | SR-089 |
| B-050 | SCRUM-95 | **Email notifications.** SR-072 (authenticated sender with SPF, DKIM and DMARC) moves to the launch gate and needs a domain (D23). | D23 |
| B-053 | SCRUM-87 | **Member data correction and deletion requests.** Each erasure writes an entry to the deletion ledger (B-083, SR-089), so a later restore cannot bring the person back. | SR-089 |
| B-056 | SCRUM-36 | **Cloud accounts, hardware-key MFA, infrastructure as code and hardened managed services.** Correction: the account structure is local development, a test account created only when needed, production and the audit archive (SR-086). |  (removed SR-063) |
| B-063 | SCRUM-72 | **Operating model: support hours, incident owner, status page, runbooks.** Staff access recovery runbook (D22, SR-091): a named cloud administrator identity with its own hardware key (never root, never email-only) restores staff sign-in or edits the admin allow-list, never club access; each use is copied to the locked archive and alerts by phone. | SR-091, D22 |
| B-065 | SCRUM-60 | **Backups and point-in-time recovery with a quarterly restore test.** Point-in-time recovery and daily snapshots are kept 35 days, no longer (D21). | SR-089, D21 |
| B-066 | SCRUM-73 | **Detection rules and drills.** Alerts go by email and phone notification. | none |
| B-073 | SCRUM-15 | **Keep the HLD current and draw journeys J2 to J6 and data flows DF-2 to DF-6.** Round 4 (C-70, C-72): HLD v2.4 (deadline check, per-club audit chain, deletion ledger, admin distribution, backup retention); J2, J3, DF-2 (with the per-club chain and the ledger) and DF-3 (with the deadline check) before the slice 2 brief; and docs/architecture/roadmap.md with a founder launch checklist (SES production access, Bedrock model access, service quotas, branch protection, secret scanning, domain). | SR-089, SR-090, SR-092 |
| B-077 | SCRUM-42 | **Cost monitoring and budget alerts by environment.** Unit-cost targets against the £15 placeholder starter price (D24): subscriptions cover running costs from about 20 paying clubs; running cost per club under £1.50 by 200 clubs. | D24 |
| **B-083 (add)** | SCRUM-100, under E05 (SCRUM-21) | **Deletion ledger in the audit account, applied on every restore** (S2, High) | NFR-006, NFR-008, SR-089, D21 |

**How it was applied:** edit the 20 existing issues (append the v0.3 text and acceptance criteria to the description, update the "Traces to" line, add `security-req` where missing), create B-083 as a Task under SCRUM-21 with labels `security-req` and `slice-2`, then check by JQL and record the new key in section 7. Nothing is deleted.

**Not in this change set:** Q20 (PostgreSQL version) stays open and is named in B-006 as a decision before the first migration. The Confluence Decisions log, Business model and Requirements pages wait for your go.
