import pg from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

// Wiring check only. The Northgate versus Harbourside tests arrive in SCRUM-10,
// SCRUM-32 and SCRUM-14. This proves the suite talks to a real PostgreSQL.

const databaseUrl = process.env.DATABASE_URL;

describe('isolation suite wiring', () => {
  let client: pg.Client | undefined;

  beforeAll(async () => {
    if (!databaseUrl) {
      throw new Error('DATABASE_URL is not set: start the database with `npm run db:up` and set it in .env');
    }
    client = new pg.Client({ connectionString: databaseUrl });
    await client.connect();
  });

  afterAll(async () => {
    await client?.end();
  });

  it('reaches a real PostgreSQL server', async () => {
    if (!client) throw new Error('no database client');
    const result = await client.query<{ version: string }>('select version() as version');
    expect(result.rows[0]?.version).toMatch(/^PostgreSQL /);
  });
});
