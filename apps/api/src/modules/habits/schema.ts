import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

// Démo jetable (branche demo/crud-design) : pas d'utilisateur, donc pas de RLS.
export const habits = pgTable('habits', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});
