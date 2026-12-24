# ADR-013. Opening uploaded files: a Lambda function with no internet route

*Fictional company for training purposes. Fake data only. Written for SCRUM-109 on 21 Dec 2026.*

**Status:** Accepted by the founder, 21 Dec 2026 (DQ-23, SC-46)

**Requirements served:** FR-022 to FR-024, INF-07, SR-034, SR-083, SR-102

## Context

Minutes and rules are uploaded as files, and opening a hostile file is the most likely way to run an attacker's code in the platform. SR-083 says the task that opens files has no internet route. An ECS Fargate task needs a route to fetch its image and send logs, and ADR-004 has consumers reach SQS through the NAT gateway. The two could not both be true.

## Options

| Option | For | Against |
| --- | --- | --- |
| **A. A Lambda function in its own isolated subnets (chosen)** | AWS runs its image and logs outside our network, so it needs no route out; pennies a month; built-in time and memory limits | A second Lambda function (ADR-003 has the first) |
| B. Fargate with private endpoints for images and logs | Same runtime as the other services | About £18 to £21 a month |
| C. Fargate through the NAT gateway | No extra cost | Breaks SR-083: a hijacked task could send a file out |

## Decision

Option A. After a clean malware scan, the queue consumer gives the function a short-lived link to one file. The function returns the text. It has no database route or login, no standing access to files and no internet route. The consumer saves the text under the club's row rules, taking the club from the stored document (SR-082).

## Consequences

- A Lambda function outside our network has internet access by default, so the build must fail if this one is not in its isolated subnets (SR-102).
- The S3 gateway endpoint policy must allow only our own buckets; otherwise a hijacked function could write to someone else's.
- DNS lookups would be a narrow way out, so AWS DNS Firewall limits them to an approved list across the private network (DQ-26, SR-110). A missing address breaks something, so the list is tested in the demo account first. Pennies a month at this size.
- Very large text may exceed what a function can return in one reply. The upload limits (SR-034) are checked against this when slice 3 is built.
- Rules text also waits for the Treasurer's confirmation before the chatbot uses it (SR-103).
