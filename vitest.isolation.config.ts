import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';

// Club A versus Club B isolation suite: real PostgreSQL in Docker, never mocked.
export default defineConfig({
  test: {
    include: ['tests/isolation/**/*.test.ts'],
    environment: 'node',
    // Reads DATABASE_URL from the local .env (gitignored). Variables already
    // set in the environment, as in CI, take priority.
    env: loadEnv('test', process.cwd(), ['DATABASE_URL']),
    // Tests share one database, so run files one at a time.
    fileParallelism: false,
    testTimeout: 30_000,
    hookTimeout: 30_000,
  },
});
