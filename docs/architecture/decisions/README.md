# Architecture decision records

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill for SCRUM-101 on 19 Dec 2026.*

Each record gives the context, the options considered, the decision, its consequences and the requirements it serves. A replaced record is marked "Superseded by ADR-nnn" and kept.

| ADR | Decision | Status |
| --- | --- | --- |
| [ADR-001](ADR-001-design-for-production-deploy-on-demand.md) | Design for production, deploy on demand | Accepted by the founder, 19 Dec 2026 (D25) |
| [ADR-002](ADR-002-container-platform-ecs-fargate.md) | Container platform for the API and pages: ECS Fargate | Accepted (records D15 to D18 and NFR-025; EKS rejected 19 Dec 2026) |
| [ADR-003](ADR-003-event-driven-price-intake-lambda.md) | Event-driven price intake: AWS Lambda behind API Gateway | Accepted (records C-68 and INF-10) |
| [ADR-004](ADR-004-asynchronous-work-sqs.md) | Asynchronous work: Amazon SQS with dead-letter queues | Accepted by the founder, 19 Dec 2026 (D26, C-74) |
| [ADR-005](ADR-005-streaming-not-adopted.md) | Streaming ingestion: not adopted | Accepted by the founder, 19 Dec 2026 |
| [ADR-006](ADR-006-scheduled-jobs-eventbridge-scheduler.md) | Scheduled jobs: EventBridge Scheduler starting internal tasks | Accepted (records INF-08 and SR-082) |
| [ADR-007](ADR-007-relational-database-postgresql-rls.md) | Relational database: RDS PostgreSQL with forced row-level security | Accepted (records D1, D17, DQ-12 and C-65) |
| [ADR-008](ADR-008-ai-chatbot-bedrock-guardrails.md) | AI chatbot: Bedrock, a pgvector knowledge base and Bedrock Guardrails | Accepted by the founder, 19 Dec 2026 (D27 guardrails, D28 build in slice 4, C-75); model and region still open (C-57). Partly superseded by ADR-009 |
| [ADR-009](ADR-009-chat-service-separate-internal-service.md) | Chat orchestration: a separate internal chat service | Accepted by the founder, 19 Dec 2026 (D29, C-76); revised 21 Dec 2026 (DQ-18, DQ-20, DQ-21) |
| [ADR-010](ADR-010-live-updates-not-adopted.md) | Live updates: not adopted | Accepted by the founder, 19 Dec 2026 (D30, C-77) |
| [ADR-011](ADR-011-model-and-embeddings-region.md) | Model and embeddings region | Proposed; decided before slice 4 (C-57) |
| [ADR-012](ADR-012-network-tiers-and-bedrock-endpoint.md) | Network tiers and a private Bedrock endpoint | Accepted by the founder, 19 Dec 2026 (D31, C-78); DQ-13 change confirmed 21 Dec 2026 (DQ-19) |
| [ADR-013](ADR-013-file-opening-lambda-no-internet.md) | Opening uploaded files: a Lambda function with no internet route | Accepted by the founder, 21 Dec 2026 (DQ-23) |
