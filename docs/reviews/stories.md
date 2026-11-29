# Revue des stories — habit-tracker

> Relecture en contexte neuf de `docs/stories.md` face à `docs/prd.md`. Il n'y a aucun intent lié. Chaque problème est classé critical, major ou minor.

**Sources revues :**
- `docs/prd.md` à HEAD `928dd39`. D'après `.git/logs/HEAD`, le dernier commit qui touche au PRD est `c7afd05` (« docs: prd, generic payment provider »). Tous les commits suivants portent sur les stories ou leur revue. C'est bien la révision citée en tête de `docs/stories.md`. Sans shell, je n'ai pas pu faire un diff octet par octet : la correspondance repose sur les messages de commit.
- `docs/stories.md` à HEAD `928dd39`, arbre propre. Il contient 20 stories, toutes avec `Source: docs/prd.md`.
- Aucun intent : `docs/intents/` n'existe pas. Aucune source n'est inaccessible.

## Couverture du périmètre
| Feature du PRD | Couverte par | OK ? |
|---|---|---|
| Compte : inscription / connexion par email, CGU | s02-signup-login | ✅ |
| Mot de passe oublié par email | s03-password-reset | ✅ |
| Profil : nom affiché (classement, fil) | s02 (saisie), s04-edit-display-name, lu par s10 et s11 | ✅ |
| Pages CGU / confidentialité | s01-legal-pages | ✅ |
| Habits quotidiennes : créer, modifier, archiver | s05-manage-habits | ✅ |
| Valider, annuler le jour même, historique, pas de rétroactif | s06-check-habit | ✅ |
| Points & séries (jours manqués, jour local) | s07-points-streaks | ✅ |
| Groupe : créer, lien permanent, rejoindre, quitter, retrait, 1 groupe, 10 max, transfert d'admin, suppression du groupe vide | s08-create-join-group, s09-leave-group | ✅ |
| Classement hebdo : taux, ex aequo, points sans départage, lundi–dimanche en jour local | s10-weekly-leaderboard | ✅ |
| Fil d'activité de base | s11-activity-feed | ✅ |
| Supprimer son compte et ses données | s12-delete-account (+ garde-fou en s16 AC4/AC5) | ✅ |
| Premium via page hébergée : mensuel, prix unique, sans essai, habits illimitées | s14-subscribe-premium | ✅ |
| Notifications du prestataire : paiement, échec, annulation, signature, idempotence | s14 (paiement, signature), s15-subscription-sync | ✅ |
| Gérer l'abonnement via l'espace client | s16-manage-subscription | ✅ |
| Limite de 3 habits + downgrade : gel, séries, points, signal, réactivation, désordre | s13-free-habit-limit, s17-downgrade-freeze, s15 AC4 | ✅ |
| Rappels push : heure optionnelle, fuseau, seulement si non validée, permission refusée | s18-habit-reminders | ✅ |
| Temps réel sur le classement et le fil | s19-live-leaderboard (4), s20-live-feed (3) : le 5 est découpé | ✅ (voir F4) |

- [x] Chacune des 17 features du tableau « In scope (core loop) » est livrée par au moins une story.
- [x] Intents liés : aucun, donc rien à vérifier. Le calcul du signal de l'hypothèse n'est pas une ligne du tableau. Il est renvoyé en `/ztp-chore`, et les données dont il a besoin sont conservées :
  - dates de création et d'archivage (s05) ;
  - date de départ (s09) ;
  - dates de gel et de dégel (s17).

## Périmètre
- [x] Aucune exclusion du PRD n'est rouverte :
  - le lien d'invitation reste sans expiration ni régénération (s08) ;
  - aucune autre notification push (s18), aucune notification quand un ami valide (s20) ;
  - aucune résiliation ni facturation dans l'app (s16) ;
  - aucun commentaire ni réaction (s11) ;
  - aucune vérification d'email (s02).
- [x] Aucune story ne dépasse le périmètre. s16 AC4 (refus de supprimer le compte tant que l'abonnement est actif) restreint une feature du périmètre sans rouvrir d'exclusion. Elle découle d'une décision humaine et reste compatible avec le RGPD, puisque la suppression redevient possible une fois la résiliation programmée. Sa traçabilité est fragile : voir F6.

## Qualité des stories
- [x] Chaque story livre une valeur de bout en bout ; aucune n'est une couche technique. La brique temps réel s'installe dans s19, qui a une valeur pour l'utilisateur.
- [x] Chaque critère peut devenir un test. Ceux qui dépendent de Q1 à Q5 le deviendront une fois la question tranchée, et le fichier l'exige avant le plan. Des ambiguïtés mineures restent (F3, F5, F7).
- [x] Les notes agentiques sont présentes et utiles : minuit local ≠ minuit UTC, concurrence sur la limite de 10, signature, ordre des événements, état gelé.
- [x] Toutes les stories ont un score et aucun 5 n'est resté entier. Chaque 4 énonce son risque : s09, s14, s15, s17, s18, s19.

## La liste dans son ensemble
- [x] Le graphe des dépendances est exécutable de haut en bas : chaque dépendance pointe vers une story antérieure, sans cycle. En revanche, deux stories renvoient un comportement à une story livrée plus tard, ce qui ouvre des fenêtres en production (F1, F2).
- [x] Les ids suivent le format `s<number>-<slug>`, sont uniques et vont de s01 à s20 sans trou.
- [x] Pas de recouvrement réel. s12 AC2 réutilise les règles de s09 sans les redéfinir. s16 regroupe deux valeurs (accès à l'espace client et garde-fou de suppression) ; c'est défendable, voir F6.

## Constats
- **F1 — major — s12 / s14 / s16 (ordre de livraison).** Chaque story part en production à son ship. Entre le ship de s14 (le premium devient réel) et celui de s16 (le garde-fou de suppression), un utilisateur premium peut supprimer son compte (s12) alors que son abonnement reste actif. Comme l'app ne résilie jamais elle-même, le prestataire continue de prélever un compte effacé, avec une procédure manuelle côté prestataire. La note de s12 renvoie explicitement le cas à s16, livrée deux stories plus tard. Le découpage ne dit rien de cette fenêtre : c'est un vrai défaut de comportement en production, pas une question de formulation. Deux corrections possibles :
  - (a) recommandée : s14 refuse la suppression de tout compte premium dès sa livraison, et s16 l'assouplit pour une résiliation programmée ;
  - (b) écrire explicitement que le premium n'est pas ouvert en production avant le ship de s16.
- **F2 — minor — s15 / s17 (fenêtre de downgrade).** Après le ship de s15, un compte qui repasse en gratuit garde toutes ses habits actives au-delà de 3 jusqu'au ship de s17 (la note de s15 renvoie à s17). L'effet est faible, mais il devrait être dit, comme pour s13 :
  - même trou dans s13 : l'utilisateur qui a déjà plus de 3 habits actives au ship de s13 n'a pas de comportement défini, puisque le gel de s17 ne vise que le downgrade.
- **F3 — minor — s16 AC4.** « Actif sans résiliation programmée » ne tranche pas deux cas, alors que le test d'AC4 et AC5 en dépend :
  - l'abonnement en échec de paiement pendant les relances (lié à Q5) ;
  - l'abonnement déjà résilié mais encore dans sa période payée.
- **F4 — minor — s19 / s20 (déclencheurs du temps réel).** Les mises à jour en direct ne partent que sur une validation ou une annulation. Le classement change aussi :
  - à l'arrivée, au départ, au retrait ou à la suppression d'un membre ;
  - à la création, l'archivage ou le gel d'une habit.

  Le PRD promet « leur mise à jour en direct ». L'écart reste borné, car le classement de base se met à jour à l'ouverture, mais le choix doit être explicite. Par ailleurs, s20 n'a pas d'équivalent à s19 AC3 (arrêt des mises à jour après départ ou retrait) ni à s19 AC4 (resynchronisation après coupure). s20 AC3 (« son propre groupe ») ne couvre qu'implicitement un membre qui vient de partir.
- **F5 — minor — s09 AC5 / s08 AC2.** Le lien d'invitation est permanent et ne peut pas être révoqué (exclusion du PRD). Rien ne dit si un membre retiré peut rejoindre de nouveau par ce même lien :
  - si oui, le retrait n'a pas d'effet durable ;
  - si non, c'est une règle que le PRD ne pose pas.

  C'est à l'humain de décider, pas au plan.
- **F6 — minor — s16 (traçabilité de la décision).** La note de s16 cite la « décision F1 de `docs/reviews/stories.md`, option b ». Ce fichier est réécrit à chaque revue : son F1 actuel parle déjà d'autre chose, et la référence pointe dans le vide. La décision est un choix produit structurant (suppression du compte conditionnée à l'abonnement). Il vaut mieux l'énoncer directement dans s12 et s16, ou dans un ADR de cadrage (`docs/decisions/`), plutôt que de renvoyer à un rapport éphémère.
- **F7 — minor — s10 / s11 (ambiguïtés de calcul).** Points à trancher avant le plan :
  - s10 : savoir si « jour écoulé » inclut aujourd'hui avant la fin de la journée ;
  - s10 : savoir si les points affichés sont ceux de la semaine ou le total ;
  - s10 : le membre sans habit (Q3) ;
  - s11 : « récentes » et « limite raisonnable » ne sont pas chiffrés, donc AC1 n'a pas de borne testable.
- **F8 — minor — s18 AC4.** Seul le refus de la permission est traité. Le cas du navigateur de téléphone qui ne prend pas en charge les notifications web n'est pas couvert, alors que la note le signale comme un risque. Il faudrait étendre AC4 pour que l'app fonctionne sans rappel et l'explique aussi dans ce cas.
- **F9 — minor — s19 (score).** Le découpage du 5 met toute l'infrastructure temps réel dans s19, notée 4 : s20 ne fait que la réutiliser. Le risque est énoncé. Il faudra en revanche surveiller que s19 ne redevienne pas un 5 à la recherche (hébergement gratuit, connexions persistantes).

## Verdict
Les 17 features du périmètre sont couvertes, sans sortie de périmètre, avec un ordre exécutable et des ids sains. Il y a un constat major : F1, la fenêtre de production où un compte premium peut être supprimé sans garde-fou. Il faut le régler dans le markdown avant le ship de s14. Les autres constats sont mineurs et se règlent en tranchant Q1 à Q5 et les points listés avant `/ztp-plan`.

Max severity: major
Stories ready: yes
