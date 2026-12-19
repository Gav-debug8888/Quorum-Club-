# ADR-011. Model and embeddings region

*Fictional company for training purposes. Fake data only. Written by the enterprise architect skill for SCRUM-101 on 19 Dec 2026.*

**Status:** Proposed. Decided before slice 4 (C-57, D28)

**Requirements served:** NFR-007, INF-11, FR-024, SR-084

## Context

NFR-007 keeps data in the UK or EU and forbids training on club data. Not every Bedrock model runs in London (eu-west-2). Cross-region inference profiles can send a request to another EU region, which NFR-007 allows but the privacy notice must then say. The embeddings model used when rules are uploaded has the same question.

## Options

| Option | For | Against |
| --- | --- | --- |
| **A model and an embeddings model hosted in eu-west-2, called without cross-region inference (preferred)** | Data stays in London; simplest privacy notice; the Bedrock endpoint policy (ADR-012) can name the exact model IDs | Narrower model choice |
| An EU cross-region inference profile | Wider choice and capacity | Requests may be served in other EU regions; recorded in the privacy notice; endpoint and IAM policies must allow the profile |

## Decision

Proposed: prefer models hosted in eu-west-2 without cross-region inference. The founder decides at slice 4 after checking availability, provider terms and cost.

## Consequences

- Until decided, the design names "Bedrock model in eu-west-2" and the gap stays listed in HLD v3.0.
- Whatever is chosen is pinned by model ID and version, and the evaluation suite runs again on any change.
