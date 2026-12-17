import { Writable } from 'node:stream';

import { describe, expect, it } from 'vitest';

import { buildApp } from '../../src/app.js';
import { loggerOptions } from '../../src/logging.js';

describe('request logging', () => {
  it('logs the route pattern and status only, never the IP, headers or query', async () => {
    const lines: string[] = [];
    const stream = new Writable({
      write(chunk: Buffer, _enc, done) {
        lines.push(chunk.toString());
        done();
      },
    });
    const base = loggerOptions('info');
    const app = buildApp({ logger: { ...(base as object), stream } });

    await app.inject({
      method: 'GET',
      url: '/health?email=sam%40example.test',
      headers: { 'x-forwarded-for': '203.0.113.7', 'user-agent': 'canary-agent' },
      remoteAddress: '198.51.100.9',
    });
    await app.close();

    const output = lines.join('');
    expect(output).toContain('"route":"/health"');
    expect(output).toContain('"statusCode":200');
    for (const forbidden of ['example.test', '203.0.113.7', '198.51.100.9', 'canary-agent', 'remoteAddress']) {
      expect(output).not.toContain(forbidden);
    }
  });
});
