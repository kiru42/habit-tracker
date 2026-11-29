# Revue des stories — habit-tracker

> Revue en contexte neuf (subagent `stories-reviewer`) de `docs/stories.md` contre `docs/prd.md`, sans intents liés. Chaque problème est classé critical / major / minor.

Sources relues : `docs/prd.md` au commit `c7afd05`, `docs/stories.md` au commit `d46fe03`. Aucun intent : `docs/intents/` est absent et les 20 stories portent toutes `Source: docs/prd.md`. C'est cohérent avec un premier découpage, donc aucune source ne manque.

## Couverture du périmètre
| Feature du PRD | Couverte par | OK ? |
|---|---|---|
| Compte : inscription / connexion par email, CGU | s02-signup-login | ✅ |
| Mot de passe oublié par email | s03-password-reset | ✅ |
| Profil : nom affiché | s02 (saisie), s04-edit-display-name | ✅ |
| Pages CGU et confidentialité | s01-legal-pages | ✅ |
| Habits : créer, modifier, archiver | s05-manage-habits | ✅ |
| Valider / annuler le jour même / historique, pas de validation rétroactive | s06-check-habit | ✅ |
| Points & séries | s07-points-streaks | ✅ |
| Groupe : créer, lien permanent, rejoindre, quitter, retrait, 1 groupe, 10 max, transfert d'admin, suppression du groupe vide | s08-create-join-group, s09-leave-group | ✅ |
| Classement hebdomadaire | s10-weekly-leaderboard | ✅ |
| Fil d'activité | s11-activity-feed | ✅ |
| Supprimer son compte et ses données | s12-delete-account | ✅ |
| Abonnement premium via la page de paiement hébergée | s14-subscribe-premium | ✅ |
| Notifications du prestataire (paiement, échec, annulation, signature, idempotence) | s14 (paiement, signature), s15-subscription-sync | ✅ |
| Gérer son abonnement via l'espace client | s16-manage-subscription | ✅ |
| Limite de 3 habits + downgrade (gel, séries, points, signal, réactivation, désordre) | s13-free-habit-limit, s17-downgrade-freeze, s15 AC4 | ✅ |
| Rappels push | s18-habit-reminders | ✅ |
| Temps réel (classement et fil) | s19-live-leaderboard, s20-live-feed (découpage du 5) | ✅ |

- [x] Chaque feature du tableau « In scope (core loop) » est livrée par au moins une story.
- [x] Intents liés : sans objet (aucun intent, premier découpage).

Le calcul du signal de l'hypothèse passe par une `/ztp-chore`. Il n'est pas dans le tableau du périmètre et ne change aucun comportement du produit, ce choix est donc acceptable.

## Scope
- [ ] Toute modification d'une exclusion du PRD a une décision approuvée dans un intent. **Non** : s15 AC5 touche une exclusion (F1).
- [ ] Aucune story ne dépasse le périmètre. **Non** : voir F1.

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout, aucune n'est une couche technique.
- [~] Chaque critère d'acceptation peut devenir un test. C'est vrai, sauf pour quatre critères qui attendent une question ouverte (F4).
- [x] Les notes agentiques sont présentes et utiles (pièges de fuseau, de concurrence, d'idempotence).
- [x] La complexité est notée. Le 5 du temps réel est découpé (s19 à 4, s20 à 3). Chaque 4 (s09, s14, s15, s17, s18, s19) énonce son risque.

## La liste dans son ensemble
- [x] L'ordre des dépendances s'exécute de haut en bas : aucun cycle, aucune dépendance déclarée vers une story postérieure. Il reste une seule référence en avant, dans une note (F3).
- [x] Les ids sont bien formés (`s01` à `s20`), uniques et stables.
- [~] Il reste un chevauchement mineur (F5) et un regroupement mal placé (F2).

## Findings
- **F1 — critical — s15-subscription-sync, AC5.** Ce critère dit : « Supprimer son compte avec un abonnement actif résilie l'abonnement chez le prestataire. » Le PRD exclut pourtant explicitement : « Résiliation ou facturation dans l'app (tout passe par l'espace client du prestataire de paiement) ». Une résiliation déclenchée par l'app est une résiliation dans l'app. La feature « Supprimer son compte » du PRD ne parle pas de l'abonnement, et aucun intent n'approuve cette exception. Un humain doit trancher, au choix :
  - (a) amender le PRD pour autoriser cette résiliation automatique, et seulement elle, à la suppression ;
  - (b) remplacer le critère par « la suppression est refusée tant qu'un abonnement est actif, avec un renvoi vers l'espace client », ce qui reste dans le périmètre.
- **F2 — minor — s12-delete-account / s15-subscription-sync.** Le traitement de l'abonnement à la suppression du compte est rangé dans la story de synchronisation des notifications. Ce sont deux valeurs sans lien, et le comportement de suppression se retrouve réparti sur deux stories (note de s12, AC5 de s15). Une fois F1 tranché, il faut le rattacher à une seule story, à un seul endroit.
- **F3 — minor — s07-points-streaks, notes agentiques.** La note « Une habit gelée (s17) ne doit pas casser sa série pendant le gel — à prévoir dans la règle » demande d'anticiper un état qui n'existera qu'en s17. C'est une référence en avant. La règle est déjà portée par s17 AC3, et cette note risque de produire du code spéculatif en s07.
- **F4 — minor — s07 AC1 (Q2), s10 (Q3), s15 AC1 (Q5), s17 AC1 (Q4).** Ces critères ne peuvent pas devenir des tests tant que la question ouverte n'est pas tranchée. Elles sont bien listées « à trancher avant le plan de la story concernée », donc ce n'est pas bloquant. Il faut seulement les trancher avant `/ztp-plan`.
- **F5 — minor — s16-manage-subscription AC3 / s15-subscription-sync AC2.** s16 AC3, « une résiliation faite dans l'espace client est reflétée dans l'app via les notifications », reteste la règle d'annulation de s15 AC2. La même règle serait testée deux fois. s16 AC3 devrait se limiter au parcours de redirection, ou être retiré.

## Verdict
Le découpage couvre tout le périmètre du PRD et sa structure est saine. La correction est demandée sur un seul point : F1, qui sort du périmètre et bloque. Il se règle par une décision humaine et une modification du markdown.

Max severity: critical
Stories ready: no
