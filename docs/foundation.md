# Foundation — habit-tracker

> Written by /ztp-architect. Every item is run, not read: the command, its exit code, and the
> date. An item that does not apply says `n/a` and why. On a new project, every applicable
> item is green before the phase ends.

Vérifié le 2026-11-30 depuis une copie propre des fichiers versionnés (sans `node_modules`,
sans `.env.local`), Node 26.9.0, pnpm 10.18.0, PostgreSQL local démarré par `pnpm db:up`.

| # | Check | Command | Result |
|---|---|---|---|
| 1 | Dependencies install and the project configures from a clean checkout | `pnpm install --frozen-lockfile` puis `cp apps/*/.env.example apps/*/.env.local` | exit 0 |
| 2 | The example test runs and passes | `pnpm test` | exit 0 · 2 passed (API : `GET /api/health` sur vraie base ; web : rendu de la page d'accueil) |
| 3 | The type check passes — the compile step in a compiled language | `pnpm typecheck` | exit 0 (tsc API, client, web + lint) |
| 4 | The linter passes | `pnpm lint` | exit 0 · oxlint, dependency-cruiser (19 modules, 32 dépendances analysées), Steiger. Règles prouvées : une violation injectée fait sortir dependency-cruiser et Steiger en exit 1 |
| 5 | The release build succeeds (bundle, binary, package) | `pnpm build` | exit 0 |
| 6 | The product starts in its target environment (server, browser, simulator, CLI) | `pnpm e2e` | exit 0 · builds de production de l'API et de la SPA démarrés par Playwright ; Chromium (profil Pixel 7) affiche « API : ok » via le proxy `/api` → Nest → PostgreSQL |
| 7 | Secrets are ignored by version control; an example environment file documents every variable | `git check-ignore -v apps/*/.env.local` | yes · `.env.*` ignorés sauf `.env.example` ; `apps/api/.env.example` et `apps/web/.env.example` documentent chaque variable lue |
| 8 | "Project commands" in AGENTS.local.md match the repository — none invented | — | yes · `Test`, `Test focused` (`pnpm exec vitest run {files}`, vérifié sur un fichier), `Typecheck`, `E2E`, `Build` exécutés ci-dessus ; `Deploy`, `Smoke test`, `Rollback` à `—` (non définis, voir deployment.md) |
| 9 | "Project conventions" in AGENTS.local.md describe the real code, as rules | — | yes |
| 10 | "Project profile" in AGENTS.local.md is filled — product type, target environment, UI check, E2E tool | — | yes · web app, browser, browser via playwright, playwright |
| 11 | Every structural choice has an ADR in docs/decisions/ | — | 001 à 011 (voir liste ci-dessous) |
| 12 | docs/deployment.md defines production, the trigger, the smoke test and the rollback | — | open points · domaine, CI + Dockerfiles + Dokploy, accès CI à la base, rôles et sauvegardes de production (bloquants pour `/ztp-ship`) |
| 13 | Zone rules posed in .claude/rules/ (Step 6): each derived from the code with an existing anchor, indexed under "Zone rules" with the same paths, consistent with "Project conventions" | `./install.sh --check` | api-modules, api-db, web-fsd, api-client · `install.sh --target claude` exit 0, puis `--check` exit 0 (« matches the method ») ; index repris dans `AGENTS.md` |

Vérifications complémentaires : `pnpm contract` régénère un contrat identique au contrat
versionné (exit 0) ; `pnpm --filter api db:reset` recrée une base de story dédiée et refuse
un hôte non local.

ADR : 001 front/API séparés en monorepo · 002 NestJS monolithe modulaire · 003 contrat
OpenAPI Zod · 004 PostgreSQL + Drizzle · 005 SPA React Router FSD · 006 authentification ·
007 autorisation + RLS · 008 rôle privilégié · 009 Vitest/oxlint/Playwright · 010 versions de
TypeScript · 011 hébergement Dokploy.

## Red items
Aucun. Item 12 : points ouverts de déploiement (`docs/deployment.md`), non bloquants pour la
fondation, bloquants pour le premier `/ztp-ship`.

Foundation status: verified
