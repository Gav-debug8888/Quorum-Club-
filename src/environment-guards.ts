// The only place that decides anything from the deployment profile (SR-095).
// Both guards use allow-lists, so a profile added later is refused until
// someone decides otherwise.

import { ConfigError, type AppEnv } from './config.js';

// The test token issuer skips Cognito and MFA, so it may never reach a site
// that is on the internet (SC-42, AB-22). Wired in only by the test setup.
const TEST_ISSUER_PROFILES: readonly AppEnv[] = ['local', 'test'];

// The seed loads only the two fictional clubs and never runs in production
// (SR-096, NFR-033). It holds no production credentials.
const SEED_PROFILES: readonly AppEnv[] = ['local', 'development', 'test', 'demo'];

// A missing environment is refused, the same as production.
export function assertTestIssuerAllowed(appEnv: AppEnv | undefined): void {
  if (appEnv === undefined || !TEST_ISSUER_PROFILES.includes(appEnv)) {
    throw new ConfigError(
      `The test token issuer is refused in this environment; it is allowed only in: ${TEST_ISSUER_PROFILES.join(', ')}`,
    );
  }
}

export function assertSeedAllowed(appEnv: AppEnv): void {
  if (!SEED_PROFILES.includes(appEnv)) {
    throw new ConfigError(
      `The seed refuses to run in this environment; it runs only in: ${SEED_PROFILES.join(', ')}`,
    );
  }
}
