import { afterAll, describe, expect, it } from 'vitest';

import { buildApp } from '../../src/app.js';

describe('app skeleton', () => {
  const app = buildApp();
  afterAll(async () => {
    await app.close();
  });

  it('GET /health returns ok and is never cached', async () => {
    const res = await app.inject({ method: 'GET', url: '/health' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ status: 'ok' });
    expect(res.headers['cache-control']).toBe('no-store');
  });

  it('GET / renders the server-side placeholder page', async () => {
    const res = await app.inject({ method: 'GET', url: '/' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['content-type']).toBe('text/html; charset=utf-8');
    expect(res.body).toContain('<h1>Quorum Club</h1>');
  });

  it('an unknown route gets a plain 404', async () => {
    const res = await app.inject({ method: 'GET', url: '/clubs/anything' });
    expect(res.statusCode).toBe(404);
  });

  it('ignores a client-supplied request ID', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/health',
      headers: { 'request-id': 'client-chosen' },
    });
    expect(res.headers['request-id']).toBeUndefined();
  });
});
