# Revue des stories — habit-tracker

> Revue à contexte neuf de `docs/stories.md` par rapport à `docs/prd.md`, sans intent lié. Chaque problème est classé : critical / major / minor.

Sources relues :
- `docs/prd.md` au commit `c7afd05`, inchangé depuis. C'est aussi le commit cité en tête de `docs/stories.md`.
- `docs/stories.md` tel qu'il est sur le disque, avec ses modifications non commitées (HEAD `336c67a`).
- Aucun intent : `docs/intents/` n'existe pas et les 20 stories portent toutes `Source: docs/prd.md`. Aucune source n'est inaccessible.

## Couverture du périmètre
| Feature du PRD | Couverte par | OK ? |
|---|---|---|
| Compte : inscription / connexion par email, CGU | s02-signup-login | ✅ |
| Mot de passe oublié par email | s03-password-reset | ✅ |
| Profil : nom affiché | s02 (saisie), s04-edit-display-name (modification) | ✅ |
| Pages CGU et politique de confidentialité | s01-legal-pages | ✅ |
| Habits quotidiennes : créer, modifier, archiver | s05-manage-habits | ✅ |
| Valider, annuler le jour même, historique, pas de rétroactif | s06-check-habit | ✅ |
| Points et séries (jour local) | s07-points-streaks | ✅ |
| Groupe : créer, lien permanent, rejoindre, 1 groupe, 10 max | s08-create-join-group | ✅ |
| Groupe : quitter, retrait par l'admin, transfert d'admin, suppression du groupe vide | s09-leave-group | ✅ |
| Classement hebdomadaire (taux, ex-aequo, lundi–dimanche local) | s10-weekly-leaderboard | ✅ |
| Fil d'activité (à jour à l'ouverture) | s11-activity-feed | ✅ |
| Supprimer son compte et ses données | s12-delete-account (+ s14 AC6, s16 AC4-5 pour le cas premium) | ✅ |
| Abonnement premium via la page hébergée, mensuel, sans essai | s14-subscribe-premium | ✅ |
| Notifications du prestataire : paiement, échec, annulation | s14 (paiement, signature), s15-subscription-sync (échec, annulation, idempotence, ordre) | ✅ |
| Gérer son abonnement via l'espace client | s16-manage-subscription | ✅ |
| Limite de 3 habits en gratuit et downgrade (gel, séries, points, signal, réactivation, désordre) | s13-free-habit-limit, s17-downgrade-freeze (désordre : s15 AC4) | ✅ |
| Rappels push (heure optionnelle, fuseau, non validée, permission refusée) | s18-habit-reminders | ✅ |
| Temps réel du classement et du fil | s19-live-leaderboard, s20-live-feed (feature notée 5, découpée en 4 + 3) | ✅ |

- [x] Chaque feature du tableau « In scope (core loop) » est livrée par au moins une story.
- [x] Intents liés : sans objet, aucun n'est lié.

Le calcul du signal de l'hypothèse est sorti des stories et passe par `/ztp-chore`. C'est cohérent : ce n'est pas une feature du périmètre et il ne change aucun comportement. Les dates dont il a besoin sont bien conservées : création et archivage (s05), arrivée et départ (s09), gel et dégel (s17).

## Hors périmètre
- [x] Aucune exclusion du PRD n'est modifiée, donc aucun intent n'est requis. Le lien d'invitation reste sans régénération ni expiration. Le groupe n'est supprimé qu'une fois vide, jamais par l'admin. Il n'y a ni résiliation ni facturation dans l'app, ni notification quand un ami valide, ni commentaire.
- [x] Aucune story ne dépasse le périmètre. La règle « suppression d'un compte premium seulement après une résiliation programmée » (s14 AC6, s16 AC5) restreint une feature du périmètre sans réintroduire d'exclusion. La suppression reste possible, donc l'exigence RGPD tient. Elle est notée comme décision produit.

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout, sans couche technique déguisée. s19 installe la brique temps réel à l'intérieur d'une valeur utilisateur.
- [x] Chaque critère d'acceptation peut devenir un test. s07 AC1, s10 AC1, s15 AC1 et s17 AC1 dépendent de Q2, Q3, Q5 et Q4, qui doivent être tranchées avant le plan de la story concernée. Ce verrou est explicite.
- [x] Les agentic notes sont présentes et utiles : pièges de fuseau, concurrence sur la limite de 10, signature, idempotence.
- [x] Complexité notée sur chaque story. Il ne reste aucun 5 non découpé. Chaque 4 (s09, s14, s15, s17, s18, s19) énonce son risque.

## La liste dans son ensemble
- [x] L'ordre des dépendances s'exécute de haut en bas, sans cycle ni référence vers l'avant. Les mentions vers l'avant (s02 vers s06, s04 vers s10/s11, s13 vers s14/s17) sont informatives : elles ne supposent aucun travail encore à venir.
- [x] Les ids s01 à s20 sont bien formés, uniques et stables.
- [x] Pas de chevauchement. La suppression de compte est répartie en séquence entre s12, s14 et s16. Les notifications sont réparties entre s14 (succès, signature) et s15 (échec, annulation, idempotence, ordre). Les deux découpages sont cohérents.

## Problèmes relevés
1. **minor — s14 / s16 (état intermédiaire en production).** Après s14 et avant s16, un utilisateur premium voit sa suppression de compte refusée, alors qu'il n'a encore aucun accès à l'espace client pour résilier. Avant s15, une résiliation n'est même pas synchronisée. Cet état est transitoire avant l'ouverture au panel. S'il est accepté, il vaut mieux le dire dans les notes de s14.
2. **minor — s15 / s16.** s16 AC5 crée un cas nouveau : un compte supprimé dont l'abonnement court encore jusqu'à la fin de la période. Les notifications qui arrivent ensuite (annulation effective, éventuel échec) visent un compte qui n'existe plus. Aucun critère ni aucune note ne dit qu'elles doivent être acceptées sans effet ni erreur. Un ajout dans les notes de s15 suffirait.
3. **minor — s16 AC2.** Un ex-premium repassé en gratuit perd l'accès à l'espace client, donc à ses anciennes factures. Le PRD cite les factures sans préciser ce cas. Il faut confirmer que c'est voulu.
4. **minor — s10 AC2.** On ne sait pas quels points sont affichés : ceux de la semaine ou le total. Le PRD parle du classement hebdomadaire, ce qui suggère les points de la semaine. À préciser pour que le test soit sans ambiguïté.
5. **minor — s02.** Si Q1 retient « fuseau mis à jour à la connexion », s02 n'a aucun critère qui le couvre. Seul l'enregistrement à l'inscription est vérifié, et indirectement, par s06 AC1. Si cette option est choisie, il faudra ajouter un critère à s02 en tranchant Q1.

## Verdict
Max severity: minor
Stories ready: yes
