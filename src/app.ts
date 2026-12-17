import Fastify, { type FastifyInstance, type FastifyServerOptions } from 'fastify';

import { renderPage } from './html.js';

export interface BuildAppOptions {
  readonly logger?: FastifyServerOptions['logger'];
}

export function buildApp(options: BuildAppOptions = {}): FastifyInstance {
  const app = Fastify({
    logger: options.logger ?? false,
    // Request IDs come from the server, never from a client header.
    requestIdHeader: false,
  });

  // Liveness check for the load balancer. Says nothing about clubs or data.
  app.get('/health', async (_request, reply) => {
    return reply.header('cache-control', 'no-store').send({ status: 'ok' });
  });

  // Placeholder page until sign-in and the dashboard arrive (slice 1 tickets 4 and 7).
  app.get('/', async (_request, reply) => {
    const html = renderPage({
      title: 'Quorum Club',
      heading: 'Quorum Club',
      paragraphs: [
        'Your investment club, recorded in one place.',
        'Sign-in is coming soon.',
      ],
    });
    return reply.type('text/html; charset=utf-8').send(html);
  });

  return app;
}
