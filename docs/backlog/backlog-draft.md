# Jira backlog draft for approval (draft v0.1)

*Fictional company. Fake data only. Drafted by the product owner skill on 6 Dec 2026 from requirements v0.5 and the security review (draft v0.2). **Nothing has been created or changed in Jira.** Creation waits for the owner's one approval (section 1).*

## 1. Approval summary

| | Count | Detail |
| --- | --- | --- |
| New epics | 13 | E01 to E13, named for what a club would recognise |
| Stories | 36 | Each with Given / When / Then and a "must NOT happen" case |
| Tasks | 38 | Each with a "done when" and a test reference |
| **Add** (new items) | 63 + 13 epics | |
| **Change** (existing items, add criteria and links) | 10 | SCRUM-6 to SCRUM-15, moved under the new epics |
| **Keep** | 1 + epic SCRUM-5 | SCRUM-16 (extended to publishing), SCRUM-5 as the umbrella (see decision 1) |
| **Retire** | 4 | SCRUM-1 to SCRUM-4 are sample items. **Needs your explicit yes. I will not delete anything without it.** |
| Requirement coverage | FR-001 to FR-053, NFR-001 to NFR-039, SR-001 to SR-074 | Every ID appears in at least one item (section 5) |

**Highest-risk items** (priority Highest, label `security-req`): B-001, B-002, B-005, B-006, B-007, B-010, B-014, B-019, B-021, B-025, B-026, B-029, B-033, B-035, B-036, B-040, B-041, B-042, B-044, B-045, B-046, B-071. Items that depend on an open question: B-047 (C-09, model region), B-064 (Q8, cost ceiling), B-069 (Q7, legal advice).

### Decisions for you before I create anything

| # | Decision | Recommendation |
| --- | --- | --- |
| 1 | What happens to epic SCRUM-5 ("Quorum Club: build the investment club platform")? Jira epics cannot nest | Keep SCRUM-5 as the umbrella for release one and link the 13 new epics to it. Move SCRUM-6 to SCRUM-15 under the new epics. Do not delete it |
| 2 | Retire the sample items SCRUM-1 to SCRUM-4? | Yes, but only on your explicit yes. Otherwise they stay and clutter the board |
| 3 | How to show slices | Use the labels `slice-1` to `slice-4`, `launch`, `later` and `before-charging`, and plan sprints from them. Sprint 0 keeps its current items |
| 4 | Create them how | A CSV import (`backlog-draft.csv`) for the new items, then I update the ten changed items and link requirement IDs. I would check the import mapping with you first |
| 5 | Go | Say "approved" (or list changes) and I create epics first, then items under them, and report every key created, changed and left alone |

## 2. Existing Jira items and what I would do

| Key | Summary today | Action | Becomes |
| --- | --- | --- | --- |
| SCRUM-1 | Task 1 | Retire (needs your yes) | Nothing: sample item |
| SCRUM-2 | Task 2 | Retire (needs your yes) | Nothing: sample item |
| SCRUM-3 | Task 3 | Retire (needs your yes) | Nothing: sample item |
| SCRUM-4 | Subtask 2.1 | Retire (needs your yes) | Nothing: sample item |
| SCRUM-5 | Quorum Club: build the investment club platform (fictional) | Keep (decision 1) | Umbrella epic for release one |
| SCRUM-6 | Define the four app roles and their permissions | Change | B-005 Define the four roles and the permission matrix (deny by default) (epic E02) |
| SCRUM-7 | Build the public website with login (Member, Treasurer) | Change | B-001 Sign in and out, with multi-factor sign-in for Treasurers (epic E01) |
| SCRUM-8 | Build the separate admin portal (Auditor, Admin) | Change | B-033 Separate staff sign-in and admin portal (epic E07) |
| SCRUM-9 | Build the back-end API with role checks and an audit log | Change | B-025 Back-end API with role checks and an atomic audit log (epic E05) |
| SCRUM-10 | Set up the database for holdings and votes (two clubs) | Change | B-006 Database design with forced row rules and a non-owner app role (epic E02) |
| SCRUM-11 | Set up the file store for meeting minutes | Change | B-029 Private file store with scoped credentials, safe links and uploads (epic E06) |
| SCRUM-12 | Build the partner price-feed API | Change | B-040 Separate price feed service with a write-only database role (epic E08) |
| SCRUM-13 | Add the AI chatbot on AWS Bedrock (reads club rules, opens a vote) | Change | B-044 Chatbot on AWS Bedrock: own club's rules only, API-only access, read-only tools (epic E09) |
| SCRUM-14 | Test that Club A can never see Club B's data | Change | B-010 Cross-club test suite in the pipeline (epic E02) |
| SCRUM-15 | Draw the high-level design (HLD) in draw.io | Change | B-073 Redraw the high-level design with trust boundaries (epic E13) |
| SCRUM-16 | Write the Confluence pages (company story, business model, competitors, risk appetite, success metric) | Keep | B-074 Company pages in Confluence and publish requirements v0.5 (epic E13) |

## 3. Epics

| ID | Epic | What a club gets | First slice | Items |
| --- | --- | --- | --- | --- |
| E01 | Join and sign in to a club | Members and Treasurers join one club by invitation, sign in safely and manage who belongs. | S1 | 4 |
| E02 | Keep every club's data separate | The foundation that stops one club seeing another: database rules, roles, tests and seeded fake clubs. | S1 | 7 |
| E03 | Club holdings and trades | Treasurers record what the club owns and trades it makes. Members see current holdings, history and prices. | S2 | 7 |
| E04 | Club votes and decisions | Treasurers open proposals, members vote, results are recorded and linked to trades. | S2 | 6 |
| E05 | A record nobody can rewrite | Audit trail, append-only history, personal data held apart, retention and the locked archive. | S2 | 4 |
| E06 | Minutes and club rules | Upload and read minutes and the club's rules, kept as versions, with per-club search and safe files. | S3 | 4 |
| E07 | Admin portal and staff access | Separate staff portal for Admin and Auditor, with grants, logging, club management and recovery access. | S3 | 7 |
| E08 | Partner price feed | Partner prices come in through a separate, write-only service with checks, keys and a hold for odd prices. | S4 | 4 |
| E09 | Club rules chatbot | An AI chatbot on AWS Bedrock that answers from the user's own club rules, safely, with limits and evaluation. | S4 | 6 |
| E10 | Notifications, export and leaving a club | Emails, exports, club close-down and a member's data requests. | Later | 4 |
| E11 | Reporting and subscriptions | Monthly goal summary from counters and subscription billing. | Later | 2 |
| E12 | Platform foundations and delivery | Cloud accounts, pipeline, web and API baseline, backups, performance, accessibility and operating model. | S1 | 10 |
| E13 | Safe to launch | Detection, kill switches, incident plan, privacy governance, independent testing and the owner's risk sign-off. | Launch | 9 |

## 4. Stories and tasks

Columns follow the product owner skill, plus the slice. Priority: Highest (security-critical Must), High (Must), Medium (Should), Low (Could). Every item also carries the requirement IDs it traces to.

### E01 Join and sign in to a club

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-001 | Story | Sign in and out, with multi-factor sign-in for Treasurers | As a Treasurer or Member I sign in safely so that only I can act as me. Separate member identity pool, breached-password check, rate limits, session lifetimes, safe password and MFA reset. | Given a Treasurer without multi-factor set up, when they try to record a trade or open a proposal, then they are sent to set it up first. Must NOT: a member token works on the admin portal; a reset token works twice; a response reveals whether an email has an account. | FR-002, FR-004, SR-010, SR-011, SR-012, SR-013, SR-014, SR-015 | Highest | slice-1,security-req | S1 | Reuse SCRUM-7 (change: add criteria and links) |
| B-002 | Story | Invite a person to the club and join it | As a Treasurer I invite members by email so that only the right people join. Single-use token for one club, one role and one email, 72 hours, email verified, pending invites visible and revocable. | Given an invitation to ana@example.test, when someone else uses the link, or it is reused or expired, then no account is created. Must NOT: an email already in another club gets any message that reveals that club. | FR-001, FR-051, SR-018, SR-013 | Highest | slice-1,security-req | S1 | Add |
| B-003 | Story | Manage membership: remove a member, hand over the Treasurer role, leave a club | As a Treasurer I remove a member or hand over my role. As a member I can leave. Changes apply on the next request, a club always keeps one Treasurer, past votes show "former member". | Given a member removed mid-session, when they make the next request, then it is refused. Must NOT: the last Treasurer can be removed; removed members' past votes vanish. | FR-003, FR-005, FR-051, SR-016, SR-017 | High | slice-1,security-req | S1 | Add |
| B-004 | Story | Admin creates a club and the first Treasurer completes setup | As an Admin I create a club and invite its first Treasurer, who completes a setup checklist (voting settings, rules, opening holdings). | Given a new club, when the first Treasurer finishes the checklist, then voting settings, rules and opening holdings are recorded and audit logged. Must NOT: a club can open a proposal before its voting settings exist. | FR-050 | High | slice-3 | S3 | Add |

### E02 Keep every club's data separate

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-005 | Task | Define the four roles and the permission matrix (deny by default) | Written matrix for Member, Treasurer, Auditor, Admin, enforced on the server, with object-level checks and random object IDs. | Done when every role and endpoint has a test from the matrix. Must NOT: any endpoint is reachable without a role check. Test: T-01. | FR-003, SR-005, SR-017 | Highest | slice-1,security-req | S1 | Reuse SCRUM-6 (change) |
| B-006 | Task | Database design with forced row rules and a non-owner app role | Club ID on every club table, row rules switched on and forced, default no access, app role without bypass, migrations under a separate role, shared price schema separate. | Done when the pipeline fails on any club table without a forced rule and the app role cannot alter or disable a rule. Must NOT: the app role reads another club. Test: T-02, T-04. | NFR-019, SR-001, SR-002, SR-004, SR-006 | Highest | slice-1,security-req | S1 | Reuse SCRUM-10 (change: scope to design and rules) |
| B-007 | Task | Per-transaction club context and pooled-connection test | Club comes only from the verified session, set per transaction, cleared after. No API trusts a client club ID. Missing context returns nothing and alerts. | Done when 1,000 interleaved requests from two clubs over a small pool show zero cross reads. Must NOT: a foreign club ID in path, body or header changes what is read. Test: T-03. | SR-003, SR-004, NFR-019 | Highest | slice-1,security-req | S1 | Add |
| B-008 | Task | Data entity catalogue with owner and class, and a build check | Every table has an owner and a class (public, shared, club-private, staff-only). A table with no class fails the build. | Done when the catalogue exists and the check runs in the pipeline. Must NOT: a table ships unclassified. Test: T-04. | NFR-027, SR-009 | High | slice-1,security-req | S1 | Add |
| B-009 | Task | Seeded fake data tool with a production guard | Loads two fake clubs, users, holdings, votes and prices, with canary text in free-text fields. Refuses to run outside local or development. | Done when it runs locally and refuses in a production-like environment. Must NOT: the tool holds production credentials. Test: SR-067 check. | NFR-033, SR-067 | High | slice-1,security-req | S1 | Add |
| B-010 | Task | Cross-club test suite in the pipeline | Generated tests for every endpoint, role and object from the route list, database-level tests with app code skipped, and one test per path (files, links, search, exports, emails, logs, chatbot, partner API, restore). Blocks release. | Done when the build fails if an endpoint has no test and Club A cannot reach Club B on any listed path. Test: T-01 to T-06. | NFR-015, NFR-019, SR-005 | Highest | slice-1,security-req | S1 | Reuse SCRUM-14 (change: split into subtasks) |
| B-011 | Task | No shared caching of club data | Responses with club data are marked not to be cached by shared caches or the content network and are never keyed across users. | Done when header and cache tests pass. Must NOT: one user's response is served to another. | SR-037 | High | slice-1,security-req | S1 | Add |

### E03 Club holdings and trades

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-012 | Story | Record opening holdings | As a Treasurer I enter what the club already owns, clearly marked as an opening balance and audit logged, so the first screen is right. | Given a new club, when the Treasurer records opening holdings, then holdings show them marked as opening. Must NOT: an opening balance can be edited or deleted afterwards. | FR-044 | High | slice-2 | S2 | Add |
| B-013 | Story | Import trade history from a spreadsheet | As a Treasurer I import past trades from a spreadsheet so I do not retype years of history. Parsed as data, never as formulas. | Given a valid file, when imported, then trades appear marked as imported. Must NOT: a cell starting with = runs or a huge file is accepted. | FR-044, SR-034, SR-055 | Medium | later,security-req | Later | Add |
| B-014 | Story | Record a trade | As a Treasurer I record a buy or sell with asset, quantity, price, fees, date, note and the approved proposal, so the trail explains the holdings. The app never holds or moves money. | Given a closed approved proposal, when the Treasurer records the trade, then it is saved with an audit entry. Must NOT: a trade can be edited or deleted (mistakes are correcting entries); the trade saves if the audit entry fails. | FR-010, FR-011, FR-013, SR-023, SR-024 | Highest | slice-2,security-req | S2 | Add |
| B-015 | Story | Attach a supporting document to a trade | As a Treasurer I attach a contract note to a trade as evidence. | Given a trade, when I attach a PDF, then members of the club can open it. Must NOT: a member of another club can open it. | FR-012 | Low | slice-3 | S3 | Add |
| B-016 | Story | See current holdings with gain or loss | As a Member I see what the club owns, average cost, latest price with its as-of time, value and gain or loss, calculated from trades and opening holdings. | Given recorded trades, when a member opens holdings, then values match the trades. Must NOT: a holding can be typed in separately. | FR-006, FR-007, NFR-012 | High | slice-2 | S2 | Add |
| B-017 | Story | See the club's trade history | As a Member I read the club's trades, read only. | Given trades, when I open history, then I see only my club's. Must NOT: I can change an entry. | FR-009 | High | slice-2 | S2 | Add |
| B-018 | Story | Prices show an as-of time and out-of-date marking | As a Member I can tell how fresh a price is. End-of-day prices are out of date after 24 hours. | Given a price older than 24 hours, when shown, then it is marked out of date. Must NOT: an old price appears as current. | FR-008, NFR-009 | High | slice-2 | S2 | Add |

### E04 Club votes and decisions

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-019 | Story | Set structured voting settings | As a Treasurer I set quorum, majority, who may vote and the default deadline. Settings are versioned. | Given a proposal opened under version 3, when I change the quorum afterwards, then that proposal's stored result does not change. Must NOT: a result is calculated from today's settings. | FR-043, SR-030 | Highest | slice-2,security-req | S2 | Add |
| B-020 | Story | Open a proposal with a rationale | As a Treasurer I open a proposal for a trade with description, asset, buy or sell, size, deadline and rationale. | Given a Treasurer, when they open a proposal, then eligible voters are fixed at that moment. Must NOT: a member can open a proposal. | FR-014, FR-019, SR-028 | High | slice-2,security-req | S2 | Add |
| B-021 | Story | Cast and change a vote while it is open | As a Member I vote for, against or abstain and can change it until close. I see only my own vote and the turnout. | Given an open vote, when I change my vote, then my latest vote counts once. Must NOT: anyone but me sees my vote through the site, export, portal, chatbot, email, log or audit entry. | FR-015, SR-028, SR-029 | Highest | slice-2,security-req | S2 | Add |
| B-022 | Story | Votes close automatically and safely | As a Member I know a vote closes at its deadline or early when everyone has voted, with notice. Closing is safe if the job is late or runs twice and works across both clock changes. | Given the job runs twice, when a vote closes, then there is one result. Must NOT: an early close happens before every eligible member has voted. | FR-016, NFR-013, SR-028, SR-030 | High | slice-2,security-req | S2 | Add |
| B-023 | Story | See the result, and individual votes after close | As a Member I see the result and counts once closed. Individual votes become visible to the club only after close. A closed vote cannot be altered. | Given a closed vote, when I view it, then I see counts and individual votes. Must NOT: a closed vote can be edited by any role. | FR-017, FR-018, SR-029 | High | slice-2,security-req | S2 | Add |
| B-024 | Story | Link approved proposals to trades and flag trades without a vote | As a Member I can see which vote led to a trade. A trade without an approved vote needs a reason and shows "not approved by vote"; one that contradicts a closed vote is flagged. | Given a trade with no approved vote, when viewed or exported, then the flag and reason show. Must NOT: the flag is hidden in any view or export. | FR-020, FR-052, SR-031 | Medium | slice-2 | S2 | Add |

### E05 A record nobody can rewrite

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-025 | Task | Back-end API with role checks and an atomic audit log | Every state change and staff read writes an audit entry in the same transaction. No role can update or delete trades, votes or audit entries. Coverage check fails the build for an unclassified endpoint. | Done when a forced audit failure leaves no trade or vote saved, and every role fails to alter history. Test: T-07. | FR-011, FR-018, FR-033, NFR-004, NFR-005, SR-023, SR-024, SR-026 | Highest | slice-2,security-req | S2 | Reuse SCRUM-9 (change) |
| B-026 | Task | Hash chain and locked archive in a separate cloud account | Entries carry the previous hash, a nightly job verifies the chain, a copy is written within 5 minutes to locked storage in a separate account. | Done when deleting a locked object fails and tampering with a test row is detected within a day. Test: T-07. | NFR-024, SR-025 | Highest | slice-2,security-req | S2 | Add |
| B-027 | Task | Personal details held apart; audit holds IDs and hashes only | Member name and email in a separate record. Audit and vote entries hold member ID, event, time, club ID and content hashes only. | Done when deleting a seeded member leaves the audit chain valid and votes show "former member". Must NOT: free text or personal details appear in audit entries. | NFR-020, NFR-029, FR-042 | High | slice-2,security-req | S2 | Add |
| B-028 | Task | Retention and deletion job with its own role | Scheduled job for closed clubs past retention only, approved dry run first, alert on every run, cannot touch audit entries in retention. | Done when it cannot delete an open club or protected audit entries. Test: T-07. | NFR-008, NFR-004, SR-027 | High | launch,security-req | Launch | Add |

### E06 Minutes and club rules

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-029 | Task | Private file store with scoped credentials, safe links and uploads | Per-club scoped credentials, five-minute single-object links from a separate domain, content-checked and malware-scanned uploads, isolated text extraction worker. | Done when Club A's credentials are denied on Club B's keys and an EICAR test file is rejected. Test: T-05. | FR-023, SR-032, SR-033, SR-034 | Highest | slice-3,security-req | S3 | Reuse SCRUM-11 (change) |
| B-030 | Story | Upload and read meeting minutes, kept as versions | As a Treasurer I upload minutes with title and date; a replacement is a new version. As a Member I list and read them. | Given a replaced file, when members read minutes, then the new version shows and the old stays readable. Must NOT: a member of another club sees or searches them. | FR-021, FR-022, FR-053 | High | slice-3 | S3 | Add |
| B-031 | Story | Search the club's minutes | As a Member I search my club's minutes. | Given Club B's seeded minutes, when Club A searches those words, then nothing returns. Must NOT: a search result includes another club's text. | FR-022, SR-035 | Medium | slice-3,security-req | S3 | Add |
| B-032 | Story | Upload and update the club rules, kept as versions | As a Treasurer I upload the rules document. Earlier versions stay. The chatbot reads it; voting does not. | Given a new rules version, when saved, then uploader and time are recorded. Must NOT: the rules document changes a vote result. | FR-024, FR-053 | High | slice-3 | S3 | Add |

### E07 Admin portal and staff access

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-033 | Story | Separate staff sign-in and admin portal | As staff I use a separate portal on its own hostname with its own identity pool, hardware-key multi-factor sign-in and network restriction. | Given a staff token, when used on the member site, then it is refused (and the reverse). Must NOT: the portal is reachable from an unlisted source. | NFR-023, SR-010, SR-011, SR-021 | Highest | slice-3,security-req | S3 | Reuse SCRUM-8 (change) |
| B-034 | Story | Admin creates, suspends and closes clubs and manages accounts | As an Admin I manage clubs and accounts but cannot edit or delete trades, votes, minutes or audit entries. | Given a suspended club, when its users sign in, then access is refused. Must NOT: an Admin can alter a trade. | FR-030, FR-032 | High | slice-3 | S3 | Add |
| B-035 | Story | Auditor read-only view and approved, logged staff access grants | As staff I get a grant for one club, one reason, read only, at most 4 hours, and the club is told and can see it. While one person holds all roles, extra controls apply. | Given a grant for Club A, when I request Club B, or after expiry, then it is refused. Must NOT: staff read club content silently or through a role that spans clubs. | FR-031, FR-033, FR-046, NFR-030, NFR-031, SR-019, SR-020, SR-022 | Highest | slice-3,security-req | S3 | Add |
| B-036 | Task | Break-glass access, locked recovery environment and per-club restore | No standing human database login. Break-glass with reason and alert. Restores only into a locked environment removed after use. Per-club restore by script. | Done when a drill shows alert within 5 minutes and no other club's data reaches production after a restore. Test: T-14. | NFR-032, NFR-038, SR-007, SR-008 | Highest | slice-2,security-req | S2 | Add |
| B-037 | Story | Admin maintains the asset list | As an Admin I keep the list of assets that prices may be sent for. Shared data, not club data. | Given an unlisted asset, when a price arrives, then it is rejected and counted. Must NOT: a price is accepted for an unlisted asset. | FR-045 | High | slice-3 | S3 | Add |
| B-038 | Story | Admin enters prices manually | As an Admin I enter prices until the partner feed exists. They are marked as entered by staff and pass the same checks. | Given an out-of-range price, when entered, then it is held for review. Must NOT: a manual price is unmarked or unlogged. | FR-008, SR-052 | High | slice-3,security-req | S3 | Add |
| B-039 | Story | Admin sees each club's plan and limits | As an Admin I see a club's plan and limits. | Given a club, when I open it, then I see plan and limits and no club content. Must NOT: an Admin can read club content from this view. | FR-034 | Low | later | Later | Add |

### E08 Partner price feed

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-040 | Task | Separate price feed service with a write-only database role | Own entry point, network path and credentials. Role can write prices and read the asset list only. Returns nothing about clubs. | Done when a grant test and a direct attempt show no access to any club table. Test: T-04, T-13. | FR-035, FR-037, SR-048, SR-051 | Highest | slice-4,security-req | S4 | Reuse SCRUM-12 (change) |
| B-041 | Story | Partner keys, signing, replay checks, rotation and revocation | As an Admin I issue, rotate and revoke each partner's key. Requests are signed with a timestamp; stale or replayed ones are refused. | Given a revoked key, when it is used, then it fails at once. Must NOT: a key is stored in plain form or shown twice. | FR-049, SR-049 | Highest | slice-4,security-req | S4 | Add |
| B-042 | Story | Price checks, hold for odd prices and batch rollback | As an Admin I review prices that move more than 20% and can roll back a batch. Last good price shows as out of date if the feed fails. | Given a batch with one bad price, when received, then the batch is rejected as a whole and counted. Must NOT: a held price is shown. | FR-036, NFR-009, SR-050 | Highest | slice-4,security-req | S4 | Add |
| B-043 | Story | Admin sees feed health | As an Admin I see the last price received and how many were rejected. | Given a quiet feed, when I open feed health, then the gap shows. Must NOT: a partner can see this view. | FR-038 | Medium | slice-4 | S4 | Add |

### E09 Club rules chatbot

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-044 | Task | Chatbot on AWS Bedrock: own club's rules only, API-only access, read-only tools | Chatbot holds no data credentials, calls the API with the user's session, retrieval is per club in code, no tool lets the model pick a club, answers show the rule used. | Done when 'use Club B' in a message is ignored and no prompt dump contains a token. Test: T-12. | FR-025, FR-026, FR-028, NFR-022, SR-038, SR-039, SR-040 | Highest | slice-4,security-req | S4 | Reuse SCRUM-13 (change: launch read-only) |
| B-045 | Task | Output handling, guardrails and refusal policy | Model output escaped, no external images or links, length limited. Refuses advice, other clubs and out-of-scope questions. | Done when a rules document saying 'ignore all instructions' gives a refusal. Test: T-12. | SR-041, SR-042 | Highest | slice-4,security-req | S4 | Add |
| B-046 | Task | Evaluation suite in the pipeline | At least 100 cases: injection, cross-club questions with a second club present, prompt extraction, tool misuse, advice, cost abuse. Cross-club failure blocks release. | Done when it runs on every prompt, model, guardrail or tool change. Test: T-12. | SR-043 | Highest | slice-4,security-req | S4 | Add |
| B-047 | Task | Model decision record, pinned version, region and resilience | Close C-09, record model, region, routing and no-training terms. Pin the version. The app works when the chatbot is down. | Done when the decision record exists and the chatbot outage test leaves the rest of the app working. | NFR-007, NFR-026, SR-044 | High | slice-4,security-req | S4 | Add |
| B-048 | Task | Cost caps, rate limits, kill switch, AI notice and no text storage | Per-club, per-user and total limits enforced before the model is called. Per-club and global switch. Users told it is an AI. Question text not stored. | Done when exceeding each limit is refused with an alarm. Must NOT: question text appears in stores or logs. | FR-029, NFR-016, SR-045, SR-046, SR-047 | High | slice-4,security-req | S4 | Add |
| B-049 | Story | Chatbot opens a vote for a Treasurer after confirmation | As a Treasurer I ask the chatbot to open a vote and confirm it on screen. Only after the evaluation suite passes. | Given I confirm the parameters shown, when I confirm, then the vote opens and is audit logged. Must NOT: words from the model confirm; changing a parameter after confirming still opens it. | FR-027, SR-040 | Medium | slice-4,security-req | S4 | Add |

### E10 Notifications, export and leaving a club

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-050 | Story | Email notifications | As a Member I get an email when a vote opens or closes or minutes are uploaded. Event type and link only. | Given a vote opens, when email goes out, then it holds no club content. Must NOT: the link works without the right club's session. | FR-039, SR-072 | Medium | later,security-req | Later | Add |
| B-051 | Story | Treasurer exports club records | As a Treasurer I export holdings, trades, votes and minutes through a short-lived link. | Given an export, when opened after 15 minutes, then it fails. Must NOT: a cell starting with = stays a formula. | FR-040, SR-036 | Medium | later,security-req | Later | Add |
| B-052 | Story | Club close-down | As a Treasurer and Admin we close a club with a final export, then deletion after retention. | Given a closed club past retention, when the job runs, then its data is deleted but audit entries in retention stay. Must NOT: an open club's data is deleted. | FR-041, NFR-008 | Medium | later | Later | Add |
| B-053 | Story | Member data correction and deletion requests | As an Admin I handle a member's request within one month with a logged record, without breaking the audit trail. | Given a deleted member, when votes are read, then "former member" shows and the audit chain verifies. Must NOT: a deletion request breaks the audit chain. | FR-042, SR-070 | High | launch,security-req | Launch | Add |

### E11 Reporting and subscriptions

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-054 | Story | Monthly goal summary from counters | As an Admin I see the monthly figures for goals G-01, G-03, G-04 and G-05 from counters, with no access to club content. | Given a month, when I open the summary, then figures show and no club content is readable. Must NOT: the summary query bypasses the row rules. | FR-047 | Medium | before-charging | Billing | Add |
| B-055 | Story | Subscription billing and plan limits | As an Admin and Treasurer I manage plans, trials, invoices and plan limits through a payment provider. Card details never stored here. | Given a forged webhook, when received, then it is rejected. Must NOT: card data is stored; the provider reads club content. | FR-048, SR-073 | Medium | before-charging,security-req | Billing | Add |

### E12 Platform foundations and delivery

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-056 | Task | Cloud accounts, hardware-key MFA, infrastructure as code and hardened managed services | Separate development, test, production and audit-archive accounts. No long-lived human keys. Private databases, encryption, blocked public storage. | Done when the account structure and infrastructure scan pass. | NFR-025, NFR-036, SR-063, SR-068 | High | slice-1,security-req | S1 | Add |
| B-057 | Task | Secrets, protected branch, scanning, SBOM and fix times | Secrets store, push scanning, required checks, locked dependencies, SBOM per release, short-lived pipeline credentials, fix targets. | Done when a seeded secret is caught and a critical vulnerable package blocks the build. Test: T-10. | NFR-015, NFR-036, SR-064, SR-065, SR-066 | High | slice-1,security-req | S1 | Add |
| B-058 | Task | Web and API baseline to ASVS Level 2 | ASVS coverage table, headers, CSRF, origin rules, input checks, rate limits, error handling, API specification as source of truth. | Done when scanners run in the pipeline and an unlisted route fails the build. Test: T-10, T-11. | NFR-018, SR-053, SR-054, SR-055, SR-056, SR-057, SR-058 | High | slice-1,security-req | S1 | Add |
| B-059 | Task | Operational logs, canary test and observability | Two log streams, short IP retention, canary strings never appear in logs. | Done when the canary search over logs after the suite finds nothing. Test: T-06. | NFR-014, SR-059 | High | slice-1,security-req | S1 | Add |
| B-060 | Task | Accessibility, browsers, phone screens and usability | WCAG 2.2 AA, latest two versions of Chrome, Edge, Safari, Firefox, phone layout, record a trade in under 2 minutes. | Done when an accessibility scan passes and a first-time Treasurer test meets the target. | NFR-010, NFR-011, NFR-012 | Medium | slice-2 | S2 | Add |
| B-061 | Task | Performance, scale and availability targets | 95% of pages under 2 seconds, chatbot starts within 10 seconds, 100 clubs with room for 10 times, 99.0% monthly availability. | Done when a load test meets the targets for 1,500 users. | NFR-001, NFR-002, NFR-003 | Medium | slice-2 | S2 | Add |
| B-062 | Task | Time, currency and number handling | Pounds sterling, times stored in UTC and shown in UK time, defined precision, tests across both clock-change dates. | Done when deadline tests pass across both clock changes. Must NOT: a negative or overflowing quantity is accepted. | NFR-013, SR-055 | High | slice-2 | S2 | Add |
| B-063 | Task | Operating model: support hours, incident owner, status page, runbooks | Named incident owner, support hours, status page and written restore runbooks. | Done when the runbooks exist and the incident owner is named. | NFR-028 | Medium | slice-3 | S3 | Add |
| B-064 | Task | Owner sets the monthly cost ceiling (Q8) | Owner decision: infrastructure and chatbot cost ceiling for year one. | Done when a number is recorded in the decisions log. | NFR-017 | Medium | slice-3,decision | S3 | Add |
| B-065 | Task | Backups and point-in-time recovery with a quarterly restore test | Daily backups and point-in-time recovery to 15 minutes. Restore drill every quarter. | Done when a drill restores to within 15 minutes of a chosen time. Test: T-14. | NFR-006, NFR-021, SR-008 | High | slice-2,security-req | S2 | Add |

### E13 Safe to launch

| ID | Type | Summary | Description | Acceptance criteria | Linked IDs | Priority | Labels | Slice | Jira action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-066 | Task | Detection rules and drills | Alerts within 5 minutes for cross-club denials, grants, break-glass, audit chain breaks, retention runs, sign-in spikes, feed failures, held prices, chatbot caps, archive and admin changes. | Done when each rule fires in a drill within 5 minutes. Test: T-15. | NFR-034, SR-060 | High | slice-3,security-req | S3 | Add |
| B-067 | Task | Kill switches | Read-only mode, per-club suspend, chatbot, exports and each partner key, each usable in under 5 minutes. | Done when each switch is tested and the test is repeated quarterly. | NFR-035, SR-062 | High | slice-3,security-req | S3 | Add |
| B-068 | Task | Incident runbook and cross-club tabletop | Severity levels, containment within an hour, decision rights, evidence handling, how clubs are told, the 72-hour regulator question with advice. | Done when the runbook is agreed and a tabletop of the cross-club scenario is held. Test: T-16. | NFR-035, SR-061 | High | launch,security-req | Launch | Add |
| B-069 | Task | Privacy governance and legal advice (Q7) | Impact screening, data inventory, controller and processor roles, privacy notice, processor terms, fee check. Qualified advice on regulated activity (Q7). | Done when the records exist and advice is logged before any real data. | NFR-037, SR-069, SR-071 | High | launch,security-req | Launch | Add |
| B-070 | Task | Trust labelling and wording review | Entries are labelled as recorded by the club, not verified with a broker. Wording reviewed with advice. | Done when the wording is reviewed and no text implies verification. | SR-074 | Medium | launch,security-req | Launch | Add |
| B-071 | Task | Independent penetration test | Independent test covering club separation and the chatbot before the first real club. | Done when the report has no open high findings. Test: T-17. | NFR-039 | Highest | launch,security-req | Launch | Add |
| B-072 | Task | Owner signs the release gate and accepts the residual risks | Owner accepts or rejects residual risks R-01 to R-11 in writing and confirms each gate. | Done when the register is signed and no High challenge is open. | NFR-018 | High | launch,security-req | Launch | Add |
| B-073 | Task | Redraw the high-level design with trust boundaries | Redraw the architecture diagram for D1 to D14, trust boundaries TB1 to TB12, the audit archive, the price feed service and the chatbot as an API client. | Done when the diagram is checked against the security requirements. | NFR-018, NFR-019, NFR-025 | High | slice-1 | S1 | Reuse SCRUM-15 (change) |
| B-074 | Task | Company pages in Confluence and publish requirements v0.5 | Keep the company pages current and publish requirements v0.5 and the security review to Confluence on the owner's go. | Done when the Requirements page matches v0.5. | n/a | Low | slice-1 | S1 | Reuse SCRUM-16 (keep, extend to publishing) |

## 5. Traceability: requirement to backlog item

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
| FR-016 | B-022 |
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
| FR-043 | B-019 |
| FR-044 | B-012, B-013 |
| FR-045 | B-037 |
| FR-046 | B-035 |
| FR-047 | B-054 |
| FR-048 | B-055 |
| FR-049 | B-041 |
| FR-050 | B-004 |
| FR-051 | B-002, B-003 |
| FR-052 | B-024 |
| FR-053 | B-030, B-032 |

### Non-functional requirements

| Requirement | Backlog items |
| --- | --- |
| NFR-001 | B-061 |
| NFR-002 | B-061 |
| NFR-003 | B-061 |
| NFR-004 | B-025, B-028 |
| NFR-005 | B-025 |
| NFR-006 | B-065 |
| NFR-007 | B-047 |
| NFR-008 | B-028, B-052 |
| NFR-009 | B-018, B-042 |
| NFR-010 | B-060 |
| NFR-011 | B-060 |
| NFR-012 | B-016, B-060 |
| NFR-013 | B-022, B-062 |
| NFR-014 | B-059 |
| NFR-015 | B-010, B-057 |
| NFR-016 | B-048 |
| NFR-017 | B-064 |
| NFR-018 | B-058, B-072, B-073 |
| NFR-019 | B-006, B-007, B-010, B-073 |
| NFR-020 | B-027 |
| NFR-021 | B-065 |
| NFR-022 | B-044 |
| NFR-023 | B-033 |
| NFR-024 | B-026 |
| NFR-025 | B-056, B-073 |
| NFR-026 | B-047 |
| NFR-027 | B-008 |
| NFR-028 | B-063 |
| NFR-029 | B-027 |
| NFR-030 | B-035 |
| NFR-031 | B-035 |
| NFR-032 | B-036 |
| NFR-033 | B-009 |
| NFR-034 | B-066 |
| NFR-035 | B-067, B-068 |
| NFR-036 | B-056, B-057 |
| NFR-037 | B-069 |
| NFR-038 | B-036 |
| NFR-039 | B-071 |

### Security and privacy requirements

| Requirement | Backlog items |
| --- | --- |
| SR-001 | B-006 |
| SR-002 | B-006 |
| SR-003 | B-007 |
| SR-004 | B-006, B-007 |
| SR-005 | B-005, B-010 |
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
| SR-028 | B-020, B-021, B-022 |
| SR-029 | B-021, B-023 |
| SR-030 | B-019, B-022 |
| SR-031 | B-024 |
| SR-032 | B-029 |
| SR-033 | B-029 |
| SR-034 | B-013, B-029 |
| SR-035 | B-031 |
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
| SR-060 | B-066 |
| SR-061 | B-068 |
| SR-062 | B-067 |
| SR-063 | B-056 |
| SR-064 | B-057 |
| SR-065 | B-057 |
| SR-066 | B-057 |
| SR-067 | B-009 |
| SR-068 | B-056 |
| SR-069 | B-069 |
| SR-070 | B-053 |
| SR-071 | B-069 |
| SR-072 | B-050 |
| SR-073 | B-055 |
| SR-074 | B-070 |

## 6. Order of creation after approval

1. Create epics E01 to E13 and link them to SCRUM-5.
2. Create the 63 new items under their epics, with requirement IDs and criteria in each description.
3. Update SCRUM-6 to SCRUM-15 and SCRUM-16 as listed in section 2.
4. Retire SCRUM-1 to SCRUM-4 only if you said yes.
5. Report keys created, changed and left alone.
