# Lots — habit-tracker

Source : `docs/prd.md`, `docs/stories.md`.

## Lot 1 — initial

Stories : s01-legal-pages, s02-signup-login, s03-password-reset, s04-edit-display-name,
s05-manage-habits, s06-check-habit, s07-points-streaks, s08-create-join-group,
s09-leave-group, s10-weekly-leaderboard, s11-activity-feed, s12-delete-account.

Dépendances : toutes internes au lot (s12 ← s09, s10, s11 ; s10 ← s07, s08 ; s11 ← s06, s08 ;
s09 ← s08 ; s07 ← s06 ← s05 ← s02 ← s01 ; s03, s04, s08 ← s02).

### Pourquoi

Ce lot sert à tester l'hypothèse du PRD : les points, les séries et le classement de groupe (s07, s08, s10) doivent porter la régularité médiane à au moins 60 %. Le lot met ces trois mécaniques entre les mains du panel, avec la boucle complète autour, pour qu'on puisse mesurer cette régularité en conditions réelles.
Il traite aussi les principaux risques identifiés : la perte de compte (s03), l'impossibilité pour un membre de quitter un groupe (s09) et la conformité RGPD (s12). Sans eux, on ne pourrait pas ouvrir le lot à de vrais utilisateurs.

### Sortie du lot

En production, un étudiant peut :
- s'inscrire et se connecter, récupérer son mot de passe et modifier son nom affiché ;
- créer, modifier et archiver ses habits, les valider chaque jour et voir son historique ;
- gagner des points et voir ses séries ;
- créer un groupe, inviter par lien, le rejoindre, le quitter ou en retirer un membre (avec transfert d'admin) ;
- voir le classement hebdomadaire et le fil d'activité du groupe ;
- supprimer son compte et toutes ses données.

## Lot 2 — backlog

Stories : s13-free-habit-limit, s14-subscribe-premium, s15-subscription-sync,
s16-manage-subscription, s17-downgrade-freeze, s18-habit-reminders, s19-live-leaderboard,
s20-live-feed.

Complexité 4 ou plus pour le jalon 06 : s14, s15, s17, s18, s19 (5).
