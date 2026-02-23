import { ulid } from 'ulid';
import { randomUUID } from 'node:crypto';

/**
 * Generate a ULID - sortable unique identifier.
 * Used for IDs where ordering matters (events, audit logs).
 */
export function generateUlid(): string {
  return ulid();
}

/**
 * Generate a UUID v4.
 * Used for entity IDs (agents, executions, orgs).
 */
export function generateUuid(): string {
  return randomUUID();
}

/**
 * Generate an API key with a prefix for identification.
 * Format: asm_<32 random hex chars>
 */
export function generateApiKey(): { key: string; prefix: string } {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  const key = `asm_${hex}`;
  const prefix = key.slice(0, 12);
  return { key, prefix };
}
