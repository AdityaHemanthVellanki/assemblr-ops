import { pgTable, uuid, varchar, jsonb, boolean, timestamp, index } from 'drizzle-orm/pg-core';
import { organizations } from './organizations.js';
import { agents } from './agents.js';

export const policies = pgTable('policies', {
  id: uuid('id').primaryKey().defaultRandom(),
  organization_id: uuid('organization_id').notNull().references(() => organizations.id),
  agent_id: uuid('agent_id').references(() => agents.id),
  name: varchar('name', { length: 255 }).notNull(),
  rule_type: varchar('rule_type', { length: 50 }).notNull(),
  rule_config: jsonb('rule_config').notNull().$type<Record<string, unknown>>(),
  enforcement: varchar('enforcement', { length: 20 }).notNull().default('block'),
  is_active: boolean('is_active').notNull().default(true),
  created_at: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updated_at: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index('policies_org_id_idx').on(table.organization_id),
  index('policies_org_agent_idx').on(table.organization_id, table.agent_id),
]);
