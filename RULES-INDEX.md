# Index des règles de zone

Les règles vivent à plat dans `.claude/rules/`, une par zone, préfixées par leur couche
(`api-`, `web-`). Claude Code les charge quand un fichier touché correspond à leurs `paths` ;
tout autre agent les lit avant d'éditer un fichier de la zone. La table « Zone rules » de
`AGENTS.local.md` les référence avec les mêmes `paths`.

## Les règles

| Règle | Couvre | Paths | À lire quand |
|---|---|---|---|
| [api-modules](.claude/rules/api-modules.md) | structure d'un module métier, entrée `index.ts`, Zod à la frontière, erreurs Nest, helpers locaux, tests à l'interface | `**/apps/api/src/modules/**` | avant de créer ou modifier un module API |
| [api-db](.claude/rules/api-db.md) | tables par module, migrations drizzle-kit, RLS forcé, rôles de connexion et rôles du cluster | `**/apps/api/src/db/**`, `**/apps/api/drizzle.config.ts`, `**/apps/api/src/modules/*/schema.ts` ¹, `**/infra/postgres/**` | avant de toucher au schéma, à une migration, à la connexion ou aux rôles SQL |
| [api-common](.claude/rules/api-common.md) | helpers transverses purs, sans métier ni import de module | `**/apps/api/src/common/**` | avant d'ajouter ou déplacer un helper partagé côté API |
| [api-config](.claude/rules/api-config.md) | variables d'environnement : déclaration, lecture par `loadEnv()`, validation au démarrage | `**/apps/api/src/config/**`, `**/apps/api/.env.example` | avant d'ajouter ou lire une variable d'environnement |
| [api-bootstrap](.claude/rules/api-bootstrap.md) | démarrage : `setupApp()` seul lieu de la configuration globale, `main.ts` minimal, pipe Zod global, imports de `app.module.ts`, `openapi.ts` | `**/apps/api/src/main.ts`, `**/apps/api/src/app.setup.ts`, `**/apps/api/src/app.module.ts`, `**/apps/api/src/openapi.ts` | avant de toucher au démarrage ou à la configuration globale de l'API |
| [api-client](.claude/rules/api-client.md) | contrat OpenAPI et types générés, `pnpm contract` | `**/packages/api-client/**` | après tout changement de route ; jamais pour l'éditer à la main |
| [web-fsd](.claude/rules/web-fsd.md) | couches FSD, slices, routes, réseau, helpers, formulaires, erreurs de loader, tests | `**/apps/web/src/**` | avant de créer ou modifier du code de la SPA |
| [web-config](.claude/rules/web-config.md) | variables de l'outillage web lues par `loadEnv` et validées par `web-env.ts`, SPA sans variable d'environnement | `**/apps/web/vite.config.ts`, `**/apps/web/playwright.config.ts`, `**/apps/web/.env.example` | avant d'ajouter ou lire une variable côté web |
| [web-e2e](.claude/rules/web-e2e.md) | parcours Playwright : un spec par parcours, fixtures par l'API, isolation, sélecteurs accessibles, attente web-first, `retries` à 0 | `**/apps/web/e2e/**` | avant d'écrire ou modifier un spec E2E |
| [dependances](.claude/rules/dependances.md) | dépendance ajoutée ou montée d'une majeure : ADR qui la nomme, options écartées, track `full`, paquet qui l'utilise | `**/package.json`, `**/pnpm-workspace.yaml` | avant d'ajouter ou de monter une dépendance |
| [regles-metier](.claude/rules/regles-metier.md) | une règle métier, un test `AC<n> — …` à un seul niveau, inscrite dans `strategie.md` avant le code, rouge à la neutralisation | `**/apps/api/src/modules/**`, `**/apps/web/src/features/**` | avant d'écrire ou modifier une règle métier |

¹ Aucun `schema.ts` de module n'existe encore : ce glob ne correspond à aucun fichier
suivi tant qu'aucune story n'a créé de table.

## Tests

La stratégie couvre tous les tests ; chaque couche a sa rule, aux globs disjoints : un fichier
de test relève d'une seule rule de couche, et son suffixe dit laquelle.

| Règle | Couvre | Paths | À lire quand |
|---|---|---|---|
| [strategie](.claude/rules/tests/strategie.md) | niveaux, définition de fini, règles à protéger avec leur niveau et leur fichier | `**/*.spec.ts`, `**/*.test.tsx`, `**/apps/web/e2e/**` | avant de choisir où tester une règle |
| [api-domain](.claude/rules/tests/api-domain.md) | invariants purs du domaine, sans Nest, base, repository ni mock | `**/apps/api/src/modules/**/*.unit.spec.ts` | avant d'écrire un test unitaire API |
| [api-integration](.claude/rules/tests/api-integration.md) | route HTTP sur `setupApp()` et vraie base, seulement quand SQL l'exige ; pas la matrice des rôles | `**/apps/api/src/modules/**/*.int.spec.ts` | avant d'écrire un test d'intégration API |
| [access-policy](.claude/rules/tests/access-policy.md) | seul lieu de la matrice des rôles × actions | `**/apps/api/src/modules/auth/access-policy.spec.ts` | quand une story ajoute un rôle, une action ou une policy |
| [db-rls](.claude/rules/tests/db-rls.md) | filet RLS en `ht_app` sans l'API ; pas la matrice des rôles | `**/apps/api/src/db/**/*.spec.ts` | quand une story ajoute une table à données utilisateur |
| [web-component](.claude/rules/tests/web-component.md) | composant de l'app à logique propre sur un parcours clé | `**/apps/web/src/**/*.test.tsx` | avant d'écrire un test de composant web |
| [web-e2e](.claude/rules/web-e2e.md) | parcours Playwright, un au plus par story, lancé au ship | `**/apps/web/e2e/**` | avant d'écrire ou modifier un spec E2E |

## Les trois pistes

| Piste | API | Web |
|---|---|---|
| Helpers | [api-modules](.claude/rules/api-modules.md) : reste dans son module · [api-common](.claude/rules/api-common.md) : y descend au 2e module, pur, sans métier | [web-fsd](.claude/rules/web-fsd.md) : `lib/` de la slice, `shared/lib/<sujet>/` au 2e slice |
| Validation | [api-modules](.claude/rules/api-modules.md) : Zod une fois à la frontière, invariant métier dans le domaine · [api-config](.claude/rules/api-config.md) : environnement validé au démarrage | [web-fsd](.claude/rules/web-fsd.md) : Zod dans `model/` de la slice (ajouté par la 1re story à formulaire, track `full`) |
| Erreurs | [api-modules](.claude/rules/api-modules.md) : exception Nest du cas, pas de `try/catch` à statut ni de filtre maison, l'imprévu en 500, documentée dans `index.ts` | [web-fsd](.claude/rules/web-fsd.md) : loader lit `{ data, error }`, attendue → état de page, imprévue → `throw` vers l'`ErrorBoundary` |

## Zones non concernées

| Zone | Helpers | Validation | Erreurs |
|---|---|---|---|
| `packages/api-client/` | non concerné, code généré, seul `createApiClient` écrit à la main ([api-client](.claude/rules/api-client.md)) | non concerné, types générés à la compilation, validation à l'exécution côté API | non concerné ici, `{ data, error }` lu par la SPA ([web-fsd](.claude/rules/web-fsd.md)) |
| `apps/api/scripts/` | non concerné, scripts locaux autonomes | non concerné, chaque script lit et vérifie ses variables (hors `src/`, cf. [api-config](.claude/rules/api-config.md)) | non concerné, `throw` et arrêt du process |
| `docker-compose.yml`, config racine | non concerné | non concerné | non concerné |
