// Recrée la base de la sandbox (nom pris dans DATABASE_URL), propriété de ht_migrator,
// puis applique les migrations. Local et sandbox uniquement : refuse un hôte non local.
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import pg from 'pg';

const target = new URL(process.env.DATABASE_URL ?? '');
const admin = process.env.DATABASE_ADMIN_URL;
if (!admin) throw new Error('DATABASE_ADMIN_URL manquant (.env.local)');
if (!['localhost', '127.0.0.1'].includes(target.hostname)) {
  throw new Error(`db:reset refuse un hôte non local : ${target.hostname}`);
}
const name = target.pathname.slice(1);
if (!/^[a-z0-9_]+$/.test(name)) throw new Error(`Nom de base invalide : ${name}`);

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
