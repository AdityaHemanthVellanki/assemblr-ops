import { pgTable, uuid, integer, text, numeric, jsonb, varchar, timestamp, index } from 'drizzle-orm/pg-core';
import { agents } from './agents.js';

export const agentVersions = pgTable('agent_versions', {
  id: uuid('id').primaryKey().defaultRandom(),
  agent_id: uuid('agent_id').notNull().references(() => agents.id),
  version_number: integer('version_number').notNull(),
  system_prompt: text('system_prompt').notNull().default(''),
  model_config: jsonb('model_config').notNull().default({}).$type<Record<string, unknown>>(),
  temperature: numeric('temperature', { precision: 3, scale: 2 }).notNull().default('0.7'),
  tool_schema: jsonb('tool_schema').notNull().default({}).$type<Record<string, unknown>>(),
  memory_config: jsonb('memory_config').notNull().default({}).$type<Record<string, unknown>>(),
  policy_config: jsonb('policy_config').notNull().default({}).$type<Record<string, unknown>>(),
  author: varchar('author', { length: 255 }).notNull(),
  created_at: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index('agent_versions_agent_id_idx').on(table.agent_id),
]);
