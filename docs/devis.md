# Devis · habit-tracker

[À COMPLÉTER PAR XXX : comment répercuter au client le chiffrage d'un projet fait avec des agents (unité affichée, prix, mention de l'IA ou non).]

**Pour qui :** [À COMPLÉTER : le client, en une phrase — non indiqué dans le PRD]

**Le projet :** une web app mobile-first où des étudiants qui procrastinent suivent leurs habitudes en petits groupes d'amis (3 à 10), avec points, séries et classement hebdomadaire.

## Ce qui est livré

| Feature du PRD | Stories | Estimation (j-h sans IA · avec IA) |
|---|---|---|
| Fondation (hors grille) : stack, base de données, CI, environnements, déploiement, design system | — | 5 · 2 |
| Compte : inscription / connexion par email, acceptation des CGU | s02-signup-login | 1 · 0,5 |
| Mot de passe oublié par email | s03-password-reset | 1 · 0,5 |
| Profil : nom affiché | s04-edit-display-name | 0,5 · 0,25 |
| Pages statiques CGU et politique de confidentialité | s01-legal-pages | 0,5 · 0,25 |
| Habits quotidiennes : créer, modifier, archiver | s05-manage-habits | 1 · 0,5 |
| Valider une habit du jour, annuler, historique | s06-check-habit | 1 · 0,5 |
| Points & séries | s07-points-streaks | 2 · 0,75 |
| Groupe : créer, inviter, rejoindre, quitter, retirer, transfert d'admin | s08-create-join-group, s09-leave-group | 6 · 2,25 |
| Classement hebdomadaire du groupe | s10-weekly-leaderboard | 2 · 0,75 |
| Fil d'activité du groupe | s11-activity-feed | 1 · 0,5 |
| Supprimer son compte et ses données | s12-delete-account | 1 · 0,5 |
| Abonnement premium (page de paiement hébergée) | s14-subscribe-premium | 4 · 1,5 |
| Notifications du prestataire de paiement : sync du statut | s15-subscription-sync | 4 · 1,5 |
| Gérer son abonnement (espace client du prestataire) | s16-manage-subscription | 2 · 0,75 |
| Limite de 3 habits en gratuit + gel au downgrade | s13-free-habit-limit, s17-downgrade-freeze | 5 · 2 |
| Rappels push | s18-habit-reminders | 4 · 1,5 |
| Temps réel : classement et fil en direct | s19-live-leaderboard, s20-live-feed | 6 · 2,25 |
| **Total** | **20 stories + fondation** | **47 · 18,75** |

**Montant :** [À COMPLÉTER PAR XXX : règle de conversion] **Délai :** [À COMPLÉTER PAR XXX : règle de conversion]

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
