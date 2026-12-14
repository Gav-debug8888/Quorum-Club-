# Quorum Club data flow diagrams v1.0, 14 Dec 2026

*Fictional company for training purposes. Fake data only.*

Diagram file: `data-flows.drawio` (open in draw.io or diagrams.net). Sources: requirements v0.7, decisions D1 to D20, HLD v2.2.

| Page | Shows |
| --- | --- |
| Level 0, whole system | **Processes:** P1 website and API, P2 admin service, P3 price intake, P4 scheduled jobs, P5 chatbot retrieval. **Stores:** D1 club data, D2 personal data, D3 shared reference data, D4 club files, D5 audit copy, D6 operational logs. **Outside providers:** Cognito, Bedrock and SES. Trust boundaries are dashed. Every flow carries its data class (NFR-027). Club-private data crosses a boundary in only three places: P1 to members, P5 to Bedrock (this club's rule extracts only), and D1 to D5 (IDs and hashes only). |
| DF-1, sign-in to dashboard | The slice 1 isolation path, in eight numbered steps. The browser signs in with Cognito. The API verifies the token, decides the club, checks the membership and runs `SET LOCAL` for the club. The database row rules return Northgate rows only. **Denied path:** a Northgate session asks for Harbourside record H-42 and gets a 404 identical to a missing record, plus a security event and an alert within 5 minutes. The Club A versus Club B tests (SCRUM-14) are built from this page. |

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

**Open, for security:**
- Confirm the class on each flow.
- Should P5's prompt to Bedrock be cut down further?
- Should repeated denied requests lock a session?
- Staff access through P2 gets its own data flow (DF-6) in slice 3.

**Next data flows:**
- DF-2 trades and audit, and DF-3 votes and the scheduled close (slice 2)
- DF-4 files and search, DF-5 chatbot, and DF-6 staff access (slices 3 and 4)
