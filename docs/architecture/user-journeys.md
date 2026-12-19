# Quorum Club user journeys v1.2.1, 19 Dec 2026

> **Superseded by user journeys v2.0** (19 Dec 2026, SCRUM-110): see `v3/user-journeys.drawio` and [`v3/hld.md`](v3/hld.md). This file and `user-journeys.drawio` are kept for history.

*Fictional company for training purposes. Fake data only.*

Diagram file: `user-journeys.drawio` (open in draw.io or diagrams.net). Sources: requirements v0.10, decisions D1 to D24 and DQ-12 to DQ-17, HLD v2.4, data flows v1.2.

v1.2.1: Presentation only (SCRUM-108): one restrained palette (light grey steps, white stores, dark slate outlines, dark slate for where the club is decided), red dashed outlines only for trust boundaries, failure paths as white boxes with a heavier outline, and plain-text labels with no arrow or other symbols. No shape moved; no content, ID or decision changed. Swimlanes are plain groupings, not trust boundaries, so they use a light solid outline.

| Page | Journey | Slice | Shows |
| --- | --- | --- | --- |
| J1 | Join a club and see my club's dashboard | S1 | Swimlanes for Tara (Treasurer, PER-01), Sam (Member, PER-02), the website and API, Cognito managed login (members pool, Plus tier), the database and email. 13 steps from Tara's invitation to Sam's Northgate-only dashboard. The black step (11) is where the club is decided: the API looks up the caller's one active membership on the server, then sets it on the database session (DQ-12). Three failure paths: F1 a bad invitation, F2 a Harbourside record link (404, alert within 5 minutes), F3 a Member trying to propose (403). |
| J2 | Record a trade the club voted for | S2 | Swimlanes for Tara, Sam, the website and API, the database and the separate audit account. 10 steps: Tara places the order at the club's own broker (outside Quorum Club, no broker link, FR-013), then records it against approved proposal P-7. The black step (4) decides club and role from the membership on the server and checks Tara has MFA (DQ-12, SR-087). The trade and its audit entry on Northgate's own chain are saved in one transaction (SR-090); holdings are recalculated from trades and Sam sees the new holding. Failure paths: F1 wrong role or no MFA (403), F2 a Harbourside proposal ID (404 and a security event) or no proposal (reason required, shown as 'not approved by vote', FR-052), F3 edit or delete refused, fixed by a correcting entry (FR-011). Data flow: DF-2. |
| J3 | Propose a trade and vote on it | S2 | Swimlanes for Tara, Sam, the website and API, the database, the scheduler's internal task and email. 12 steps: Tara opens P-7, which records the voting settings version and the fixed voter list (FR-043, D20). Sam is told about early close (D8), votes and changes the vote; the database refuses any vote after the deadline (SR-092) and Sam sees only their own vote and the turnout. At the deadline the scheduler starts an internal task that takes the club from P-7 (SR-082), counts once and writes a result that cannot change; then the counts and individual votes become visible (FR-017). Failure paths: F1 seeing others' votes while open, or a Member proposing (403); F2 a Harbourside member opening P-7 (404, alert); F3 a vote at 17:00:01; F4 the close task running late or twice. Data flow: DF-3. |

**Decided in security review round 2:**
- The token carries identity only. There are no club or role claims and no pre-token step, so a removed member loses access on their next request (DQ-12, SR-075, FR-005).
- Sam sets a password only on Cognito's own page, which runs the breached-password check (DQ-14, SR-078).
- Invitation tokens are stored as a hash and revoked after 5 failed attempts (SR-076).

**Next journeys:**
- J4 read minutes, J5 ask the chatbot, and J6 staff access request (slices 3 and 4)

**Open questions from J2 and J3:**
- A trade that differs from the approved size (for example a partial fill): recommend a required note shown next to the proposal (FR-019).
- A reminder email 24 hours before a vote closes to members who have not voted: recommend yes, with no club detail in it. This needs a new FR from the product owner.
