---
paths:
  - "**/*.spec.ts"
  - "**/*.test.tsx"
  - "**/apps/web/e2e/**"
---
# Stratégie de tests — habit-tracker

Une règle, un niveau, un fichier. Une règle qui figure ici n'est testée nulle part ailleurs.
Quoi tester et combien, au sein d'une story : skill `testing-doctrine` (`Test budget` : 25).

## Niveaux
| Niveau | Où | Outil | Base |
|---|---|---|---|
| Unitaire | `apps/api/src/modules/<m>/*.spec.ts`, fonctions pures exportées par `index.ts` (habits, scoring, groups, billing) | Vitest | aucune |
| Intégration API | `apps/api/src/modules/<m>/*.spec.ts`, route HTTP via supertest sur `setupApp()` | Vitest | vraie base sandbox (`pnpm db:up`) |
| Composant web | `apps/web/src/**/*.test.tsx`, `createMemoryRouter` + loader fourni | Vitest + Testing Library + jsdom | aucune |
| E2E | `apps/web/e2e/<parcours>.spec.ts`, au plus un par story, effet vu de l'extérieur | Playwright, Chromium Pixel 7 | API + base réelles |

## Définition de fini
| Contrôle | Commande | Quand |
|---|---|---|
| Tests unitaires + intégration + composant | `pnpm test` (après `pnpm db:up`) | fin d'exécution, pre-push |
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

## Règles à protéger
| Couche | Règle | Risque si elle saute | Niveau | Fichier |
|---|---|---|---|---|
| Domaine (scoring) | Série : +1 par jour local validé, retombe à 0 après un jour local manqué (s07 AC2-3) | séries fausses, la gamification ment, l'hypothèse est mal mesurée | unitaire | `apps/api/src/modules/scoring/streak.spec.ts` (à écrire) |
| Domaine (scoring) | Taux hebdo : semaine lundi–dimanche du jour local ; UTC-5 dimanche 22 h compte dans la semaine qui finit (s10 AC1, AC3) | classement faux pour un membre hors UTC | unitaire | `apps/api/src/modules/scoring/weekly-rate.spec.ts` (à écrire) |
| Domaine (habits) | Gel au downgrade : les 3 plus anciennes restent actives, les gelées sortent des validations attendues (s17 AC1-2) | habits perdues ou taux faussé après un échec de paiement | unitaire | `apps/api/src/modules/habits/freeze.spec.ts` (à écrire) |
| API habits | Une validation par habit et par jour local ; jour passé ni créé ni annulé (s06 AC2, AC4) | double points, triche rétroactive | intégration | `apps/api/src/modules/habits/check.spec.ts` (à écrire) |
| API habits | 3 habits actives max en gratuit, refusé côté serveur (s13 AC1-2) | le premium n'a plus de raison d'être | intégration | `apps/api/src/modules/habits/limit.spec.ts` (à écrire) |
| API groups | 10 membres max, y compris deux arrivées simultanées dans un groupe de 9 (s08 AC5) | groupe à 11, limite du PRD violée | intégration | `apps/api/src/modules/groups/join.spec.ts` (à écrire) |
| API groups | Admin qui part → rôle au membre le plus ancien ; dernier parti → groupe supprimé, lien mort (s09 AC3-4) | groupe sans admin ou groupe fantôme joignable | intégration | `apps/api/src/modules/groups/leave.spec.ts` (à écrire) |
| API auth | Inscription refusée sans CGU ; mot de passe jamais stocké en clair (s02 AC2) | non-conformité RGPD et CGU | intégration | `apps/api/src/modules/auth/signup.spec.ts` (à écrire) |
| API auth | Lien de réinitialisation à usage unique et expirant (s03 AC3-4) | prise de contrôle d'un compte | intégration | `apps/api/src/modules/auth/password-reset.spec.ts` (à écrire) |
| API accounts | Suppression de compte : toutes les données effacées, départ du groupe appliqué (s12 AC1-3) | données d'étudiant conservées, violation RGPD | intégration | `apps/api/src/modules/accounts/delete.spec.ts` (à écrire) |
| API billing | Webhook à signature invalide rejeté sans effet (s14 AC3) | premium offert à n'importe qui | intégration | `apps/api/src/modules/billing/webhook-signature.spec.ts` (à écrire) |
| API billing | Webhook idempotent et tolérant au désordre : dernier état réel du prestataire (s15 AC3-4) | statut faux, premium perdu ou gardé sans payer | intégration | `apps/api/src/modules/billing/webhook-sync.spec.ts` (à écrire) |
| Autorisation | **Matrice des rôles** (visiteur, utilisateur, membre G, admin G, membre d'un autre groupe) × actions (habits d'autrui, classement/fil/membres de G, retirer un membre) | fuite de données entre utilisateurs ou entre groupes | intégration | `apps/api/src/modules/auth/access-policy.spec.ts` (à écrire) : **seul test de la matrice** ; les policies restent par module (ADR 007) |
| Base (RLS) | Connecté en `ht_app` sans `app.user_id` : zéro ligne ; avec un contexte : ses seules lignes (ADR 007). Invariant générique, pas la matrice des rôles | un `WHERE` oublié expose les données d'un autre | intégration (base seule, sans API) | `apps/api/src/db/rls.spec.ts` (à écrire) |
| Bootstrap | L'API démarre, joint la base et répond sous `/api` | API injoignable après déploiement | intégration | `apps/api/src/modules/health/health.spec.ts` (existant) |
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
