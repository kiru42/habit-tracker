---
paths:
  - "**/*.spec.ts"
  - "**/*.test.tsx"
  - "**/apps/web/e2e/**"
---
# Stratégie de tests — habit-tracker

Une règle, un niveau, un fichier. Une règle qui figure ici n'est testée nulle part ailleurs.
Le suffixe du fichier dit son niveau, et chaque niveau a sa rule dans ce dossier (table « Niveaux »).
Quoi tester et combien, au sein d'une story : skill `testing-doctrine` (`Test budget` : 25).

## Niveaux
| Niveau | Où | Outil | Base |
|---|---|---|---|
| Unitaire (domaine) | `apps/api/src/modules/<m>/*.unit.spec.ts`, fonctions pures exportées par `index.ts`, sans repository ni mock — rule `api-domain.md` | Vitest | aucune |
| Intégration API | `apps/api/src/modules/<m>/*.int.spec.ts`, route HTTP via supertest sur `setupApp()`, seulement quand SQL l'exige — rule `api-integration.md` | Vitest | vraie base sandbox (`pnpm db:up`) |
| Matrice des rôles | `apps/api/src/modules/auth/access-policy.spec.ts`, seul fichier — rule `access-policy.md` | Vitest | vraie base sandbox |
| Filet RLS | `apps/api/src/db/*.spec.ts`, rôle `ht_app` sans l'API — rule `db-rls.md` | Vitest | vraie base sandbox |
| Composant web | `apps/web/src/**/*.test.tsx`, `createMemoryRouter` + loader fourni — rule `web-component.md` | Vitest + Testing Library + jsdom | aucune |
| E2E | `apps/web/e2e/<parcours>.spec.ts`, au plus un par story, effet vu de l'extérieur — rule `../web-e2e.md` | Playwright, Chromium Pixel 7 | API + base réelles |

## Définition de fini
| Contrôle | Commande | Quand |
|---|---|---|
| Tests unitaires + intégration + composant | `pnpm test` (après `pnpm db:up`) | fin d'exécution, pre-push |
| Tests unitaires + composant seuls | `pnpm test:unit` (`*.unit.spec.ts`, `*.test.tsx`) : sans base ni réseau | boucle de travail, base arrêtée comprise |
| Tests d'intégration seuls | `pnpm test:int` (`*.int.spec.ts`, `apps/api/src/db/`, `access-policy.spec.ts`), après `pnpm db:up` | boucle de travail sur SQL |
| Reset de la base de la sandbox | `pnpm db:reset` : affiche l'hôte visé avant d'agir ; seed reporté à s02 (aucune table avant) | avant un test sur données propres, jamais sur une base partagée en cours d'usage |
| Typage | `pnpm typecheck` (enchaîne `pnpm lint`) | après la dernière modification, pre-commit, pre-push |
| Lint + frontières | `pnpm lint` (oxlint, dependency-cruiser, Steiger) | inclus dans `pnpm typecheck` |
| Contrat | `pnpm contract:check` | toute route ajoutée ou modifiée, pre-push |
| Build | `pnpm build` | ship si une route a bougé, pre-push |
| E2E | `pnpm e2e` | ship : specs de la story + `e2e/smoke.spec.ts` |
| Secrets | — : pas de script dans le manifeste ; scan `secretlint` dans le hook pre-commit | chaque commit |
| Déploiement + fumée en production | — : déploiement manuel Dokploy, voir `docs/deployment.md` | ship |
| Revue | `/ztp-review` : `docs/reviews/<id>.md` termine par `Ship allowed: yes` | avant ship |
| Contrôle visuel | écran de la story ouvert dans Chromium profil Pixel 7 (`pnpm dev`) : on cherche ce qui est cassé, sans rien mesurer | stories avec écran |
| Test humain | le porteur sur son téléphone : notification push reçue (s18), paiement en mode test du prestataire (s14–s16) | avant ouverture au panel |

Garde : la configuration de test de l'API (`apps/api/vitest.config.ts`) refuse un
`DATABASE_URL`, et `pnpm db:reset` un `DATABASE_URL` ou un `DATABASE_ADMIN_URL`, dont l'hôte
n'est pas `localhost` ou `127.0.0.1`, avant toute connexion
(`apps/api/src/common/local-database.ts`).

## Règles à protéger
| Couche | Règle | Risque si elle saute | Niveau | Fichier |
|---|---|---|---|---|
| Domaine (scoring) | Série : +1 par jour local validé, retombe à 0 après un jour local manqué (s07 AC2-3) | séries fausses, la gamification ment, l'hypothèse est mal mesurée | unitaire | `apps/api/src/modules/scoring/streak.unit.spec.ts` (à écrire) |
| Domaine (scoring) | Taux hebdo : semaine lundi–dimanche du jour local ; UTC-5 dimanche 22 h compte dans la semaine qui finit (s10 AC1, AC3) | classement faux pour un membre hors UTC | unitaire | `apps/api/src/modules/scoring/weekly-rate.unit.spec.ts` (à écrire) |
| Domaine (habits) | Gel au downgrade : les 3 plus anciennes restent actives, les gelées sortent des validations attendues (s17 AC1-2) | habits perdues ou taux faussé après un échec de paiement | unitaire | `apps/api/src/modules/habits/freeze.unit.spec.ts` (à écrire) |
| API habits | Une validation par habit et par jour local ; jour passé ni créé ni annulé (s06 AC2, AC4) | double points, triche rétroactive | intégration | `apps/api/src/modules/habits/check.int.spec.ts` (à écrire) |
| Domaine (habits) | 3 habits actives max en gratuit : seuil refusé par le domaine (s13 AC1-2) | le premium n'a plus de raison d'être | unitaire | `apps/api/src/modules/habits/limit.unit.spec.ts` (à écrire) |
| API habits | Seuil des 3 habits tenu sous concurrence : deux créations simultanées à 2 habits actives n'en laissent pas 4 (s13) | le gratuit dépasse la limite par une double requête | intégration | `apps/api/src/modules/habits/limit.int.spec.ts` (à écrire) |
| API groups | 10 membres max, y compris deux arrivées simultanées dans un groupe de 9 (s08 AC5) | groupe à 11, limite du PRD violée | intégration | `apps/api/src/modules/groups/join.int.spec.ts` (à écrire) |
| API groups | Admin qui part → rôle au membre le plus ancien ; dernier parti → groupe supprimé, lien mort (s09 AC3-4) | groupe sans admin ou groupe fantôme joignable | intégration | `apps/api/src/modules/groups/leave.int.spec.ts` (à écrire) |
| Domaine (auth) | Inscription refusée sans CGU acceptées (s02 AC2) | non-conformité CGU | unitaire | `apps/api/src/modules/auth/signup.unit.spec.ts` (à écrire) |
| API auth | Mot de passe jamais stocké en clair (s02 AC2) | non-conformité RGPD, fuite de mots de passe | intégration | `apps/api/src/modules/auth/signup.int.spec.ts` (à écrire) |
| API auth | Lien de réinitialisation à usage unique et expirant (s03 AC3-4) | prise de contrôle d'un compte | intégration | `apps/api/src/modules/auth/password-reset.int.spec.ts` (à écrire) |
| API accounts | Suppression de compte : toutes les données effacées, départ du groupe appliqué (s12 AC1-3) | données d'étudiant conservées, violation RGPD | intégration | `apps/api/src/modules/accounts/delete.int.spec.ts` (à écrire) |
| Domaine (billing) | Webhook à signature invalide rejeté avant tout effet (s14 AC3) | premium offert à n'importe qui | unitaire | `apps/api/src/modules/billing/webhook-signature.unit.spec.ts` (à écrire) |
| API billing | Webhook idempotent et tolérant au désordre : dernier état réel du prestataire (s15 AC3-4) | statut faux, premium perdu ou gardé sans payer | intégration | `apps/api/src/modules/billing/webhook-sync.int.spec.ts` (à écrire) |
| Autorisation | **Matrice des rôles** (visiteur, utilisateur, membre G, admin G, membre d'un autre groupe) × actions (habits d'autrui, classement/fil/membres de G, retirer un membre) | fuite de données entre utilisateurs ou entre groupes | intégration (matrice) | `apps/api/src/modules/auth/access-policy.spec.ts` (à écrire) : **seul test de la matrice** ; les policies restent par module (ADR 007) |
| Base (RLS) | Connecté en `ht_app` sans `app.user_id` : zéro ligne ; avec un contexte : ses seules lignes (ADR 007). Invariant générique, pas la matrice des rôles | un `WHERE` oublié expose les données d'un autre | intégration (filet RLS, base seule, sans API) | `apps/api/src/db/rls.spec.ts` (à écrire) |
| Outillage de test | La configuration de test et `db:reset` refusent une base non locale | un test ou un reset efface une base distante | unitaire | `apps/api/src/common/local-database.unit.spec.ts` (existant) |
| Bootstrap | L'API démarre, joint la base et répond sous `/api` | API injoignable après déploiement | intégration | `apps/api/src/modules/health/health.int.spec.ts` (existant) |
| Web | Permission de notification refusée → l'app explique l'absence de rappel (s18 AC4) | l'utilisateur croit les rappels actifs | composant | `apps/web/src/features/reminders/ui/*.test.tsx` (à écrire) |
| Web | CGU et confidentialité liées dans le pied de page public (s01 AC3) | inscription sans accès aux CGU | composant | `apps/web/src/widgets/footer/ui/footer.test.tsx` (à écrire) |
| E2E | Fondation : la SPA charge et joint l'API | production cassée sans le savoir | E2E | `apps/web/e2e/smoke.spec.ts` (existant) |
| E2E | Boucle cœur : s'inscrire, créer une habit, la valider, voir les points (s02, s06, s07) | le produit ne sert plus à rien | E2E | `apps/web/e2e/core-loop.spec.ts` (à écrire) |
| E2E | Visiteur qui ouvre un lien d'invitation : inscription, puis membre du groupe (s08 AC3) | l'invitation, moteur de croissance, est cassée | E2E | `apps/web/e2e/join-by-link.spec.ts` (à écrire) |
| E2E | Un ami valide → le classement ouvert de l'autre membre bouge sans recharger (s19 AC1) | la pression sociale immédiate disparaît | E2E | `apps/web/e2e/live-leaderboard.spec.ts` (à écrire) |

## Règles sans test
| Règle | Raison |
|---|---|
| Contenu des CGU et de la confidentialité (s01 AC1-2) | texte statique : vu au contrôle visuel |
| Mise en page mobile-first | rien ne se mesure hors design system : contrôle visuel |
| Environnement invalide → refus de démarrer | le schéma Zod de `loadEnv()` fait échouer `pnpm dev` et le déploiement au premier lancement |
| Réception réelle d'une notification push | dépend de l'OS et du navigateur : test humain ; l'envoi est couvert côté API dans la story s18 |
| Redirections vers la page de paiement et l'espace client du prestataire (s14 AC1, s16 AC1) | écrans hébergés par un tiers : test humain en mode test |

## Contrôles par neutralisation
Une règle protégée est neutralisée dans le code, son fichier de test relancé seul : zéro rouge
signifie que le test nomme la règle sans l'exercer.

| Date | Règle | Neutralisation | Fichier lancé | Rouges avant correction | Rouges après correction |
|---|---|---|---|---|---|
| 2026-12-06 | Bootstrap : l'API joint la base | ligne `await this.health.pingDatabase();` supprimée dans `health.controller.ts` | `apps/api/src/modules/health/health.int.spec.ts` | 0 (seul cas : base joignable) | 1 sur 2 (`× ne répond pas 200 quand la base ne répond pas`), code restauré, `git diff --exit-code` 0 |
| 2026-12-06 | Outillage de test : garde base locale | garde neutralisée dans `local-database.ts` | `apps/api/src/common/local-database.unit.spec.ts` | — | 1 sur 3 (`× refuse un hôte non local`), code restauré, `git diff --exit-code` 0 |
| 2026-12-06 | Fumée E2E : la SPA charge et joint l'API (côté API) | N1 : `check()` de `health.controller.ts` répond 200 `status: 'ko'` (cast). Premier essai, `check()` en 500 : rouge seulement par la readiness du webServer de `playwright.config.ts` (`Timed out waiting 120000ms from config.webServer`), 0 test lancé | `apps/web/e2e/smoke.spec.ts` | 1 sur 1 (`✘ la page d’accueil affiche une API disponible` — `getByText('API : ok')` introuvable, la page affiche `API : indisponible`) | relancé après le renfort du spec (attente de `/api/health` + statut 200) : 1 sur 1, même échec (`expect(locator).toBeVisible() failed`, `getByText('API : ok')` introuvable), code restauré, `git diff --exit-code -- apps/api apps/web/src` 0 |
| 2026-12-06 | Fumée E2E : la SPA charge et joint l'API (côté SPA) | N2 : `homeLoader` sans appel, renvoie `{ apiStatus: 'ok' }` en dur, import `api` retiré | `apps/web/e2e/smoke.spec.ts` | **0** (`✓ la page d’accueil affiche une API disponible`, 1 passed) : le spec ne voit pas une SPA qui ne joint plus l'API — remonté à l'humain | spec renforcé (`page.waitForResponse` sur le chemin `/api/health`, statut 200 asserté) : 1 sur 1 (`✘ la page d’accueil affiche une API disponible` — `Error: page.waitForResponse: Test timeout of 30000ms exceeded.`), code restauré, `git diff --exit-code -- apps/api apps/web/src` 0 |
