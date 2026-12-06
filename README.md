# habit-tracker

Suivi d'habitudes entre amis, pensé pour le téléphone. Monorepo pnpm :

- `apps/api` — API NestJS (préfixe `/api`), PostgreSQL via Drizzle ;
- `apps/web` — SPA React Router (Vite, Feature-Sliced Design) ;
- `packages/api-client` — contrat OpenAPI et types générés.

## Prérequis

- **Node ≥ 26** — la version est dans `.nvmrc` : `nvm use` (ou l'outil équivalent).
- **pnpm 10.18** — fixé par `packageManager` dans `package.json` :
  `npm install -g pnpm@10.18.0` (Node 26 n'embarque plus corepack).
- **Docker** — pour la base PostgreSQL locale (port 5433).

```sh
node -v     # v26.x
pnpm -v     # 10.18.0
docker -v
```

## Installation

Depuis la racine du dépôt :

```sh
pnpm install --frozen-lockfile
cp apps/api/.env.example apps/api/.env.local
cp apps/web/.env.example apps/web/.env.local
```

Les `.env.example` contiennent uniquement des valeurs locales (ports, base Docker). Les
`.env.local` ne sont jamais versionnés ; un vrai secret n'y va que sur ta machine.

## Base de données

```sh
pnpm db:up
```

Démarre PostgreSQL 18 dans Docker (`localhost:5433`) et attend qu'il soit prêt. Au premier
démarrage du conteneur, `infra/postgres/01-roles.sql` crée les rôles et la base
`habit_tracker_dev`.

## Lancer l'app

```sh
pnpm dev
```

Démarre l'API et la SPA en parallèle :

- API : http://localhost:3000/api/health (répond `200`)
- SPA : http://localhost:5173 (le proxy Vite envoie `/api` vers l'API)

`Ctrl+C` arrête les deux.

## Tests

La base doit tourner (`pnpm db:up`) avant les tests.

```sh
pnpm test:unit   # tests unitaires : domaine API (*.unit.spec.ts) et composants web (*.test.tsx)
pnpm test:int    # tests d'intégration API sur la vraie base (*.int.spec.ts, RLS, policies)
pnpm test        # toute la suite Vitest (API + web)
```

Tests de bout en bout (Playwright, Chromium en profil mobile Pixel 7). Installer Chromium une
fois :

```sh
pnpm --filter web exec playwright install chromium
pnpm e2e
```

`pnpm e2e` construit et démarre lui-même l'API et la SPA en production sur les ports des
`.env.local` : arrête `pnpm dev` avant, ou il réutilisera les serveurs déjà lancés.

## Vérifications

```sh
pnpm typecheck   # tsc sur chaque paquet, puis lint (oxlint, dependency-cruiser, Steiger)
pnpm build       # builds de production de l'API et de la SPA
```

## Documentation

- Produit : [`docs/prd.md`](docs/prd.md), stories : [`docs/stories.md`](docs/stories.md)
- Architecture : [`docs/architecture.md`](docs/architecture.md), fondation vérifiée :
  [`docs/foundation.md`](docs/foundation.md), déploiement : [`docs/deployment.md`](docs/deployment.md)
- Décisions (ADR) : [`docs/decisions/`](docs/decisions/)
- Design system : [`docs/design-system.md`](docs/design-system.md), vitrines :
  [`docs/design/`](docs/design/)
- Stratégie de tests : [`.claude/rules/tests/strategie.md`](.claude/rules/tests/strategie.md)
- Règles de travail (pipeline, conventions) : [`AGENTS.md`](AGENTS.md)
