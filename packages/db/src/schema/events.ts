import { pgTable, uuid, varchar, integer, numeric, text, timestamp, jsonb, index } from 'drizzle-orm/pg-core';
import { organizations } from './organizations.js';
import { agents } from './agents.js';
import { executions } from './executions.js';

export const events = pgTable('events', {
  id: uuid('id').primaryKey().defaultRandom(),
  organization_id: uuid('organization_id').notNull().references(() => organizations.id),
  agent_id: uuid('agent_id').notNull().references(() => agents.id),
  execution_id: uuid('execution_id').notNull().references(() => executions.id),
  version_id: uuid('version_id').notNull(),
  parent_execution_id: uuid('parent_execution_id'),
  event_type: varchar('event_type', { length: 30 }).notNull(),
  timestamp: timestamp('timestamp', { withTimezone: true }).notNull(),
  received_at: timestamp('received_at', { withTimezone: true }).notNull().defaultNow(),
  latency_ms: integer('latency_ms'),
  cost_increment_usd: numeric('cost_increment_usd', { precision: 12, scale: 8 }).notNull().default('0'),
  token_input_count: integer('token_input_count').notNull().default(0),
  token_output_count: integer('token_output_count').notNull().default(0),
  model_name: varchar('model_name', { length: 100 }),
  tool_name: varchar('tool_name', { length: 255 }),
  payload_input: jsonb('payload_input').default({}).$type<Record<string, unknown>>(),
  payload_output: jsonb('payload_output').default({}).$type<Record<string, unknown>>(),
  policy_evaluations: jsonb('policy_evaluations').default([]).$type<Record<string, unknown>[]>(),
  confidence_score: numeric('confidence_score', { precision: 5, scale: 4 }),
  error_message: text('error_message'),
  sequence_number: integer('sequence_number').notNull().default(0),
}, (table) => [
  index('events_org_exec_idx').on(table.organization_id, table.execution_id),
  index('events_org_agent_ts_idx').on(table.organization_id, table.agent_id, table.timestamp),
  index('events_type_ts_idx').on(table.event_type, table.timestamp),
  index('events_exec_seq_idx').on(table.execution_id, table.sequence_number),
]);
