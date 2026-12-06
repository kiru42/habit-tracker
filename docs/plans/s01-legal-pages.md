---
validated: yes
---
# Plan — Story s01-legal-pages

Branch: `feature/s01-legal-pages`
Research: `docs/research/s01-legal-pages.md` — read it first; this plan does not repeat it.
Design: `docs/designs/s01-legal-pages/design.md` (validé, écran dérivé). **Il remplace la
research sur un point** : l'écart du design system est comblé (PR #23) — `PublicShell`,
`DocumentTemplate`, `DocumentSection` existent dans `@/shared/ui`.

## Target story
s01-legal-pages — Pages CGU et politique de confidentialité (complexité 1).
- AC1 — La page CGU est accessible sans être connecté et affiche son contenu.
- AC2 — La page politique de confidentialité est accessible sans être connecté et affiche son contenu.
- AC3 — Les deux pages sont liées depuis le pied de page de toutes les pages publiques.

## Decisions
| Sujet | Décision |
|---|---|
| Routes | `/cgu` et `/confidentialite` |
| Slice | une slice `pages/legal` : `ui/terms-page.tsx` (`TermsPage`), `ui/privacy-page.tsx` (`PrivacyPage`), `model/legal-meta.ts` (date de mise à jour, texte du bandeau provisoire), `index.ts` |
| Contenu | JSX statique dans chaque page (`DocumentSection` + `<p>`/`<ul>`), français, tutoiement ; texte provisoire réel, pas de lorem ipsum |
| Gabarit | `DocumentTemplate` ; `PageHeader` avec `eyebrow` « Mis à jour le 6 décembre 2026 » ; `notice` = « Texte provisoire : la version définitive arrive avant l'ouverture. » |
| Sections CGU | Objet, Accès au service, Ton compte, Utilisation, Abonnement, Responsabilité, Modification des conditions, Contact |
| Sections confidentialité | Données collectées (email, nom affiché, fuseau horaire), Finalités, Base légale, Durée de conservation, Destinataires, Tes droits, Contact |
| Layout | un route-layout sans chemin `PublicShell` dans `app/router.tsx`, `links = publicLinks` (`CGU → /cgu`, `Confidentialité → /confidentialite`), portant `/`, `/cgu`, `/confidentialite` |
| Accueil `/` | passe sous ce `PublicShell` ; `HomePage` remplace son `<main>` par un `<div>` (le shell fournit `public-main`) ; `<h1>habit-tracker</h1>` et « API : … » inchangés |
| Testabilité | `app/router.tsx` exporte `routes: RouteObject[]` ; `router = createBrowserRouter(routes)` |
| Drawer d'exemple | `sampleAccountMenu` : `#cgu` → `/cgu`, `#confidentialite` → `/confidentialite` |
| Pages d'exemple `/gabarits/document*` | inchangées (liens d'exemple propres, dev seulement) |
| Rule `layout-gabarits` | aligner sur le design system : `DocumentTemplate` ajouté à la liste des gabarits et au `grep` de contrôle ; pages légales sous `PublicShell` |

## Tasks (ordered)
1. [x] **Squelette de testabilité** : dans `app/router.tsx`, extraire le tableau de routes en
   `export const routes` et construire `router` à partir de lui. Aucun changement de
   comportement. Vérif : `pnpm --filter web typecheck`.
2. [x] **Tests d'acceptation, rouges** : écrire `apps/web/src/app/router.test.tsx` (table
   ci-dessous), les lancer via `Test focused` — chacun échoue sur son assertion (route ou lien
   absent), pas sur un import. Commit seul `test(s01): acceptance tests` ; lister le fichier figé
   dans `docs/tests/s01-legal-pages.md`.
3. [x] **Slice `pages/legal`** : `model/legal-meta.ts`, `ui/terms-page.tsx`,
   `ui/privacy-page.tsx`, `index.ts` exportant `TermsPage` et `PrivacyPage`. Chaque page rend
   exactement un `DocumentTemplate`. Vérif : `pnpm --filter web lint` (steiger) + typecheck.
4. [x] **Routage public** : dans `app/router.tsx`, `publicLinks` et le groupe `PublicShell`
   (`/`, `/cgu`, `/confidentialite`), `HydrateFallback` et `loader` de `/` conservés ; drawer
   d'exemple rebranché. Vérif : AC1–AC3 verts via `Test focused`.
5. [x] **Accueil** : `pages/home/ui/home-page.tsx` — `<main>` → `<div>`. Vérif : AC3 vert,
   pas de `<main>` imbriqué.
6. [x] **Rule `layout-gabarits`** : ajouter `DocumentTemplate` (texte, et `grep`
   `(List|Detail|Form|Document)Template`) ; préciser que connexion, inscription et pages
   légales sont sous `PublicShell`. Vérif : les deux commandes « Comment vérifier » de
   `layout-gabarits.md` et `implementation-ui.md` n'affichent rien.
7. [x] **Fin** : suite complète (`pnpm db:up` puis `pnpm test`), `pnpm typecheck` une fois,
   puis `UI check` (Playwright, Pixel 7, clair + sombre) sur `/`, `/cgu`, `/confidentialite` ;
   captures dans `.ztp/evidence/s01-legal-pages/`. Écrire `docs/verif/s01-legal-pages.md`.

## Run interdicts
- `apps/web/src/shared/ui/**` : diff vide (le design system ne change que par `/ztp-design-system`).
- `apps/web/e2e/**` : diff vide (pas de spec E2E pour cette story ; le smoke reste tel quel).
- `apps/api/**`, `packages/api-client/**` : diff vide.
- Aucune dépendance ajoutée (`package.json`, `pnpm-lock.yaml` inchangés).
- Aucun `data-slot` dans `apps/web/src/pages` ni `apps/web/src/app`.
- Aucun « vous / votre / vos » dans `apps/web/src` (`grep` de `implementation-ui.md`).
- Aucune valeur de couleur, rayon ou taille en dur ; aucun lien hors `NavLink`/`Link` du shell.
- Pas de 404, pas de garde d'authentification, pas de lien CGU dans un formulaire (s02).
- Pages d'exemple `pages/template-samples/**` : diff vide.

## The point everything turns on
AC3 « toutes les pages publiques » repose sur **un seul groupe `PublicShell` dans le routage**
et un test qui lit la vraie table `routes`. Où ça peut casser :
- le test monte un routeur reconstruit à la main au lieu de `routes` exporté → il ne prouve
  rien sur `app/router.tsx` (forme 1 des tests creux). Comparer : le test importe `routes`.
- `/` reste hors du groupe → AC3 faux pour l'accueil. Comparer : le test parcourt `/`.
- le loader de `/` appelle le réseau dans le test → il doit être remplacé par un loader fourni
  par le test (`{ apiStatus: 'ok' }`), sans toucher au reste de la route.

## Files touched
- `apps/web/src/app/router.tsx` (routes exportées, groupe public, drawer d'exemple)
- `apps/web/src/app/router.test.tsx` (nouveau, figé)
- `apps/web/src/pages/legal/{index.ts,model/legal-meta.ts,ui/terms-page.tsx,ui/privacy-page.tsx}` (nouveaux)
- `apps/web/src/pages/home/ui/home-page.tsx`
- `.claude/rules/layout-gabarits.md`
- `docs/tests/s01-legal-pages.md` (nouveau)
- story docs : research, design, plan

## Acceptance tests
Fichier unique `apps/web/src/app/router.test.tsx` : `createMemoryRouter(routes, { initialEntries })`
sur la table **exportée** par `app/router.tsx`, le loader de `/` remplacé par un loader fourni
par le test ; requêtes accessibles. Conditions du test composant : (1) il appartient à l'app —
la table de routes de `app/`, pas un composant du design system ; (2) logique testée nulle part
ailleurs — quelle route est publique, sous quel layout, avec quels liens ; (3) un défaut casse un
parcours clé — l'inscription (s02) exige de lire les CGU avant de créer un compte.

| Criterion | Test (file › name) | Layer |
|---|---|---|
| AC1 | `apps/web/src/app/router.test.tsx` › AC1 — /cgu affiche les CGU sans session | composant (routes de l'app, routeur mémoire) |
| AC2 | `apps/web/src/app/router.test.tsx` › AC2 — /confidentialite affiche la politique de confidentialité sans session | composant (routes de l'app, routeur mémoire) |
| AC3 | `apps/web/src/app/router.test.tsx` › AC3 — le pied de page de /, /cgu et /confidentialite lie les deux pages | composant (routes de l'app, routeur mémoire) |

Assertions : AC1/AC2 — heading de niveau 1 « Conditions générales d'utilisation » /
« Politique de confidentialité » et au moins un heading de section de niveau 2 (le contenu, pas
seulement le titre). AC3 — pour chacun des trois chemins, la navigation « Liens utiles » contient
un lien `CGU` vers `/cgu` et un lien `Confidentialité` vers `/confidentialite` (`href`).
« Sans session » : aucune session n'est fournie ; aucune authentification n'existe encore, le
contraste connecté/déconnecté reviendra au garde de s02.

3 tests sur un budget de 25.

## Test strategy
- Pas de spec E2E : rien qu'un test de composant ne voit pas (contenu statique, pas d'effet
  serveur) ; un titre visible n'est pas une assertion E2E. Le smoke `/` existant se rejoue à ship
  et garde l'accueil (heading « habit-tracker », « API : ok ») sous le nouveau shell.
- `UI check` (tâche 7) : `/`, `/cgu`, `/confidentialite`, Pixel 7, clair et sombre — chercher ce
  qui est cassé (débordement, texte coupé, pied de page absent, lien courant non atténué,
  bandeau provisoire absent). Rien n'est mesuré.
- Rouge prouvé avant code (tâche 2) ; focused par tâche ; suite complète et typecheck une fois.
- Build à ship (`Build stage: ship-if-route` : des routes bougent).

## Definition of Done
- Une PR, description structurée ; diff lisible, interdits respectés.
- AC1–AC3 verts, figés, jamais modifiés après le commit de tests.
- Suite complète, typecheck, lint (oxlint + steiger) verts ; smoke E2E vert à ship.
- `UI check` fait et consigné, clair et sombre, sans défaut.
- Revue passée (`Ship allowed: yes`), déployé, smoke de production vert (dès que
  `docs/deployment.md` le permet).
