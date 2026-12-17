import { defineConfig } from 'vitest/config';

// Unit tests: fast, no database, no network.
export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
  },
});
