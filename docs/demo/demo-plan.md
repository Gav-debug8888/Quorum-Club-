# Demo plan (v0.2)

*Fictional company for training purposes. Fake data only. Written for SCRUM-105 (B-088) on 19 Dec 2026.*

Quorum Club is **designed for production, built by me, deployed on demand for demonstration**. The diagrams, decisions and code describe the full production system. A demo is the same design, built from the same infrastructure code, in one small account for a few hours, and then destroyed.

**Who does what:** only the founder deploys or tears down, and decides each run separately. Claude Code writes and checks the code and this plan; it never deploys, changes or deletes cloud resources.

## Change history

| Version | Date | Change |
| --- | --- | --- |
| v0.1 | 19 Dec 2026 | First version (SCRUM-105), for the rule "design for production, deploy on demand" |
| v0.2 | 19 Dec 2026 | Pre-flight checks as a table with the evidence for each (SCRUM-108, presentation only) |

## 1. The four profiles

| Profile | What it is | When it runs | Security |
| --- | --- | --- | --- |
| Production | The full design (HLD v2.4 and later), documented and checked in the pipeline | Not run | The baseline |
| Demo | The same infrastructure code with demo settings, in the test account (D18) plus the audit account | Created before a demonstration, destroyed after | Identical to production (SR-095) |
| Showcase | A static page and a recorded walkthrough video; no sign-in, no API, no club data | Always on | Nothing to sign in to |
| Local | The laptop: the app plus PostgreSQL in Docker | Whenever I work | Identical controls; test sign-in service allowed only here and in tests |

What demo may change, and the risk accepted, are listed in the Deployment profiles table in `docs/architecture/v3/hld.md` (HLD v3.0, SCRUM-110) and in `docs/security-review.md` section 18 (R-18). Nothing in this plan switches a security control off.

## 2. Timeline

| When | What | Who |
| --- | --- | --- |
| The day before | Pre-flight checks (section 3) | Founder |
| Demo day, about 1 hour before | Deploy the demo profile, seed the fictional clubs, run the smoke test (sections 4 and 5) | Founder |
| The demonstration | Live script, about 10 minutes (section 6) | Founder |
| Straight after | Teardown and the leftover-resource check (section 8) | Founder |

## 3. Pre-flight checks (the day before)

| Check | Evidence |
| --- | --- |
| The pipeline is green on the commit to be shown: lint, typecheck, unit tests, the isolation suite, secret scan, dependency audit and SBOM. | The CI run for that commit |
| The production and demo templates both synthesise and pass their checks (SR-095). | The template check step in CI |
| The parity test passes: no code changes behaviour by environment (`app/tests/unit/environment-parity.test.ts`). | `app/tests/unit/environment-parity.test.ts` in the CI run |
| The £50 AWS Budget and its 80% and 100% alerts exist, and nothing is left from the last demo (NFR-017, NFR-040). | The Budgets page; the leftover-resource check output |
| The cost estimate for the day is written down (about £6 to £8 a day for the demo profile, to be confirmed when the CDK code exists). | The estimate recorded in the demo notes |
| The fallback video plays from the showcase page, and the showcase page loads. | Played once from the showcase page |
| The fictional demo users exist only as `@example.test` addresses. Their sign-in details are kept in my password manager, never in the repository, this plan or a chat. | The user list in the demo user pool |

## 4. Deploy (founder only)

The exact commands are filled in by SCRUM-36 when the CDK code exists. The shape will be:

1. Sign in to the test account with my own MFA-protected identity.
2. Deploy the demo profile from the commit that passed pre-flight: `<command filled in by SCRUM-36>`.
3. Run the seed with `APP_ENV=demo`. It loads Northgate Investment Club and Harbourside Savers Club with fake members only, and refuses in production (SR-096).
4. Run the smoke test (section 5).

## 5. Smoke test (automated, against the live demo)

Built with the CDK work and run after every deploy. Every step must pass before the demonstration starts; any failure means the fallback (section 7).

| # | Check | Expected |
| --- | --- | --- |
| 1 | `/health` on the member site | 200, `no-store` |
| 2 | Security headers on the home page | The SR-054 set is present |
| 3 | Sam (fictional Member, Northgate) signs in through Cognito managed login with MFA | Dashboard shows Northgate holdings only |
| 4 | Sam requests a Harbourside record by ID | 404, a security event is written and the alert reaches the incident owner (SR-060) |
| 5 | Sam tries "create proposal" | 403 (Treasurer only) |
| 6 | A test token from the test sign-in service | Refused: the service does not exist in demo (SR-095) |
| 7 | The audit copy | Arrives in the audit account (SR-025) |
| 8 | Admin portal from an address not on the allow-list | Blocked by the web firewall (from slice 3) |

## 6. Live script (about 10 minutes)

What is shown grows with each slice. For slice 1:

| Minute | Show | The point to make |
| --- | --- | --- |
| 0 to 1 | The HLD (page 2) and club data separation (page 3) | Designed for production; this demo is the same design, deployed for today |
| 1 to 3 | Tara (fictional Treasurer, Northgate) signs in with MFA; the dashboard | Cognito managed login; the app never sees a password |
| 3 to 5 | Sam signs in; sees Northgate only. Paste a Harbourside link | Not found, with no hint that the record exists; the alert arrives on my phone |
| 5 to 6 | Sam tries "create proposal" | Roles are checked on the server for every call |
| 6 to 8 | The pipeline run for this commit: isolation suite, parity test, secret scan, SBOM | Every change proves the clubs stay apart |
| 8 to 9 | The audit copy in the audit account | Append-only history, kept in a separate account |
| 9 to 10 | The teardown command and the budget | Deployed on demand; nothing left running |

Later slices add: recording a trade (J2), proposing and voting (J3), minutes, the admin portal and the chatbot.

## 7. Fallback

Switch to the recorded walkthrough on the showcase page if:
- any smoke test step fails, or
- the live site is unavailable for more than 2 minutes during the demonstration.

The video shows the same script on a previous demo deployment, with the date on screen. Say that it is a recording.

## 8. Teardown (straight after)

1. Run the one-command teardown for the demo profile: `<command filled in by SCRUM-36>`. Production data stores keep deletion protection and are never touched by it.
2. Run the leftover-resource check. It lists anything still tagged `Environment=demo` and fails if it finds one (NFR-040).
3. If anything remains, remove it and run the check again.
4. Next morning, check the day's cost against the estimate and the £50 budget.

The audit copies in the audit account use Object Lock governance mode with 1-day retention in demo, so they expire on their own (SC-44, R-18).

## 9. Related

- Security: `docs/security-review.md` section 18 (SR-095, SR-096, the demo release gate in 18.7).
- Requirements: NFR-017, NFR-033, NFR-036, NFR-040 and INF-16 in `docs/requirements/requirements.md` v0.11.
- Code guard: `app/src/environment-guards.ts` and the parity test (SCRUM-104).
