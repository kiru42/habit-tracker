// Recrée la base de la sandbox (nom pris dans DATABASE_URL), propriété de ht_migrator,
// puis applique les migrations. Local et sandbox uniquement : refuse un hôte non local.
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import pg from 'pg';
// Même garde que la configuration de test (Node exécute le TypeScript directement).
import { assertLocalDatabaseUrl } from '../src/common/local-database.ts';

const target = assertLocalDatabaseUrl(process.env.DATABASE_URL);
// L'URL d'administration (celle qui exécute le drop) passe la même garde.
assertLocalDatabaseUrl(process.env.DATABASE_ADMIN_URL, 'DATABASE_ADMIN_URL');
const admin = process.env.DATABASE_ADMIN_URL;
const name = target.pathname.slice(1);
if (!/^[a-z0-9_]+$/.test(name)) throw new Error(`Nom de base invalide : ${name}`);
// L'hôte visé, montré avant toute action.
console.log(`db:reset → hôte ${target.hostname}:${target.port}, base ${name}`);

const client = new pg.Client({ connectionString: admin });
await client.connect();
await client.query(`drop database if exists ${name} with (force)`);
await client.query(`create database ${name} owner ht_migrator`);
await client.end();

// Aucune migration tant qu'aucune story n'a créé de table.
if (existsSync('src/db/migrations/meta/_journal.json')) {
  execSync('pnpm exec drizzle-kit migrate', { stdio: 'inherit', env: process.env });
  console.log(`Base ${name} recréée et migrée.`);
} else {
  console.log(`Base ${name} recréée (aucune migration à appliquer).`);
}
