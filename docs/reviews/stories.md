# Revue des stories — habit-tracker

> Relecture en contexte neuf (subagent `stories-reviewer`) de `docs/stories.md`, confronté à `docs/prd.md`. Il n'y a aucun intent lié. Chaque problème est classé critical, major ou minor.

**Sources revues :**
- `docs/prd.md` au commit `c7afd05`.
- `docs/stories.md` au commit `d46fe03`, avec ses modifications non commitées (F1 option b, F3, F5 de la revue précédente), lu tel qu'il est sur le disque.
- Aucun intent : c'est le découpage initial, et les 20 stories ont toutes `Source: docs/prd.md`. Aucune source n'est inaccessible.
- La décision humaine F1 option (b) de la revue précédente est prise comme acquise : l'app ne résilie jamais l'abonnement, et la suppression du compte est refusée tant que l'abonnement est actif sans résiliation programmée. Le fichier actuel est jugé sans s'appuyer sur l'ancien rapport.

## Couverture du périmètre
| Feature du PRD | Couverte par | OK ? |
|---|---|---|
| Compte : inscription / connexion par email, acceptation des CGU | s02-signup-login | ✅ |
| Mot de passe oublié par email | s03-password-reset | ✅ |
| Profil : nom affiché | s02 (saisie), s04-edit-display-name | ✅ |
| Pages statiques CGU / confidentialité | s01-legal-pages | ✅ |
| Habits quotidiennes : créer, modifier, archiver | s05-manage-habits | ✅ |
| Valider, annuler le jour même, historique, pas de rétroactif | s06-check-habit | ✅ |
| Points & séries | s07-points-streaks | ✅ |
| Groupe : créer, lien permanent, rejoindre, quitter, retrait, 1 groupe, 10 max, transfert d'admin, suppression du groupe vide | s08-create-join-group, s09-leave-group | ✅ |
| Classement hebdomadaire (taux, ex aequo, points sans départage, lundi–dimanche en jour local) | s10-weekly-leaderboard | ✅ |
| Fil d'activité | s11-activity-feed | ✅ |
| Supprimer son compte et ses données | s12-delete-account, garde-fou abonnement en s16 AC4/AC5 | ✅ |
| Abonnement premium via la page hébergée (mensuel, prix unique, sans essai) | s14-subscribe-premium | ✅ |
| Notifications du prestataire (paiement, échec, annulation, signature, idempotence) | s14 (paiement, signature), s15-subscription-sync (échec, annulation, idempotence, désordre) | ✅ |
| Gérer son abonnement via l'espace client | s16-manage-subscription | ✅ |
| Limite de 3 habits en gratuit + downgrade (gel, séries, points, signal, réactivation, désordre) | s13-free-habit-limit, s17-downgrade-freeze, s15 AC4 | ✅ |
| Rappels push (heure optionnelle, fuseau, seulement si non validée, permission refusée) | s18-habit-reminders | ✅ |
| Temps réel sur le classement et le fil | s19-live-leaderboard, s20-live-feed (split du 5 en 4 + 3) | ✅ |

- [x] Chacune des 17 features du tableau « In scope (core loop) » est livrée par au moins une story.
- [x] Intents liés : aucun, donc rien à vérifier. Le calcul du signal de l'hypothèse n'est pas une feature du tableau : le PRD le définit sans écran, et il est renvoyé en `/ztp-chore`. Les données qu'il exige sont bien conservées :
  - dates de création et d'archivage (s05) ;
  - date de départ (s09) ;
  - dates de gel et de dégel (s17).

## Périmètre
- [x] Aucune exclusion du PRD n'est modifiée :
  - s16 ne fait aucune résiliation ni facturation dans l'app ;
  - s08 ne prévoit ni expiration ni régénération du lien ;
  - s18 n'envoie aucune autre notification push ;
  - s20 ne notifie pas quand un ami valide ;
  - s11 n'a ni commentaires ni réactions.
- [x] Aucune story ne dépasse le périmètre. Le refus de suppression conditionné à l'abonnement vient de la décision humaine F1 (b). Il respecte la contrainte RGPD, puisque la suppression reste possible une fois la résiliation programmée.

## Qualité des stories
- [x] Chaque story livre une valeur de bout en bout. Aucune n'est une couche technique : la brique temps réel est installée dans s19, qui a une valeur utilisateur.
- [x] Chaque critère d'acceptation peut devenir un test. Les critères suspendus à Q1 à Q5 le deviennent une fois la question tranchée, ce que le fichier impose avant le plan. Des ambiguïtés mineures sont listées en F3, F4 et F5.
- [x] Les notes agentiques sont présentes et utiles partout : pièges de fuseau, concurrence sur la limite de 10, signature, ordre des événements.
- [x] Toutes les stories ont un score. Aucun 5 ne reste non découpé. Chaque 4 énonce son risque : s09, s14, s15, s17, s18, s19.

## La liste dans son ensemble
- [x] L'ordre des dépendances est exécutable : chaque dépendance pointe vers une story antérieure, sans cycle ni référence vers l'avant.
- [x] Les ids sont au format `s<number>-<slug>`, uniques et numérotés de s01 à s20 sans trou.
- [x] Pas de recouvrement bloquant. s16 regroupe l'accès à l'espace client et le garde-fou de suppression ; c'est défendable, car le garde-fou dépend du statut synchronisé en s15 et renvoie vers l'espace client. Voir F1.

## Constats
- **F1 — minor — s12 / s14 / s16 (ordre de livraison).** s12 part en production avant s14, sans garde-fou. Entre le ship de s14 et celui de s16, un utilisateur premium peut donc supprimer son compte alors que son abonnement reste actif. Comme l'app ne résilie jamais elle-même (décision F1 b), le prélèvement continuerait pour un compte effacé. Le découpage ne dit rien de cette fenêtre. Deux options :
  - livrer s16 immédiatement après s15, sans activer le premium en production entre-temps ;
  - poser dès s14 un refus de suppression pour tout compte premium, que s16 assouplit ensuite pour la résiliation programmée.
- **F2 — minor — s16 AC4.** « Actif sans résiliation programmée » ne précise pas deux cas :
  - un abonnement en échec de paiement pendant les relances (lié à Q5) ;
  - un abonnement résilié mais encore dans sa période payée.

  Le test d'AC4 et AC5 dépend de cette définition.
- **F3 — minor — s09 AC5 / s08 AC2.** Le lien d'invitation est permanent et ne peut pas être révoqué (exclusion du PRD). Rien ne dit si un membre retiré peut rejoindre de nouveau par ce lien. Si oui, le retrait par l'admin reste sans effet durable. Si non, c'est une règle absente du PRD. Il faut une décision humaine, pas une invention au plan.
- **F4 — minor — s10.** Trois ambiguïtés de calcul :
  - les « validations attendues par jour écoulé » ne disent pas si aujourd'hui compte avant la fin de la journée ;
  - les points affichés (AC2) peuvent être ceux de la semaine ou le total ;
  - le cas du membre sans habit reste ouvert (Q3).
- **F5 — minor — s19 / s20.** Les mises à jour en direct ne sont déclenchées que par une validation ou une annulation. Rien n'est dit pour l'arrivée, le départ, le retrait ou la suppression d'un membre, ni pour le gel ou la création d'une habit, qui modifient pourtant le classement. s20 n'a pas non plus d'équivalent à s19 AC3 (arrêt après départ) ni à s19 AC4 (resynchronisation après coupure).
- **F6 — minor — s17 (dépendances).** AC2 retire les habits gelées des validations attendues. Cela modifie le calcul de s10, mais s10 n'est pas listée en dépendance. L'ordre reste correct puisque s10 vient avant.
- **F7 — minor — s13.** s05 ne pose aucune limite. Un utilisateur qui a plus de 3 habits actives quand s13 part en production n'a pas de comportement défini : le gel de s17 ne vise que le downgrade. L'impact est faible avant le lancement, mais il faut le dire explicitement.

## Verdict
Le découpage couvre les 17 features du périmètre et ne sort pas du périmètre. L'ordre est exécutable et les ids sont sains. Les sept constats sont mineurs. Ils se règlent dans le markdown ou en tranchant les questions ouvertes avant `/ztp-plan`. F1 mérite d'être réglé avant que le premium parte en production.

Max severity: minor
Stories ready: yes
