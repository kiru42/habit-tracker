# Revue des stories — habit-tracker

> Relecture à contexte neuf de `docs/stories.md` (22 stories), comparé à `docs/prd.md` et à l'intent accepté qui y est lié. Chaque problème est classé critical, major ou minor.

Sources relues :
- `docs/prd.md` à HEAD `fcf068b`, inchangé depuis `c7afd05` (révision citée par les stories ; `git log c7afd05..HEAD -- docs/prd.md` vide). 17 features, 21 exclusions.
- `docs/intents/i001-landing-waitlist.md` : source `repo`, `validated: yes`, validé le 2026-12-06T22:26:43Z, commité en `e7739fc`, section Stories liée en `cf6b80c`. Aucun intent tracker, aucune source inaccessible.
- `docs/stories.md` à HEAD `fcf068b` : s01 à s20 depuis le PRD, s21 et s22 depuis i001.
- Contexte : la revue précédente. Ses 8 constats sont corrigés à `fcf068b` (s21 AC2 passé en s22 AC1 ; note email de s03 alignée ; s22 AC3 sur un état observable et finalité affichée en AC1 ; voie de suppression des adresses nommée ; reprise de série au dégel en s17 AC4 ; s20 AC4-AC5 ; borne de 7 jours en s11 ; invariance du PRD prouvée).

## Couverture du périmètre
| Feature du PRD / résultat attendu de l'intent | Couverte par | OK ? |
|---|---|---|
| Compte : inscription / connexion par email, CGU | s02-signup-login | ✅ |
| Mot de passe oublié par email | s03-password-reset | ✅ |
| Profil : nom affiché | s02 (saisie), s04-edit-display-name | ✅ |
| Pages CGU et confidentialité | s01-legal-pages | ✅ |
| Habits quotidiennes : créer, modifier, archiver | s05-manage-habits | ✅ |
| Valider, annuler le jour même, historique, pas de rétroactif | s06-check-habit | ✅ |
| Points et séries | s07-points-streaks | ✅ |
| Groupe : créer, lien permanent, rejoindre, un seul groupe, 10 max | s08-create-join-group | ✅ |
| Groupe : quitter, retrait, transfert d'admin, groupe vide supprimé | s09-leave-group | ✅ |
| Classement hebdomadaire (base) | s10-weekly-leaderboard | ✅ |
| Fil d'activité (base) | s11-activity-feed | ✅ |
| Supprimer son compte et ses données | s12-delete-account (+ s14 AC6, s16 AC4-AC5) | ✅ |
| Abonnement premium, page hébergée | s14-subscribe-premium | ✅ |
| Notifications du prestataire (paiement, échec, annulation) | s14 (paiement, signature), s15-subscription-sync | ✅ |
| Gérer son abonnement, espace client | s16-manage-subscription | ✅ |
| Limite de 3 habits et downgrade | s13-free-habit-limit, s17-downgrade-freeze | ✅ |
| Rappels push | s18-habit-reminders | ✅ |
| Temps réel du classement et du fil (5, découpée) | s19-live-leaderboard (4), s20-live-feed (3) | ✅ |
| i001 : landing publique sur `/` | s21-landing-page | ✅ |
| i001 : 30 inscrits confirmés au lancement (email seul, consentement, finalité, double opt-in, comptage hors de l'app) | s22-waitlist-signup | ✅ |
| i001, RGPD : suppression des adresses après le lancement | voie nommée dans le préambule (`/ztp-chore` ou ticket, question (b) reportée) | ✅ |

- [x] Chaque feature du tableau « In scope (core loop) » est livrée par au moins une story.
- [x] L'intent lié est accepté et son résultat attendu est couvert. Aucune source tracker.

## Hors périmètre
- [x] L'exclusion « Vérification de l'email » n'est levée que par la décision approuvée de i001 (double opt-in pour la liste d'attente seulement) ; s22 s'y limite, s02 laisse les comptes sans vérification.
- [x] Aucune story ne dépasse le périmètre : ni back-office ni écran de statistiques (s22), pas de résiliation dans l'app (s14 AC6, s16), lien d'invitation ni régénéré ni expiré (s08), aucune autre notification push (s18), email d'annonce du lancement hors de s22.

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout, aucune couche technique (port email dans s22, brique temps réel dans s19).
- [x] Chaque critère peut devenir un test ; s22 AC6 reste ambigu sur un point (constat 1).
- [x] Agentic notes présentes et utiles.
- [~] Complexité partout, aucun 5, chaque 4 énonce son risque (s09, s14, s15, s17, s18, s19, s22). Le 2 de s03 ne reflète pas sa branche conditionnelle (constat 3).

## La liste dans son ensemble
- [x] Ordre exécutable de haut en bas, sans cycle ni référence vers une story plus tardive. Dépendance manquante s07 → s04 sans casser cet ordre (constat 2).
- [x] Ids s01 à s22 bien formés, uniques, courts.
- [x] Aucun chevauchement : le port email entre s03 et s22 est réglé par une règle conditionnelle explicite.

## Constats
1. **minor — s22 AC6.** « Même réponse qu'une nouvelle inscription, pas de doublon » ne dit pas si un nouvel email de confirmation part quand l'adresse est encore « en attente ». Sans renvoi, un inscrit qui a perdu le premier email reste bloqué et le message est faux ; avec renvoi, le critère doit le dire. Correction : préciser selon l'état (en attente : renvoi ou non ; confirmée : aucun envoi).
2. **minor — s07, dépendances.** s07 AC1 et AC4 affichent points et séries « sur le profil », écran apparu en s04 ; s07 ne déclare que s06. En planification parallèle, s07 pourrait passer avant s04. Correction : ajouter s04 aux dépendances de s07, ou noter que s07 crée l'écran de profil s'il n'existe pas.
3. **minor — s03, complexité.** Notée 2, mais sa note prévoit qu'elle pose le port email et l'ADR si elle est livrée avant s22 (le risque qui note s22 à 4). L'ordre du fichier place s03 avant s22, alors que l'intent (question (a)) prévoit l'ADR « avant s03 ». Correction : s03 dépend de s22, ou sa note donne le risque de la branche où elle pose le port.

Observation, hors liste : le prérequis de cadrage de s21 (layout public et blocs de landing par `/ztp-design-system`) n'existe pas encore dans `docs/design-system.md`. `/ztp-design-system` doit passer avant `/ztp-research s21-landing-page`.

## Verdict
Couverture complète (17 features du PRD et i001), aucune fuite hors périmètre, aucun 5, ids valides, ordre exécutable. Constats précédents tous corrigés. Trois minors, corrigeables en markdown sans bloquer.

Max severity: minor
Stories ready: yes
