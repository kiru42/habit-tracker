# ADR 012 — Direction visuelle : « Bonbon »

- Status: accepted
- Date: 2026-12-06
- Scope: framing

## Context
L'app vise des étudiants, sur téléphone, en usage quotidien (PRD). Elle doit donner envie de
revenir valider ses habits chaque jour, sans culpabiliser. Le design system ne pouvait pas être
posé sans une direction visuelle : trois propositions ont été faites avec le skill
`frontend-design` (vitrines dans `docs/design/directions/`), et le porteur en a choisi une.

## Decision
Direction B « Bonbon » : pastels pêche et menthe, gros boutons en relief qui s'enfoncent à
l'appui, typographie ronde, ambiance « chaleureux et doux ». Références : Duolingo (une
validation qui donne envie de recommencer, ton complice) et Linear (sobriété de la mise en
page). Les habits s'affichent en liste.

Le détail (tokens, composants, règles) vit dans `docs/design-system.md` ; les références
gardées et rejetées dans `docs/design/references.md` ; les trois vitrines dans
`docs/design/directions/` (`a.html`, `b.html`, `c.html`).

## Considered options
- A « Carnet » (papier crème, terre cuite, serif chaleureuse) — rejeté parce que trop sobre
  pour la cible : l'encouragement ne passe que par le ton, une validation ne donne pas assez
  envie de recommencer à des étudiants sur téléphone.
- C « Jardin » (vert sauge et sable, formes organiques, habits en tuiles) — rejeté parce que
  grille au lieu de liste : la grille de tuiles se lit moins vite qu'une liste au pouce et
  supporte mal les noms d'habit longs.

## Consequences
- Les écrans s'appuient sur les tokens et composants de `docs/design-system.md` ; un besoin
  qu'il ne couvre pas passe par `/ztp-design-system`, jamais par un composant improvisé.
- Les habits restent en liste : une présentation en grille rouvre cette décision.
- Changer de direction se fait par un nouvel ADR qui remplace celui-ci.
