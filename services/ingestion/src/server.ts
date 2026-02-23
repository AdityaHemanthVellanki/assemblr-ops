import Fastify from 'fastify';
import { eventRoutes } from './routes/events.js';
import { AssemblrError } from '@assemblr/shared';

export function buildServer() {
  const fastify = Fastify({
    logger: {
      level: process.env.LOG_LEVEL || 'info',
    },
    bodyLimit: 10 * 1024 * 1024, // 10MB for batch events
  });

  // Health check
  fastify.get('/health', async () => {
    return { status: 'ok', service: 'ingestion' };
  });

  // Error handler
  fastify.setErrorHandler((error, request, reply) => {
    if (error instanceof AssemblrError) {
      return reply.status(error.statusCode).send({
        error: error.code,
        message: error.message,
        details: error.details,
      });
    }

    request.log.error(error);
    return reply.status(500).send({
      error: 'INTERNAL_ERROR',
      message: 'An unexpected error occurred',
    });
  });

  // Register routes
  fastify.register(eventRoutes);

  return fastify;
}
