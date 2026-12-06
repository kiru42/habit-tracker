---
validated: no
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
