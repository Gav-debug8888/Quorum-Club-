# Quorum Club traceability v1.1, 21 Dec 2026

*Fictional company for training purposes. Fake data only.*

Part of HLD v3.1 (SCRUM-110, updated by SCRUM-109). Each requirement group maps to the component that delivers it, the diagram that shows it, the decision behind it and the test that will prove it. "Planned" means the test is named in the security review or backlog but does not exist yet.

Diagram references: HLD p1 to p5 (`hld.drawio`), L0, L1, DF-1 to DF-5 (`data-flows.drawio`), J1 to J5 (`user-journeys.drawio`).

| Requirements | Component | Diagram | Decision | Test | Test status |
| --- | --- | --- | --- | --- | --- |
| FR-001 to FR-005, FR-050, FR-051 (access, invitations, membership) | Website and API, Cognito, SES | HLD p1, p2; DF-1; J1 | D15, DQ-12, DQ-14 | Invitation and MFA tests (SR-076, SR-087); removal takes effect next request (SR-016) | Planned (slice 1) |
| NFR-019, SR-001, SR-075, SR-088 (club separation) | Website and API, database | HLD p3; DF-1 to DF-3, DF-5; J1 F2 | DQ-12, ADR-007 | Isolation suite as the app role; Northgate versus Harbourside (SCRUM-14) | Connection test only today |
| FR-006 to FR-009, FR-044 (holdings) | Website and API, database | HLD p2; DF-2 | ADR-007, ADR-010 (refresh with "as of" time) | Holdings calculated from trades; "as of" time shown | Planned (slice 2) |
| FR-010 to FR-013, FR-052, NFR-004, NFR-024 (trades and audit) | Website and API, database, audit account | DF-2; J2 | ADR-007, D18 | Insert-only grants; trade and audit entry commit together; per-club chain (SR-023, SR-024, SR-090) | Planned (slice 2) |
| FR-014 to FR-020, FR-043 (proposals and voting) | Website and API, scheduler, internal jobs | DF-3; J3 | ADR-006, D20 | Database refuses a late vote (SR-092); close job run twice gives one result | Planned (slice 2) |
| FR-021 to FR-024, FR-053 (minutes and rules) | Website and API, S3, queue consumers | HLD p2, p3; L1 | ADR-004, ADR-013, D6 | Upload checks and scan before use (SR-083); files opened with no internet route (SR-102); signed link for one club (SR-032) | Planned (slice 3) |
| FR-025 to FR-029, NFR-016, NFR-022, NFR-026 (AI assistant) | Chat service, Bedrock endpoint, Bedrock | HLD p1 to p3; L0, L1, DF-5; J5 | ADR-008, ADR-009, ADR-011, ADR-012, D27, D28 | Evaluation suite (SR-081): injection, other-club, advice, extraction; Harbourside rules never returned (SR-079); limits before the model call; SR-097 to SR-110 tests in the threat model | Planned (slice 4); C-57 open |
| FR-030 to FR-034, FR-046, NFR-023, NFR-030 (admin portal and staff access) | Admin portal, staff user pool | HLD p2; L1 | D6, D23, DQ-15 | Staff read without a grant refused (SR-019, SR-020); admin cannot edit records (FR-032) | Planned (slice 3) |
| FR-035 to FR-038, FR-045, FR-049 (price feed) | API Gateway, price intake | HLD p2; L0, L1 | ADR-003 | No club data in any partner response (SR-051); moves over 20% held | Planned (later) |
| FR-039 (notifications) | Queue consumers, SES | L1 | ADR-004, D23 | Each email from one club's data only | Open (BX-16) |
| FR-040, FR-041, NFR-008 (export, close-down, retention) | Website and API, internal jobs, S3 | Not drawn yet | D21 | Export link 15 minutes or less; deletion within 90 days; deletions re-applied after restore (SR-089) | Planned |
| NFR-005, NFR-029, NFR-034 (audit content and detection) | All services, audit account | HLD p2, p4; DF-2 | D18 | No names, emails or free text in audit entries; cross-club alarm within 5 minutes | Planned |
| NFR-007 (UK or EU data, no training) | Bedrock, endpoint | HLD p1, p2 | ADR-011 (proposed) | Model ID and region pinned in configuration; invocation logging off (SR-084) | Planned; C-57 open |
| NFR-017, NFR-040 (cost, tags, teardown) | All, through CDK | HLD p4, p5 | ADR-001 | Budget alerts; leftover check after teardown | Planned |
| SR-095 (same security in every profile) | Environment guards, CDK | HLD p5 | ADR-001 | `app/tests/unit/environment-parity.test.ts` | Exists |
| NFR-015 (quality and delivery) | CI | HLD p4 | D16 | `.github/workflows/ci.yml`: lint, typecheck, unit, isolation, secret scan, dependency audit, SBOM | Exists |

## Requirements with no diagram yet

| Requirement | Planned diagram |
| --- | --- |
| FR-022 search over minutes, FR-023 file checks | DF-4 (files and search), before slice 3 |
| FR-031, FR-046 staff access | DF-6 and J6, before slice 3 |
| FR-040 export, FR-041 close-down, FR-042 privacy requests | A retention and close-down flow, before slice 3 |
| FR-047 goal reporting, FR-048 billing | Later, when those slices are planned |
