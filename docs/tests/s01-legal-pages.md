---
validated: yes
validated by: reviewer
---
# Acceptance tests — s01-legal-pages

> Written by the implementer in tests mode and committed with the tests, alone:
> `test(s01-legal-pages): acceptance tests`. The verdict is written by the reviewer in tests
> mode (`Test validation: agent`).

Red run (`pnpm exec vitest run apps/web/src/app/router.test.tsx`), 3 failed / 3, each on its assertion:
- AC1 — `Unable to find role="heading" and name /Conditions générales d['’]utilisation/` (route `/cgu` absente).
- AC2 — `Unable to find role="heading" and name "Politique de confidentialité"` (route `/confidentialite` absente).
- AC3 — `Unable to find role="navigation" and name "Liens utiles"` sur `/` (accueil rendu avec le loader fourni par le test, « API : ok », sans `PublicShell`).

Skeleton: `apps/web/src/app/router.tsx` exports `routes: RouteObject[]` and builds `router`
from it (plan task 1, no behavior change; `pnpm --filter web typecheck` exit 0).

## Frozen files
- apps/web/src/app/router.test.tsx

## Findings

Aucun finding (revue tests mode, 2026-12-06). `ztp-gate` absent : table du plan contrôlée à la
main — 3 critères, 3 lignes, 3 tests, noms identiques au plan, couche composant justifiée par
les trois conditions. Red run rejoué : 3/3 rouges sur leur assertion (routes `/cgu` et
`/confidentialite` absentes, nav « Liens utiles » absente sur `/`), aucun échec d'import.
Squelette sans logique (export de `routes`). Le `h2` exigé par AC1/AC2 ne peut venir que de
`DocumentSection` : l'assertion porte sur le contenu, pas seulement le titre.

Notes non bloquantes :
- Le stub du loader cible `route.path === '/'` : une route d'accueil réécrite en
  `index: true` ferait échouer AC3 (appel réseau), jamais passer à tort — garder `path: '/'`.
- AC3 énumère `/`, `/cgu`, `/confidentialite` : une future page publique hors du groupe
  `PublicShell` (s02) ne sera pas couverte par ce test.
