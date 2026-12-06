# Revue des stories — habit-tracker

> Relecture à contexte neuf de `docs/stories.md` (22 stories), comparé à `docs/prd.md` et à l'intent accepté qui y est lié. Chaque problème est classé critical, major ou minor.

Sources relues :
- `docs/prd.md` sur `main` à HEAD `cf6b80c`. `docs/stories.md` cite le PRD au commit `c7afd05`. L'invariance du PRD depuis `c7afd05` n'a pas été prouvée sans shell ; le contenu actuel (17 features, 21 exclusions) est cohérent avec s01 à s20.
- `docs/intents/i001-landing-waitlist.md` : source `repo`, `validated: yes`, `validated-by: Kiruban Premkumar`, `validated-at: 2026-12-06T22:26:43Z`, commité en `e7739fc`, section Stories liée en `cf6b80c`. Aucun intent tracker. Aucune source inaccessible.
- `docs/stories.md` à HEAD `cf6b80c` : s01 à s20 ont pour source `docs/prd.md`, s21 et s22 ont pour source `docs/intents/i001-landing-waitlist.md`.
- Contexte : revue précédente `docs/reviews/stories.md`, `docs/architecture.md` (email : « fournisseur non choisi, derrière un port », rattaché à s03).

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
| Notifications du prestataire | s14 (paiement, signature), s15-subscription-sync | ✅ |
| Gérer son abonnement, espace client | s16-manage-subscription | ✅ |
| Limite de 3 habits et downgrade | s13-free-habit-limit, s17-downgrade-freeze | ✅ |
| Rappels push | s18-habit-reminders | ✅ |
| Temps réel du classement et du fil (5, découpée) | s19-live-leaderboard (4), s20-live-feed (3) | ✅ |
| i001 : landing publique sur `/` qui recrute, depuis un lien partagé | s21-landing-page | ✅ |
| i001 : 30 inscrits confirmés au lancement (email seul, consentement, double opt-in, compte lu hors de l'app) | s22-waitlist-signup | ✅ |
| i001, contrainte RGPD : « les adresses sont supprimées après le lancement » | aucune story ni voie nommée (question ouverte (b)) | ⚠️ constat 4 |

- [x] Chaque feature du tableau « In scope (core loop) » est livrée par au moins une story.
- [x] L'intent lié est accepté et son résultat attendu est couvert. Aucune source tracker.

## Hors périmètre
- [x] L'exclusion « Vérification de l'email » a un changement explicite et approuvé (Scope decisions de i001 : double opt-in pour la liste d'attente seulement, maintenu exclu pour les comptes). s22 s'y tient, s02 n'y touche pas.
- [x] L'exclusion « Back-office, écran de statistiques » est respectée : s22, aucun écran, compte lu en SQL ou via `/ztp-ops`.
- [x] Aucune story ne dépasse le périmètre. Landing et liste d'attente sont des stories à part ; email d'annonce et suppression des adresses explicitement hors de s22.

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout ; aucune couche technique (port email dans s22, brique temps réel dans s19).
- [ ] Chaque critère peut devenir un test. Exceptions : s21 AC2 (constat 1), s22 AC3 seconde moitié (constat 3).
- [x] Agentic notes présentes et utiles.
- [x] Complexité notée partout, aucun 5. Chaque 4 énonce son risque : s09, s14, s15, s17, s18, s19, s22.

## La liste dans son ensemble
- [ ] Ordre des dépendances : aucun cycle, mais s21 AC2 suppose le formulaire de s22, qui dépend de s21 (constat 1). Le prérequis de cadrage de s21 (layout public et blocs de landing par `/ztp-design-system`) est déclaré ; `docs/design-system.md` n'en contient encore aucun.
- [x] Ids s01 à s22 bien formés, uniques, courts.
- [ ] Chevauchement : prestataire et port email revendiqués de façon contradictoire par s03 et s22 (constat 2).

## Constats
1. **major — s21-landing-page AC2 / dépendances.** AC2 dépend du formulaire livré par s22, qui dépend de s21. Livrée seule, s21 ne peut pas satisfaire AC2 : le test passerait sur une ancre vide (test qui ment). La note renvoie au plan (ordre s21 → s22, qui ne résout rien, ou « fusion des deux livraisons », contraire à une story = une branche = une PR) ; l'ordre relève de cette revue, pas de `/ztp-plan`. Risque : landing en production avec un appel à l'action qui ne mène nulle part. Correction attendue : déplacer AC2 dans s22 et retirer « à trancher au plan ».
2. **minor — s03 / s22, notes.** s03 : « prestataire à choisir à l'architecture » ; `docs/architecture.md` rattache l'email à s03 ; s22 : « première story qui envoie un email… ADR dans cette story… réutilisé par s03 » ; l'intent dit « avant s03 », mais s03 ne dépend pas de s22. Risque : double port ou double ADR, ou risque de s22 faux. Correction : aligner la note de s03 (réutilise le port et l'ADR de s22 si s22 est livrée avant, sinon l'inverse).
3. **minor — s22 AC3.** « seules les inscriptions confirmées sont comptées » n'a aucune surface produit. La finalité affichée à côté du consentement (contrainte RGPD de l'intent) n'est que dans les notes. Correction : reformuler AC3 sur l'état observable (en attente / confirmée) et ajouter un critère sur la finalité affichée.
4. **minor — couverture i001, RGPD.** La suppression des adresses après le lancement n'a ni story ni voie nommée. Correction : la nommer en tête de `docs/stories.md`, comme le calcul du signal (`/ztp-chore` ou ticket après le lancement).
5. **minor — s17 AC3 (reporté, non traité).** Série au dégel non définie (jours gelés manqués ? valeur reprise ?) ; contradiction possible avec s07 AC3.
6. **minor — s20 (reporté, non traité).** Pas de critère pour un membre parti qui cesse de recevoir le fil (équivalent s19 AC3), ni de rattrapage après coupure (équivalent s19 AC4).
7. **minor — s11 AC1 / notes (reporté, non traité).** Borne du fil et sens de « récentes » non fixés.
8. **minor — sources.** Stories citant le PRD à `c7afd05`, revue à `cf6b80c` ; absence de changement non prouvée sans shell.

## Verdict
Couverture complète du PRD (17 features) et de l'intent i001 ; aucune fuite hors périmètre ; aucun 5 ; ids valides. Un constat major bloque : s21 AC2 référence vers l'avant s22, et la note propose une fusion de livraisons contraire à une story = une PR. Correction en markdown : déplacer AC2 dans s22.

Max severity: major
Stories ready: no
