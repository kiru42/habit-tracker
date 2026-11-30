# Architecture — habit-tracker

## Starting point
Nouveau projet. Stack recommandée à partir des choix du porteur (`docs/choix.md`), validée le
2026-11-30, puis ajustée après lecture de la doc NestJS 12 (ADR 006, 007, 009). Aucun
boilerplate : générateurs officiels (`nest new`, `create-vite`) assemblés en monorepo pnpm.

## Stack
| Brique | Choix | ADR |
|---|---|---|
| Dépôt | monorepo pnpm : `apps/api`, `apps/web`, `packages/api-client` | 001 |
| API | NestJS 12 (ESM), monolithe modulaire, frontières dependency-cruiser | 002 |
| Contrat | Zod 4 + `@nestjs/swagger` → `openapi.json` versionné → `openapi-typescript` + `openapi-fetch` | 003 |
| Données | PostgreSQL 18, Drizzle 0.45 + drizzle-kit 0.31, `@nestjs/drizzle` | 004 |
| Front | Vite 8 + React 19 + React Router 8 (mode data), Feature-Sliced Design, Steiger | 005 |
| Authentification | `@nestjs/authentication` (sessions serveur en base, cookie `__Host-sid`) — story s02 | 006 |
| Autorisation | `@nestjs/authorization` (policies, refus par défaut) + RLS PostgreSQL | 007 |
| Acteurs système | rôle `ht_privileged` (`BYPASSRLS`), connexion `privileged`, import restreint | 008 |
| Outillage | Vitest, oxlint, Playwright (Chromium, profil mobile) | 009 |
| TypeScript | 6 (API, client généré) · 7 (SPA) | 010 |
| Hébergement | Dokploy du porteur, SPA + `/api` sur un seul domaine, une instance d'API | 011 |
| Runtime | Node 26 (`.nvmrc`), pnpm 10 | — |

Installés par leur story, pas par la fondation : `@nestjs/authentication` et
`@nestjs/authorization` (s02), `@nestjs/websockets` (s19), `@nestjs/schedule` + Web Push (s18),
SDK du prestataire de paiement (s14), envoi d'email (s03).

## Repo structure
```
apps/api/                     NestJS
  src/main.ts                 démarrage (lit l'environnement validé)
  src/app.setup.ts            préfixe /api, validation globale — partagé serveur/tests/contrat
  src/app.module.ts           importe DbModule et l'index.ts de chaque module
  src/config/env.ts           schéma Zod de l'environnement
  src/db/                     connexion Drizzle (rôle ht_app), migrations/
  src/common/                 utilitaires transverses (schéma Zod → OpenAPI)
  src/modules/<module>/       une capacité métier ; index.ts = interface publique
  src/openapi.ts              écrit packages/api-client/openapi.json
  scripts/db-reset.mjs        recrée la base locale d'une sandbox
apps/web/                     SPA
  src/app/                    entrée, routeur, styles globaux
  src/pages/<page>/           slice de page : ui/, api/ (loader), index.ts
  src/shared/api/             client de l'API (seul point d'appel réseau)
  e2e/                        suite Playwright
packages/api-client/          contrat versionné + types générés + createApiClient()
infra/postgres/01-roles.sql   rôles ht_migrator, ht_app, ht_privileged
docker-compose.yml            PostgreSQL local (port 5433)
```

## Patterns & conventions
Version applicable dans `AGENTS.local.md` → « Project conventions », et règles de zone dans
`.claude/rules/`. Principes du porteur repris tels quels : modules profonds, interface comme
surface de test, un seul adapter = pas de port, domaine en TypeScript pur sans base, DDD
tactique seulement dans `habits`, `scoring`, `groups`, `billing` ; pas de CQRS ni d'event
sourcing ; interfaces de `billing`, `groups`, `realtime` conçues deux fois pendant la research
de s14, s08, s19.

## Data model
Aucune table dans la fondation : chaque module crée les siennes (`schema.ts`). Entités
prévues : utilisateur, session et jetons (store de `@nestjs/authentication`), habit (active /
archivée / gelée), validation (une par habit et par jour local), groupe, appartenance (rôle,
date d'arrivée), abonnement, abonnement push. Lignes propres filtrées par `user_id`, lecture
du groupe via l'appartenance **courante**.

## Integration points
- **Authentification** : ADR 006. Cookie de session même domaine ; WebSocket par le même cookie.
- **Paiement** : prestataire non choisi (page de paiement hébergée, webhooks signés, espace
  client) — choisi dans la research de s14, derrière un port `billing` (adapter factice en test).
- **Email** (s03) : fournisseur non choisi, derrière un port (adapter en mémoire en test).
- **Web Push** (s18) : VAPID, clé publique seule côté SPA, derrière un port.
- **Temps réel** (s19, s20) : gateway WebSocket NestJS, un canal par groupe.

## Target environment
Navigateur mobile (profil Pixel 7 en E2E), API Node 26 dans un conteneur Dokploy, PostgreSQL.
Environnements et déploiement : `docs/deployment.md`.

## Design / UX
Mobile-first, français uniquement. Le design system est posé par `/ztp-design-system` ; la
page d'accueil actuelle est un témoin technique de la fondation, remplacé par la première
story à interface.

## Points reportés aux stories
- Fermer ou non les autres sessions à la réinitialisation du mot de passe (s03).
- Limitation de débit sur connexion, inscription, mot de passe oublié (`@nestjs/throttler`
  existe) — absente des stories : à décider avant l'ouverture au panel.
- Lien d'invitation permanent sans révocation : risque assumé (PRD), à rappeler dans s08.
- Politique de confidentialité (s01) : noms des habits visibles dans le fil, rétention des
  sauvegardes après suppression de compte.
