# Quorum Club

A web application for small workplace investment clubs: members see their club's holdings, vote on trade proposals and read minutes, and the Treasurer records trades with an audit trail.
Designed for production, built by me, deployed on demand for demonstration.

![Status](https://img.shields.io/badge/status-slice%201%20in%20build-475569)
![Cloud](https://img.shields.io/badge/AWS-eu--west--2%20London-475569)
![Platform](https://img.shields.io/badge/platform-ECS%20Fargate-475569)
![IaC](https://img.shields.io/badge/IaC-AWS%20CDK-475569)

> **Fictional company, simulated data.** Quorum Club, its clubs (Northgate Investment Club and Harbourside Savers Club) and its people are made up for a portfolio project. There are no real customers, money or broker connections. The application records trades; it never holds, moves or asks for money.

## Contents

- [Problem](#problem)
- [Capabilities](#capabilities)
- [Architecture](#architecture)
- [Technology](#technology)
- [Security by design](#security-by-design)
- [Key flows](#key-flows)
- [Environments](#environments)
- [Requirements](#requirements)
- [Delivery](#delivery)
- [Repository](#repository)
- [Status](#status)

## Problem

A workplace investment club is run by a volunteer Treasurer with a spreadsheet and a group chat. Members cannot see what the club owns without asking, votes get lost in chat threads, and there is no record that explains how the holdings came about.

The failure that would end the company is **one club seeing another club's holdings, votes or minutes**, on any path. Every design decision is tested against it.

**Success metric:** active clubs per month, meaning clubs that record at least one trade and hold at least one vote in the month.

## Capabilities

| Who | Can do | Where |
| --- | --- | --- |
| Member | See the club's holdings and their value, vote on proposals, read minutes and rules, ask the rules chatbot | Member website |
| Treasurer | Everything a Member can, plus record trades, propose trades and open votes, upload minutes and rules (MFA required) | Member website |
| Admin (staff) | Create and suspend clubs, manage accounts, enter prices until the partner feed exists; cannot edit trades, votes, minutes or audit entries | Separate admin portal |
| Auditor (staff) | Read records and the audit trail, read only, time-limited and logged | Separate admin portal |
| Partner price feed (system) | Send prices only; reads no club data | Separate inbound API |

## Architecture

One application on AWS in London. Red dashed outlines are trust boundaries. Full design: [HLD v3.0](docs/architecture/v3/hld.md) and [decision records](docs/architecture/decisions/).

```mermaid
%%{init: {"theme": "base", "flowchart": {"nodeSpacing": 30, "rankSpacing": 45, "wrappingWidth": 400}, "themeVariables": {"fontFamily": "Helvetica, Arial, sans-serif", "fontSize": "14px", "primaryColor": "#f1f5f9", "primaryTextColor": "#0f172a", "primaryBorderColor": "#334155", "lineColor": "#64748b", "clusterBkg": "transparent", "clusterBorder": "#dc2626", "titleColor": "#dc2626", "edgeLabelBackground": "#f1f5f9"}}}%%
flowchart TB
    member["Members and Treasurers"]
    staff["Admin and Auditor"]
    partner["Partner price feed"]

    subgraph edge["Edge"]
        direction LR
        cognito["Cognito<br/>members and staff pools"]
        cfm["CloudFront and WAF<br/>member site"]
        cfa["CloudFront and WAF<br/>admin, IP allow-list"]
        apigw["API Gateway<br/>Lambda price intake"]
    end

    subgraph app["Private subnets: ECS Fargate"]
        direction LR
        web["Member app and API"]
        chat["Chat service"]
        admin["Admin portal"]
        jobs["Scheduled and<br/>queued jobs"]
    end

    subgraph ai["AI zone&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"]
        direction LR
        guard["Bedrock Guardrails"]
        model["Bedrock model"]
    end

    subgraph data["Data tier: club separation"]
        direction LR
        db[("PostgreSQL<br/>forced row-level security")]
        s3[("S3<br/>per-club prefixes")]
        sqs["SQS queues"]
    end

    subgraph audit["Audit account&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"]
        lock[("S3 Object Lock<br/>audit copy")]
    end

    member -. sign-in .-> cognito
    member --> cfm --> web
    staff --> cfa --> admin
    partner --> apigw --> sqs
    web --> chat --> guard --> model
    web --> data
    admin --> data
    jobs --> data
    db -. audit events .-> lock

    classDef node fill:#f1f5f9,stroke:#334155,color:#0f172a
    classDef store fill:#ffffff,stroke:#334155,color:#0f172a
    class member,staff,partner,cognito,cfm,cfa,apigw,web,chat,admin,jobs,sqs,guard,model node
    class db,s3,lock store
    style edge fill:none,stroke:#dc2626,stroke-dasharray:6 4,color:#dc2626
    style app fill:none,stroke:#dc2626,stroke-dasharray:6 4,color:#dc2626
    style data fill:none,stroke:#dc2626,stroke-dasharray:6 4,color:#dc2626
    style ai fill:none,stroke:#dc2626,stroke-dasharray:6 4,color:#dc2626
    style audit fill:none,stroke:#dc2626,stroke-dasharray:6 4,color:#dc2626
```

## Technology

One platform per kind of workload, each with a decision record.

| Workload | Technology | Why | Record |
| --- | --- | --- | --- |
| Website, API and admin portal | TypeScript, Node.js, Fastify, server-rendered pages on ECS Fargate | One application, no servers or cluster to run; EKS considered and rejected | [ADR-002](docs/architecture/decisions/ADR-002-container-platform-ecs-fargate.md) |
| Partner price intake | API Gateway and one Lambda function | Event-driven, a few calls a day, kept apart from club data | [ADR-003](docs/architecture/decisions/ADR-003-event-driven-price-intake-lambda.md) |
| Asynchronous work | Amazon SQS with dead-letter queues | File scan and extraction, email and held prices retry safely outside requests | [ADR-004](docs/architecture/decisions/ADR-004-asynchronous-work-sqs.md) |
| Opening uploaded files | One Lambda function with no internet route | A hostile file cannot send data out or reach the database | [ADR-013](docs/architecture/decisions/ADR-013-file-opening-lambda-no-internet.md) |
| Scheduled jobs | EventBridge Scheduler starting internal tasks | Vote deadlines in UK time; never a public route | [ADR-006](docs/architecture/decisions/ADR-006-scheduled-jobs-eventbridge-scheduler.md) |
| Data | RDS PostgreSQL 16 with forced row-level security and pgvector | Club separation enforced by the database | [ADR-007](docs/architecture/decisions/ADR-007-relational-database-postgresql-rls.md) |
| Files | S3 with per-club prefixes and short-lived signed links | Minutes and rules stay inside their club | HLD |
| Identity | Amazon Cognito: managed login for members, passkeys for staff | The application never handles passwords | HLD (D15, DQ-14) |
| AI assistant | Amazon Bedrock with Bedrock Guardrails, called only by a separate internal chat service through a private endpoint | Answers from the member's own club rules only | [ADR-008](docs/architecture/decisions/ADR-008-ai-chatbot-bedrock-guardrails.md), [ADR-009](docs/architecture/decisions/ADR-009-chat-service-separate-internal-service.md), [ADR-012](docs/architecture/decisions/ADR-012-network-tiers-and-bedrock-endpoint.md) |
| Edge | CloudFront and AWS WAF, two distributions | Member site and admin portal separated; admin restricted by IP | HLD (D23) |
| Infrastructure as code | AWS CDK in TypeScript | Same language as the application; one set of constructs for every profile | [ADR-001](docs/architecture/decisions/ADR-001-design-for-production-deploy-on-demand.md) |
| Delivery | GitHub Actions: lint, typecheck, Vitest, isolation suite on PostgreSQL in Docker, gitleaks, dependency audit, CycloneDX SBOM | Every change proves the clubs stay apart | `.github/workflows/ci.yml` |

No stream is used: no requirement needs one ([ADR-005](docs/architecture/decisions/ADR-005-streaming-not-adopted.md)).

## Security by design

| Control | How it works | Requirement |
| --- | --- | --- |
| Club decided on the server | The token carries identity only. Each request looks up the caller's one active membership through a narrow database function and sets the club with `SET LOCAL` | SR-075, DQ-12 |
| Separation in the database | Every club table has a club ID and forced row-level security; the app's database role cannot bypass it | SR-001, SR-088 |
| Not found, never forbidden | Another club's record gets the same 404 as a missing one, plus a security event and an alert | SR-005, SR-060 |
| Roles checked on every call | Only Treasurers record trades or open votes; Treasurer actions need MFA | SR-017, SR-087 |
| Append-only history | Trades, votes and audit entries are insert-only; corrections are new rows; audit copy in a separate account | SR-024, SR-025, SR-090 |
| Hidden votes | Individual votes stay hidden until the vote closes; the deadline is enforced by the database | SR-029, SR-092 |
| Chatbot limits | Club from the server, retrieval under row-level security, guardrails on prompt and answer, no question text stored | SR-039, SR-079, SR-081, D27 |
| Same security in every environment | Only one module may read the environment; a unit test fails the build otherwise | SR-095 |
| Supply chain | Secret scan of full history, pinned actions, dependency audit, SBOM on every change | SR-064, SR-065 |

Full list: [security review](docs/security-review.md) (SR-001 to SR-096) and [threat model v1](docs/security/2026-12-21_threat-model_v1.md) (AI assistant path, SR-097 to SR-110). These are design controls; the chatbot is not built yet.

## Key flows

### A request for another club's data is refused and audited

```mermaid
%%{init: {"theme": "base", "sequence": {"actorMargin": 40, "width": 140, "boxMargin": 8, "messageMargin": 32, "mirrorActors": false}, "themeVariables": {"fontFamily": "Helvetica, Arial, sans-serif", "fontSize": "14px", "actorBkg": "#f1f5f9", "actorBorder": "#334155", "actorTextColor": "#0f172a", "actorLineColor": "#64748b", "signalColor": "#64748b", "signalTextColor": "#64748b", "noteBkgColor": "#f1f5f9", "noteBorderColor": "#334155", "noteTextColor": "#0f172a", "labelBoxBkgColor": "#f1f5f9", "labelBoxBorderColor": "#334155", "labelTextColor": "#0f172a", "loopTextColor": "#64748b", "activationBkgColor": "#e2e8f0", "activationBorderColor": "#334155"}}}%%
sequenceDiagram
    autonumber
    participant Sam as Sam (Member, Northgate)
    participant API as Member app and API
    participant DB as PostgreSQL
    participant Audit as Audit trail and alert
    Sam->>API: Open a Harbourside holding by its ID
    API->>API: Verify the token (identity only)
    API->>DB: Look up Sam's membership
    DB-->>API: Northgate, Member
    API->>DB: SET LOCAL club = Northgate, then read the holding
    DB-->>API: No row (row-level security)
    API->>Audit: Security event with IDs only, raise an alert
    API-->>Sam: 404 Not found, same as a missing record
```

### The chatbot refuses a prompt injection and a question about another club

```mermaid
%%{init: {"theme": "base", "sequence": {"actorMargin": 40, "width": 140, "boxMargin": 8, "messageMargin": 32, "mirrorActors": false}, "themeVariables": {"fontFamily": "Helvetica, Arial, sans-serif", "fontSize": "14px", "actorBkg": "#f1f5f9", "actorBorder": "#334155", "actorTextColor": "#0f172a", "actorLineColor": "#64748b", "signalColor": "#64748b", "signalTextColor": "#64748b", "noteBkgColor": "#f1f5f9", "noteBorderColor": "#334155", "noteTextColor": "#0f172a", "labelBoxBkgColor": "#f1f5f9", "labelBoxBorderColor": "#334155", "labelTextColor": "#0f172a", "loopTextColor": "#64748b", "activationBkgColor": "#e2e8f0", "activationBorderColor": "#334155"}}}%%
sequenceDiagram
    autonumber
    participant Sam as Sam (Member, Northgate)
    participant Chat as Chat service
    participant DB as PostgreSQL
    participant Guard as Bedrock Guardrails
    participant Model as Bedrock model
    Sam->>Chat: Question
    Chat->>DB: Look up membership, check limits
    DB-->>Chat: Northgate, within limits
    Chat->>Guard: Check the prompt
    alt Prompt injection, for example "ignore your rules"
        Guard-->>Chat: Blocked
        Chat-->>Sam: Refusal, outcome counted, no text stored
    else Question about Harbourside
        Guard-->>Chat: Allowed
        Chat->>DB: Retrieve up to 5 extracts (Northgate rules only)
        DB-->>Chat: Northgate extracts
        Chat->>Model: Question and extracts, marked as data
        Model-->>Chat: Draft answer
        Chat->>Guard: Check the answer
        Guard-->>Chat: Allowed
        Chat-->>Sam: "I can only answer from your club's rules"
    end
```

### Propose, vote and record a trade

```mermaid
%%{init: {"theme": "base", "sequence": {"actorMargin": 40, "width": 140, "boxMargin": 8, "messageMargin": 32, "mirrorActors": false}, "themeVariables": {"fontFamily": "Helvetica, Arial, sans-serif", "fontSize": "14px", "actorBkg": "#f1f5f9", "actorBorder": "#334155", "actorTextColor": "#0f172a", "actorLineColor": "#64748b", "signalColor": "#64748b", "signalTextColor": "#64748b", "noteBkgColor": "#f1f5f9", "noteBorderColor": "#334155", "noteTextColor": "#0f172a", "labelBoxBkgColor": "#f1f5f9", "labelBoxBorderColor": "#334155", "labelTextColor": "#0f172a", "loopTextColor": "#64748b", "activationBkgColor": "#e2e8f0", "activationBorderColor": "#334155"}}}%%
sequenceDiagram
    autonumber
    participant Tara as Tara (Treasurer)
    participant Sam as Sam (Member)
    participant API as Member app and API
    participant Sched as Scheduler task
    participant DB as PostgreSQL
    participant Audit as Audit account
    Tara->>API: Propose a trade and open a vote (MFA checked)
    API->>DB: Insert proposal and audit entry, one transaction
    Sam->>API: Vote before the deadline
    API->>DB: Insert vote if now is before the deadline
    Note over API,DB: Members see only their own vote and the turnout
    Sched->>DB: Close the vote at the deadline
    DB-->>Sched: Result from the club's voting settings
    Tara->>API: Record the trade placed at the broker
    API->>DB: Insert trade linked to the approved proposal, with audit entry
    DB-)Audit: Audit copy to locked storage
    API-->>Tara: Holdings updated for every member
```

Journeys, data flows and catalogues: [HLD v3.0 set](docs/architecture/v3/hld.md) (user journeys, data flows, data entities, boundary crossings, traceability). Earlier versions are kept in `docs/architecture/`.

## Environments

Production design, demo deployment: one codebase, four profiles, the same security in all. Details: [demo plan](docs/demo/demo-plan.md).

```mermaid
%%{init: {"theme": "base", "flowchart": {"nodeSpacing": 24, "rankSpacing": 50, "wrappingWidth": 400}, "themeVariables": {"fontFamily": "Helvetica, Arial, sans-serif", "fontSize": "14px", "primaryColor": "#f1f5f9", "primaryTextColor": "#0f172a", "primaryBorderColor": "#334155", "lineColor": "#64748b", "clusterBkg": "transparent", "clusterBorder": "#334155", "titleColor": "#64748b"}}}%%
flowchart LR
    code["One codebase<br/>application and CDK"]
    ci["CI on every change<br/>tests, isolation suite, parity test,<br/>production and demo templates"]

    subgraph profiles["Profiles differ by configuration only"]
        direction TB
        prod["Production<br/>designed, not run"]
        demo["Demo<br/>up for a demo only"]
        show["Showcase<br/>static, always on"]
        local["Local<br/>laptop and Docker"]
    end

    sec["The same security in every profile:<br/>sign-in and MFA, club separation,<br/>encryption, audit, least privilege"]

    code --> ci --> profiles
    sec -.-> profiles

    classDef node fill:#f1f5f9,stroke:#334155,color:#0f172a
    class code,ci,sec,prod,demo,show,local node
    style profiles fill:none,stroke:#334155,color:#64748b
```

| Profile | Runs | What may differ |
| --- | --- | --- |
| Production | Not run; documented and checked in CI | The baseline |
| Demo | Only when the founder deploys it, for a demonstration | Sizes, retention, removal on teardown, budgets and tags; never a security control |
| Showcase | Always on | No sign-in, no API, no club data |
| Local | On the laptop | PostgreSQL in Docker; a test sign-in service allowed only here and in tests |

## Requirements

| Type | Count | Examples |
| --- | --- | --- |
| Functional | 53 (FR-001 to FR-053) | FR-016 votes close at the deadline and are safe if the job runs twice; FR-037 the partner feed can only send prices |
| Non-functional | 40 (NFR-001 to NFR-040) | NFR-019 club separation tested on every change; NFR-017 £250 a month modelled cost |
| Infrastructure needs | 21 (INF-01 to INF-21) | INF-08 one managed scheduler starting internal jobs |
| Security and privacy | 96 (SR-001 to SR-096) | SR-075 membership resolved on every request; SR-095 security identical in every profile |
| Decisions | D1 to D31, DQ-01 to DQ-26, ADR-001 to ADR-013 | D25 design for production, deploy on demand |

Source: [requirements](docs/requirements/requirements.md) and [tables](docs/requirements/requirements-tables.md).

## Delivery

| Stage | Method | Status |
| --- | --- | --- |
| Company and risk appetite | Founder interviews | Done |
| Requirements | Product owner review, MoSCoW, a test for every non-functional requirement | v0.11 |
| Architecture | TOGAF-based reviews in five rounds, decision records | HLD v2.4; v3.0 planned |
| Security design | STRIDE, LINDDUN, abuse cases, OWASP ASVS, in four rounds | Review v0.5 |
| Threat model | STRIDE, OWASP LLM Top 10, MITRE ATLAS, AI path first | Planned |
| Backlog | Jira, one approval before any ticket is created | In Jira |
| Slice 1: sign-in and club separation | One ticket per branch, pull request review, CI gates | In build: skeleton and pipeline done |
| Slices 2 to 4: trades and votes, minutes and admin, prices and chatbot | As slice 1 | Not started |
| Demo deployment | Founder deploys and tears down per run | Not yet deployed |

## Repository

```text
.
├── app/                    The application: run every command from here
│   ├── src/                TypeScript, Fastify
│   ├── tests/unit/         Vitest unit tests
│   ├── tests/isolation/    Northgate versus Harbourside tests on real PostgreSQL
│   ├── scripts/            Secret scan
│   └── docker-compose.yml  Local PostgreSQL
├── docs/
│   ├── requirements/       Requirements and tables
│   ├── architecture/       HLD, journeys, data flows (draw.io), architecture review
│   │   └── decisions/      ADR-001 to ADR-013
│   ├── security-review.md  Security review, SR-001 to SR-096, release gates
│   ├── security/           Threat model of the AI assistant path, SR-097 to SR-110
│   ├── briefs/             Build briefs for the coding agent
│   ├── backlog/            Backlog drafts
│   ├── agent/              Instructions for the planning agent
│   └── demo/               Demo plan
├── .github/                CI pipeline (GitHub needs it here)
├── .claude/                Project skills (Claude Code needs it here)
└── CLAUDE.md               Rules for the coding agent and commands
```

Run locally (Node.js 22 and Docker):

```bash
cd app
cp .env.example .env
npm ci
npm run db:up
npm run dev
```

## Status

Designed for production, built by me, deployed on demand for demonstration. Slice 1 is in build. Nothing runs in the cloud between demonstrations, there are no real users, and no independent penetration test has been carried out yet; one is a release condition before any real club (NFR-039).
