# ADR 004 — PostgreSQL et Drizzle ORM

- Status: accepted
- Date: 2026-11-30
- Scope: framing

## Context
Données fortement reliées, règles transactionnelles multi-tables (s08, s09, s12, s17), et
autorisation en défense en profondeur par RLS (ADR 007). Choix du porteur dans
`docs/choix.md`, Drizzle étant connu de lui.

## Decision
- PostgreSQL (18 en local via `docker-compose.yml`, port 5433), une seule base.
- Drizzle ORM **0.45 (stable)** + drizzle-kit 0.31, branché par `@nestjs/drizzle`
  (`DrizzleModule.forRootAsync`, `@InjectDrizzle()`), driver `node-postgres`.
- Chaque module possède ses tables : `src/modules/<module>/schema.ts` ; migrations dans
  `src/db/migrations`, générées par drizzle-kit, appliquées avec le rôle `ht_migrator`.
- Règles de migration : celles de `docs/choix.md` (jamais de `push`, jamais d'édition d'une
  migration appliquée ni du journal, compatibles avec la version en cours, seule la CI migre
  la production).

## Considered options
- Base documentaire (MongoDB) — rejetée : données relationnelles, transactions multi-tables,
  pas de RLS.
- SQLite — rejeté : ni rôles ni RLS, mal adapté aux sauvegardes à chaud.
- Postgres managé (Neon, Supabase) — rejeté : un service tiers de plus ; Dokploy existe.
- Prisma — rejeté : non connu du porteur, RLS hors schéma, contexte RLS par transaction via
  extension du client.
- Drizzle 1.0 (`rc`, recommandé par la doc de `@nestjs/drizzle`) — rejeté pour l'instant :
  pas encore stable ; la migration vers 1.0 sera une chore avec son propre ADR.

## Consequences
`@nestjs/drizzle` est très jeune (0.0.2, octobre 2026) : s'il bloque, il se remplace par un
provider de 10 lignes autour de `drizzle()`, sans toucher aux modules. Les tests touchant la
base utilisent la vraie base de la sandbox, jamais un substitut en mémoire.
