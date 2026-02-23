import { pgTable, uuid, varchar, text, jsonb, timestamp, index } from 'drizzle-orm/pg-core';
import { policies } from './policies.js';
import { events } from './events.js';
import { executions } from './executions.js';

export const policyEvaluations = pgTable('policy_evaluations', {
  id: uuid('id').primaryKey().defaultRandom(),
  policy_id: uuid('policy_id').notNull().references(() => policies.id),
  event_id: uuid('event_id').notNull().references(() => events.id),
  execution_id: uuid('execution_id').notNull().references(() => executions.id),
  result: varchar('result', { length: 20 }).notNull(),
  details: jsonb('details').default({}).$type<Record<string, unknown>>(),
  overridden_by: varchar('overridden_by', { length: 255 }),
  override_reason: text('override_reason'),
  evaluated_at: timestamp('evaluated_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index('policy_evals_exec_idx').on(table.execution_id),
  index('policy_evals_policy_idx').on(table.policy_id),
]);
