import { FastifyRequest, FastifyReply } from 'fastify';
import { createHash } from 'node:crypto';
import { getDb } from '@assemblr/db';
import { apiKeys } from '@assemblr/db';
import { eq, and } from 'drizzle-orm';
import { AuthenticationError } from '@assemblr/shared';

export interface AuthenticatedRequest extends FastifyRequest {
  organizationId: string;
  apiKeyId: string;
  apiKeyScopes: string[];
}

export async function apiKeyAuth(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const authHeader = request.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AuthenticationError('Missing or invalid Authorization header. Expected: Bearer <api_key>');
  }

  const apiKey = authHeader.slice(7);

  if (!apiKey.startsWith('asm_')) {
    throw new AuthenticationError('Invalid API key format');
  }

  const keyHash = createHash('sha256').update(apiKey).digest('hex');
  const db = getDb();

  const [key] = await db
    .select()
    .from(apiKeys)
    .where(and(eq(apiKeys.key_hash, keyHash), eq(apiKeys.is_active, true)))
    .limit(1);

  if (!key) {
    throw new AuthenticationError('Invalid API key');
  }

  if (key.expires_at && key.expires_at < new Date()) {
    throw new AuthenticationError('API key has expired');
  }

  (request as AuthenticatedRequest).organizationId = key.organization_id;
  (request as AuthenticatedRequest).apiKeyId = key.id;
  (request as AuthenticatedRequest).apiKeyScopes = key.scopes;
}
