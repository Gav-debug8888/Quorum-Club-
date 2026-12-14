# Quorum Club user journeys v1.1, 14 Dec 2026

*Fictional company for training purposes. Fake data only.*

Diagram file: `user-journeys.drawio` (open in draw.io or diagrams.net). Sources: requirements v0.8, decisions D1 to D20 and DQ-12 to DQ-15, HLD v2.3.

| Page | Journey | Slice | Shows |
| --- | --- | --- | --- |
| J1 | Join a club and see my club's dashboard | S1 | Swimlanes for Tara (Treasurer, PER-01), Sam (Member, PER-02), the website and API, Cognito managed login (members pool, Plus tier), the database and email. 13 steps from Tara's invitation to Sam's Northgate-only dashboard. The black step (11) is where the club is decided: the API looks up the caller's one active membership on the server, then sets it on the database session (DQ-12). Three failure paths: F1 a bad invitation, F2 a Harbourside record link (404, alert within 5 minutes), F3 a Member trying to propose (403). |

**Decided in security review round 2:**
- The token carries identity only. There are no club or role claims and no pre-token step, so a removed member loses access on their next request (DQ-12, SR-075, FR-005).
- Sam sets a password only on Cognito's own page, which runs the breached-password check (DQ-14, SR-078).
- Invitation tokens are stored as a hash and revoked after 5 failed attempts (SR-076).

**Next journeys:**
- J2 record a trade, and J3 propose and vote (slice 2)
- J4 read minutes, J5 ask the chatbot, and J6 staff access request (slices 3 and 4)
