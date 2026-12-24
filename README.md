# Quorum Club

A web application for small workplace investment clubs. Members see what their club owns, vote on trade proposals and read the minutes. The Treasurer records trades, with an audit trail.

Designed for production, built by me, deployed on demand for demonstration. It is a portfolio project: the company, its clubs and its people are fictional, and all data is simulated.

## The problem

A workplace investment club is usually run by a volunteer Treasurer with a spreadsheet and a group chat. Members cannot see what the club owns without asking, votes get lost, and nothing explains how the holdings came about.

The most serious failure would be one club seeing another club's holdings, votes or minutes. The design is tested against that failure first. The application records trades; it never holds, moves or asks for money.

## Current status

| Area | Status |
| --- | --- |
| Requirements | Version 0.12: 53 functional, 40 non-functional |
| Architecture | High-level design v3.1, 13 decision records |
| Security design | 110 security and privacy requirements; first threat model covers the AI assistant and awaits sign-off |
| Application | Slice 1 in progress. Built so far: the application skeleton, environment guards, logging rules and CI pipeline |
| Sign-in, club separation, trades, voting, chatbot | Designed, not yet built |
| Cloud deployment | Not yet deployed |

No independent penetration test has been carried out. One is required before any real club could use it.

## Who uses it

| Role | Can do |
| --- | --- |
| Member | See holdings, vote, read minutes and rules, ask the rules chatbot |
| Treasurer | As a Member, plus record and propose trades, open votes, upload minutes and rules |
| Admin (staff) | Manage clubs and accounts, enter prices. Cannot change trades, votes, minutes or audit entries |
| Auditor (staff) | Read records and the audit trail. Access is time-limited and logged |

Staff use a separate admin portal.

## Architecture

One application on AWS in London. Red dashed outlines are trust boundaries. Full design: [HLD v3.1](docs/architecture/v3/hld.md) and [decision records](docs/architecture/decisions/).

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

## Security by design

These are the main design controls. Each has a named test that must pass before it counts as met.

| Control | Design |
| --- | --- |
| Club decided on the server | Each request looks up the caller's one active membership. The club is never read from a URL, request body or token claim |
| Separation in the database | Every club table has forced row-level security, which the application's database role cannot bypass |
| Nothing revealed | Another club's record gets the same "not found" as a missing one, and raises an alert |
| Append-only history | Trades, votes and audit entries cannot be edited. Corrections are new rows, and an audit copy goes to a separate account |
| Hidden votes | Individual votes stay hidden until the vote closes. The database enforces the deadline |
| Limited chatbot | Reads only the member's own club rules, takes no actions and stores no question text |
| Same security everywhere | Only one module may read the environment name. A unit test, already in place, fails the build otherwise |

### Example: a request for another club's data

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

## Technology

The planned production platform, with a decision record for each main choice.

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
| Delivery | GitHub Actions: lint, typecheck, Vitest, isolation suite on PostgreSQL in Docker, gitleaks, dependency audit, CycloneDX SBOM | Every change passes the same checks before it can be merged | `.github/workflows/ci.yml` |

No stream is used: no requirement needs one ([ADR-005](docs/architecture/decisions/ADR-005-streaming-not-adopted.md)).

## Environments

One codebase, four profiles, the same security in each.

| Profile | Purpose |
| --- | --- |
| Production | Fully designed; not run |
| Demo | The same code at small sizes, created for a demonstration and removed afterwards |
| Showcase | A static page with no sign-in and no club data; planned |
| Local | A laptop with PostgreSQL in Docker |

## Documentation

| Document | Contents |
| --- | --- |
| [Requirements](docs/requirements/requirements.md) | What the system must do, with a test for each quality target |
| [High-level design](docs/architecture/v3/hld.md) | Components, user journeys, data flows and trust boundaries |
| [Decision records](docs/architecture/decisions/README.md) | Options considered, and why each was chosen or rejected |
| [Security review](docs/security-review.md) | Threats, controls, abuse cases and release gates |
| [AI assistant threat model](docs/security/2026-12-21_threat-model_v1.md) | STRIDE, OWASP LLM Top 10, MITRE ATLAS and attack trees |
| [Demo plan](docs/demo/demo-plan.md) | How a demonstration is deployed and removed |

## Run it locally

Requires Node.js 22 and Docker. Set a local password in `.env` before starting the database.

```bash
cd app
cp .env.example .env
npm ci
npm run db:up
npm run dev
```

Then open http://127.0.0.1:3000. Run the unit tests with `npm test`.
