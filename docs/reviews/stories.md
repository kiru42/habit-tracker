# Revue des stories — habit-tracker

> Relecture en contexte neuf (subagent `stories-reviewer`) de `docs/stories.md` contre `docs/prd.md`. Aucun intent n'est lié. Chaque problème est classé critical, major ou minor.

Sources relues :
- `docs/prd.md` au commit `c7afd05`.
- `docs/stories.md` au commit `d46fe03`, avec les modifications non commitées (décision F1 option b), lu tel qu'il est sur le disque.
- La revue précédente `docs/reviews/stories.md` (commit `691a725`), seulement pour connaître la décision humaine sur F1 (option b). Le fichier actuel est jugé indépendamment.

Il n'y a aucun intent : les 20 stories portent `Source: docs/prd.md`. C'est cohérent pour un premier découpage, donc aucune source ne manque.

## Couverture du périmètre
| Feature du PRD | Couverte par | OK ? |
|---|---|---|
| Compte : inscription / connexion par email, CGU | s02-signup-login | ✅ |
| Mot de passe oublié par email | s03-password-reset | ✅ |
| Profil : nom affiché (classement et fil) | s02 (saisie), s04-edit-display-name, s11 AC1 (fil). Le classement est implicite (F6) | ✅ |
| Pages CGU et confidentialité | s01-legal-pages | ✅ |
| Habits : créer, modifier, archiver | s05-manage-habits | ✅ |
| Valider, annuler le jour même, historique, pas de validation rétroactive | s06-check-habit | ✅ |
| Points & séries | s07-points-streaks | ✅ |
| Groupe : créer, lien permanent, rejoindre, quitter, retrait par l'admin, un seul groupe, 10 membres max, transfert d'admin, suppression du groupe vide | s08-create-join-group, s09-leave-group | ✅ |
| Classement hebdomadaire (rang au taux, points sans départager, lundi–dimanche en jour local) | s10-weekly-leaderboard | ✅ |
| Fil d'activité | s11-activity-feed | ✅ |
| Supprimer son compte et ses données | s12-delete-account (+ s16 AC4/AC5 pour l'abonnement) | ✅ |
| Abonnement premium via la page de paiement hébergée | s14-subscribe-premium | ✅ |
| Notifications du prestataire (paiement, échec, annulation, signature, idempotence) | s14 AC2/AC3, s15-subscription-sync | ✅ |
| Gérer son abonnement via l'espace client | s16-manage-subscription | ✅ |
| Limite de 3 habits + downgrade (gel, séries, points, signal, réactivation, événements dans le désordre) | s13-free-habit-limit, s17-downgrade-freeze, s15 AC4 | ✅ |
| Rappels push (heure optionnelle, fuseau, seulement si non validée, permission refusée) | s18-habit-reminders | ✅ |
| Temps réel du classement et du fil | s19-live-leaderboard, s20-live-feed (le 5 est découpé) | ✅ |

- [x] Chaque feature du tableau « In scope (core loop) » est livrée par au moins une story.
- [x] Intents liés : sans objet (premier découpage, aucun intent).

Le calcul du signal de l'hypothèse passe par une `/ztp-chore`. Il ne figure pas dans le tableau du périmètre et ne change aucun comportement du produit, ce choix est donc acceptable.

## Scope
- [x] Aucune exclusion du PRD n'est modifiée. L'ancien s15 AC5 (résiliation par l'app) a disparu. Il est remplacé par s16 AC4/AC5 : la suppression est refusée tant que l'abonnement est actif sans résiliation programmée, et l'app ne résilie jamais elle-même. Cela respecte l'exclusion « Résiliation ou facturation dans l'app » et la décision humaine F1 (b). La contrainte RGPD « suppression du compte possible » reste tenue : la suppression est acceptée une fois la résiliation programmée.
- [x] Aucune story ne dépasse le périmètre. Les notes rappellent les exclusions : vérification d'email, connexion sociale, lien sans expiration, pas de commentaires, pas de notification quand un ami valide, pas d'autre push.

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout. Aucune n'est une couche technique : la brique temps réel est installée dans s19, qui livre une valeur visible.
- [~] Chaque critère d'acceptation peut devenir un test, sauf ceux qui attendent une question ouverte (F4).
- [x] Les notes agentiques sont présentes et utiles : minuit local contre UTC, concurrence sur la limite de 10, idempotence, URL de retour non fiable, effacement réel pour le RGPD.
- [x] La complexité est notée. Aucun 5 ne reste : le temps réel est découpé en s19 (4) et s20 (3). Chaque 4 (s09, s14, s15, s17, s18, s19) énonce son risque.

## La liste dans son ensemble
- [x] L'ordre des dépendances s'exécute de haut en bas. Il n'y a aucun cycle, et chaque dépendance déclarée pointe vers une story antérieure. En particulier, s16 dépend de s12 et s15, et s18 dépend de s17. La seule référence en avant est dans une note (F3).
- [x] Les ids vont de `s01` à `s20`, sont bien formés, uniques et stables.
- [~] Il reste un chevauchement mineur (F5). Le comportement « suppression avec abonnement », réparti sur deux stories dans la revue précédente, n'est plus porté que par s16 : l'ancien F2 est résolu.

## Findings
- **F3 — minor — s07-points-streaks, notes agentiques.** Ce point de la revue précédente reste ouvert. La note « Une habit gelée (s17) ne doit pas casser sa série pendant le gel — à prévoir dans la règle » fait anticiper en s07 un état qui n'existe qu'en s17. La règle est déjà portée par s17 AC3. Garder la note risque de produire du code spéculatif en s07.
- **F4 — minor — s07 AC1 (Q2), s10 (Q3), s15 AC1 (Q5), s17 AC1 (Q4), s02/s06 (Q1).** Ces critères ne peuvent pas devenir des tests tant que leur question ouverte n'est pas tranchée. Elles sont bien listées « à trancher avant le plan », donc ce n'est pas bloquant.
- **F5 — minor — s16 AC3 / s15 AC2.** Ce point reste ouvert. s16 AC3, « une résiliation faite dans l'espace client est reflétée dans l'app via les notifications (s15) », reteste la règle d'annulation de s15 AC2. La même règle serait testée deux fois.
- **F6 — minor — s10-weekly-leaderboard.** Le PRD veut le nom affiché « dans le classement et le fil ». s11 AC1 le précise pour le fil, mais aucun critère de s10 ne dit que le classement montre le nom affiché de chaque membre. Seule la note de s04 le suppose.
- **F7 — minor — s15 / s16 AC4–AC5.** Deux cas limites créés par la décision F1 (b) ne sont décrits nulle part :
  - (1) Ce que signifie « actif » pendant les relances après un échec de paiement (Q5) : la suppression est-elle refusée dans cet état ?
  - (2) Une fois la suppression acceptée avec une résiliation programmée, des notifications du prestataire arriveront encore pour un compte effacé. Elles doivent être ignorées sans erreur ni recréation de données.

  s16 AC4 suppose aussi que s15 enregistre l'état « résiliation programmée », ce que s15 AC2 ne fait qu'impliquer. Il suffirait d'une note ou d'un critère dans s15 ou s16.

## Verdict
Le découpage couvre les 17 features du périmètre et ne sort plus du périmètre : le critical F1 est résolu conformément à l'option (b). L'ordre est exécutable et les ids sont sains. Les points restants sont mineurs et se règlent dans le markdown ou en tranchant les questions ouvertes avant `/ztp-plan`.

Max severity: minor
Stories ready: yes
