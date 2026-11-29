# Devis · habit-tracker

Prix au forfait, sans jours-homme affichés. Le développement est assisté par des agents IA, avec une revue humaine à chaque étape (plan validé, revue avant chaque livraison). Le forfait reflète le travail réel avec IA, plus une marge pour les risques du paiement, du push et du temps réel.

**Pour qui :** une association étudiante qui veut aider ses membres à tenir leurs habitudes (client fictif, exercice de formation).

**Le projet :** une web app mobile-first où des étudiants qui procrastinent suivent leurs habitudes en petits groupes d'amis (3 à 10), avec points, séries et classement hebdomadaire.

## Ce qui est livré

| Feature du PRD | Stories |
|---|---|
| Fondation (hors grille) : stack, base de données, CI, environnements, déploiement, design system | — |
| Compte : inscription / connexion par email, acceptation des CGU | s02-signup-login |
| Mot de passe oublié par email | s03-password-reset |
| Profil : nom affiché | s04-edit-display-name |
| Pages statiques CGU et politique de confidentialité | s01-legal-pages |
| Habits quotidiennes : créer, modifier, archiver | s05-manage-habits |
| Valider une habit du jour, annuler, historique | s06-check-habit |
| Points & séries | s07-points-streaks |
| Groupe : créer, inviter, rejoindre, quitter, retirer, transfert d'admin | s08-create-join-group, s09-leave-group |
| Classement hebdomadaire du groupe | s10-weekly-leaderboard |
| Fil d'activité du groupe | s11-activity-feed |
| Supprimer son compte et ses données | s12-delete-account |
| Abonnement premium (page de paiement hébergée) | s14-subscribe-premium |
| Notifications du prestataire de paiement : sync du statut | s15-subscription-sync |
| Gérer son abonnement (espace client du prestataire) | s16-manage-subscription |
| Limite de 3 habits en gratuit + gel au downgrade | s13-free-habit-limit, s17-downgrade-freeze |
| Rappels push | s18-habit-reminders |
| Temps réel : classement et fil en direct | s19-live-leaderboard, s20-live-feed |
| **Total** | **20 stories + fondation** |

**Montant :** 15 000 € HT, au forfait.

**Délai :** 8 semaines à partir de la validation du devis. Ce délai compte environ 4 jours de développement par semaine, plus une marge pour les validations du client et les essais avec les prestataires (paiement, notifications).

## Ce qui est exclu

- Notifications push autres que les rappels d'habits
- Sync Apple Health, Google Fit, Strava
- Notification quand un ami valide une habit
- Système d'amis (ajout d'ami) — le groupe suffit
- Rôles au-delà de admin créateur / membre
- Appartenance à plusieurs groupes
- Régénération, révocation ou expiration du lien d'invitation
- Suppression d'un groupe par son admin
- Habits non quotidiennes (hebdo, X fois par semaine)
- Validation rétroactive, modification de l'historique passé
- Badges, niveaux, boutique, avatars
- Chat, commentaires, réactions
- App mobile native, mode hors ligne
- Connexion sociale (Google, Apple), mot de passe oublié par SMS
- Vérification de l'email, changement d'email ou de mot de passe
- Premium au-delà des habits illimitées, abonnement annuel, essai gratuit
- Résiliation ou facturation dans l'app (tout passe par l'espace client du prestataire de paiement)
- TVA automatique, remboursements dans l'app (manuels, côté prestataire de paiement)
- Export des données personnelles (portabilité)
- Multilingue (français uniquement)
- Back-office, modération, écran de statistiques

## Le résultat attendu

1. Les 17 features du périmètre sont déployées en production, smoke test vert.
2. Un premier panel réel : ≥ 3 groupes d'étudiants actifs sur 4 semaines. Un groupe est actif
   s'il compte ≥ 3 membres ayant chacun au moins une validation chaque semaine des 4 semaines.
3. Signal de l'hypothèse (défini plus haut) : médiane des taux de régularité par utilisateur
   ≥ 60 % sur ces 4 semaines. Sous 60 % → hypothèse
   réfutée, on revoit la gamification.

## Les risques

| Story | Risque (notes de la story) |
|---|---|
| s09-leave-group | Autorisation admin/membre et transitions d'état concurrentes (admin qui part pendant qu'un membre est retiré). |
| s14-subscribe-premium | Intégration de paiement externe. |
| s15-subscription-sync | Idempotence et ordre des événements. |
| s17-downgrade-freeze | Plusieurs états (active, archivée, gelée), effet sur séries, classement (s10) et signal de l'hypothèse. |
| s18-habit-reminders | Notifications du navigateur sur téléphone (support variable selon OS et navigateur), planification, fuseaux. |
| s19-live-leaderboard | Première brique temps réel du produit (cette story l'installe). |
