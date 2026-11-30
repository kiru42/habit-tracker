# ADR 008 — Acteurs système : rôle PostgreSQL BYPASSRLS dédié, import restreint

- Status: accepted
- Date: 2026-11-30
- Scope: framing

## Context
Webhooks du prestataire de paiement, planificateur des rappels, transitions de groupe qui
touchent d'autres lignes (transfert d'admin, suppression du groupe vide) agissent hors de la
session d'un utilisateur : le RLS les bloquerait.

## Decision
Un rôle `ht_privileged` (`BYPASSRLS`, créé par `infra/postgres/01-roles.sql`), une seconde
connexion Drizzle nommée `privileged` (`@InjectDrizzle('privileged')`), ajoutée par la
première story qui en a besoin. Une règle dependency-cruiser, posée par cette même story,
interdit son import hors des modules `billing`, `reminders` et `groups`.

## Considered options
- Fonctions SQL `SECURITY DEFINER` — rejeté : la logique métier sortirait du TypeScript,
  moins visible et moins testable par l'agent, et chaque fonction est une migration.
- Rôle applicatif avec `BYPASSRLS` — rejeté : supprime le filet pour toute l'API.

## Consequences
Deux pools de connexions par instance. Le rôle privilégié et ses identifiants n'existent
que côté API (variables Dokploy en production).
