import { pgTable, uuid, varchar, numeric, integer, text, timestamp, jsonb, index } from 'drizzle-orm/pg-core';
import { organizations } from './organizations.js';
import { agents } from './agents.js';
import { agentVersions } from './agent-versions.js';

export const executions = pgTable('executions', {
  id: uuid('id').primaryKey().defaultRandom(),
  organization_id: uuid('organization_id').notNull().references(() => organizations.id),
  agent_id: uuid('agent_id').notNull().references(() => agents.id),
  version_id: uuid('version_id').notNull().references(() => agentVersions.id),
  parent_execution_id: uuid('parent_execution_id'),
  status: varchar('status', { length: 20 }).notNull().default('running'),
  total_cost_usd: numeric('total_cost_usd', { precision: 12, scale: 8 }).notNull().default('0'),
  total_tokens_in: integer('total_tokens_in').notNull().default(0),
  total_tokens_out: integer('total_tokens_out').notNull().default(0),
  total_latency_ms: integer('total_latency_ms').notNull().default(0),
  error_message: text('error_message'),
  started_at: timestamp('started_at', { withTimezone: true }).notNull().defaultNow(),
  completed_at: timestamp('completed_at', { withTimezone: true }),
  metadata: jsonb('metadata').default({}).$type<Record<string, unknown>>(),
}, (table) => [
  index('executions_org_id_idx').on(table.organization_id),
  index('executions_agent_id_idx').on(table.agent_id),
  index('executions_status_idx').on(table.status),
  index('executions_started_at_idx').on(table.started_at),
]);
