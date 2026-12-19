# ADR-012. Network tiers and a private Bedrock endpoint

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill for SCRUM-101 on 19 Dec 2026.*

**Status:** Accepted by the founder, 19 Dec 2026 (D31, C-78). Changes part of DQ-13, a security decision, so security confirms it in the threat model (SCRUM-109).

**Requirements served:** NFR-007, NFR-017, INF-11, SR-068, DQ-13, P4

## Context

DQ-13 set private subnets for tasks and the database, one NAT gateway with HTTPS-only egress, the free S3 gateway endpoint and no interface endpoints, to save cost. With the AI zone as its own trust boundary (ADR-009), model calls would leave through the NAT gateway to the public Bedrock address. The database also shared subnets that have a route to the NAT gateway.

## Options

| Choice | Options | Chosen and why |
| --- | --- | --- |
| Database subnets | Private (route to NAT); isolated (no route out) | **Isolated:** the database needs no outbound path; no cost |
| Bedrock traffic | Through NAT; a Bedrock runtime interface endpoint | **Interface endpoint,** with an endpoint policy allowing only the chat service role and the chosen model IDs; about £6 to £7 a month per zone, to confirm on the AWS pricing page |
| Other interface endpoints | None; full set (ECR, logs, Secrets Manager, KMS, SQS, STS) | **None at launch:** about £50 a month and the NAT gateway is still needed for Cognito key checks and email |

## Decision

Three tiers: public (load balancer and NAT gateway only), private (ECS services, the price-intake function), isolated (RDS). The S3 gateway endpoint stays. One Bedrock runtime interface endpoint in the private tier, used only by the chat service. Everything else keeps DQ-13.

## Consequences

- The endpoint is identical in production and demo (ADR-001, SR-095).
- Security to confirm the DQ-13 change and add a requirement that the chat service's security group reaches Bedrock only through the endpoint.
- Production cost estimate rises by about £6 to £14 a month, inside the £250 ceiling.
