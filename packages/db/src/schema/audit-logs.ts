import { pgTable, uuid, varchar, jsonb, timestamp, index } from 'drizzle-orm/pg-core';
import { organizations } from './organizations.js';

export const auditLogs = pgTable('audit_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  organization_id: uuid('organization_id').notNull().references(() => organizations.id),
  actor: varchar('actor', { length: 255 }).notNull(),
  action: varchar('action', { length: 100 }).notNull(),
  resource_type: varchar('resource_type', { length: 50 }).notNull(),
  resource_id: uuid('resource_id').notNull(),
  details: jsonb('details').default({}).$type<Record<string, unknown>>(),
  ip_address: varchar('ip_address', { length: 45 }),
  created_at: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index('audit_logs_org_idx').on(table.organization_id),
  index('audit_logs_action_idx').on(table.action),
  index('audit_logs_created_at_idx').on(table.created_at),
]);
