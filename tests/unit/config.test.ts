import { describe, expect, it } from 'vitest';

import { ConfigError, loadConfig } from '../../src/config.js';

describe('loadConfig', () => {
  it('uses safe local defaults', () => {
    expect(loadConfig({})).toEqual({
      appEnv: 'local',
      host: '127.0.0.1',
      port: 3000,
      logLevel: 'info',
    });
  });

  it('reads valid values', () => {
    const config = loadConfig({
      APP_ENV: 'production',
      HOST: '0.0.0.0',
      PORT: '8080',
      LOG_LEVEL: 'warn',
    });
    expect(config).toEqual({ appEnv: 'production', host: '0.0.0.0', port: 8080, logLevel: 'warn' });
  });

  it('accepts the demo profile', () => {
    expect(loadConfig({ APP_ENV: 'demo' }).appEnv).toBe('demo');
  });

  it('rejects an unknown environment', () => {
    expect(() => loadConfig({ APP_ENV: 'prod' })).toThrow(ConfigError);
  });

  it.each(['0', '65536', '80a', '-1', ''])('rejects port %j', (port) => {
    expect(() => loadConfig({ PORT: port })).toThrow(ConfigError);
  });

  it('never echoes the bad value in the error', () => {
    const value = 'not-a-level-but-maybe-a-secret';
    expect(() => loadConfig({ LOG_LEVEL: value })).toThrow(
      expect.objectContaining({ message: expect.not.stringContaining(value) as unknown }),
    );
  });
});
