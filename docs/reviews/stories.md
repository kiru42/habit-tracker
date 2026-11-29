# Revue des stories — habit-tracker

> Revue à contexte neuf de `docs/stories.md` par rapport à `docs/prd.md`, sans intent lié. Chaque problème est classé : critical / major / minor.

Sources relues :
- `docs/prd.md` tel qu'il est sur le disque. Il est propre dans le working tree, et `docs/stories.md` cite le commit `c7afd05` comme source. Faute d'accès shell, le relecteur n'a pas pu vérifier par `git log` qu'aucun commit postérieur à `c7afd05` n'a modifié le PRD. Les messages des commits récents (`928dd39` à `4d66571`) ne portent que sur les stories, leur revue et le chiffrage.
- `docs/stories.md` tel qu'il est sur le disque, avec ses modifications non commitées (HEAD `4d66571`).
- Aucun intent : `docs/intents/` n'existe pas et les 20 stories portent toutes `Source: docs/prd.md`. Aucune source n'est inaccessible.
- Pour suivre les problèmes déjà signalés, la revue précédente `docs/reviews/stories.md` a aussi été lue.

## Couverture du périmètre
| Feature du PRD | Couverte par | OK ? |
|---|---|---|
| Compte : inscription / connexion par email, CGU | s02-signup-login | OK |
| Mot de passe oublié par email | s03-password-reset | OK |
| Profil : nom affiché | s02 (saisie), s04-edit-display-name (modification) | OK |
| Pages CGU et politique de confidentialité | s01-legal-pages | OK |
| Habits quotidiennes : créer, modifier, archiver | s05-manage-habits | OK |
| Valider, annuler le jour même, historique, pas de validation rétroactive | s06-check-habit (AC1 à AC6) | OK |
| Points et séries (jours manqués, jour local) | s07-points-streaks | OK |
| Groupe : créer, lien permanent, rejoindre, 1 groupe, 10 max | s08-create-join-group | OK |
| Groupe : quitter, retrait par l'admin, transfert d'admin, suppression du groupe vide | s09-leave-group | OK |
| Classement hebdo (taux, ex-aequo, points sans départage, lundi–dimanche local, à jour à l'ouverture) | s10-weekly-leaderboard | OK |
| Fil d'activité (à jour à l'ouverture) | s11-activity-feed | OK |
| Supprimer son compte et ses données | s12-delete-account (cas premium : s14 AC6, s16 AC4-AC5) | OK |
| Premium via la page hébergée, mensuel, prix unique, sans essai | s14-subscribe-premium | OK |
| Notifications du prestataire : paiement, échec, annulation | s14 (paiement, signature), s15-subscription-sync (échec, annulation, idempotence, ordre) | OK |
| Gérer son abonnement via l'espace client | s16-manage-subscription | OK |
| Limite de 3 habits en gratuit et downgrade (gel, séries, points, signal, réactivation, désordre) | s13-free-habit-limit, s17-downgrade-freeze (désordre : s15 AC4) | OK |
| Rappels push (heure optionnelle, fuseau, non validée, permission refusée) | s18-habit-reminders | OK |
| Temps réel du classement et du fil | s19-live-leaderboard (4), s20-live-feed (3) : la feature notée 5 est découpée | OK |

- [x] Chaque feature du tableau « In scope (core loop) » est livrée par au moins une story. Les 17 features citées au critère de succès 1 sont toutes couvertes.
- [x] Intents liés : sans objet, aucun n'est lié.

Le calcul du signal de l'hypothèse est sorti des stories et passe par `/ztp-chore`. C'est cohérent : il ne change aucun comportement du produit. Les dates dont il a besoin sont conservées : création et archivage (s05), arrivée et départ (s09), gel et dégel (s17).

## Hors périmètre
- [x] Aucune exclusion du PRD n'est modifiée, donc aucun intent n'est requis.
  - Le lien d'invitation reste sans régénération ni expiration (s08).
  - Le groupe n'est jamais supprimé par l'admin, seulement quand il est vide (s09 AC4).
  - Il n'y a ni résiliation ni facturation dans l'app (s16).
  - Il n'y a ni notification quand un ami valide, ni commentaire ou réaction (s11, s20).
  - Il n'y a ni vérification d'email ni connexion sociale (s02).
- [x] Aucune story ne dépasse le périmètre.
  - La règle « suppression d'un compte premium seulement après une résiliation programmée » (s14 AC6, s16 AC5) restreint une feature du périmètre sans réintroduire d'exclusion. Elle est notée comme décision produit.
  - Q4 (les 3 plus anciennes restent actives, sans choix de l'utilisateur) est une lecture admissible de « choix des habits gelées » dans le PRD, et elle est tranchée explicitement.

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout. Aucune n'est une couche technique : s19 installe la brique temps réel à l'intérieur d'une valeur utilisateur.
- [x] Chaque critère d'acceptation peut devenir un test. Les critères liés aux fuseaux sont concrets (s10 AC3 avec UTC-5, s06 « hors UTC »). Restent deux imprécisions de test, voir problèmes 4 et 6.
- [x] Les agentic notes sont présentes et utiles : minuit local, concurrence sur la limite de 10, signature, idempotence, ordre des événements, dates à conserver pour le signal.
- [x] La complexité est notée sur chaque story. Il ne reste aucun 5 non découpé. Chaque 4 (s09, s14, s15, s17, s18, s19) énonce son risque.

## La liste dans son ensemble
- [x] L'ordre des dépendances s'exécute de haut en bas, sans cycle. Toutes les dépendances déclarées pointent vers des stories antérieures (s12 vers s09/s10/s11, s14 vers s12/s13, s16 vers s12/s15, s17 vers s07/s15, s18 vers s06/s17, s19 vers s09/s10, s20 vers s11/s19). Les mentions vers l'avant (s02 vers s06/s18, s13 vers s14/s17, s12 vers s14/s16) sont informatives et ne supposent aucun travail encore à venir.
- [x] Les ids s01 à s20 sont bien formés (`s<number>-<slug>`), uniques et courts.
- [x] Pas de chevauchement. La suppression de compte est répartie en séquence entre s12, s14 et s16, et les notifications entre s14 et s15. s13 et s14 AC4 sont complémentaires : la limite, puis sa levée.

## Problèmes relevés
1. **minor — s14 / s16 (fenêtre transitoire), en partie traité.** Entre s14 et s16, un utilisateur premium voit sa suppression de compte refusée sans avoir encore accès à l'espace client pour résilier. Avant s15, une résiliation n'est même pas synchronisée. La note de s14 reconnaît désormais la séquence (« s16 assouplit la règle »), mais elle ne dit pas que ce blocage, gênant pour le RGPD, est accepté tant que le produit n'est pas ouvert au panel.
2. **minor — s15, toujours ouvert.** s16 AC5 permet de supprimer un compte dont l'abonnement court jusqu'à la fin de la période. Les notifications qui arrivent ensuite (annulation effective, éventuel échec) visent alors un compte effacé. Aucun critère ni aucune note ne dit qu'elles doivent être acceptées sans effet ni erreur.
3. **minor — s16 AC2, toujours ouvert.** Un ex-premium repassé en gratuit perd l'accès à l'espace client, donc à ses anciennes factures. Le PRD ne tranche pas ce cas. Il faut confirmer que c'est voulu.
4. **minor — s10 AC2, toujours ouvert.** On ne sait toujours pas quels points sont affichés : ceux de la semaine ou le total du profil (s07). Le test reste ambigu.
5. **minor — s02 / Q1, toujours ouvert.** Q1 n'est pas tranchée, et sa proposition est « fuseau mis à jour à la connexion ». Si elle est retenue, aucun critère de s02 ne couvre cette mise à jour : seul l'enregistrement à l'inscription est vérifié, via s06 AC1.
6. **minor — s10 AC1 / notes (nouveau).** « Une par habit active et par jour écoulé de la semaine » ne dit pas si le jour local en cours compte. S'il ne compte pas, une validation du jour (AC4) fait monter le numérateur sans le dénominateur, et le taux peut dépasser 100 %. Il faut préciser si le jour en cours est inclus.
7. **minor — s17 / s13 (nouveau).** On ne sait pas comment une habit gelée interagit avec la limite et l'archivage. Le PRD ne tranche aucune de ces trois questions, donc chaque story risque de les trancher seule :
   - une habit gelée compte-t-elle dans la limite de 3 (s13 AC2 ne parle que des archivées) ?
   - peut-elle être archivée ou renommée ?
   - si l'utilisateur archive une habit active, une habit gelée reprend-elle sa place ?

## Verdict
Aucun problème critical ni major. La couverture est complète, il n'y a aucune fuite hors périmètre et l'ordre est exécutable. Les cinq problèmes minor de la revue précédente restent ouverts (le n° 1 est en partie traité), et deux nouveaux s'y ajoutent (n° 6 et 7). Mieux vaut les trancher avant le plan des stories concernées : s10, s15, s16, s17 et s02 (Q1).

Max severity: minor
Stories ready: yes
