# Quorum Club data entity catalogue v1.1, 21 Dec 2026

*Fictional company for training purposes. Fake data only.*

Part of HLD v3.1 (SCRUM-110, updated by SCRUM-109). Every table or store has an owner and a class (NFR-027, SR-009). A table with no class fails review.

**Classes (NFR-027):** public; shared (reference data no club owns); club-private (owned by one club, under forced row rules); personal (identifies a person); staff-only (management data); audit (IDs and hashes only, NFR-029); operational (logs and counters, no club content).

**Owner** is the role that decides what the entity holds and how long it is kept. The product owner owns retention; the architect owns where it is stored.

## Catalogue

| Entity | Class | Store | Club-owned (row rules) | Written by | Retention | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Club | Club-private (name), staff-only (plan, status) | Database | Yes | Admin | Club life, then NFR-008 | FR-030, FR-050 |
| Person (name, email) | Personal | Database, held apart from club tables | No; read through membership | Invite flow, Admin | While a member; correction and deletion on request (FR-042) | NFR-020, SR-070 |
| Sign-in identity | Personal | Cognito | No | Cognito | Removed when the account is deleted | FR-002, DQ-14 |
| Membership (club, role, status) | Club-private | Database | Yes | Treasurer, Admin | Kept after leaving, as a closed record (FR-051) | FR-003, FR-005, FR-051, DQ-12 |
| Invitation (token hash, expiry) | Club-private | Database | Yes | Treasurer, Admin | **Open RQ-1** | FR-001, SR-076 |
| Opening holding | Club-private | Database, insert-only | Yes | Treasurer | Club life, then NFR-008 | FR-044 |
| Trade (and correction rows) | Club-private | Database, insert-only | Yes | Treasurer | Club life, then NFR-008 | FR-010, FR-011, FR-052 |
| Proposal | Club-private | Database | Yes | Treasurer | Club life, then NFR-008 | FR-014, FR-019, FR-020 |
| Vote | Club-private | Database, insert-only | Yes | Member, Treasurer | Club life, then NFR-008 | FR-015, SR-092 |
| Vote result | Club-private | Database, insert-only | Yes | Close job | Club life, then NFR-008 | FR-016 to FR-018 |
| Voting settings (versioned) | Club-private | Database | Yes | Treasurer | Club life, then NFR-008 | FR-043 |
| Minutes (versions, metadata) | Club-private | Database and S3 | Yes; S3 by club prefix | Treasurer | Club life, then NFR-008 | FR-021, FR-022, FR-053 |
| Minutes extracted text (search) | Club-private | Database | Yes | Extraction consumer | Same as the minutes version | FR-022, SR-035, SR-083 |
| Rules document (versions) | Club-private | Database and S3 | Yes; S3 by club prefix | Treasurer | Club life, then NFR-008 | FR-024, FR-053 |
| Rule extracts and embeddings | Club-private | Database (pgvector) | Yes | Upload job, with numbers made by the chat service and the model version stored (DQ-21, SR-101) | Replaced with each rules version; **open RQ-2** for old versions | SR-079, SR-080, D17 |
| Trade document | Club-private | S3 | By club prefix | Treasurer | Same as its trade | FR-012 |
| Chat question and answer | Not stored | None | Not applicable | Not applicable | Not stored (SR-047, DQ-08) | FR-025 |
| Chat answer record (extract IDs, rules, model and Guardrail result; no text) | Operational | Database | Yes | API | **Open RQ-9** | SR-106 |
| Chatbot off switches | Staff-only | Database | Per club, plus one for everyone | Admin; automatic on a club mismatch | Kept; each change audited | SR-100, SR-109 |
| Rules text confirmation | Club-private | Database | Yes | Treasurer | Same as the rules version | SR-103 |
| Chat usage counts | Operational | Database | Yes (per club and user counts) | API | **Open RQ-3** | FR-029, NFR-016 |
| Export file | Club-private | S3, short-lived | By club prefix | Export job | Link lasts 15 minutes or less; **open RQ-4** for the file | FR-040 |
| Asset list | Shared | Database | No | Admin | Kept | FR-045 |
| Price | Shared | Database | No | Price intake, Admin | Kept (holdings history) | FR-008, FR-035, FR-036 |
| Held price (moves over 20%) | Shared | Database | No | Price intake | **Open RQ-5** | FR-036 |
| Partner key | Staff-only (hash only) | Database | No | Admin | Until revoked, then **open RQ-6** | FR-049, SR-049 |
| Staff access grant | Staff-only | Database | Linked to one club | Admin, approver | Kept with the audit trail, 7 years | FR-046, SR-019, NFR-030 |
| Plan and limits | Staff-only | Database | Linked to one club | Admin | Club life | FR-034, FR-048 |
| Audit entry | Audit | Database, insert-only | Yes (per-club chain) | Every write, same transaction | Copied to the audit account | NFR-005, NFR-024, SR-023 to SR-025, SR-090 |
| Audit copy | Audit | S3 Object Lock, audit account | By club prefix | Copy job | 7 years (INF-06); demo 1 day, governance mode (R-18) | INF-06, SR-089, SR-090 |
| Deletion ledger | Audit | S3 Object Lock, audit account | Per club | Retention job, erasures | 7 years | SR-089 |
| Event counters | Operational | Database | Club ID column, fixed schema | API, jobs | **Open RQ-7** | FR-047, SR-085, INF-18 |
| Queue message | Operational (IDs only) | SQS | Carries the object ID, never content | API, jobs | SQS retention (up to 14 days in the dead-letter queue) | ADR-004, D26 |
| Operational logs | Operational | CloudWatch | No club content | Every service | **Open RQ-8** | NFR-014, SR-059 |
| Security events | Audit | CloudWatch and the audit copy | Club ID only | Every service | 7 years in the audit copy | NFR-034, SR-026 |
| Backups | Mixed (copies of the above) | AWS Backup | Not applicable | AWS Backup | 35 days (D21, SR-089); deletions re-applied after restore | NFR-006, NFR-008 |

## Retention questions for the product owner

Each needs a number, an owner and a test before the slice that builds it. The product owner gives them their Q numbers.

| Ref | Question | Recommendation | Needed by |
| --- | --- | --- | --- |
| RQ-1 | How long are used or expired invitations kept? | 30 days after use or expiry, then deleted; the audit entry stays. | Slice 1 |
| RQ-2 | Are embeddings for old rules versions kept? | No. Delete them when a new version's embeddings are ready; the old rules document version stays. | Slice 4 |
| RQ-3 | How long are per-user chat usage counts kept? | Current month plus the previous month, then rolled up to club totals. | Slice 4 |
| RQ-4 | How long does an export file stay in S3 after its link expires? | 24 hours, by an S3 lifecycle rule. | Slice 3 |
| RQ-5 | How long are held and rejected prices kept? | 90 days, for feed health (FR-038). | Later (partner feed) |
| RQ-6 | How long is a revoked partner key hash kept? | 7 years with the audit trail, so past requests can be traced. | Later (partner feed) |
| RQ-7 | How long are event counters kept? | 24 months, enough for goal reporting (FR-047). | Slice 2 |
| RQ-8 | How long are operational logs kept? | 30 days in production, 1 day in demo. | Slice 1 |
| RQ-9 | How long are chat answer records kept? | 90 days, enough to look into a disputed answer. | Slice 4 |
