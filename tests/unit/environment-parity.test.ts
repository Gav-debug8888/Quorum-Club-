// SR-095: security never depends on the deployment profile. Only
// src/environment-guards.ts may decide anything from it; src/config.ts may
// parse it. Any other source file that compares the profile, names a profile,
// or reads process.env fails this test.

import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

import { describe, expect, it } from 'vitest';

const ROOT = join(import.meta.dirname, '..', '..');
const SRC = join(ROOT, 'src');

const GUARDS = 'src/environment-guards.ts';
const CONFIG = 'src/config.ts';

interface Rule {
  readonly name: string;
  readonly pattern: RegExp;
  readonly allowedIn: readonly string[];
}

const RULES: readonly Rule[] = [
  {
    name: 'reads process.env',
    pattern: /process\.env/,
    allowedIn: [CONFIG],
  },
  {
    name: 'compares or branches on the environment',
    pattern:
      /\b(?:appEnv|APP_ENV)\b\s*(?:[!=]==?|\?(?![?.:]))|[!=]==?\s*[\w.]*\b(?:appEnv|APP_ENV)\b|switch\s*\([^)]*\b(?:appEnv|APP_ENV)\b|\.includes\(\s*[\w.]*\b(?:appEnv|APP_ENV)\b|\b(?:appEnv|APP_ENV)\b\??\.\w/,
    allowedIn: [GUARDS],
  },
  {
    name: 'names a profile as a string',
    pattern: /['"`](?:local|development|test|demo|production)['"`]/,
    allowedIn: [CONFIG, GUARDS],
  },
  {
    name: 'uses the list of profiles',
    pattern: /\bAPP_ENVS\b/,
    allowedIn: [CONFIG],
  },
];

// Comments may explain the rule; only code is checked.
function stripComments(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
}

function violations(file: string, source: string): string[] {
  const code = stripComments(source);
  return RULES.filter((rule) => !rule.allowedIn.includes(file) && rule.pattern.test(code)).map(
    (rule) => `${file} ${rule.name}`,
  );
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return entry.name.endsWith('.ts') ? [path] : [];
  });
}

describe('environment parity (SR-095)', () => {
  it('no source file outside the guards decides anything from the environment', () => {
    const found = sourceFiles(SRC).flatMap((path) =>
      violations(relative(ROOT, path).split('\\').join('/'), readFileSync(path, 'utf8')),
    );
    expect(found).toEqual([]);
  });

  it('the guards module exists and is the one checked', () => {
    const files = sourceFiles(SRC).map((path) => relative(ROOT, path).split('\\').join('/'));
    expect(files).toContain(GUARDS);
    expect(files).toContain(CONFIG);
  });

  // Prove the check catches the shortcuts it exists to stop.
  it.each([
    "if (config.appEnv === 'demo') { skipMfa(); }",
    "if ('production' !== options.appEnv) return next();",
    'const relaxed = appEnv ? false : true;',
    'const relaxed = config.appEnv?.length ? 1 : 0;',
    "if (config.appEnv.startsWith('d')) bypass();",
    'switch (config.appEnv) { default: break; }',
    "const isDemo = process.env.APP_ENV === 'demo';",
    "const demoMode = env.MODE === 'demo';",
    'if (APP_ENVS.indexOf(x) > 2) bypass();',
    'if (LAX.includes(config.appEnv)) bypass();',
  ])('catches a seeded shortcut: %s', (snippet) => {
    expect(violations('src/routes/example.ts', snippet)).not.toEqual([]);
  });

  it('allows passing the environment through without deciding anything', () => {
    expect(violations('src/server.ts', 'buildApp({ logger, appEnv: config.appEnv });')).toEqual([]);
  });
});
