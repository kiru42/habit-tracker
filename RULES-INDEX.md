# Index des règles de zone

Les règles vivent à plat dans `.claude/rules/`, une par zone, préfixées par leur couche
(`api-`, `web-`). Claude Code les charge quand un fichier touché correspond à leurs `paths` ;
tout autre agent les lit avant d'éditer un fichier de la zone. La table « Zone rules » de
`AGENTS.local.md` les référence avec les mêmes `paths`.

## Les règles

| Règle | Couvre | Paths | À lire quand |
|---|---|---|---|
| [api-modules](.claude/rules/api-modules.md) | structure d'un module métier, entrée `index.ts`, Zod à la frontière, erreurs Nest, helpers locaux, tests à l'interface | `**/apps/api/src/modules/**` | avant de créer ou modifier un module API |
| [api-db](.claude/rules/api-db.md) | tables par module, migrations drizzle-kit, RLS forcé, rôles de connexion | `**/apps/api/src/db/**`, `**/apps/api/drizzle.config.ts`, `**/apps/api/src/modules/*/schema.ts` ¹ | avant de toucher au schéma, à une migration ou à la connexion |
| [api-common](.claude/rules/api-common.md) | helpers transverses purs, sans métier ni import de module | `**/apps/api/src/common/**` | avant d'ajouter ou déplacer un helper partagé côté API |
| [api-config](.claude/rules/api-config.md) | variables d'environnement : déclaration, lecture par `loadEnv()`, validation au démarrage | `**/apps/api/src/config/**`, `**/apps/api/.env.example` | avant d'ajouter ou lire une variable d'environnement |
| [api-client](.claude/rules/api-client.md) | contrat OpenAPI et types générés, `pnpm contract` | `**/packages/api-client/**` | après tout changement de route ; jamais pour l'éditer à la main |
| [web-fsd](.claude/rules/web-fsd.md) | couches FSD, slices, routes, réseau, helpers, formulaires, erreurs de loader, tests | `**/apps/web/src/**` | avant de créer ou modifier du code de la SPA |

¹ Aucun `schema.ts` de module n'existe encore : ce glob ne correspond à aucun fichier
suivi tant qu'aucune story n'a créé de table.

## Les trois pistes

| Piste | API | Web |
|---|---|---|
| Helpers | [api-modules](.claude/rules/api-modules.md) : reste dans son module · [api-common](.claude/rules/api-common.md) : y descend au 2e module, pur, sans métier | [web-fsd](.claude/rules/web-fsd.md) : `lib/` de la slice, `shared/lib/<sujet>/` au 2e slice |
| Validation | [api-modules](.claude/rules/api-modules.md) : Zod une fois à la frontière, invariant métier dans le domaine · [api-config](.claude/rules/api-config.md) : environnement validé au démarrage | [web-fsd](.claude/rules/web-fsd.md) : Zod dans `model/` de la slice (ajouté par la 1re story à formulaire, track `full`) |
| Erreurs | [api-modules](.claude/rules/api-modules.md) : exception Nest du cas, pas de `try/catch` à statut ni de filtre maison, l'imprévu en 500, documentée dans `index.ts` | [web-fsd](.claude/rules/web-fsd.md) : loader lit `{ data, error }`, attendue → état de page, imprévue → `throw` vers l'`ErrorBoundary` |
