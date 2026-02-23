import { pgTable, uuid, varchar, numeric, bigint, integer, jsonb, timestamp, index } from 'drizzle-orm/pg-core';
import { organizations } from './organizations.js';
import { agents } from './agents.js';

export const costRecords = pgTable('cost_records', {
  id: uuid('id').primaryKey().defaultRandom(),
  organization_id: uuid('organization_id').notNull().references(() => organizations.id),
  agent_id: uuid('agent_id').references(() => agents.id),
  period_start: timestamp('period_start', { withTimezone: true }).notNull(),
  period_granularity: varchar('period_granularity', { length: 10 }).notNull(),
  total_cost_usd: numeric('total_cost_usd', { precision: 12, scale: 8 }).notNull().default('0'),
  total_tokens_in: bigint('total_tokens_in', { mode: 'number' }).notNull().default(0),
  total_tokens_out: bigint('total_tokens_out', { mode: 'number' }).notNull().default(0),
  total_executions: integer('total_executions').notNull().default(0),
  model_breakdown: jsonb('model_breakdown').default({}).$type<Record<string, unknown>>(),
  created_at: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index('cost_records_org_period_idx').on(table.organization_id, table.period_start),
  index('cost_records_org_agent_idx').on(table.organization_id, table.agent_id),
]);
