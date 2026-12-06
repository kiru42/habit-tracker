# habit-tracker — settings and conventions

**This file is yours. `install.sh` never overwrites it, and `/ztp-setup` is its only creator.**
`AGENTS.md` belongs to the method and is rebuilt on every update — write nothing there.

Every value below is read by the pipeline commands. One setting per line, `Name: value`, nothing
else on the line: a command reads the value as everything after the colon, trimmed. Change any of
them at any time.

**After changing anything here, rerun `install.sh`** — it reassembles `AGENTS.md` from the method's
rules plus this file, and `AGENTS.md` is what an agent loads automatically. Settings are also read
straight from here, so those take effect immediately; the conventions at the bottom only reach an
agent through `AGENTS.md`, and stay stale until you reinstall.

## Pipeline settings

```
Merge mode:        pr
Target branch:     main
Plan validation:   human
Ship confirmation: human
Story track:       auto
Flow threshold:    2
Design source:     internal
Design skill:      frontend-design
Design tool:       —
Design validation: human
Test budget:       25
Test validation:   agent
Fix level:         critical
Critical fix loops: 2
Major fix loops:   1
Verification mode: record
Full suite:        execute-end
E2E stage:         ship
E2E scope:         story
E2E smoke:         apps/web/e2e/smoke.spec.ts
E2E targets:       chromium
Build stage:       ship-if-route
Issue tracker:     github
Worktree root:     .worktrees/
Sandbox port base: 3000
Sandbox vars:      apps/api/.env.local:PORT, apps/api/.env.local:DATABASE_URL, apps/api/.env.local:DATABASE_MIGRATIONS_URL, apps/web/.env.local:WEB_PORT, apps/web/.env.local:API_URL
Sandbox schema:    apps/api/src/modules/*/schema.ts, apps/api/src/db/migrations/
Sandbox reset:     pnpm --filter api db:reset
Intent source:     repo
Intent read:       —
Intent write:      —
Ops days:          7
Ops window:        —
Ops rollback threshold: —
Protected paths:   ["packages/api-client/openapi.json", "packages/api-client/src/schema.d.ts"]
Production commands: []
Merge commands:    []
Merge resolve:     —
Eval model:        —
Eval config paths: []
Eval timeout:      600
CI review:         no
CI evals:          no
```

| Setting | Accepted values |
| --- | --- |
| Merge mode | `local` (squash-merged locally, no review platform) · `pr` (a pull request against the target branch) |
| Plan validation | `human` (a checkpoint blocks until you validate) · `autonomous` (the agent validates its own plan) |
| Ship confirmation | `human` (asked before any merge) · `automatic` |
| Design source | `internal` (the agent draws, using `Design skill`) · `external` (a brief goes to `Design tool`). Still `—` on a product with a user interface → `/ztp-design-system` sets it from the tool chosen there |
| Design validation | who approves a story's design before it is planned: `human` (a checkpoint blocks until you validate) · `agent` (the agent checks it against the story's criteria and the design system, and validates it itself) |
| Story track | `auto` (the story's complexity picks the lane) · `full` (always the six-phase pipeline) · `flow` (always `/ztp-flow`) |
| Flow threshold | complexity at or below which `auto` picks `/ztp-flow` |
| Test budget | tests per story, the only budget — a plan cannot raise it; a story that needs more stops |
| Test validation | who reviews the acceptance tests before any code: `agent` (the reviewer, fresh context) · `human` (a checkpoint blocks) |
| Fix level | `critical` (only blocking reviews trigger correction) · `major` (also correct majors); absent → `critical` |
| Critical fix loops | non-negative integer, maximum correction/review attempts triggered by a critical or blocked review per story; absent → `2`. `0` stops at the first blocking review |
| Major fix loops | non-negative integer, maximum correction/review attempts triggered by majors per story with `Fix level: major`; absent → `1`. `0` leaves majors in the report and proceeds to Ship |
| Verification mode | `record` (the implementer records what it ran; the reviewer checks the record instead of re-running) · `rerun` (the reviewer runs everything itself) |
| Full suite | when the whole unit suite runs: `execute-end` · `ship` · `both` |
| E2E stage | when the end-to-end suite runs: `execute-end` · `ship` · `ci` · `—` |
| E2E scope | what the ship's single run covers: `story` (the spec files the story's diff adds or changes, plus `E2E smoke`; an older `nominal` reads as `story`) · `full` (the whole suite — normally CI's job) |
| E2E smoke | the few spec files every ship also runs, comma-separated — sign-in and the core loop, nothing more. `—` means none |
| E2E targets | where the end-to-end suite runs during the story cycle — browsers (e.g. `chromium`), devices or simulators, platforms; `—` means the project's own default. Ship always runs them all |
| Sandbox port base | a story's port or instance number is this plus its story number (`s04` → 3004) — see the `story-sandbox` skill. `—` when the product listens on nothing |
| Sandbox vars | the configuration values that must point at the story's own resources (a web app's own URLs, a mobile app's API base URL…), comma-separated |
| Sandbox schema | paths whose change means a schema or storage-format change, so the story gets its own data, comma-separated |
| Sandbox reset | the command that resets and seeds the local data |
| Build stage | when the release build runs: `ship-if-route` (only when a route, a manifest or the packaging configuration moved) · `ship` · `review` · `ci` · `—`. In a compiled language the test command already compiles; this setting governs the release build (optimized binary, package, bundle) |
| Intent source | `repo` (`docs/intents/`) or `tracker` (canonical external record, local pointer); applies only to new changes on an existing product |
| Intent read / Intent write | exact commands for the chosen tracker; environment: `ZTP_INTENT_REF`, `ZTP_INTENT_FILE`. `—` disables that access |
| Ops days | positive number of days for a periodic report; a caller may supply N explicitly |
| Ops window | positive number of minutes after deployment to observe; `—` means undecided |
| Ops rollback threshold | explicit metric, comparator, value, unit and window; `—` means the rollback assessment is unavailable |
| Protected paths | JSON array of repo-relative glob patterns; a trailing `/` protects its subtree. `[]` explicitly protects none |
| Production commands | JSON array of regular expressions for commands that must be blocked under Claude Code; `[]` declares none |
| Merge commands | JSON array of regular expressions for merge commands. Capture the target as `(?P<branch>...)` or declare `Merge resolve`; an unresolved target blocks |
| Merge resolve | exact read-only command returning the target `feature/<id>` or `chore/<id>`; receives `ZTP_GUARD_COMMAND`. `—` requires a branch capture |
| Eval model | exact model chosen by the declared headless runner; `—` disables evals |
| Eval config paths | JSON array of existing repo-relative current rules/skills/hooks to overlay on each pinned task base; must be nonempty to run |
| Eval timeout | positive maximum seconds for each headless/check command |
| CI review / CI evals | `yes` or `no`; optional jobs disabled by default |

## Project profile

Settled once by `/ztp-architect`, read by every agent. What is written here is never asked
again, and a tool it does not name is never proposed — no browser test on a product that has
no browser.

```
Product type:       web app
Target environment: browser
UI check:           browser via playwright (profil mobile Pixel 7)
E2E tool:           playwright
```

| Setting | What it says |
| --- | --- |
| Product type | from the PRD: `web app` · `mobile app` · `desktop app` · `api` · `cli` · `library` · `internal tool` · `system` · … |
| Target environment | where the product runs and is checked: `browser` · `ios simulator` · `android emulator` · `desktop` · `terminal` · `server` · `device` · … |
| UI check | how a screen is opened and looked at, e.g. `browser via <tool>`, `ios simulator + screenshot`. `—`: the product has no user interface — no screen is opened, no mockup is drawn |
| E2E tool | the end-to-end tool the `E2E` command runs, e.g. `playwright`, `detox`, `maestro`, `ctest`, `pytest`. `—`: none |

## Project commands

```
Package manager:   pnpm
Test:              pnpm test
Test focused:      pnpm exec vitest run {files}
Typecheck:         pnpm typecheck
E2E:               pnpm e2e
Build:             pnpm build
Deploy:            —
Smoke test:        —
Rollback:          —
Deployment logs:   —
Error tracking:    —
Performance signals: —
Usage signals:     —
Secret scan:       pnpm exec secretlint --maskSecrets "$ZTP_SCAN_DIR/**/*"
Review history:    —
Eval runner:       —
Eval check:        —
CI review runner:  —
```

A command left at `—` is one the agents cannot run: they say so rather than guess one.
`Test focused` runs only the given test files: `{files}` is replaced by their paths
(e.g. `pnpm vitest run {files}`). Left at `—`, the agents run `Test` followed by the paths.
`Deploy`, `Smoke test` and `Rollback` are filled by `/ztp-architect` when they are commands; a
manual step stays `—` here and is described in `docs/deployment.md`.

Observability is optional: `/ztp-setup` offers deployment logs and error tracking without
requiring them. `/ztp-ops` supplies its UTC windows/release as `ZTP_OPS_*` environment values
(see the command); the declared wrappers must support them or return filterable evidence.
With `--hooks`, `Secret scan` is required to commit: it must scan the exported staged blobs
at `ZTP_SCAN_DIR` and exit nonzero on a secret or an error. The hook runs it from the repo
root and never prints scanner output. `—` blocks commits rather than skipping the scan.
Guard arrays are declarations, not guessed defaults; review them before enabling hooks.

Headless contracts and CI activation are documented in DOC.md. `Eval runner` receives
`ZTP_EVAL_TASK`, `ZTP_EVAL_RESULT`, `ZTP_EVAL_MODEL`; `Eval check` also receives
`ZTP_EVAL_WORKTREE` and `ZTP_EVAL_ACCEPTED`. Both run with the replay as cwd. The checker
command/script must be trusted and outside the replay; use `ZTP_EVAL_SOURCE` to locate it.

## Project conventions

Stack et décisions : `docs/architecture.md`, ADR dans `docs/decisions/`. Versions récentes
(NestJS 12, React Router 8, Vite 8, Zod 4, TypeScript 6/7) : vérifier une API dans la doc
officielle (`https://docs.nestjs.com/llms.txt`, context7) plutôt que de mémoire.

**Structure**
- Monorepo pnpm : `apps/api` (NestJS), `apps/web` (SPA), `packages/api-client` (contrat
  généré). Une dépendance s'ajoute au paquet qui l'utilise (`pnpm --filter <paquet> add`),
  jamais à la racine, sauf outillage transverse.
- API : un module par capacité métier dans `apps/api/src/modules/<module>/`, entrée unique
  `index.ts`. Transverse : `src/config/` (environnement validé par Zod), `src/db/`,
  `src/common/`. Préfixe global `/api` posé dans `src/app.setup.ts`, réutilisé par tests et contrat.
- Web : Feature-Sliced Design dans `apps/web/src/`, alias `@/`.

**Patterns**
- Modules profonds : peu de méthodes exposées, invariants, erreurs et contraintes d'ordre
  documentés dans `index.ts`. Un port (interface + injection) seulement avec deux adapters
  réels (production + test) : paiement, email, Web Push. Jamais pour PostgreSQL ni l'horloge
  (l'horloge et le fuseau se passent en paramètre).
- Service + Drizzle direct pour le CRUD, sans repository abstrait ; les invariants du domaine
  sont des fonctions pures (horloge, fuseau, état en paramètres), testées sans repository ni
  mock. Value objects et agrégats seulement dans `habits`, `scoring`, `groups`, `billing`. Pas
  de CQRS ni d'event sourcing.
- Vocabulaire unique : module, interface, seam, adapter. « Service » = classe `@Injectable`.
- Erreurs HTTP : exceptions Nest (`NotFoundException`, `ForbiddenException`…) levées par le
  module, jamais un code de statut construit à la main.
- Autorisation : guard global en refus par défaut, une policy par module, contrôle sur
  l'instance (ADR 007) ; RLS en filet sur chaque table utilisateur.
- Environnement : toute variable lue passe par `loadEnv()` (`src/config/env.ts`) et figure
  dans le `.env.example` de son app. Secrets uniquement dans `.env.local` (non versionné).

**Contrat**
- Après tout ajout ou changement de route : `pnpm contract`, commité avec la story.
- **Changement de contrat** (track `full`) = modifier ou retirer une route ou un champ
  existant. Ajouter une route ou un champ optionnel pour la story elle-même n'en est pas un.

**Tests** — où ils vont, le suffixe dit le niveau : `*.unit.spec.ts` à côté du domaine API
(fonctions pures, sans base, sans repository ni mock) ; `*.int.spec.ts` à côté du code API
seulement quand SQL l'exige (route HTTP, vraie base de la sandbox) ; matrice des rôles dans
`auth/access-policy.spec.ts` seul ; filet RLS dans `apps/api/src/db/*.spec.ts` ; `*.test.tsx`
à côté des composants web ; parcours dans `apps/web/e2e/*.spec.ts`. Avant `pnpm test` :
`pnpm db:up`. Un test d'acceptation se nomme `AC<n> — …`. Détail : `.claude/rules/tests/`.

**Sandbox** — API sur `Sandbox port base` + numéro de story (`s04` → `3004`, variable
`PORT`) ; SPA sur ce port + 1000 (`4004`, `WEB_PORT`), `API_URL` pointant sur le port de l'API.
Base partagée `habit_tracker_dev` ; base dédiée `habit_tracker_<id_snake>` quand la story
touche `Sandbox schema`. PostgreSQL local : `pnpm db:up` (Docker, port 5433).

**Commits** — Conventional Commits (`feat(s04): …`, `test(s04): acceptance tests`,
`chore: …`, `docs: …`) ; une migration dans son propre commit.

### Zone rules

<< written by /ztp-architect, Step 6 — the detail lives only in the rule file; this table points to it, with the same `paths` >>

| Zone | Paths | Rule | Summary |
|---|---|---|---|
| api-modules | `**/apps/api/src/modules/**` | .claude/rules/api-modules.md | module = dossier + index.ts, Zod en entrée, helpers locaux, exceptions Nest, tests à l'interface sur vraie base |
| api-db | `**/apps/api/src/db/**`, `**/apps/api/drizzle.config.ts`, `**/apps/api/src/modules/*/schema.ts`, `**/infra/postgres/**` | .claude/rules/api-db.md | migrations drizzle-kit uniquement, immuables, RLS forcé, rôles (cluster dans `infra/postgres/`, via ADR) |
| web-fsd | `**/apps/web/src/**` | .claude/rules/web-fsd.md | couches FSD, index.ts par slice, réseau via @/shared/api, routes dans app/router.tsx, helpers en lib/, Zod en model/, erreurs loader → ErrorBoundary |
| api-client | `**/packages/api-client/**` | .claude/rules/api-client.md | contrat et types générés, jamais édités, `pnpm contract` |
| api-common | `**/apps/api/src/common/**` | .claude/rules/api-common.md | helpers purs transverses, sans métier, n'importe aucun module, ici seulement au 2e module |
| api-config | `**/apps/api/src/config/**`, `**/apps/api/.env.example` | .claude/rules/api-config.md | variable déclarée dans `envSchema` et `.env.example`, lue via `loadEnv()`, validée au démarrage |
| api-bootstrap | `**/apps/api/src/main.ts`, `**/apps/api/src/app.setup.ts`, `**/apps/api/src/app.module.ts`, `**/apps/api/src/openapi.ts` | .claude/rules/api-bootstrap.md | configuration globale dans `setupApp()` seul, `main.ts` minimal, pipe Zod global, pas de filtre d'exception |
| web-config | `**/apps/web/vite.config.ts`, `**/apps/web/playwright.config.ts`, `**/apps/web/.env.example` | .claude/rules/web-config.md | SPA sans variable d'environnement, outillage validé par `web-env.ts`, `.env.example` à jour |
| design-system | `**/apps/web/src/app/**`, `**/apps/web/src/pages/**`, `**/apps/web/src/shared/ui/**` | .claude/rules/design-system.md | tokens seulement, composants de `@/shared/ui`, écart → arrêt et proposition via `/ztp-design-system`, `shared/ui` ne change que par là |
| layout-gabarits | `**/apps/web/src/app/router.tsx`, `**/apps/web/src/pages/**`, `**/apps/web/src/shared/ui/app-shell.tsx`, `**/apps/web/src/shared/ui/page.tsx` | .claude/rules/layout-gabarits.md | écran connecté sous `AppShell`, une page = un gabarit (liste/détail/formulaire), aucune zone `data-slot` ajoutée, exception `pages/home` |
| implementation-ui | `**/apps/web/src/app/**`, `**/apps/web/src/pages/**` | .claude/rules/implementation-ui.md | 8 lignes vérifiables : rien en dur, rien réinventé, rien hors gabarit, tutoiement, pas de texte blanc, pas d'icône par habit |
| web-e2e | `**/apps/web/e2e/**` | .claude/rules/web-e2e.md | un spec par parcours, fixtures par l'API, sélecteurs accessibles, attente web-first, `retries` à 0 |
| dependances | `**/package.json`, `**/pnpm-workspace.yaml` | .claude/rules/dependances.md | dépendance ajoutée ou montée d'une majeure → ADR qui la nomme, options écartées, track `full`, dans le paquet qui l'utilise |
| regles-metier | `**/apps/api/src/modules/**`, `**/apps/web/src/features/**` | .claude/rules/regles-metier.md | une règle métier = un test `AC<n> — …` à un niveau, inscrite dans `strategie.md` avant le code, rouge à la neutralisation |
| tests-strategie | `**/*.spec.ts`, `**/*.test.tsx`, `**/apps/web/e2e/**` | .claude/rules/tests/strategie.md | niveaux, définition de fini, une règle = un niveau = un fichier, matrice des rôles dans auth/access-policy.spec.ts |
| tests-api-domain | `**/apps/api/src/modules/**/*.unit.spec.ts` | .claude/rules/tests/api-domain.md | invariants purs du domaine, sans Nest, base, repository ni mock |
| tests-api-integration | `**/apps/api/src/modules/**/*.int.spec.ts` | .claude/rules/tests/api-integration.md | route HTTP sur `setupApp()` et vraie base, seulement quand SQL l'exige, pas la matrice des rôles |
| tests-access-policy | `**/apps/api/src/modules/auth/access-policy.spec.ts` | .claude/rules/tests/access-policy.md | seul lieu de la matrice des rôles × actions, contrôle sur l'instance |
| tests-db-rls | `**/apps/api/src/db/**/*.spec.ts` | .claude/rules/tests/db-rls.md | filet RLS en `ht_app` sans l'API, zéro ligne sans contexte, pas la matrice des rôles |
| tests-web-component | `**/apps/web/src/**/*.test.tsx` | .claude/rules/tests/web-component.md | composant de l'app à logique propre sur un parcours clé, `createMemoryRouter` + loader fourni |
