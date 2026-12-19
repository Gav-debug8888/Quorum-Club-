# Quorum Club

*Fictional company for training purposes. All clubs, people and data are made up.*

Quorum Club: a secure app for workplace investment clubs to see holdings, vote on trades and read minutes, with an audit trail and strict club-to-club data separation. It records trades; it never holds, moves or asks for money.

**Designed for production, built by me, deployed on demand for demonstration.**

- **One design, one codebase.** The diagrams, decisions and code describe the full production system on AWS (London): ECS Fargate, RDS PostgreSQL with row-level security, Cognito, S3, Bedrock, CloudFront and WAF, and a separate audit account.
- **Profiles differ only by configuration.** Production is designed and checked in CI but not run. A demo is the same infrastructure code in one small account, created before a demonstration and destroyed after. A static showcase with a recorded walkthrough is always on. Local runs on a laptop.
- **Security is identical in every profile.** Sign-in and MFA, server-side role checks, club separation, encryption, audit, least privilege and secrets never change. A test fails the build if any code behaves differently by environment.

## Where to look

| What | Where |
| --- | --- |
| Requirements | `docs/requirements/requirements.md` |
| Architecture (HLD, journeys, data flows) | `docs/architecture/` |
| Security review | `docs/security-review.md` |
| Demo plan | `docs/demo/demo-plan.md` |
| Rules for the coding agent and commands | `CLAUDE.md` |

## Run it locally

Node.js 22 and Docker. See the commands in `CLAUDE.md`:

```bash
cp .env.example .env
npm ci
npm run db:up
npm run dev
```
