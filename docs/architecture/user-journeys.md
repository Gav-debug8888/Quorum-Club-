# Quorum Club user journeys v1.0, 14 Dec 2026

*Fictional company for training purposes. Fake data only.*

Diagram file: `user-journeys.drawio` (open in draw.io or diagrams.net). Sources: requirements v0.7, decisions D1 to D20, HLD v2.2.

| Page | Journey | Slice | Shows |
| --- | --- | --- | --- |
| J1 | Join a club and see my club's dashboard | S1 | Swimlanes for Tara (Treasurer, PER-01), Sam (Member, PER-02), the website and API, the Cognito members pool, the database and email. 13 steps from Tara's invitation to Sam's Northgate-only dashboard. The black step (11) is where the club is decided: from the verified token, with an active-membership check, then set on the database session. Three failure paths: F1 a bad invitation, F2 a Harbourside record link (404, alert within 5 minutes), F3 a Member trying to propose (403). |

**Assumptions:**
- A Cognito pre-token step adds club and role claims from the membership record.
- The API trusts only the verified token, and also checks that the membership is active, so a removed member loses access on their next request (FR-005).

**Open, for security:**
- Is the claim approach and token lifetime right against FR-005 (SR-014)?
- How are invitation tokens stored, and what are the attempt limits?

**Next journeys:**
- J2 record a trade, and J3 propose and vote (slice 2)
- J4 read minutes, J5 ask the chatbot, and J6 staff access request (slices 3 and 4)
