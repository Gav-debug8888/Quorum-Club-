# Club A versus Club B isolation suite

Northgate Investment Club (Club A) versus Harbourside Savers Club (Club B). Fake data only.

This suite runs against a real PostgreSQL in Docker. Never mock the database here: row-level security is only proved by the real database.

- Run it with `npm run test:isolation` (needs `npm run db:up` and `DATABASE_URL` in `.env`).
- CI runs it on every push and pull request, and a failure blocks the merge.
- No change is done if any test here fails (CLAUDE.md).

## What is here now

`database.connection.test.ts` only checks that the suite reaches the real database, so the wiring is proved before the real tests arrive.

## What arrives next

- SCRUM-10 (B-006): a check that every club-owned table has forced RLS.
- SCRUM-32 (B-007): membership resolution and `SET LOCAL` club context.
- SCRUM-14 (B-010): route-by-route Northgate versus Harbourside tests built from DF-1, database-level tests with app code skipped, the 1,000 interleaved requests test, removal mid-session and the denied path (404 plus a security event).

Every new data path adds its own cases here, in the same pull request.
