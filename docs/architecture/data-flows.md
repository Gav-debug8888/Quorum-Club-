# Quorum Club data flow diagrams v1.2.1, 19 Dec 2026

> **Superseded by data flows v2.0** (19 Dec 2026, SCRUM-110): see `v3/data-flows.drawio` and [`v3/hld.md`](v3/hld.md). This file and `data-flows.drawio` are kept for history.

*Fictional company for training purposes. Fake data only.*

Diagram file: `data-flows.drawio` (open in draw.io or diagrams.net). Sources: requirements v0.10, decisions D1 to D24 and DQ-12 to DQ-17, HLD v2.4.

v1.2.1: Presentation only (SCRUM-108): one restrained palette (light grey steps, white stores, dark slate outlines, dark slate for where the club is decided), red dashed outlines only for trust boundaries, failure paths as white boxes with a heavier outline, and plain-text labels with no arrow or other symbols. No shape moved; no content, ID or decision changed.

v1.2 adds DF-2 and DF-3 (SCRUM-15, C-72). Level 0 now shows the per-club chains and the deletion ledger in D5.

| Page | Shows |
| --- | --- |
| Level 0, whole system | **Processes:** P1 website and API, P2 admin service, P3 price intake, P4 scheduled jobs, P5 chatbot retrieval. **Stores:** D1 club data, D2 personal data, D3 shared reference data, D4 club files, D5 audit copy, D6 operational logs. **Outside providers:** Cognito, Bedrock and SES. Trust boundaries are dashed. Every flow carries its data class (NFR-027). Club-private data crosses a boundary in only three places: P1 to members, P5 to Bedrock (the question and at most 5 of this club's rule extracts, plus rules text at upload for embeddings, SC-29), and D1 to D5 (IDs and hashes only). |
| DF-1, sign-in to dashboard | The slice 1 isolation path, in eight numbered steps. The browser signs in with Cognito. The API verifies the token (identity only), looks up the caller's one active membership and runs `SET LOCAL` for the club (DQ-12). The database row rules return Northgate rows only. **Denied path:** a Northgate session asks for Harbourside record H-42 and gets a 404 identical to a missing record, plus a security event and an alert within 5 minutes. The Club A versus Club B tests (SCRUM-14) are built from this page. |
| DF-2, record a trade and its audit trail | Slice 2. Tara, a Northgate Treasurer, posts a trade. The API verifies the token, looks up their membership, sets the club and checks they are a Treasurer with MFA enrolled (DQ-12, SR-087). One transaction inserts the trade and its audit entry (IDs and hashes), so both commit or neither does (NFR-024). The app role has INSERT and SELECT only, so UPDATE and DELETE are refused; a fix is a new row (FR-011). The audit entry joins **Northgate's own hash chain**, separate from Harbourside's (SR-090). A copy reaches locked storage within 5 minutes. A nightly check verifies each chain on its own and records every club's latest hash. **Deletion ledger** (SR-089): type, ID and date only, held in the audit account and applied before any restored copy is used. **Denied paths:** a Member posting a trade gets 403; a Treasurer without MFA is refused; a `club_id` in the body is ignored. A chain break or a cross-club denial alerts the incident owner within 5 minutes, by phone out of hours. |
| DF-3, cast a vote and close it | Slice 2. Sam, a Northgate Member, votes on proposal P-7. The club is set from their membership, and they must be on P-7's voter list, fixed when it opened (D20). **The database checks the deadline in the same INSERT** (`now() < deadline`, SR-092), so a late vote is refused even if the close job is late or paused. A changed vote is a new row, and the latest one counts once (FR-015). The audit entry holds IDs only, never the choice or a hash of it (SR-093, DQ-17). Sam sees only their own vote and the turnout (D8). **Scheduled close:** EventBridge Scheduler starts an internal task at the deadline, UK time (NFR-013, SR-082). The task takes the club from the proposal, counts once against the versioned settings (FR-043) and writes an immutable result row, plus an audit entry with the counts. A second run changes nothing. **Denied paths:** a late vote; a Harbourside member asking for P-7 (404 and a security event); anyone asking for other members' votes while the vote is open; an early close without notice (FR-016). |

**Data classes:**

| Class | Covers |
| --- | --- |
| public | |
| shared | prices, asset list |
| club-private | anything one club owns |
| personal | name, email, sign-in |
| staff-only | management data |
| audit | IDs and hashes |
| operational | logs |

**Confirmed by security review round 2:**
- The class on each flow.
- The prompt holds no names, IDs or club name (SR-081).
- Invocation logging is off (SR-084).
- 5 cross-club denials in 10 minutes end the session (SR-077).

**Open:**
- Staff access through P2 gets its own data flow (DF-6) in slice 3.
- J2 (record a trade) and J3 (propose and vote) journeys, before the slice 2 brief (C-72).
- Q20: PostgreSQL version with pgvector, before the first migration.

**Next data flows:**
- DF-4 files and search, DF-5 chatbot, and DF-6 staff access (slices 3 and 4)
