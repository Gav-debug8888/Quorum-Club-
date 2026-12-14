# Quorum Club high-level design (HLD) v2.1, 14 Dec 2026

Quorum Club is a hypothetical company made up for Project Build Room. Its clubs, customers and data are fictional.

Diagram file: `quorum-club-hld.drawio` (four pages; open in draw.io or diagrams.net).
Sources: Confluence space QUORUM (Company story, Requirements v0.4, Decisions log). Jira: SCRUM-15.

## What changed in v2.1

- Identity is decided: Amazon Cognito (Decisions log, 14 Dec 2026). Pages 1, 2 and 4 now name it.
- The old `architecture.drawio` attachment was removed from the Company story page.

## What changed since v1 (`architecture.drawio`, 10 Nov)

- Chatbot is read-only at launch; Treasurer vote opening is a later feature (security decision, 6 Dec 2026).
- Trust boundaries, a legend, version, assumptions and open questions on every page.
- Added the separate audit account, event counters, identity and email services, and the partner price API as its own entry point.
- New pages for club data separation and the AWS deployment.

## Pages

| Page | Shows | Read it for |
| --- | --- | --- |
| 1. System context | The four roles, the platform, and outside systems (identity, email, partner price feed, Bedrock). The club's broker is drawn as deliberately not connected. | What is inside and outside the product. |
| 2. High-level design | Edge, application and data tiers inside the AWS production account; outside services; the separate audit account. Key controls are written on each component. | How the parts fit and where the controls sit. |
| 3. Club data separation | A Northgate request passing through six layers (sign-in, API, database row rules, file store, chatbot retrieval, staff access), each enforcing the wall on its own, proven by SCRUM-14. | The one failure that would end the company, and how it is prevented. |
| 4. AWS deployment | Proposed managed services in eu-west-2 (CloudFront and WAF, ALB, ECS Fargate, API Gateway, RDS PostgreSQL with row-level security, S3, Cognito, Bedrock, SES, Secrets Manager, CloudWatch, AWS Backup), the separate audit account (S3 Object Lock, CloudTrail) and dev/test accounts. | Where each component runs. |

## Assumptions

- Amazon Cognito for identity is decided. The other AWS service names on page 4 are proposals that implement decisions already taken (D7 one application on managed AWS; buy email; club-filtered retrieval).
- Bedrock model availability in London is assumed and needs checking.
- Prices are shared reference data, not club data.

## Open questions and decisions needed

| Item | Recommendation | Who decides |
| --- | --- | --- |
| Q8 cost ceiling | Set one before slice 4 (chatbot); it changes model and sizing choices | Founder |
| Network restriction on the admin portal on top of passkeys | Not needed at launch; revisit after the security review of slice 3 | AI Security Engineer |
| Q7 regulated-activity advice | Get qualified advice before any real launch | Founder |
