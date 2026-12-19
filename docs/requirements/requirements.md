# Quorum Club requirements (draft v0.12)

*Fictional company. Fake data only. Draft written by the product owner skill and not agreed until the founder confirms it. v0.2 applied the enterprise architect review (`docs/architecture/architecture-review.md`, challenges C-01 to C-31). **v0.3 (29 Nov 2026): the owner accepted all recommended design decisions (D1 to D7), the recommended answers to questions Q1 to Q6 and Q9 to Q14, the proposed goals, and the proposed targets as working targets for launch planning.** Items marked "new v0.2" or "changed v0.2" are therefore accepted. Q7 (legal advice) and Q8 (cost ceiling) had no recommended answer and stay open. **v0.4 (3 Dec 2026): the owner accepted all seven round 2 architect decisions (D8 to D14) as recommended, and the related design rules, so FR-015 to FR-017, FR-031, FR-047, NFR-004, NFR-006 and NFR-023 are changed and FR-051 to FR-053 and NFR-029 to NFR-033 are added.** **v0.5 (6 Dec 2026): the owner accepted the security review decisions DQ-01 to DQ-11 as recommended (`docs/security-review.md`, challenges SC-01 to SC-24), so FR-001, FR-002, FR-023, FR-025, FR-027, FR-029, FR-036, FR-040, FR-043, FR-049, FR-051 and NFR-014, NFR-016, NFR-018, NFR-019, NFR-024 are changed and NFR-034 to NFR-039 are added. The detailed security and privacy requirements SR-001 to SR-074 are held in `docs/security-review.md` and are part of the build brief.** **v0.6 (14 Dec 2026): the owner set the year-one cost ceiling at £250 a month (Q8), confirmed the remaining targets (NFR-001, 002, 003, 005, 007, 016, 017, 021), set goal targets for 31 Dec 2027, accepted six personas and the release one scope, and recorded Amazon Cognito as the identity service (Q17). Personas, infrastructure needs (INF-01 to INF-20), tests for the confirmed targets and an out-of-scope list are added.** **v0.7 (14 Dec 2026): the owner accepted architecture review round 3 (`docs/architecture/architecture-review.md`, C-44 to C-58) as recommended, as decisions D15 to D20: Cognito with two user pools, a TypeScript stack, chatbot embeddings in PostgreSQL under the row rules, no NAT gateway and fewer environments, an in-app breached-password check, and a fixed voter list for quorum.** **v0.8 (14 Dec 2026): the owner accepted security review round 2 (`docs/security-review.md` section 16) decisions DQ-12 to DQ-15: membership resolved on the server on every request, one NAT gateway (reverses part of D18), Cognito managed login on the Plus tier (replaces D19), and an IP allow-list on the admin portal. Security requirements SR-075 to SR-086 are added to the build brief.** **v0.9 (14 Dec 2026): the owner accepted a test for every non-functional requirement (31 added to the tests table) and the corrections to NFR-015 (environments, D18) and NFR-018 (SR-001 to SR-086).** Confluence copy: "Requirements (draft)" in space QUORUM. Architect review: `docs/architecture-review.md`. **v0.10 (17 Dec 2026): applies architecture review round 4 (C-59 to C-72). The owner decided D21 (35-day backups), D22 (staff lock-out recovery), D23 (AWS default addresses) and D24 (£15 placeholder starter price). FR-003, FR-004, FR-016, NFR-006, NFR-008, INF-09 and INF-21 are changed and agreed. Security review round 3 (`docs/security-review.md` section 17) confirmed C-61, C-63, C-64, C-66 and C-67, and the owner accepted DQ-16 (Treasurer MFA checked by enrolment, device remembering off) and DQ-17 (no vote choices or guessable hashes in audit entries), so FR-002, FR-005, NFR-019, NFR-024 and NFR-028 are agreed and NFR-006, NFR-008 and NFR-029 are changed; the owner confirmed the NFR-017 unit-cost targets and the NFR-034 alert channel on 17 Dec 2026. Q20 (PostgreSQL version) is added. **v0.11 (19 Dec 2026, SCRUM-103): applies the founder's rule "design for production, deploy on demand" (approved 19 Dec 2026; C-73 and D25 to be recorded in SCRUM-101) and security round 4 (`docs/security-review.md` section 18, SR-095 and SR-096). The test account becomes the demo account, created before a demonstration and destroyed after, with security identical to production. NFR-017, NFR-033, NFR-036 and INF-16 are changed and NFR-040 (tags and teardown) is added. **v0.12 (19 Dec 2026, SCRUM-108): presentation only. Neutral pronouns in the personas, "club separation" instead of "tenancy", and PER-02 Sam placed in Northgate to match journeys J1 to J3. No requirement, ID or decision changed.***

**How to read this:** Priority uses MoSCoW (Must, Should, Could). "Goal" links to the proposed goals below. "Q" means the requirement depends on a founder decision in the questions at the end. "Closest Jira task" shows where the work would sit today in epic SCRUM-5; "Gap" means no task exists yet.

**Scope rules**
- Success metric: active clubs per month (clubs that record at least one trade and hold at least one vote in the month).
- The app records trades. It never holds, moves or asks for members' money.
- The failure that would end the company is one club seeing another club's holdings, votes or minutes, on any path.

---

## Personas (accepted 14 Dec 2026)

Fictional people. Each story in the backlog (B-xxx) names the persona it serves.

| ID | Persona | Job to get done | Pain today | Device | What would make them stop trusting us | Can see | Cannot see or do |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PER-01 | **Tara, volunteer Treasurer** (Northgate Investment Club). Runs the club in their spare time. | Record trades after placing them at the broker, run votes, keep members informed | Keeps a spreadsheet nobody else trusts, chases votes across group-chat threads, answers "what do we own?" every month | Laptop, sometimes phone | Holdings that don't match the broker, a vote result someone disputes, another club seeing their club | Everything in their own club | Other clubs; editing or deleting history (corrections only) |
| PER-02 | **Sam, casual Member** (Northgate Investment Club; changed v0.11 to match journeys J1 to J3). Pays in monthly, checks in occasionally. | See what the club owns and what it is worth, vote quickly before the deadline | Misses votes buried in chat, has to ask the Treasurer for the latest figures | Phone | A vote that changed after it closed, figures that look wrong, their details shown to strangers | Their club's holdings, trades, minutes, rules, their own vote, turnout, results after close | Other members' votes while a vote is open; other clubs; proposing trades |
| PER-03 | **Jo, new Member joining mid-year** | Understand the rules and why past decisions were made | No record of past decisions outside old chat history | Phone or laptop | Being told they can vote and then finding their vote didn't count | Same as PER-02 from the day they join, including past minutes, votes and rationale | Voting on proposals opened before they joined (Q9) |
| PER-04 | **Quorum Club Admin** (staff) | Onboard clubs, manage accounts, enter prices until the feed exists, keep the platform running | Support requests without a safe way to look at a club's data | Laptop, admin portal only | (For clubs) staff reading club data without them knowing | Management data (name, status, plan, counts) by default | Editing or deleting trades, votes, minutes or audit entries; club content without a reasoned, time-limited, logged grant the club can see |
| PER-05 | **Quorum Club Auditor** (staff, independent) | Check that records and the audit trail are complete and untampered | — | Laptop, admin portal only | (For the company) an audit that can't be relied on | Club records and the audit log, read only, through time-limited logged access | Changing anything; access without a logged reason |
| PER-06 | **Club rules chatbot** (system actor, AWS Bedrock) | Answer a member's question from their own club's rules | — | — | (For members) an answer about another club, or advice dressed up as fact | The signed-in user's own club rules, through that user's session | Minutes, holdings or any other club at launch; storing question text; giving investment advice; any write action |

Secondary actor: the **partner price feed** (system), which can only send prices and reads no club data (FR-035 to FR-038).

**Top three customer jobs:** record a trade with a trail that explains the holdings (PER-01), run a vote that reaches quorum and can't be disputed (PER-01, PER-02), and see what the club owns and why (PER-02, PER-03).

## Release one scope (accepted 14 Dec 2026)

Release one is the first launch with real clubs: slices 1 to 4 plus the "before the first real club" step in the delivery order below.

**Out of scope for release one**, so nobody builds it by accident:
- Holding, moving or collecting members' money; payments between members; broker connections (FR-013, permanent).
- A payment provider for Quorum Club's own subscriptions (FR-048: invoice by hand first, Q11).
- Notifications beyond the essential sign-in, invitation and password emails (FR-039).
- Spreadsheet import of trade history (FR-044 import), club export (FR-040), club close-down self-service (FR-041), plan limits in the admin portal (FR-034).
- Chatbot write actions, including opening a vote (FR-027), and the chatbot reading minutes or holdings.
- Membership of more than one club (Q1), company single sign-on (A7), native mobile apps (NFR-011).
- Share splits, dividends and currencies other than pounds sterling (A2, A6).

---

## Functional requirements

| ID | Area | Requirement | Who | Priority | Goal | Closest Jira task |
| --- | --- | --- | --- | --- | --- | --- |
| FR-001 | Access | A Treasurer or Admin invites a person to a club by email. The invitee creates an account and joins that club only. The first Treasurer is invited by an Admin (FR-050). The invitation is a single-use token tied to one club, one role and one email, valid for 72 hours, and the invitee must verify that email. The Treasurer sees pending invitations and can revoke them (SR-018). (changed v0.2, v0.5) | Treasurer, Admin | Must | G-01 | SCRUM-7 |
| FR-002 | Access | Users sign in and out. Multi-factor sign-in is required for Treasurers (and for Admin and Auditor in the admin portal) and offered to Members. Sessions expire (lifetimes in SR-014). Every Treasurer action checks on the server that the caller has multi-factor sign-in set up, and the identity service's "remember this device" option is off, so every sign-in of an enrolled user asks for the second factor; a user without it can view but not act as Treasurer (DQ-16, SR-087). (changed v0.5, DQ-02; changed v0.10, C-61, DQ-16) | Member, Treasurer | Must | G-01 | SCRUM-7 |
| FR-003 | Access | A person has at most one active membership (one club and one role there, Member or Treasurer) at a time. After leaving or removal they have none, and past memberships are kept. A club always has at least one Treasurer. (A1, Q1; changed v0.10, C-59) | All | Must | G-01 | SCRUM-6 |
| FR-004 | Access | Members and Treasurers reset their password on the identity service's own sign-in pages; the app has no password screens and never handles passwords (DQ-14). Staff have no passwords and recover access as set out in NFR-028. (changed v0.10, C-60) | Member, Treasurer | Must | G-01 | SCRUM-7 |
| FR-005 | Access | A Treasurer can remove a member or hand the Treasurer role to another member. Immediate and audit logged. A member who becomes Treasurer (here or under FR-050) is asked to set up multi-factor sign-in, and no Treasurer action works for them until they have; a hand-over completes only then, so the club is never left without a working Treasurer. (changed v0.10, C-61, DQ-16) | Treasurer | Should | G-01 | Gap |
| FR-006 | Holdings | See the club's current holdings: asset, quantity, average cost, latest price with an "as of" time, value, gain or loss. | Member, Treasurer | Must | G-03 | Gap |
| FR-007 | Holdings | Holdings are calculated from recorded trades plus any opening holdings (FR-044), never typed in separately, so the trail always explains them. (changed v0.2) | System | Must | G-03 | SCRUM-10 |
| FR-008 | Holdings | Latest prices come from the partner price feed, or from Admin-entered prices until the feed exists (Q5). A price older than the freshness limit is shown clearly as out of date. (Q4) (changed v0.2) | System | Must | G-03 | SCRUM-12 |
| FR-009 | Holdings | See the club's trade history, read only. | Member, Treasurer | Must | G-03 | Gap |
| FR-010 | Trades | Record a trade: buy or sell, asset, quantity, price, fees, date, note, and the approved proposal it carries out. (A3) A trade not linked to an approved proposal follows FR-052. (changed v0.4) | Treasurer | Must | G-01, G-03 | Gap |
| FR-011 | Trades | Every trade is audit logged (who, what, when, which club). Trades cannot be edited or deleted. A mistake is fixed with a correcting entry pointing to the original. | System | Must | G-01, G-03 | SCRUM-9 |
| FR-012 | Trades | Attach a supporting document (for example a contract note) to a trade. | Treasurer | Could | G-01, G-03 | Gap |
| FR-013 | Trades | The app never holds, moves or requests members' investment money and has no broker connection. Quorum Club's own subscription fees are separate and covered by FR-048. (changed v0.2) | System | Must (constraint) | Constraint (P2) | n/a |
| FR-014 | Voting | Open a proposal for a trade: description, asset, buy or sell, size, voting deadline. Members cannot open proposals. (Q2) | Treasurer | Must | G-01 | Gap |
| FR-015 | Voting | Each member casts one vote: for, against or abstain. A vote can be changed until it closes (FR-016). While a vote is open a member sees only their own vote and the turnout. (A5) (changed v0.4, D8) | Member, Treasurer | Must | G-01 | Gap |
| FR-016 | Voting | A vote closes at its deadline, or early when every eligible member has voted. Members are told this before they vote. Closing is automatic and safe if the job runs late or twice. Casting or changing a vote checks the deadline in the database at that moment, so a vote after the deadline never counts even if the close job has not run yet. The result uses the club's structured voting settings (FR-043). (changed v0.4, D8; changed v0.10, C-62) | System | Must | G-01 | Gap |
| FR-017 | Voting | Members see the result and the counts once the vote closes. Individual votes become visible to the club only after the vote closes. (Q3, Q15) (changed v0.4, D8) | Member, Treasurer | Must | G-04 | Gap |
| FR-018 | Voting | A closed vote cannot be altered. Every vote cast and every result is audit logged. | System | Must | G-01 | SCRUM-9 |
| FR-019 | Voting | A proposal carries a rationale and a decision note so anyone can see why a decision was made. | Treasurer | Should | G-04 | Gap |
| FR-020 | Voting | An approved proposal is linked to the trade that carried it out. | Treasurer | Should | G-04 | Gap |
| FR-021 | Minutes | Upload meeting minutes with a title and meeting date. | Treasurer | Must | G-04 | SCRUM-11 |
| FR-022 | Minutes | List and read the club's minutes. Search across them. | Member, Treasurer | Must (read), Should (search) | G-04 | SCRUM-11 |
| FR-023 | Minutes | Uploads are limited to allowed file types and sizes, checked by content, scanned for malware before anyone can open them, and stored under a new name (SR-034). (changed v0.5) | System | Should | G-04 | SCRUM-11 |
| FR-024 | Rules | Upload and update the club's rules document. Earlier versions are kept. The chatbot reads from it. Voting results do not use this document: they use the structured settings in FR-043. (changed v0.2) | Treasurer | Must | G-04 | Gap |
| FR-025 | Chatbot | Answers questions only from the signed-in user's own club rules, using that user's own session (NFR-022), and says clearly when it cannot answer. Question text is not stored (DQ-08). (changed v0.2, v0.5) | Member, Treasurer | Must | G-02 | SCRUM-13 |
| FR-026 | Chatbot | Shows which rule it used for an answer. | Member, Treasurer | Should | G-04 | SCRUM-13 |
| FR-027 | Chatbot | Can open a vote only for a Treasurer, only after the Treasurer confirms, through the same API checks as the website (NFR-022). The action is audit logged. Added only after the chatbot's evaluation suite passes: the chatbot launches read-only (DQ-04). The confirmation is shown by the app from the exact parameters, is single use and expires in 5 minutes (SR-040). (Q2) (changed v0.2, v0.5) | Treasurer | Should | G-01 | SCRUM-13 |
| FR-028 | Chatbot | Gives no investment advice and never answers about, or acts on, another club. | System | Must | G-02 | SCRUM-13 |
| FR-029 | Chatbot | A monthly question limit per club, linked to the plan (FR-048), plus a per-user rate limit and token limits, all enforced before the model is called (SR-045). Must before the chatbot ships (DQ-05). (changed v0.2, v0.5) | System | Must (before the chatbot ships) | G-05 | Gap |
| FR-030 | Admin portal | Create, suspend and close clubs. Manage accounts. | Admin | Must | G-01 | SCRUM-8 |
| FR-031 | Admin portal | Read-only view of club records and the audit log, as access of the kind set out in NFR-030: with a reason, time-limited and logged, and the club can see that it happened. (changed v0.4, D10) | Auditor | Must | G-02 | SCRUM-8 |
| FR-032 | Admin portal | Admins cannot edit or delete trades, votes, minutes or audit entries. | Admin | Must | G-02 | SCRUM-8 |
| FR-033 | Admin portal | All staff access to club data is audit logged, including approved support access (FR-046). (changed v0.2) | System | Must | G-02 | SCRUM-9 |
| FR-034 | Admin portal | See each club's plan and its limits. | Admin | Could | G-05 | Gap |
| FR-035 | Price feed | A partner sends prices (asset, price, currency, timestamp) with its own key. | Partner system | Must | G-03 | SCRUM-12 |
| FR-036 | Price feed | Prices are checked (asset is on the asset list in FR-045, sensible range, newer than the stored price). Bad prices are rejected and counted. A price that moves more than 20% from the previous day is held for Admin review and not shown (DQ-07, SR-050). (changed v0.2, v0.5) | System | Must | G-03 | SCRUM-12 |
| FR-037 | Price feed | The partner API can only send prices. It cannot read any club data. | System | Must | G-02 | SCRUM-12 |
| FR-038 | Price feed | Admin sees feed health: last price received, number rejected. | Admin | Should | G-03 | Gap |
| FR-039 | Notifications | Email members when a vote opens, a vote closes and new minutes are uploaded. Emails come from an authenticated sender domain and never contain another club's data. (changed v0.2) | System | Should | G-01 | Gap |
| FR-040 | Export | Treasurer exports the club's holdings, trades, votes and minutes. Export links last no more than 15 minutes, are checked against the club and audit logged. Spreadsheet cells starting with = + - or @ are neutralised, and the club is told an export was made (SR-036). (changed v0.2, v0.5) | Treasurer | Should | G-03 | Gap |
| FR-041 | Close-down | Club close-down: final export, then deletion after the retention period. (Q6) | Admin, Treasurer | Should | G-02 | Gap |
| FR-042 | Privacy | A member can ask for their personal data to be corrected or deleted (UK GDPR), handled by an Admin without breaking the audit trail, because personal details are held apart from audit and vote records (NFR-020). (changed v0.2) | Member, Admin | Should | G-02 | Gap |
| FR-043 | Voting | Structured voting settings per club (quorum, majority, who may vote, default deadline), set by the Treasurer and shown next to the rules document. Used for every result. Settings are versioned: a proposal records the settings version when it opens and its result is stored when it closes, so a later change never alters a past result (SR-030). The eligible voter list is fixed when the proposal opens and stored with it. At close, the quorum count is the eligible members who are still members plus any leavers who had already voted; a member who left without voting drops out, so leaving cannot block quorum. (new v0.2, C-02, changed v0.5, changed v0.7 C-51, D20) | Treasurer | Must | G-01, G-04 | Gap |
| FR-044 | Holdings | Record opening holdings (clearly marked as an opening balance and audit logged) and import history from a spreadsheet. (new v0.2, C-05; import may follow opening holdings) | Treasurer | Must (opening), Should (import) | G-03 | Gap |
| FR-045 | Price feed | An asset reference list maintained by an Admin. The price feed accepts prices for listed assets only. Prices and the asset list are shared data, not club data. (new v0.2, C-07) | Admin | Must | G-03 | Gap |
| FR-046 | Admin portal | Time-limited, approved and logged staff access to a club's data for support, with the club told. Staff cannot read club data silently. (new v0.2, C-12, Q14) | Admin | Should | G-02 | Gap |
| FR-047 | Reporting | Monthly summary of the goal measures that can be counted (G-01, G-03, G-04, G-05), produced from event counters written when events happen, with no staff access to club content. G-02 is reported from incident records and isolation test results. (changed v0.4, D10) | Admin | Should | G-01 | Gap |
| FR-048 | Billing | Subscription billing through a third-party payment provider: plans, trial, invoices, plan limits, grace period before suspension, export on exit. Card details are never stored by us. Invoicing by hand is acceptable at launch. (new v0.2, C-23) | Admin, Treasurer | Should | G-05 | Gap |
| FR-049 | Price feed | An Admin issues, rotates and revokes partner keys. A failed or bad feed shows the last good price marked out of date. Must before the feed goes live (DQ-05). (new v0.2, C-30, changed v0.5) | Admin | Must (before the feed goes live) | G-02 | Gap |
| FR-050 | Onboarding | Club onboarding: an Admin creates the club and invites the first Treasurer, who completes a setup checklist (voting settings, rules, opening holdings). (new v0.2, C-31) | Admin, Treasurer | Must | G-01, G-03 | Gap |
| FR-051 | Membership | Membership is separate from identity. A member can leave a club: access ends and their record stays. An invitation for an email already in another club gets a neutral message that reveals nothing about that club. Deleted or former members appear as "former member" in past votes. Neither wording nor timing reveals whether an email belongs to another club (SR-013, SR-018). (new v0.4, C-39, changed v0.5) | Member, Treasurer, Admin | Should | G-01 | Gap |
| FR-052 | Trades | A trade without an approved proposal needs a reason and shows clearly as "not approved by vote". A trade that contradicts a closed vote is flagged. Both appear in the club's own summary. (new v0.4, C-37, D12) | Treasurer | Should | G-04 | Gap |
| FR-053 | Minutes and rules | Minutes and rules are versioned. A replacement creates a new version with uploader and time, and earlier versions stay readable to the club. (new v0.4, C-42) | Treasurer | Should | G-04 | Gap |
---

## Non-functional requirements

Targets marked "confirmed v0.6" were confirmed by the owner on 14 Dec 2026. "Confirm" means the founder must still decide. How each target is tested is in the table after this one.

| ID | Area | Requirement and proposed target | Priority | Goal | Closest Jira task |
| --- | --- | --- | --- | --- | --- |
| NFR-001 | Availability | Website and API available 99.0% of each month at launch (about 7 hours down at most), reviewed quarterly towards 99.5%. Planned work outside UK evenings. Confirmed v0.6. (changed v0.2) | Should | G-01 | Gap |
| NFR-002 | Performance | 95% of page loads under 2 seconds, on desktop and on a mid-range phone over a throttled 4G connection. Chatbot starts answering within 10 seconds. Confirmed v0.6, test condition added v0.7 (C-54). | Should | G-01 | Gap |
| NFR-003 | Scale | Year one: 100 clubs, up to 15 members each (about 1,500 users). Design for 10 times that without a rebuild. Confirmed v0.6. | Should | G-01 | Gap |
| NFR-004 | Data integrity | Trades, votes and audit entries are append-only in normal operation: no change or deletion by any user, including Admins and the database user the app uses. The only deletion path is the retention process in NFR-008, which runs under its own limited role, is audit logged, and never touches audit events inside their retention period. Personal details are kept apart (NFR-020). (changed v0.4, D9) | Must | G-02, G-04 | SCRUM-9, SCRUM-10 |
| NFR-005 | Audit log | Every trade, vote, minutes upload, rules change, admin action, staff read of club data and chatbot action is logged with who, what, when and which club. Kept 7 years. Confirmed v0.6. | Must | G-02, G-04 | SCRUM-9 |
| NFR-006 | Backup and recovery | Daily backups, restore tested each quarter. Point-in-time recovery and daily snapshots are kept for 35 days, no longer (D21). Recovery time 4 hours within support hours (NFR-028). A per-club export and restore procedure (NFR-032) means repairing one club never overwrites or exposes another. Every deletion and erasure is recorded (type, ID and date, no content) in a deletion ledger in the audit account's locked storage, and every restore applies the ledger before the restored copy is used (SR-089). Recovery point is set by NFR-021. (changed v0.4, D13; changed v0.10, C-64) | Must | G-02 | Gap |
| NFR-007 | Privacy and location | UK GDPR compliant. Data stored in the UK or EU (for example the AWS London region). The chatbot provider must not train on club data, and the chosen model and its routing must keep data in the UK or EU, checked before the model is chosen. Confirmed v0.6. (changed v0.2) | Must | G-02 | Gap |
| NFR-008 | Retention | After a club closes: 30-day export window, then deletion within 90 days by the retention process (NFR-004), except audit entries held to the audit retention rule. Because backups last 35 days and restores apply the deletion ledger (NFR-006), deleted content has also left every backup within 90 days of close and never comes back through a restore. Confirm with legal advice. (changed v0.4; changed v0.10, C-64) | Should | G-02 | Gap |
| NFR-009 | Price freshness | Every displayed price shows its "as of" time. Out of date after 24 hours for end-of-day prices. (Q4) | Must | G-03 | SCRUM-12 |
| NFR-010 | Accessibility | WCAG 2.2 AA on the website and admin portal. | Should | G-01 | Gap |
| NFR-011 | Compatibility | Latest two versions of Chrome, Edge, Safari and Firefox. Works on a phone screen. Native apps are out of scope. | Should | G-01 | Gap |
| NFR-012 | Usability | A first-time Treasurer can record a trade in under 2 minutes. A Member reaches holdings in two clicks after sign-in. | Should | G-03 | Gap |
| NFR-013 | Locale | Pounds sterling and UK dates at launch. Times stored in UTC and shown as UK time. Deadlines are set in UK time and tested across both clock changes. (changed v0.2) | Must | G-03 | Gap |
| NFR-014 | Observability | Two log streams: audit and security events (NFR-005), and operational logs that never hold club content, personal details, tokens or secrets, with IP addresses kept no longer than 30 days. Alerts for outages, failed sign-in spikes, price feed gaps and chatbot errors. Detection rules are in NFR-034. (changed v0.5, SC-12) | Should | G-02 | Gap |
| NFR-015 | Quality and delivery | Automated tests on every change, including the Club A versus Club B isolation tests. No release if they fail. Environments as in NFR-036: local development, a test account created only when needed, and separate production and audit accounts (changed v0.9, D18, SR-086). | Must | G-02 | SCRUM-14 |
| NFR-016 | Chatbot cost and quality | A monthly cost cap per club and in total. Every answer comes from the club's own rules or is a refusal. Hard limits per club, per user and in total are enforced before the model is called (SR-045). Must before the chatbot ships (DQ-05). Cap confirmed v0.6: £50 a month in total for the chatbot, shared between clubs by plan, inside the £250 ceiling (NFR-017). (changed v0.5) | Must (before the chatbot ships) | G-05 | SCRUM-13 |
| NFR-017 | Infrastructure cost | £250 a month in year one across every environment, funded before revenue: chatbot £50, development and test £30, production and the audit account £170 (split changed v0.8, DQ-13). Budget alerts at 80% and 100%. Production is re-costed before the first deploy and at the end of each slice. Unit-cost targets against the placeholder starter price of £15 per club a month (D24): subscriptions cover running costs from about 20 paying clubs, and running cost per club is under £1.50 (10% of the price) by 200 clubs. Checked at the 25-club review and every quarter after. Confirmed v0.6. **Modelled versus actual:** the £250 figure is the modelled cost of the production design and stays the target for the production profile, which is documented and checked in the pipeline but not run. Actual spend before launch (demo and showcase profiles) has its own AWS Budget of £50 a month with alerts at 80% and 100%, plus cost anomaly alerts. Each demo is costed per day before it is created. (Q8; changed v0.10, C-68; changed v0.11, SR-095) | Must | G-05 | Gap |
| NFR-018 | Security | Detailed security requirements are written in the secure design stage. They must cover cross-club separation on the website, admin portal, API, database, files, chatbot and partner API, as set out on the Risk appetite page. The requirements are SR-001 to SR-086 in `docs/security-review.md` (changed v0.9). Target: OWASP ASVS Level 2 for the website, admin portal and API, with Level 3 requirements for club separation, audit and secrets (DQ-03). (changed v0.5) | Must | G-02 | SCRUM-14 |
| NFR-019 | Club separation | Club separation is enforced in the database, the app, the file store and the chatbot index, and tested on every release. Row rules are forced on every club table, the app database role does not own tables or bypass rules, and the club is set for each transaction from the session (SR-001 to SR-006). The isolation suite connects as the app database role, never as a superuser or the migration role, and first proves that role cannot bypass the row rules. (SR-088) (new v0.2, C-01, changed v0.5; changed v0.10, C-63) | Must | G-02 | SCRUM-14 |
| NFR-020 | Personal data | Personal details (name, email) are held apart from audit and vote records, which refer to a member ID only, so a person can be deleted or anonymised without breaking the record. (new v0.2, C-03) | Must | G-02 | Gap |
| NFR-021 | Recovery point | Point-in-time recovery with a recovery point of 15 minutes or less. Confirmed v0.6: fits the £250 ceiling, because the managed database's point-in-time recovery is included. (new v0.2, C-04) | Must | G-02 | Gap |
| NFR-022 | Chatbot access | The chatbot never reads the database or files directly. It calls the same API as the website using the signed-in user's own session, and its retrieval is per club. (new v0.2, C-06) | Must | G-02 | SCRUM-13 |
| NFR-023 | Staff identity | Staff identities are separate from member identities, with stronger sign-in. Once there is more than one person, no one holds both Admin and Auditor. While the founder holds several roles, the compensating controls in NFR-031 apply. (changed v0.4, D11) | Must | G-02 | SCRUM-8 |
| NFR-024 | Audit write path | Audit entries are written through a path with no update or delete rights and copied to storage the app cannot change. The audit entry is written in the same transaction as the action, and the copy goes to locked storage in a separate cloud account within 5 minutes (DQ-06, SR-023, SR-025). The hash chain runs per club, and a daily platform-level hash of each club's latest entry is copied to the audit account (SR-090). (new v0.2, C-15, changed v0.5; changed v0.10, C-66) | Must | G-02, G-04 | SCRUM-9 |
| NFR-025 | Simplicity | Start as one application with one database and managed services. Only the admin portal and the partner API entry point are separate at first. (new v0.2, C-16) | Should | G-05 | Gap |
| NFR-026 | Chatbot resilience | The chatbot being down or over quota never affects the rest of the app. The model version is pinned and change-tested and can be swapped. (new v0.2, C-27) | Should | G-01 | SCRUM-13 |
| NFR-027 | Data classification | Every data entity has an owner and a class (public, shared, club-private, staff-only) in a data entity catalogue. (new v0.2, C-29) | Must | G-02 | Gap |
| NFR-028 | Operating model | Support hours, incident owner, status page and restore runbooks are defined. Availability targets are set to what the team can meet. Every staff account has at least two registered passkeys, one kept offline, and a written recovery runbook restores staff access through a named cloud administrator identity with its own hardware key (never the root user, never email-only); it can only restore staff sign-in and edit the admin IP allow-list, never grant access to club data; each use is copied to the locked archive and alerts by phone (D22, SR-091). Rehearsed before slice 3. No VPN or access service at launch; re-review when there are more than 3 staff or external auditors more than once a quarter. (new v0.2, C-26; changed v0.10, C-67) | Should | G-01 | Gap |
| NFR-029 | Audit entry content | Audit entries hold event type, IDs, timestamps, club ID and content hashes only, never free text or personal details. They never hold a vote choice or a hash of one; the counts go in the result entry at close. Any other value a person could guess (such as an email) is left out or stored as a keyed hash, with the key in the secrets store (DQ-17, SR-093). Free text lives in the club content store, which can be deleted. A closed club's audit entries can be read only by the Auditor, with a logged reason. (new v0.4, C-34; changed v0.10, DQ-17) | Must | G-02, G-04 | Gap |
| NFR-030 | Data access classes | Three classes: management data (club name, status, plan, counts), club content (holdings, trades, votes, minutes, rules) and audit data. Admins see management data by default. Staff reaching club content or audit data need a reason, access is time-limited and logged, and the club can see it happened. Cross-club figures come from counters written when events happen, never from queries that bypass the row rules. (new v0.4, C-35, D10) | Must | G-02 | Gap |
| NFR-031 | Compensating controls | While one person holds several roles: a separate account per role, the Auditor account used only for reviews and always logged, a quarterly review by an outside person, and the separation rule restored when a second person joins. Recorded as an accepted risk with an owner and a review date. (new v0.4, C-36, D11) | Should | G-02 | Gap |
| NFR-032 | Per-club restore | A per-club export and restore procedure, tested, so repairing or removing one club never overwrites or exposes another. (new v0.4, C-40, D13) | Must | G-02 | Gap |
| NFR-033 | Test seeding tool | A seeding tool loads fake clubs, users and prices for slices 1 and 2. It runs only in the local, development, test and demo profiles, refuses whenever the environment is production or any production indicator is present, and has no production credentials. Data is never copied between profiles. (new v0.4, C-38, D14; changed v0.11, SR-096) | Must | G-02 | Gap |
| NFR-034 | Detection | Alerts reach the incident owner within 5 minutes for: a denied access where the resource's club differs from the session's club, any staff grant or break-glass use, an audit chain break, a retention run, sign-in spikes, partner key failures, held prices, chatbot cap hits, and changes to archive locking or cloud administrators. Alerts go by email and phone notification; a cross-club denial, an audit chain break, break-glass use and staff access recovery notify out of hours. Tested in drills (SR-059, SR-060). (new v0.5, SC-12; changed v0.10, C-71) | Must | G-02 | Gap |
| NFR-035 | Incident response | A runbook exists before the first real club: severity levels (a cross-club exposure is the top level), containment within 1 hour, kill switches for read-only mode, per-club suspend, the chatbot, exports and each partner key, each usable in under 5 minutes, and an assessment of the 72-hour ICO notification question with advice. A tabletop of the cross-club scenario is held before launch and every six months (SR-061, SR-062). (new v0.5, SC-18) | Must | G-02 | Gap |
| NFR-036 | Cloud and delivery security | Local development, plus separate non-production test, production and audit-archive cloud accounts; the test account is the **demo account**: created from the same infrastructure modules as production before a demonstration and destroyed after, with the same security controls as production (changed v0.7, C-47, D18; changed v0.11, SR-095). Hardware-key MFA on root accounts and no long-lived human access keys. Secrets only in a secrets store, with scanning on every push. Protected main branch, required checks, locked and scanned dependencies, an SBOM per release and short-lived pipeline credentials. Fix targets: 7 days for critical or known exploited, 14 high, 60 medium, 90 low (SR-063 to SR-068). (new v0.5, SC-14) | Must | G-02 | Gap |
| NFR-037 | Privacy governance | Before any real data: impact screening, a data inventory with personal data marked, controller and processor roles confirmed with qualified advice (Q7), a privacy notice, processor terms with the cloud, email, billing and model providers, and a check on the ICO fee. Deletion and correction requests are handled within one month (SR-069 to SR-072). (new v0.5, SC-16) | Must | G-02 | Gap |
| NFR-038 | Production access | No standing human login to the production database or file store. Break-glass access with a reason, a time limit and an alert on every use. Restores go only into a locked recovery environment that is removed after use (SR-007, SR-008). (new v0.5, SC-08) | Must | G-02 | Gap |
| NFR-039 | Independent assurance | An independent penetration test, including club separation and the chatbot, before the first real club, then yearly or after a major change (T-17). (new v0.5, SC-01) | Must | G-02 | Gap |
| NFR-040 | Tags and teardown | Every cloud resource in every profile carries the tags `Project`, `Environment`, `Owner`, `ManagedBy` and `DataClass`; untagged resources fail the pipeline's template check. The demo profile is removed with one command, and a teardown check then lists any resource still tagged for the demo and fails if it finds one. The production profile's data stores keep deletion protection and are never removed by this command. Only the founder deploys or tears down, for each run. (new v0.11, SR-095) | Must | G-05 | SCRUM-36 |
### How each target is tested (all NFRs from v0.9; NFR-040 added v0.11)

| NFR | Target | How it is tested |
| --- | --- | --- |
| NFR-001 | 99.0% a month | Uptime check against the website and API every minute; monthly report to the incident owner |
| NFR-002 | 95% of pages under 2 s (desktop and phone over 4G); chatbot first words within 10 s | Load test on seeded data at NFR-003 year-one volume before each release; 95th percentile from production monitoring |
| NFR-003 | 100 clubs × 15 members, 10× without rebuild | Load test with 1,000 seeded clubs and 15,000 users in the test environment before launch |
| NFR-004 | Data integrity | Database test: the app role's UPDATE and DELETE on trades, votes and audit tables are refused; only the retention role can delete, and each run is audited (added v0.9) |
| NFR-005 | Every listed event logged, kept 7 years | Automated test per event type checks the audit entry; retention setting on the locked audit storage checked at each release |
| NFR-006 | Backup and recovery | Quarterly restore drill to the recovery environment, timed against the 4-hour target; configuration check that no backup is kept longer than 35 days; restore drill to a point before a seeded deletion shows the deleted rows absent before the copy is used (changed v0.10) |
| NFR-007 | UK/EU data, no model training on club data | Region check in infrastructure code review; provider terms and model region recorded before the model is chosen (C-09) |
| NFR-008 | Retention | Retention job test on a seeded closed club: export available for 30 days, content gone by day 90, audit entries kept; no backup older than 35 days exists at day 90 (changed v0.10) |
| NFR-009 | Price freshness | Page test: every price shows its as-of time; a price older than 24 hours is marked out of date (added v0.9) |
| NFR-010 | Accessibility | Automated accessibility scan on every page in the pipeline, plus a manual WCAG 2.2 AA check before each slice ships (added v0.9) |
| NFR-011 | Compatibility | Browser test run on the latest two versions of each listed browser and at a 375-pixel phone width (added v0.9) |
| NFR-012 | Usability | Timed usability check with three first-time users per slice: trade recorded in under 2 minutes; holdings reached in two clicks (added v0.9) |
| NFR-013 | Locale | Unit tests for vote deadlines across both UK clock changes; pages show UK time and pounds (added v0.9) |
| NFR-014 | Observability | Canary strings seeded into club content and personal fields; a search of operational logs after the test run finds none (added v0.9) |
| NFR-015 | Quality and delivery | Pipeline config check: required checks, including the isolation suite, block merge on failure (added v0.9) |
| NFR-016 | Chatbot £50 a month in total, limits before the model is called | Test that requests over the per-user, per-club and total limits are refused without a model call; spend alert at 80% |
| NFR-017 | £250 a month modelled for production; £50 a month actual before launch; cost per club | Production cost model re-checked at the end of each slice; the £50 AWS Budget and anomaly alerts exist and fire at 80% and 100% in a test; monthly cost report by environment; cost per club against the £15 starter price at the 25-club review and quarterly (changed v0.11) |
| NFR-018 | Security | ASVS Level 2 checklist reviewed per slice; SR tests pass in the pipeline (added v0.9) |
| NFR-019 | Club separation | Northgate versus Harbourside isolation suite on every change, including database tests that skip app code; its first test fails if the connecting role is a superuser, has BYPASSRLS or owns tables (changed v0.10) |
| NFR-020 | Personal data | Schema check: audit and vote tables hold member IDs only; deleting a person leaves records readable (added v0.9) |
| NFR-021 | Recovery point 15 minutes or less | Quarterly restore drill to a point in time, into the locked recovery environment (NFR-038) |
| NFR-022 | Chatbot access | Chatbot test: its credentials cannot read the database or file store directly; retrieval for Northgate returns no Harbourside rules (added v0.9) |
| NFR-023 | Staff identity | Account check: staff and member identities are in separate user pools; no account holds both Admin and Auditor (added v0.9) |
| NFR-024 | Audit write path | Test: the action and its audit entry commit or fail together; the archive copy arrives within 5 minutes; a change to one club's chain is detected without reading another club's entries (changed v0.10) |
| NFR-025 | Simplicity | Architecture review at each slice against the HLD component list (added v0.9) |
| NFR-026 | Chatbot resilience | Test with the model switched off or over quota: every other page still works (added v0.9) |
| NFR-027 | Data classification | Build check fails on any table missing from the data entity catalogue (added v0.9) |
| NFR-028 | Operating model | Runbooks and support hours published before the first real club; staff recovery runbook rehearsed once before slice 3 ships (changed v0.10) |
| NFR-029 | Audit entry content | Schema and content test: audit entries hold no free text, names or emails; a brute-force test over yes, no and abstain for a seeded open vote finds no match (changed v0.10) |
| NFR-030 | Data access classes | Role tests: Admin sees management data only; staff access to club content needs an approved, time-limited grant that is logged and shown to the club (added v0.9) |
| NFR-031 | Compensating controls | Quarterly review by an outside person, recorded in the risk register (added v0.9) |
| NFR-032 | Per-club restore | Restore drill: export and restore Northgate alone; Harbourside data unchanged and unseen (added v0.9) |
| NFR-033 | Test seeding tool | Seed tool test: refuses to run when the environment is production; runs in a demo-like container and loads Northgate and Harbourside with fake members only (changed v0.11) |
| NFR-034 | Detection | Detection drill per alert type: alert reaches the incident owner within 5 minutes, including one out-of-hours drill (changed v0.10) |
| NFR-035 | Incident response | Tabletop of the cross-club scenario before launch; each kill switch timed under 5 minutes (added v0.9) |
| NFR-036 | Cloud and delivery security | Infrastructure code review and cloud configuration checks in the pipeline for both the production and demo templates; secret scanning on every push (changed v0.11) |
| NFR-037 | Privacy governance | Launch gate check: impact screening, inventory, privacy notice and processor terms signed off with qualified advice (added v0.9) |
| NFR-038 | Production access | Access review: no standing human database or file store login; break-glass use raises an alert in a drill (added v0.9) |
| NFR-039 | Independent assurance | Independent penetration test report with no open High findings before the first real club (added v0.9) |
| NFR-040 | Tags and teardown | Template check fails on any untagged resource; after each demo teardown, the leftover-resource check finds nothing tagged for the demo (added v0.11) |

## Infrastructure needs (new v0.6)

What the requirements will force in the build. These state the need; the architect chooses or has chosen the product (HLD v2.1).

| ID | Need | Driven by | Slice |
| --- | --- | --- | --- |
| INF-01 | Managed identity with two separate populations (two user pools: members on the website, staff on the admin portal), multi-factor sign-in, passkeys for staff (staff pool has no passwords). Members use Cognito managed login on the Plus tier with compromised-credential checks, so the app never handles passwords. The token carries identity only; the API resolves the caller's one active membership on the server on every request and sets the club on the database session | FR-001 to FR-004, NFR-023, DQ-02, SR-012, SR-075, SR-078, D15, DQ-12, DQ-14 | S1 |
| INF-02 | One web application with a server-side API that can run as several copies behind a load balancer, to reach 10× year-one scale without a rebuild | NFR-003, NFR-025 | S1 |
| INF-03 | A separate admin front end on its own entry point, reachable only by staff identities | FR-030 to FR-034, NFR-023 | S3 |
| INF-04 | A relational database that enforces club separation itself (row rules on every club table, an app user that cannot bypass them), with point-in-time recovery of 15 minutes or less | NFR-019, NFR-021, D1 | S1 |
| INF-05 | Database permissions that make trades, votes, results and audit entries insert-only for the app | NFR-004, NFR-024 | S2 |
| INF-06 | Write-once storage for the audit copy in a separate cloud account, held 7 years | NFR-005, NFR-024, DQ-06 | S2 |
| INF-07 | File storage separated by club, served only through short-lived signed links, with type and size checks, malware scanning before a file can be opened, and text extraction after a clean scan in an isolated task with resource limits, no internet route and club-scoped credentials | FR-021 to FR-024, FR-053, C-53, SR-083 | S3 |
| INF-08 | One managed scheduler (not the application copies) for vote deadlines in UK time across clock changes, the retention job, and price freshness checks; the scheduler starts an internal job (never a public route) that takes the club from the vote record and works under the row rules; the close is idempotent so a second run changes nothing | FR-016, NFR-008, NFR-009, NFR-013, C-49, SR-082 | S2 |
| INF-09 | Outbound email for invitations and service emails. Until a domain is chosen (D23), the email service stays in its sandbox and sends only to verified addresses of fake test users; an authenticated sender domain is needed before any real launch. Password emails come from the identity service (DQ-14) | FR-001, FR-004, FR-039 | S1 |
| INF-10 | A separate, write-only inbound API for the partner price feed, with per-partner keys, rate limits and a hold for odd prices | FR-035 to FR-038, FR-049, DQ-07 | S4 |
| INF-11 | A managed AI model service in the UK or EU that does not train on club data, club rules embeddings stored in the main database in a club-owned table under the row rules (no separate vector store), embeddings made from each stored rules version at upload and deleted with it, retrieval run by the API with the user's session, prompts holding only the question and at most 5 rule extracts, model invocation logging off, limits enforced before the model is called, a pinned model version and a kill switch | FR-025 to FR-029, NFR-007, NFR-016, NFR-022, NFR-026, D17, SR-079 to SR-081, SR-084 | S4 |
| INF-12 | Search over minutes using the main database's full-text search on extracted text, in a club-owned table under the row rules | FR-022, SR-035, C-53 | S3 |
| INF-13 | A secrets store; no secrets in code, configuration files or logs | NFR-036 | S1 |
| INF-14 | Two log streams (audit and security events; operational logs with no club content or personal data) and alerts that reach the incident owner within 5 minutes | NFR-014, NFR-034 | S1 |
| INF-15 | Daily backups, a per-club export and restore procedure, and a locked recovery environment | NFR-006, NFR-032, NFR-038 | S2 |
| INF-16 | Local development (PostgreSQL in Docker, a development user pool), a non-production test account that is the demo account (created from the same modules before a demonstration and destroyed after; changed v0.11), and separate production and audit-archive accounts; a pipeline that runs the Club A versus Club B tests on every change and blocks release on failure; a seeding tool that refuses to run in production; per-profile settings files for the same infrastructure modules, with the production and demo templates both built and checked in the pipeline (SR-095); required tags and a teardown check (NFR-040) | NFR-015, NFR-033, NFR-036, NFR-040, D18 | S1 |
| INF-17 | Edge protection: encrypted connections only, a web application firewall and rate limiting in front of the website and APIs | NFR-018, SR items in `docs/security-review.md` | S1 |
| INF-18 | Event counters written when events happen, from slice 2, so goals G-01, G-03 and G-04 can be measured from the first club without staff reading club content; the monthly summary report (FR-047) comes later | FR-047, NFR-030, C-52 | S2 |
| INF-19 | Cost monitoring by environment with budget alerts, keeping everything above within £250 a month | NFR-017 | S1 |
| INF-20 | A payment provider for Quorum Club's own subscription fees only (never members' money) | FR-048, FR-013 | Later |
| INF-21 | Private subnets for application tasks and the database, with one NAT gateway for outbound calls (HTTPS only, by security group) and the free S3 gateway endpoint; no interface endpoints at launch. Admin portal runs as its own service (own container, permissions and database role) behind the shared load balancer on its own host name, restricted by a WAF IP allow-list of staff addresses from slice 3. With no custom domain (D23), the admin portal has its own content delivery distribution and default address with its own WAF rules (about £5 a month). Database in one zone until 25 clubs; backups kept 35 days (D21) | NFR-017, NFR-023, NFR-025, NFR-001, NFR-006, C-48, C-55, C-64, C-69, D18, D21, D23, DQ-13, DQ-15, SR-021 | S1 |

---

## Goals (accepted 29 Nov 2026)

Targets set 14 Dec 2026 (v0.6), measured at 31 December 2027.

| ID | Goal | Measure | Target |
| --- | --- | --- | --- |
| G-01 | Active clubs per month | Clubs with at least one recorded trade and one vote in the month | 20 active clubs in December 2027 |
| G-02 | No cross-club exposure | Zero incidents. Isolation tests pass on every release | Zero incidents; 100% of releases pass the isolation tests |
| G-03 | Treasurers stop using spreadsheets | Share of clubs that moved their opening holdings in | 80% of clubs enter opening holdings within 14 days of joining |
| G-04 | Members can see why a decision was made | Votes with a recorded rationale | 90% of closed votes have a recorded rationale |
| G-05 | Revenue from subscriptions | Paying clubs and monthly recurring revenue | 25 paying clubs (price per club stays on the Business model page) |

## Assumptions

| ID | Assumption |
| --- | --- |
| A1 | A user belongs to exactly one club. |
| A2 | Pounds sterling only. UK-based clubs. |
| A3 | Trades happen outside the app, at a broker. The app records them afterwards. |
| A4 | Club rules are uploaded as a document by the Treasurer. Voting uses separate structured settings (FR-043). |
| A5 | One member, one vote, changeable until the deadline. |
| A6 | Quantities and prices have a defined precision. Share splits and dividends are out of scope at launch. (C-19) |
| A7 | Company single sign-on is out of scope at launch, but the sign-in approach must allow it later. (C-21) |

## Questions (answered and open)

| ID | Question | Answer | Status |
| --- | --- | --- | --- |
| Q1 | Can a person belong to more than one club? | No, for launch. | Answered 29 Nov 2026 (recommended answer accepted) |
| Q2 | Can Members propose trades? Can the chatbot open a vote? | Members no. Chatbot yes, only for a Treasurer after confirmation. | Answered 29 Nov 2026 (recommended answer accepted) |
| Q3 | What is the quorum and what counts as a win? Are individual votes visible? | Quorum 50%, simple majority, individual votes visible to the club, set per club in the structured settings. | Answered 29 Nov 2026 (recommended answer accepted) |
| Q4 | Price feed: end-of-day or live? Which assets? How old is "out of date"? | End-of-day, 24 hours. | Answered 29 Nov 2026 (recommended answer accepted) |
| Q5 | Can the first release use prices entered by an Admin until the partner feed exists? | Yes. | Answered 29 Nov 2026 (recommended answer accepted) |
| Q6 | How long do we keep a closed club's records and the audit log? | 7 years for the audit log. Other data deleted 90 days after close. | Answered 29 Nov 2026 (recommended answer accepted) |
| Q7 | Could any feature look like regulated financial activity? | Needs advice from a qualified person before a real launch. No feature is treated as cleared until then. | Open: no recommended answer, needs a qualified person |
| Q8 | Monthly infrastructure and chatbot cost ceiling for year one? | £250 a month across every environment: chatbot £50, development and test £60, production and audit £140 (split changed 14 Dec 2026 by DQ-13 to £30 and £170). Reviewed at 25 clubs. | Answered 14 Dec 2026 (recommended answer accepted) |
| Q9 | What happens to an open vote when a member leaves, the Treasurer changes, there is a tie, or a member joins after the proposal opens? (C-17) | Votes already cast stand, a tie fails, and new members cannot vote on proposals already open. | Answered 29 Nov 2026 (recommended answer accepted) |
| Q10 | Are minutes searchable in the app, and does the chatbot read minutes? (C-13) | Searchable per club. The chatbot reads rules only at launch. | Answered 29 Nov 2026 (recommended answer accepted) |
| Q11 | Billing at launch: payment provider, or invoice by hand? (C-23) | Invoice by hand for the first clubs, add a provider before charging at scale. | Answered 29 Nov 2026 (recommended answer accepted) |
| Q12 | Operating model and availability target the team can meet? (C-26) | 99.0% to start with a named incident owner. | Answered 29 Nov 2026 (recommended answer accepted) |
| Q13 | Build or buy sign-in, email and payments? (C-28) | Buy (managed services). Build only the club logic. | Answered 29 Nov 2026 (recommended answer accepted) |
| Q14 | Staff support access to club data: allowed, with approval and logging? (C-12) | Yes, time-limited, approved, logged and the club told. | Answered 29 Nov 2026 (recommended answer accepted) |
| Q15 | When do individual votes become visible, and when can a vote close early? (C-32) | Individual votes only after the vote closes. Early close only when every eligible member has voted, with notice beforehand. | Answered 3 Dec 2026 (recommended answer accepted) |
| Q16 | What happens when a trade has no approved vote? (C-37) | Allowed with a reason, shown as "not approved by vote". A trade contradicting a closed vote is flagged. | Answered 3 Dec 2026 (recommended answer accepted) |
| Q17 | Which identity service? | Amazon Cognito in the London region, for the website and the admin portal (INF-01). Recorded as D15. | Answered 14 Dec 2026 (founder decision) |
| Q18 | What is in release one? | Slices 1 to 4 plus the pre-launch step. See "Release one scope". | Answered 14 Dec 2026 (recommended answer accepted) |
| Q19 | What one-off budget is there for pre-launch costs (penetration test NFR-039, legal advice Q7)? These sit outside the £250 running-cost ceiling. (C-56) | Set before slice 4. | Open |
| Q20 | Which PostgreSQL major version runs locally, in CI and in the managed database, with pgvector? (C-65) | Recommended: one version everywhere with pgvector from the first migration; 16 unless the newest version the managed database supports in London is confirmed first. | Open |

## Design decisions (confirmed 29 Nov 2026)

The owner accepted the recommended option for each.

| ID | Decision | Chosen | Status | Review item |
| --- | --- | --- | --- | --- |
| D1 | How clubs' data is separated | One shared database with database-enforced row rules, plus per-club files and chatbot filters. | Confirmed | C-01 |
| D2 | Structured voting settings | Yes (FR-043). | Confirmed | C-02 |
| D3 | Personal data held apart from audit records | Yes (NFR-020). Legal advice is still advised. | Confirmed | C-03 |
| D4 | Recovery point | 15 minutes or less (NFR-021). | Confirmed | C-04 |
| D5 | Opening holdings and import | Opening holdings in the first trade release, spreadsheet import later (FR-044). | Confirmed | C-05 |
| D6 | One application with managed services | Yes (NFR-025). | Confirmed | C-16 |
| D7 | Architecture principles P1 to P10 | Adopt as proposed, with no edits. | Confirmed | C-24 |

## Round 2 design decisions (confirmed 3 Dec 2026)

The owner accepted the recommended option for each. The architect's other round 2 design rules (audit entry content, membership lifecycle, goal measurement, versioned minutes) were accepted with them.

| ID | Decision | Chosen | Status | Review item |
| --- | --- | --- | --- | --- |
| D8 | Vote visibility and early close | Individual votes hidden until the vote closes. Members see their own vote and turnout. Early close only when every eligible member has voted, with notice beforehand. | Confirmed | C-32 |
| D9 | Append-only versus deletion | Append-only in normal operation. Deletion only through a separate, logged retention process that never touches audit events inside their retention period. | Confirmed | C-33 |
| D10 | Staff access to club data | Three data classes. Access to club content and audit data needs a reason, is time-limited and logged, and the club can see it. Cross-club figures come from counters. | Confirmed | C-35 |
| D11 | One-person roles | Accept the risk with compensating controls (NFR-031). | Confirmed | C-36 |
| D12 | Trades without an approved vote | Allowed with a reason and a visible flag. | Confirmed | C-37 |
| D13 | Recovery time | 4 hours within support hours, 99.0% availability, per-club export and restore. | Confirmed | C-40 |
| D14 | Slice order | Slices 1 and 2 use seeded fake clubs, users and prices. The seeding tool never runs in production. | Confirmed | C-38 |

## Round 3 design decisions (confirmed 14 Dec 2026)

The owner accepted the recommended option for each (`docs/architecture/architecture-review.md`).

| ID | Decision | Answer | Status | From |
| --- | --- | --- | --- | --- |
| D15 | Identity service | Amazon Cognito in London, two user pools (members and staff). | Confirmed | Q17, C-58 |
| D16 | Application stack | TypeScript throughout: Node.js with Fastify, server-rendered website and admin portal, forward-only PostgreSQL migrations, Vitest, integration tests against real PostgreSQL in Docker, AWS CDK in TypeScript. | Confirmed | C-46 |
| D17 | Chatbot vector store | Rule embeddings in the existing PostgreSQL database (pgvector) under the row rules. The API calls a Bedrock model directly. No separate knowledge-base store. | Confirmed | C-44 |
| D18 | Network and environments | ~~No NAT gateway (VPC endpoints).~~ Network part superseded by DQ-13 (one NAT gateway). Local development plus one non-production test account created when needed. Production and audit accounts separate. Admin portal as its own service behind the shared load balancer. Single-zone database until 25 clubs. | Confirmed | C-45, C-47, C-48, C-55 |
| D19 | Breached-password check | ~~In the app against a k-anonymity service at launch.~~ Superseded by DQ-14: Cognito managed login on the Plus tier. | Superseded 14 Dec 2026 | C-50, SC-27 |
| D20 | Quorum when members leave mid-vote | Eligible list fixed at opening. Members who left without voting drop out of the quorum count; votes already cast stand. | Confirmed | C-51 |

## Round 4 decisions (17 Dec 2026)

From architecture review round 4 (`docs/architecture/architecture-review.md`, C-59 to C-72). Security confirmed D21 and D22 in round 3 (`docs/security-review.md` 17.1) on 17 Dec 2026.

| ID | Decision | Answer | Status | From |
| --- | --- | --- | --- | --- |
| D21 | Backup retention | Point-in-time recovery and daily snapshots kept 35 days; restores re-apply later deletions. Subject to Q7 advice. | Confirmed by owner 17 Dec 2026; confirmed by security round 3, with the deletion ledger added (SR-089) | C-64 |
| D22 | Staff lock-out recovery | Two passkeys per staff account (one offline) and a console recovery runbook. No VPN or access service at launch; re-review at more than 3 staff or quarterly external auditors. | Confirmed by owner 17 Dec 2026; confirmed by security round 3, on condition of the recovery runbook (SR-091) | C-67 |
| D23 | Domain name | AWS default addresses for now (content delivery default address, identity service prefix domain, email sandbox). Revisit before any real launch. | Confirmed | C-69 |
| D24 | Placeholder starter price | £15 per club a month, a made-up figure for this fictional company, used to check cost per club (NFR-017). Business model page to be updated. | Confirmed | C-68 |

## Security decisions (confirmed 6 Dec 2026)

The owner accepted the recommended option for each. Detail is in `docs/security-review.md`, section 9.

| ID | Decision | Chosen | Status | Review item |
| --- | --- | --- | --- | --- |
| DQ-01 | Staff access approval while one person holds all staff roles | Grants with immediate club notice, a copy to the locked archive and the outside quarterly review. Restore real approval when a second person joins. | Confirmed | SC-02 |
| DQ-02 | Sign-in strength | Multi-factor mandatory for Treasurer, Admin and Auditor (passkeys for staff), optional for Members. | Confirmed | SC-03 |
| DQ-03 | Security baseline | OWASP ASVS Level 2, with Level 3 for club separation, audit and secrets. | Confirmed | SC-11 |
| DQ-04 | Chatbot scope at launch | Read only. Opening a vote (FR-027) follows once the evaluation suite passes. | Confirmed | SC-06 |
| DQ-05 | Chatbot caps and partner key lifecycle | FR-029 and NFR-016 become Must before the chatbot ships. FR-049 becomes Must before the feed goes live. | Confirmed | SC-15, SC-07 |
| DQ-06 | Audit copy | Separate cloud account with locked storage. | Confirmed | SC-04 |
| DQ-07 | Price move limit | 20% day on day, held for Admin review. | Confirmed | SC-07 |
| DQ-08 | Chatbot question text | Not stored. | Confirmed | SC-15 |
| DQ-09 | Working numbers (session lifetimes, upload limits and types, link lifetimes, log retention, fix times) | Accepted as proposed, adjust after the first build. | Confirmed | SR-014, SR-033, SR-034, SR-059, SR-066 |
| DQ-10 | Open items | Q7 (legal advice) before any real launch, C-09 (model region, now C-57) before the model is chosen. Still open. Q8 closed 14 Dec 2026 (£250 a month). | Open | SC-15, SC-16 |
| DQ-11 | Recovery environment and break-glass rule | Accepted (NFR-038). | Confirmed | SC-08 |
| DQ-12 | How the API decides the club | The token carries identity only. The API resolves the caller's one active membership on the server on every request and sets the club on the database session. No club claims, no pre-token function. | Confirmed 14 Dec 2026 | SC-26, SR-075 |
| DQ-13 | Production egress | One NAT gateway, S3 gateway endpoint, no interface endpoints. £30 moves from development and test to production. | Confirmed 14 Dec 2026 | SC-25 |
| DQ-14 | Breached-password check | Cognito managed login, Plus tier, on the members pool. Staff pool on passkeys. The app never handles passwords. | Confirmed 14 Dec 2026 | SC-27, SR-078 |
| DQ-15 | Admin portal network restriction | WAF IP allow-list on the admin host from slice 3, with a recorded change procedure. | Confirmed 14 Dec 2026 | SC-28, SR-021 |
| DQ-16 | How the server knows a Treasurer used multi-factor sign-in | Every Treasurer action checks on the server that the caller has MFA enrolled (cached at most 5 minutes), with "remember this device" off in the members pool. No cost. Revisit a token claim after the SCRUM-7 spike. | Confirmed 17 Dec 2026 | SC-35, SR-087 |
| DQ-17 | What audit entries may hold about votes and people | No vote choice, and no hash of one, in audit entries. Other guessable values are left out or stored as keyed hashes, with the key in Secrets Manager (under £1 a month). | Confirmed 17 Dec 2026 | SC-36, SR-093 |

## Suggested order of delivery

1. **Slice 1:** sign-in with Member and Treasurer roles, two clubs kept separate in the database, and the Club A versus Club B test. Nothing else ships until it passes. Uses seeded fake clubs, users and prices (NFR-033). (Needs D1, NFR-019, NFR-027.)
2. **Slice 2:** opening holdings (FR-044), structured voting settings (FR-043), trades with audit trail and holdings, then proposals and voting. Still on seeded data. This delivers the success metric loop.
3. **Slice 3:** minutes and club rules, then the admin portal (Auditor, Admin), including club creation and onboarding (FR-050), manual price entry (Q5), the asset list (FR-045) and approved support access (FR-046).
4. **Slice 4:** partner price feed with key lifecycle (FR-049), then the chatbot (NFR-022, NFR-026).
5. **Before the first real club:** independent penetration test (NFR-039), incident runbook and tabletop (NFR-035), privacy governance and advice (NFR-037, Q7), and the owner's written acceptance of the residual risks in `docs/security-review.md`. Release gates for each slice are in section 11 of that review.
6. **Before charging clubs at scale:** subscription billing (FR-048) and the monthly goal summary (FR-047).
7. **Later:** notifications, export, club close-down, plan limits, spreadsheet import.

Release one is steps 1 to 5 (Q18).

## Change log

| Version | Change | Reason |
| --- | --- | --- |
| v0.12 | Presentation standard: neutral pronouns in personas PER-01 to PER-03, "club separation" instead of "tenancy" in NFR-018 and DQ-03, PER-02 Sam moved from Harbourside to Northgate to match J1 to J3, the brief and the README. No requirement, ID or decision changed. | Owner decision, 19 Dec 2026; SCRUM-108 |
| v0.11 | Rule "design for production, deploy on demand". Changed NFR-017 (modelled production cost separated from actual demo and showcase spend, £50 budget), NFR-033 (seed may run in demo, never production), NFR-036 and INF-16 (the test account is the demo account, built from the same modules, same security) and their tests. Added NFR-040 (tags and teardown) and its test. No other requirement changed; all existing IDs kept. | Owner decision, 19 Dec 2026; security review round 4 (SC-42 to SC-44, SR-095, SR-096); SCRUM-103 |
| v0.10 | Architecture review round 4 (C-59 to C-72). Changed FR-002, FR-003, FR-004, FR-005, FR-016, NFR-006, NFR-008, NFR-017, NFR-019, NFR-024, NFR-028, NFR-034, INF-09, INF-21 and their tests. Added D21 to D24 and Q20. Security round 3 confirmed C-61, C-63, C-64, C-66, C-67; owner accepted DQ-16 and DQ-17 (FR-002, FR-005, NFR-006, NFR-008, NFR-029 updated; no Draft rows left). The owner confirmed the C-68 targets and C-71 alert channel. 18 Dec 2026: decisions tables brought up to date (D21 and D22 marked confirmed by security; DQ-16 and DQ-17 rows added). No requirement changed. | Owner decisions 17 Dec 2026, architect review round 4 |
| v0.9 | Accepted a test for each of the 31 NFRs that had none (tests table now covers NFR-001 to NFR-039). Changed NFR-015 (environments follow D18 and NFR-036) and NFR-018 (SR-001 to SR-086). Added `requirements-tables.md`, generated from this file. | Owner decision, 14 Dec 2026, product owner check |
| v0.8 | Security review round 2 accepted (DQ-12 to DQ-15). Changed NFR-017 split, INF-01, 07, 08, 11, 21. D18 network part and D19 superseded. DQ-10 Q8 item closed. SR-075 to SR-086 join the build brief. | Owner decision, 14 Dec 2026, security review SC-25 to SC-34 |
| v0.7 | Architecture review round 3 accepted (D15 to D20). Changed FR-043, NFR-002, NFR-036, INF-01, 07, 08, 11, 12, 16, 18 (moved to S2). Added INF-21 and Q19. Q17 now points to D15. | Owner decision, 14 Dec 2026, architect review C-44 to C-58 |
| v0.6 | Q8 answered (£250 a month). Confirmed NFR-001, 002, 003, 005, 007, 016, 021; set NFR-017 and raised it to Must. Goal targets for 31 Dec 2027. Added personas PER-01 to PER-06, release one scope and out-of-scope list, tests for the confirmed targets, infrastructure needs INF-01 to INF-20, Q17 (Cognito) and Q18 (release one). DQ-10's Q8 item is now closed; security to update its own table. | Owner decisions, 14 Dec 2026 |
| v0.5 | Security decisions DQ-01 to DQ-11 confirmed. Changed FR-001, 002, 023, 025, 027, 029, 036, 040, 043, 049, 051 and NFR-014, 016, 018, 019, 024. FR-029, NFR-016 and FR-049 raised to Must before their features ship. Added NFR-034 to NFR-039. Delivery order adds a pre-launch step. | Owner decision, 6 Dec 2026, security review SC-01 to SC-24 |
| v0.4 | Round 2 decisions D8 to D14 confirmed. Changed FR-010, 015, 016, 017, 031, 047 and NFR-004, 006, 008, 023. Added FR-051 to FR-053 and NFR-029 to NFR-033. Added Q15 and Q16. Delivery order updated for seeded data. | Owner decision, 3 Dec 2026, architect review round 2 (C-32 to C-43) |
| v0.3 | Decisions D1 to D7 confirmed. Questions Q1 to Q6 and Q9 to Q14 answered with the recommended answers. Goals and working targets accepted. Q7 and Q8 left open. | Owner decision, 29 Nov 2026 |
| v0.2 | Added FR-043 to FR-050 and NFR-019 to NFR-028 | Architect review C-01 to C-31 |
| v0.2 | Changed FR-001, 007, 008, 013, 016, 024, 025, 027, 029, 033, 036, 039, 040, 042 | C-02, C-03, C-05, C-06, C-07, C-10, C-12, C-14, C-18, C-23, C-30, C-31 |
| v0.2 | Changed NFR-001, 004, 006, 007, 013 | C-26, C-03, C-04, C-09, C-20 |
| v0.2 | Added Goal column, proposed goals G-01 to G-05, assumptions A6 and A7, questions Q9 to Q14, and decisions D1 to D7 | C-25, C-17, C-13, C-12, C-19, C-21, C-23, C-26, C-28 |
| v0.1 | First draft | Product owner |
