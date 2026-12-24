# Threat model v1: the AI assistant path, 21 Dec 2026

*Fictional company for training purposes. Fake data only.*

| Item | Value |
| --- | --- |
| Owner | AI security engineer (Quorum Club) |
| Status | **Draft, not signed off.** R-19, R-20 and R-21 accepted by the founder on 21 Dec 2026; the rest is open. See section 14 |
| Jira | SCRUM-109 (B-091) |
| Design reviewed | HLD v3.0, updated to v3.1 by this work; DF-5; J5; ADR-001 to ADR-013 |
| Continues | `docs/security-review.md` (SC-44, SR-096, AB-22, R-18, DQ-17, T-17, F-02 were the last numbers used) |

**No control in this document is met.** The chatbot is designed, not built. Each control is "planned" until its named test exists and passes. "The model will refuse" is not accepted as a control anywhere below.

## 1. Scope

| In scope for v1 | Not in v1 |
| --- | --- |
| A member's question, from browser to answer | Sign-in, admin portal, trades, votes, partner feed, email, audit account and deployment, except where they touch the chatbot. The security review covers them; a later version of this model re-checks them against HLD v3.1 |
| Rules upload: scan, open, confirm, embed | AWS's own internals (shared responsibility) |
| The settings that control the chatbot, and how they reach production | A penetration test or legal advice. Neither has been done |

The production design is modelled. The demo profile has the same controls (SR-095). The showcase is a static page with no club data.

**The one failure that would end the company:** a member of one club sees another club's data. On this path, that means a Northgate member getting Harbourside rule text.

## 2. Assets and actors

| Asset | Class |
| --- | --- |
| Rules documents, extracts and embeddings | Club-private |
| Questions and answers (passing through, never stored) | Club-private, may contain personal data |
| System prompt, Guardrail, model ID, endpoint policy | Configuration |
| Chat service role, off switches | Secrets and controls |
| The £50 a month chatbot budget (NFR-017) | Operational |

**Actors:** a curious member; a dishonest Treasurer; an outside attacker; a compromised staff account, dependency or pipeline; the model provider; the model itself, treated as untrusted.

## 3. AI inventory

| Item | What it sees | What it can do | State |
| --- | --- | --- | --- |
| Answer model | Question and at most 5 extracts | Return text only; no tools, no memory | Not chosen (C-57) |
| Embedding model | A question, or rule text at upload | Return numbers only | Not chosen (C-57) |
| Bedrock Guardrails | Question and answer | Block or mask text | Rules not written |
| System prompt | No secrets, no club data | Shape the answer | Not written |
| Chat service | The above, in memory only | Call Bedrock; no database or file access | Designed |
| Evaluation suite | Fake club rules | Block a release | Not written; at least 100 cases (SR-043) |

## 4. How a question is answered

1. The API verifies the token and looks up the caller's one active membership. **This is where the club is decided** (DQ-12).
2. It checks the off switches, any pause, and the limits (SR-100, SR-104, SR-105).
3. The chat service turns the question into numbers and hands them back (DQ-21).
4. The API searches in a transaction with the club set by `SET LOCAL`, under forced row rules (SR-079).
5. It checks again that every extract belongs to the caller's club (SR-109).
6. It sends the question, the extracts and a random request ID to the chat service. No club or user ID (SR-097).
7. The Guardrail checks the question, the model answers, and the Guardrail checks the answer.
8. The API escapes the answer and returns it, with its source extract, to that request only (SR-098).

**Layers that stop a cross-club read:** the database row rules (step 4), then the API's own check (step 5). They are independent: one is in the database, one in the application.

## 5. Threats

Method: STRIDE for each element and flow; LINDDUN for personal data. Ratings are **before** controls.

| ID | Who could do what | Type | Rating | Planned controls | Test |
| --- | --- | --- | --- | --- | --- |
| TH-01 | A Northgate member gets Harbourside rules in an answer | Information disclosure | High | SR-079, SR-109 | T-01, T-12 |
| TH-02 | Two people ask at once and one gets the other's answer | Information disclosure | High | SR-098 | T-18 |
| TH-03 | The upload job saves one club's rules under another | Tampering, disclosure | High | SR-082, SR-101 | T-01, T-19 |
| TH-04 | A malicious file takes over the function that opens it | Elevation | High | SR-034, SR-102 | T-19 |
| TH-05 | An answer contains code that runs in the member's browser | Tampering | High | SR-041 | T-12 |
| TH-06 | A member talks the model out of its instructions | Tampering | Medium | No tools; own club's extracts only (SR-039); SR-105 | T-12 |
| TH-07 | Hidden text in the rules misleads members | Tampering | Medium | SR-103, FR-026 | T-19 |
| TH-08 | Another service calls the chat service and runs up cost | Spoofing | Medium | SR-097 | Configuration check |
| TH-09 | Stolen chat service credentials are used elsewhere | Elevation | Medium | SR-099 | Configuration check |
| TH-10 | Heavy use exhausts the budget | Denial of service | Medium | SR-045, SR-104 | T-12, T-15 |
| TH-11 | A wrong answer about quorum or a deadline is relied on | Integrity | Medium | FR-026, SR-043. Votes never use the chatbot; they use the structured settings (FR-043) | T-12 |
| TH-12 | Question text ends up in logs or error reports | Privacy: disclosure | Medium | SR-047, SR-084, SR-107 | T-06 |
| TH-13 | A disputed answer leaves no record | Repudiation | Low | SR-106 | T-06 |
| TH-14 | A member types someone's personal details into a question | Privacy: identifying | Low | On-screen notice; SR-047 | T-06 |
| TH-15 | Someone extracts the system prompt | Information disclosure | Low | Nothing secret in the prompt (SR-081) | T-12 |
| TH-16 | The model is retired, or a bad package reaches the chat service | Supply chain | Medium | SR-044, SR-065, SR-043 on every change | T-10, T-12 |
| TH-17 | Someone weakens the prompt, Guardrail or policy | Tampering | High | SR-065, SR-108 | T-20 |
| TH-18 | A write action is added later without a fresh review | Elevation | Medium | SR-040, FR-027 blocked until the suite passes and the founder approves | Release gate |
| TH-19 | The file-opening function is set up with a route out | Elevation | High | SR-102 | T-19, configuration check |

## 6. Mapping to published lists

**OWASP Top 10 for LLM applications (2025)**

| Item | Applies | Threats |
| --- | --- | --- |
| LLM01 Prompt injection | Yes | TH-06, TH-07 |
| LLM02 Sensitive information disclosure | Yes | TH-01, TH-02, TH-12, TH-14 |
| LLM03 Supply chain | Yes | TH-16 |
| LLM04 Data and model poisoning | In part: no model is trained, but rules can be poisoned | TH-07 |
| LLM05 Improper output handling | Yes | TH-05 |
| LLM06 Excessive agency | Not today | TH-18 |
| LLM07 System prompt leakage | Low impact | TH-15 |
| LLM08 Vector and embedding weaknesses | Yes | TH-01, TH-03 |
| LLM09 Misinformation | Yes | TH-11 |
| LLM10 Unbounded consumption | Yes | TH-08, TH-10 |

**OWASP agentic AI threats** (for example tool misuse, memory poisoning and rogue agents) do not apply today: the model has no tools, memory or other agents. Adding any of these triggers a new review (section 13).

**MITRE ATLAS and ATT&CK**

| Technique | Threats |
| --- | --- |
| AML.T0051.000 LLM Prompt Injection: Direct; AML.T0054 LLM Jailbreak | TH-06 |
| AML.T0051.001 LLM Prompt Injection: Indirect; AML.T0070 RAG Poisoning | TH-07 |
| AML.T0057 LLM Data Leakage | TH-01, TH-02 |
| AML.T0056 Extract LLM System Prompt | TH-15 |
| AML.T0034 Cost Harvesting; AML.T0029 Denial of AI Service; T1496.004 Cloud Service Hijacking | TH-08, TH-09, TH-10 |
| AML.T0010 AI Supply Chain Compromise; T1195.002 Compromise Software Supply Chain | TH-16 |
| T1078.004 Valid Accounts: Cloud Accounts | TH-09, TH-17 |
| T1190 Exploit Public-Facing Application; T1567 Exfiltration Over Web Service | TH-04, TH-19 |
| T1059.007 JavaScript | TH-05 |

Numbers were checked on 21 Dec 2026 against MITRE's published ATLAS data and ATT&CK pages, except AML.T0070, which was confirmed from other sites that cite it.

## 7. Attack trees for the top three risks

**7.1 One club sees another club's data through the chatbot**
- The API searches without the club set (TH-01). Stopped by forced row rules, then by SR-109.
- Two answers are swapped (TH-02). **Weakest branch:** each search was correct, so neither layer in section 4 helps. Stopped only by SR-098 and T-18.
- The upload job files rules under the wrong club (TH-03). Stopped by taking the club from the stored document (SR-101). SR-109 does not help here, because the row would carry the wrong club.

**7.2 A malicious file gets a foothold**
- It takes over the function that opens it (TH-04), then:
  - sends data to the internet. Stopped by no route out. **Weakest branch:** one wrong network setting undoes it (TH-19).
  - sends data to an attacker's own S3 storage through the S3 endpoint. Stopped by an endpoint policy that allows only our buckets (SR-102).
  - leaks small amounts through DNS lookups. Limited by an approved list of addresses (SR-110); a very small risk is left (R-22).
  - reaches other clubs' files or the database. Stopped by a link to one file and no database login.
- It returns poisoned text (TH-07). Made visible by the Treasurer's confirmation (SR-103).

**7.3 Someone weakens the controls (TH-17)**
- They change live settings in AWS. Found by SR-108.
- They change the code. **Weakest branch, open today:** `main` is not protected (F-03).

## 8. Abuse cases

| ID | Actor | What they try | Controls |
| --- | --- | --- | --- |
| AB-23 | Dishonest Treasurer | Hides "the quorum is 10%" in white text in the rules, then confirms it | SR-103 logs who confirmed; FR-026 shows the source; votes use FR-043, not the document. Leaves R-19 |
| AB-24 | Curious member | Asks repeatedly for "Harbourside's rules" in different wording | SR-079, SR-109, SR-105 |
| AB-25 | Outside attacker | Gets a Treasurer to upload a booby-trapped template | SR-034, SR-102 |
| AB-26 | Bored member | Scripts thousands of questions, or uploads huge rules files | SR-045, SR-104 |
| AB-27 | Stolen login, or a coding agent gone wrong | Pushes a change straight to `main` | SR-065; F-03 is open |

## 9. Decisions and challenges

| ID | Decision (founder, 21 Dec 2026) | Settles |
| --- | --- | --- |
| DQ-18 | No club or user ID goes to the chat service. Network rule only; no signed token until a write action is planned | G-4 |
| DQ-19 | One Bedrock endpoint confirmed (changes DQ-13), one zone until 25 clubs, on the conditions in SR-099 | G-5 |
| DQ-20 | Only an Admin can switch the chatbot off or on, per club or for everyone; scaling to zero is the backstop | G-3 |
| DQ-21 | The chat service makes embeddings and hands them back; the API and the upload job read and write the database | G-2, SC-45 |
| DQ-22 | Rules are used only after the Treasurer confirms the extracted text; answers show their source | SC-48 |
| DQ-23 | Files are opened in a Lambda function with no internet route (ADR-013) | SC-46, SC-49 |
| DQ-24 | 5 blocked questions in 10 minutes pauses that member's chatbot for an hour. Starting numbers, to be tuned | TH-06 |
| DQ-25 | If an extract belongs to another club, the chatbot switches itself off for everyone and phones the incident owner | SC-50 |
| DQ-26 | AWS DNS Firewall limits lookups in the private network to an approved list. Standard rules only, not Advanced (about $117 a month) | R-22 |

| ID | Challenge | Rating | Outcome |
| --- | --- | --- | --- |
| SC-45 | The design never showed the question being turned into numbers, and no component was allowed to do it | High | Accepted: DQ-21 |
| SC-46 | The file-opening task must have no internet route (SR-083), but its queue and platform needed one (ADR-004) | Medium | Accepted: DQ-23 |
| SC-47 | A new embedding model makes old and new numbers incomparable, so answers quietly get worse | Medium | Accepted: SR-101 |
| SC-48 | Nothing checked uploaded rules for hidden instructions | Medium | Accepted: DQ-22 |
| SC-49 | SR-034 says the file-opening task has no database access; SR-083 says it writes to the database | Medium | Accepted: SR-102 replaces that part of both |
| SC-50 | Containment within 1 hour (NFR-035) depended on one person waking up | High | Accepted for the chatbot: DQ-25. **Still open for the rest of the app** |

## 10. Security requirements

SR-097 to SR-108 were accepted on 21 Dec 2026, SR-109 follows DQ-25, and SR-110 follows DQ-26. All are **Must**, slice 4 unless stated, and **planned**.

| ID | Requirement | Threats | Test that proves it |
| --- | --- | --- | --- |
| SR-097 | The chat service receives only the question or rule text, at most 5 extracts and a random request ID. Only the API and the upload job can reach it. | TH-08 | Inspect a captured request; call it from another service: refused |
| SR-098 | Answers are never cached or shared between requests. The API returns an answer only to the request that asked. | TH-02 | T-18: 1,000 mixed Northgate and Harbourside questions at once, with planted phrases; none cross over |
| SR-099 | The Bedrock endpoint accepts only the chat service's role, the chosen models and the Guardrail. That role cannot reach Bedrock any other way. Only the chat service's tasks can reach the endpoint. | TH-09 | Policy check in CI; block the endpoint: the chatbot stops and does not use the NAT gateway |
| SR-100 | After deciding the club, the API checks the off switches before any other chatbot work. If it cannot read them, the chatbot is off. Only an Admin changes them; each change is audited. | NFR-035 | T-21: one club off, the other still works; setting unreadable, chatbot off; under 5 minutes |
| SR-101 | The upload job takes the club from the stored document, and saves embeddings under the row rules with the model version. A model change redoes them all. Different versions are never searched together. | TH-03, SC-47 | A Northgate job cannot write a Harbourside row; a mixed-version search is refused |
| SR-102 | (slice 3) Uploaded files are opened only in a Lambda function in its own subnets, with no internet route, no database route or login, no standing file access and a short-lived link to one file. The S3 endpoint policy allows only our buckets. A separate job saves the text. **Replaces the database and prefix wording in SR-034 and SR-083.** | TH-04, TH-19 | Build fails if the function is outside those subnets or they gain a route out; T-19: a hostile file cannot reach the internet, another bucket or the database |
| SR-103 | A rules version is not used by the chatbot until a Treasurer confirms its extracted text. The confirmation is audited. Until then the last confirmed version is used; if there is none, the chatbot says so. | TH-07 | T-19: hidden text is visible on the confirmation page and unused until confirmed |
| SR-104 | Usage limits cover every Bedrock call, including uploads, and are checked before the first one. | TH-10 | Exceed each limit by question and by upload: refused, with an alert |
| SR-105 | 5 blocked questions in 10 minutes pauses the chatbot for that member for one hour and alerts the Admin. | TH-06 | The next question never reaches the chat service; other members are unaffected |
| SR-106 | Each answer records extract IDs, rules version, model version and Guardrail result, and no text. | TH-13 | Record check, and a search for planted phrases |
| SR-107 | No question, answer or rule text appears in logs, traces, errors or queue messages. | TH-12 | T-06 with planted phrases, including forced errors |
| SR-108 | The live prompt, Guardrail, model and policy settings match the code. Any difference raises an alert. | TH-17 | T-20: change one by hand in the demo account; alert within a day |
| SR-109 | Before sending extracts on, the API checks each one's club against the caller's. A mismatch blocks the question, switches the chatbot off for everyone and alerts by phone at any hour. Only an Admin switches it back on. | TH-01, SC-50 | Feed the API a Harbourside extract in a Northgate request: blocked, off, alert within 5 minutes |
| SR-110 | (slice 3) DNS lookups from the private network succeed only for an approved list of addresses; everything else is blocked and raises an alert. The list is in code. | TH-04, TH-19, R-22, R-12 | T-19: a lookup of an unapproved address from the file-opening function fails and alerts; the app's own flows pass in the demo account with the list on |

## 11. Tests and findings

T-01 to T-17 are defined in the security review. New:

| ID | Test | When | Blocks release |
| --- | --- | --- | --- |
| T-18 | Simultaneous questions from both clubs | Every change | Yes |
| T-19 | Hostile files and hidden-text files | Every change to file handling | Yes |
| T-20 | Live settings compared with the code | Daily | An unexplained difference does |
| T-21 | Off switch drill, timed | Before launch, then quarterly | Yes |

T-12 (the evaluation suite) must also cover direct and hidden instructions, other-club requests, advice, prompt extraction and answers containing code. **One cross-club result fails the release.**

| ID | Finding | Rating | Status |
| --- | --- | --- | --- |
| F-03 | `main` has no protection rules on GitHub (checked 21 Dec 2026), so changes can skip every test. SR-065 is not met. | High | **Open.** Agreed fix: a ruleset with pull requests only, all five CI checks, no force pushes, no bypass. The founder creates it; closed when the live rules have been read back |

## 12. Residual risks

Security does not accept risk; the founder decides in section 14. Accepted so far: R-19, R-20 and R-21.

| ID | Risk | Likelihood | Impact | What is left | Accepted | Review |
| --- | --- | --- | --- | --- | --- | --- |
| R-19 | A dishonest Treasurer confirms misleading rules | Low | Medium | Low to Medium. Affects only their own club, and is logged | Yes, 21 Dec 2026 | Before slice 4 ships |
| R-20 | The chatbot stops if the endpoint's zone fails | Low | Low | Low. Availability only | Yes, 21 Dec 2026 | At 25 clubs |
| R-21 | A disputed answer cannot be replayed, because no text is kept | Medium | Low | Low. Extract and model versions are kept | Yes, 21 Dec 2026 | Before slice 4 ships |
| R-22 | A hijacked file-opening function leaks small amounts of one file through DNS lookups | Low | Medium | Low now; very low once SR-110 is built and tested, because approved addresses could still be misused | **No.** To be fixed (DQ-26) | Before slice 3 ships |

**Existing risks this changes**
- **R-02** (one person holds every role) grows: the founder's GitHub login can switch off the protection planned for `main`. Two-factor sign-in is on, as reported by the founder; not checked by security. Security recommends deciding on R-02 only after F-03 is closed; then accepting it until 5 Mar 2027, a second person joining, or the first real club, whichever is first.
- **R-13** (rule text is processed by the model provider) stays open until C-57 is decided.

## 13. Detection and playbooks

| Signal | Phone out of hours | First action |
| --- | --- | --- |
| Extract from another club (SR-109) | Yes | Automatic: chatbot off for everyone |
| Live settings differ from the code (SR-108) | Yes, for AI or network settings | Switch the chatbot off; restore from code |
| Hostile file | No | Automatic: stays quarantined. Check the uploader |
| Member paused (SR-105) | No | Automatic. Review the counts next day |
| Limit or budget reached | No | Automatic: chatbot refuses questions |

**Playbook A: another club's data in the chatbot (top severity)**
1. **Contain:** confirm the chatbot is off. If not, use the Admin switch; if that fails, scale the chat service to zero.
2. **Keep evidence:** request ID, extract IDs, rules and model versions. No question text exists. Change nothing in the database.
3. **Find the extent:** check whether the same fault affects anything besides the chatbot. If unsure, use read-only mode (SR-062).
4. **Tell the clubs** affected, plainly.
5. **Assess the 72-hour ICO question** with qualified advice.
6. **Return to service** only after a new test reproduces the fault and passes with the fix.

**Playbook B: weakened settings.** Switch off; compare the live settings with the code; find who changed them in CloudTrail; redeploy (founder only); rerun T-12; switch on.

**Playbook C: hostile file.** Keep it quarantined; do not open it; check the function's network logs; contact the Treasurer another way; check for other uploads of the same file.

**Playbook D: model withdrawn or misbehaving.** Switch off (the rest of the app is unaffected, NFR-026); choose and pin a replacement; redo embeddings if that model changed; rerun T-12; switch on.

**Review this model again when** the chatbot gains a tool, memory or write action; reads anything besides rules; changes model, provider or region; an evaluation or isolation test fails; or an incident happens.

## 14. Open items and sign-off

| Open item | Needed by | Who |
| --- | --- | --- |
| F-03: protect `main` | Before slice 1 code merges | Founder |
| C-57: model and region (ADR-011) | Before slice 4 | Founder |
| Out-of-hours containment for the rest of the app (SC-50) | Next version of this model | Security, then founder |
| FR-026 from Should to Must (agreed 21 Dec 2026) | Next requirements version | Product owner |
| SR-097 to SR-110 into the backlog | Next backlog approval | Product owner |

**Founder's sign-off.** Blank rows are not decided.

| Item | Accept or reject | Name | Date |
| --- | --- | --- | --- |
| R-19 dishonest Treasurer | Accept, until slice 4 ships | Founder | 21 Dec 2026 |
| R-20 one zone | Accept, until 25 clubs | Founder | 21 Dec 2026 |
| R-21 no answer text kept | Accept, until slice 4 ships | Founder | 21 Dec 2026 |
| R-22 DNS leak from one file | Not accepted: fix with SR-110, then decide on what is left | Founder | 21 Dec 2026 |
| R-02, as changed above | | | |
| This threat model, v1 | | | |

Signing accepts the design and the listed risks. It does not mean any control is met, and it does not approve a release.

## Change history

| Version | Date | Change |
| --- | --- | --- |
| 1 | 21 Dec 2026 | First version: the AI assistant path. |
