# ADR-002. Container platform for the API and pages: ECS Fargate

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill for SCRUM-101 on 19 Dec 2026.*

**Status:** Accepted (records D15 to D18 and NFR-025; EKS rejected 19 Dec 2026)

**Requirements served:** NFR-003, NFR-017, NFR-025, INF-02, INF-03

## Context

The website, API and admin portal are long-running HTTP services. NFR-025 asks for one application with managed services; INF-02 asks for several copies behind a load balancer to reach 10× year-one scale (NFR-003). The founder asked whether Kubernetes (EKS) would show a wider range of skills.

## Options

| Option | For | Against |
| --- | --- | --- |
| **A. ECS on Fargate (chosen)** | No servers or cluster to run; per-task IAM roles; fits one application plus the admin portal service | Less portable than Kubernetes |
| B. EKS (Kubernetes) | Portable; common in larger organisations | About £58 a month for the control plane before any workload; cluster upgrades, add-ons and network policies to run; no workload here needs it |
| C. Both | None | Two platforms for one kind of workload |

## Decision

Option A. One container platform for long-running services: ECS on Fargate, with the member app and the admin portal as separate services behind the shared load balancer on their own host names. EKS is not adopted.

## Consequences

- Each service has its own task role with least privilege (SR-048).
- Revisit if the platform must run more than about 10 independent services, or a customer requires Kubernetes portability.
