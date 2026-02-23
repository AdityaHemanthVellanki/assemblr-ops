import { FastifyInstance } from 'fastify';
import { agentEventSchema, batchEventsSchema } from '@assemblr/shared';
import { publishEvent, publishEventBatch } from '../producers/kafka.js';
import { apiKeyAuth, type AuthenticatedRequest } from '../middleware/auth.js';

export async function eventRoutes(fastify: FastifyInstance): Promise<void> {
  // Single event ingestion
  fastify.post('/v1/events', {
    preHandler: apiKeyAuth,
    handler: async (request, reply) => {
      const authReq = request as AuthenticatedRequest;

      const parsed = agentEventSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          error: 'VALIDATION_ERROR',
          message: 'Invalid event payload',
          details: parsed.error.flatten(),
        });
      }

      const event = parsed.data;

      // Verify event belongs to this org
      if (event.organization_id !== authReq.organizationId) {
        return reply.status(403).send({
          error: 'AUTHORIZATION_ERROR',
          message: 'Event organization_id does not match API key organization',
        });
      }

      await publishEvent(event as unknown as Record<string, unknown>);

      return reply.status(202).send({
        status: 'accepted',
        event_id: event.id,
      });
    },
  });

  // Batch event ingestion
  fastify.post('/v1/events/batch', {
    preHandler: apiKeyAuth,
    handler: async (request, reply) => {
      const authReq = request as AuthenticatedRequest;

      const parsed = batchEventsSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          error: 'VALIDATION_ERROR',
          message: 'Invalid batch payload',
          details: parsed.error.flatten(),
        });
      }

      const { events } = parsed.data;

      // Verify all events belong to this org
      const invalidEvents = events.filter(
        (e) => e.organization_id !== authReq.organizationId,
      );
      if (invalidEvents.length > 0) {
        return reply.status(403).send({
          error: 'AUTHORIZATION_ERROR',
          message: `${invalidEvents.length} event(s) have mismatched organization_id`,
        });
      }

      await publishEventBatch(events as unknown as Record<string, unknown>[]);

      return reply.status(202).send({
        status: 'accepted',
        count: events.length,
      });
    },
  });
}
