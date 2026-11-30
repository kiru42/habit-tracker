import { defineConfig } from 'drizzle-kit';

// Migrations : rôle propriétaire des tables (ht_migrator), jamais le rôle applicatif.
// `drizzle-kit push` est interdit (ADR 004) : toute évolution passe par un fichier de migration.
export default defineConfig({
  dialect: 'postgresql',
  schema: './src/modules/*/schema.ts',
  out: './src/db/migrations',
  dbCredentials: { url: process.env.DATABASE_MIGRATIONS_URL! },
  strict: true,
  verbose: true,
});
