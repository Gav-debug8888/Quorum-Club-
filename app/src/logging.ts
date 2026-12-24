import type { FastifyReply, FastifyRequest, FastifyServerOptions } from 'fastify';

import type { LogLevel } from './config.js';

// Operational logs carry no personal data and no club content (CLAUDE.md rule 10):
// no IP addresses, host names, headers, query strings or bodies. Only the method,
// the route pattern (never the raw URL) and the status code. SCRUM-39 builds the
// full two-stream log design and the canary search.

export function serializeRequest(req: FastifyRequest): { method: string; route: string | undefined } {
  return { method: req.method, route: req.routeOptions.url };
}

export function serializeReply(reply: Pick<FastifyReply, 'statusCode'>): { statusCode: number } {
  return { statusCode: reply.statusCode };
}

export function loggerOptions(level: LogLevel): FastifyServerOptions['logger'] {
  return {
    level,
    serializers: {
      req: serializeRequest,
      res: serializeReply,
    },
  };
}
