import { describe, expect, it } from 'vitest';

import { buildApp } from '../../src/app.js';
import { APP_ENVS, ConfigError, type AppEnv } from '../../src/config.js';
import { assertSeedAllowed, assertTestIssuerAllowed } from '../../src/environment-guards.js';

const fakeIssuer = { issuer: 'https://test-issuer.localhost' };

describe('test token issuer guard (SR-095, SC-42)', () => {
  it.each<AppEnv>(['local', 'test'])('allows %s', (appEnv) => {
    expect(() => {
      assertTestIssuerAllowed(appEnv);
    }).not.toThrow();
  });

  it.each<AppEnv | undefined>(['development', 'demo', 'production', undefined])('refuses %s', (appEnv) => {
    expect(() => {
      assertTestIssuerAllowed(appEnv);
    }).toThrow(ConfigError);
  });

  it('covers every profile, so a new one cannot slip through untested', () => {
    expect([...APP_ENVS].sort()).toEqual(['demo', 'development', 'local', 'production', 'test']);
  });

  it.each<AppEnv>(['demo', 'production'])('buildApp refuses a test issuer in %s before anything listens', (appEnv) => {
    expect(() => buildApp({ appEnv, testTokenIssuer: fakeIssuer })).toThrow(ConfigError);
  });

  it('buildApp treats a missing environment as production and refuses the test issuer', () => {
    expect(() => buildApp({ testTokenIssuer: fakeIssuer })).toThrow(ConfigError);
  });

  it('buildApp accepts a test issuer in the test environment', async () => {
    const app = buildApp({ appEnv: 'test', testTokenIssuer: fakeIssuer });
    await app.close();
  });

  it('buildApp in demo without a test issuer starts normally', async () => {
    const app = buildApp({ appEnv: 'demo' });
    const res = await app.inject({ method: 'GET', url: '/health' });
    expect(res.statusCode).toBe(200);
    await app.close();
  });
});

describe('seed guard (SR-096, NFR-033)', () => {
  it.each<AppEnv>(['local', 'development', 'test', 'demo'])('allows %s', (appEnv) => {
    expect(() => {
      assertSeedAllowed(appEnv);
    }).not.toThrow();
  });

  it('refuses production', () => {
    expect(() => {
      assertSeedAllowed('production');
    }).toThrow(ConfigError);
  });
});
