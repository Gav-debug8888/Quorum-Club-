// Reads the app's settings from the environment. Secrets never come from here
// in the cloud: they come from AWS Secrets Manager (CLAUDE.md rule 9).

// Deployment profiles (D25, SR-095). Profiles differ only in sizes, retention,
// teardown, allow-list values, budgets and tags, set in infrastructure code.
// Security never depends on this value: only src/environment-guards.ts may
// decide anything from it (tests/unit/environment-parity.test.ts checks this).
export const APP_ENVS = ['local', 'development', 'test', 'demo', 'production'] as const;
export type AppEnv = (typeof APP_ENVS)[number];

export const LOG_LEVELS = ['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent'] as const;
export type LogLevel = (typeof LOG_LEVELS)[number];

export interface AppConfig {
  readonly appEnv: AppEnv;
  readonly host: string;
  readonly port: number;
  readonly logLevel: LogLevel;
}

export class ConfigError extends Error {
  override readonly name = 'ConfigError';
}

function oneOf<T extends string>(name: string, value: string, allowed: readonly T[]): T {
  if ((allowed as readonly string[]).includes(value)) {
    return value as T;
  }
  // Name the setting, never echo its value: it might be a secret pasted in the wrong place.
  throw new ConfigError(`${name} must be one of: ${allowed.join(', ')}`);
}

function parsePort(value: string): number {
  if (!/^\d{1,5}$/.test(value)) {
    throw new ConfigError('PORT must be a whole number from 1 to 65535');
  }
  const port = Number(value);
  if (port < 1 || port > 65535) {
    throw new ConfigError('PORT must be a whole number from 1 to 65535');
  }
  return port;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  return {
    appEnv: oneOf('APP_ENV', env.APP_ENV ?? 'local', APP_ENVS),
    // Loopback by default; the container image sets HOST=0.0.0.0 explicitly.
    host: env.HOST ?? '127.0.0.1',
    port: parsePort(env.PORT ?? '3000'),
    logLevel: oneOf('LOG_LEVEL', env.LOG_LEVEL ?? 'info', LOG_LEVELS),
  };
}
