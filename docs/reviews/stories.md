# Revue des stories — habit-tracker

> Relecture à contexte neuf de `docs/stories.md`, comparé à `docs/prd.md`. Aucun intent n'est lié. Chaque problème est classé critical, major ou minor.

Sources relues :
- `docs/prd.md` au commit `9999331` sur `main`, working tree propre. `docs/stories.md` cite `c7afd05` comme source. Le relecteur n'a pas pu vérifier avec `git log` que le PRD n'a pas changé depuis `c7afd05`. Les messages des commits récents (`e371c05` à `9999331`) ne parlent que des stories, de leur revue, du chiffrage, du devis et des lots. Le PRD présent est cohérent avec les stories : 17 features, et les exclusions sont respectées.
- `docs/stories.md` au commit `9999331` : 20 stories, toutes avec `Source: docs/prd.md`.
- Intents : aucun. `docs/intents/` n'existe pas, ce qui est normal au cadrage initial. Aucune source n'est inaccessible.
- La revue précédente (`docs/reviews/stories.md`) a aussi été relue, pour suivre les points qu'elle avait relevés.

## Couverture du périmètre
| Feature du PRD | Couverte par | OK ? |
|---|---|---|
| Compte : inscription / connexion par email, CGU | s02-signup-login | ✅ |
| Mot de passe oublié par email | s03-password-reset | ✅ |
| Profil : nom affiché | s02 (saisie), s04-edit-display-name (modification) | ✅ |
| Pages CGU et politique de confidentialité | s01-legal-pages | ✅ |
| Habits quotidiennes : créer, modifier, archiver | s05-manage-habits | ✅ |
| Valider, annuler le jour même, historique, pas de rétroactif | s06-check-habit | ✅ |
| Points et séries (jours manqués, jour local) | s07-points-streaks | ✅ |
| Groupe : créer, lien permanent, rejoindre, 1 groupe, 10 max | s08-create-join-group | ✅ |
| Groupe : quitter, retrait par l'admin, transfert d'admin, groupe vide supprimé | s09-leave-group | ✅ |
| Classement hebdo (taux, ex-aequo, points sans départage, lundi–dimanche local, à jour à l'ouverture) | s10-weekly-leaderboard | ✅ |
| Fil d'activité (à jour à l'ouverture) | s11-activity-feed | ✅ |
| Supprimer son compte et ses données | s12-delete-account (cas premium : s14 AC6, s16 AC4-AC5) | ✅ |
| Premium via la page hébergée, mensuel, prix unique, sans essai | s14-subscribe-premium | ✅ |
| Notifications du prestataire (paiement, échec, annulation) | s14 (paiement, signature), s15-subscription-sync (échec, annulation, idempotence, ordre, compte supprimé) | ✅ |
| Gérer son abonnement via l'espace client | s16-manage-subscription | ✅ |
| Limite de 3 habits en gratuit et downgrade (gel, séries, points, signal, réactivation, désordre) | s13-free-habit-limit, s17-downgrade-freeze (désordre : s15 AC4) | ✅ |
| Rappels push (heure optionnelle, fuseau, non validée, permission refusée) | s18-habit-reminders | ✅ |
| Temps réel du classement et du fil | s19-live-leaderboard (4) + s20-live-feed (3) : la feature notée 5 est découpée | ✅ |

- [x] Chaque feature du tableau « In scope (core loop) » est livrée par au moins une story. Les 17 features du critère de succès 1 sont toutes couvertes.
- [x] Intents liés : sans objet, aucun n'est lié.

Le calcul du signal de l'hypothèse est sorti des stories et passe par `/ztp-chore`. C'est cohérent : le PRD le définit comme un calcul sur les données de production, sans écran. Les dates dont il a besoin sont conservées : création et archivage (s05), arrivée et départ (s09), gel et dégel (s17).

## Hors périmètre
- [x] Aucune exclusion du PRD n'est modifiée, donc aucun intent n'est requis :
  - le lien d'invitation reste permanent (s08) ;
  - l'admin ne peut pas supprimer le groupe (s09 AC4 : suppression seulement quand le groupe est vide) ;
  - il n'y a ni résiliation ni facturation dans l'app (s16) ;
  - il n'y a ni notification quand un ami valide, ni commentaire ou réaction (s11, s20) ;
  - il n'y a ni vérification d'email ni connexion sociale (s02).
- [x] Aucune story ne dépasse le périmètre.
  - La règle « un compte premium ne peut être supprimé qu'après une résiliation programmée » (s14 AC6, s16 AC5) restreint une feature du périmètre sans réintroduire d'exclusion. Elle découle de l'exclusion « résiliation hors app ».
  - s16 AC2 (un ex-premium garde l'accès à l'espace client pour ses factures) reste dans « Gérer son abonnement ».

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout, aucune n'est une couche technique. s19 installe la brique temps réel à l'intérieur d'une valeur utilisateur.
- [x] Chaque critère d'acceptation peut devenir un test. Les critères liés au temps et aux fuseaux sont concrets (s02 AC6, s06, s10 AC3 avec UTC-5 : l'exemple est juste). Restent de petites imprécisions, voir les constats 1 à 3.
- [x] Les agentic notes sont présentes et utiles : minuit local, concurrence sur la limite de 10, signature, idempotence, ordre des événements, dates à conserver, état transitoire entre s14 et s16.
- [x] La complexité est notée sur chaque story, il ne reste aucun 5. Chaque 4 (s09, s14, s15, s17, s18, s19) énonce son risque.

## La liste dans son ensemble
- [x] L'ordre des dépendances s'exécute de haut en bas, sans cycle. Toutes les dépendances déclarées pointent vers des stories antérieures. Les mentions vers l'avant (s02 vers s06/s18, s12 vers s14/s16, s13 vers s14/s17) sont informatives et ne supposent aucun travail encore à venir. s17 AC2 agit sur le classement (s10), qui lui est acquis par transitivité (s15 → s14 → s12 → s10).
- [x] Les ids s01 à s20 sont bien formés (`s<number>-<slug>`), uniques et courts.
- [x] Pas de chevauchement :
  - la suppression de compte est répartie en séquence entre s12, s14 et s16 ;
  - les notifications du prestataire sont réparties entre s14 et s15 ;
  - la limite (s13) et sa levée (s14 AC4) sont complémentaires, de même que la limite et le gel (s17 AC6).

Suivi de la revue précédente : les sept constats minor sont traités.
- n° 1 : la note de s14 accepte l'état transitoire.
- n° 2 : s15 AC5.
- n° 3 : s16 AC2.
- n° 4 : s10 AC2 (« points gagnés dans la semaine »).
- n° 5 : s02 AC6 et Q1 tranchée.
- n° 6 : note de s10 (« jour local en cours inclus »).
- n° 7 : s17 AC6 et AC7.

## Constats
1. **minor — s17 AC3.** « Le gel ne casse pas la série » ne dit pas ce que la série devient après la réactivation. Deux questions restent ouvertes :
   - les jours passés gelés comptent-ils comme manqués ?
   - la série reprend-elle sa valeur d'avant le gel ?

   Le test dépend de cette lecture, et s07 AC3 (un jour manqué remet la série à 0) pourrait le contredire. Il faut préciser le résultat attendu au réabonnement.
2. **minor — s20.** s19 a deux critères qui manquent pour le fil :
   - s19 AC3 : un membre parti ou retiré cesse de recevoir les mises à jour ;
   - s19 AC4 : rattrapage au retour de la connexion.

   s20 AC3 ne couvre l'arrêt après le départ que par déduction (« son propre groupe »). Si la brique de s19 ne coupe pas l'abonnement du fil, un membre retiré pourrait continuer à voir les validations du groupe. Il vaut mieux l'écrire en critère.
3. **minor — s11 AC1 / notes.** Le nombre d'éléments du fil (« une limite raisonnable ») et ce que veut dire « récentes » ne sont pas fixés. AC1 reste testable sur l'ordre et le contenu, mais la borne sera décidée par l'implémentation sans arbitrage produit. Fixer un nombre rendrait le critère exact.
4. **minor — sources.** `docs/stories.md` cite le PRD au commit `c7afd05`, la revue porte sur `9999331`. Le relecteur n'a pas pu prouver que le PRD est resté identique entre les deux. Rien ne l'indique, et le contenu actuel est entièrement couvert.

## Verdict
Aucun problème critical ni major. La couverture des 17 features est complète, il n'y a aucune fuite hors périmètre, l'ordre est exécutable et il ne reste aucun 5. Les quatre constats minor sont à trancher avant le plan des stories concernées : s17, s20 et s11.

Max severity: minor
Stories ready: yes
