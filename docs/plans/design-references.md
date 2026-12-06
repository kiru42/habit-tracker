---
validated: yes
track: chore
---
# Plan — Chore design-references

Branch: `chore/design-references`

## Goal
Créer `docs/design/references.md` avec le premier jet de références validé par le membre
(Bonbon conservé, aucune nouvelle direction).

## Done when
- `docs/design/references.md` existe et liste exactement 5 apps réelles — Duolingo, Linear,
  Strava, Headspace, WhatsApp — chacune avec les colonnes App / Pourquoi / Gardé / Rejeté
  remplies, mot pour mot le contenu validé en conversation.
- Le fichier nomme la direction retenue (Bonbon) et pointe vers `docs/design-system.md`.
- `docs/design-system.md`, section Direction, pointe vers `docs/design/references.md` (une ligne).
- Aucun autre fichier modifié hors ce plan.

## Files
- `docs/design/references.md` (création)
- `docs/design-system.md` (ajout d'une ligne de renvoi, section Direction)
- `docs/plans/design-references.md` (ce plan)

## Escalation check
- Code produit qui change un comportement : non
- Migration de schéma : non
- Autorisation : non
- Contrat d'API : non
- Règle métier : non
- Dépendance runtime ajoutée ou mise à jour : non

## Verification
Relire le fichier rendu : 5 lignes de tableau, 4 colonnes non vides ; le lien vers
`docs/design-system.md` résout ; `git diff --stat main...` ne liste que les fichiers ci-dessus.
Pas de suite de tests ni d'E2E : aucun code ne change.

## Contenu validé (à écrire tel quel dans `docs/design/references.md`)

````markdown
# Références — habit-tracker

Cible : étudiants, téléphone, usage quotidien, petits groupes d'amis.
Direction retenue : Bonbon (voir docs/design-system.md). Rien n'est copié : ni logo, ni palette
exacte, ni nom, ni illustration.

| App | Pourquoi elle compte pour nos utilisateurs | Gardé | Rejeté |
|---|---|---|---|
| Duolingo | Ouverte chaque jour pour tenir une série | Une validation qui donne envie de recommencer : retour immédiat et en place. Ton complice et tutoiement. Gros boutons en relief qui s'enfoncent à l'appui. Série visible d'un coup d'œil | Mascotte et culpabilisation (« tu vas perdre ta série »). Monnaie virtuelle, boutique, ligues à promotion. Animations plein écran qui interrompent. Son vert vif et sa typographie |
| Linear | Sobriété de référence côté mise en page | Une seule action principale par écran. Hiérarchie typographique nette. Peu de bruit autour du contenu | Densité d'outil pro (raccourcis clavier, listes serrées). Palette froide et sombre par défaut. Petites cibles tactiles |
| Strava | Comparaison entre amis sur la semaine | Classement hebdomadaire d'un petit cercle. Fil d'activité des proches, sobre, une ligne par événement | Métriques détaillées et graphiques. Classements publics ou étendus. Mise en scène de la performance |
| Headspace | Bien-être quotidien, ton doux | Pastels chauds, formes arrondies, rayons généreux. Écrans aérés, rassurants. Encouragement sans pression | Illustrations de personnages. Contenus longs et audio. Palette et typographie propres à la marque |
| WhatsApp | Le groupe d'amis existe déjà là | Rejoindre un groupe par un lien. Petit groupe, membres connus. Barre d'onglets en bas, au pouce | Messagerie et conversation (hors périmètre). Vert de marque. Densité de liste |
````

Renvoi à ajouter dans `docs/design-system.md`, à la fin du paragraphe Direction (après la
phrase « … usage quotidien. ») : `Références détaillées (gardé / rejeté) : docs/design/references.md.`

## Tasks (ordered)
1. [x] Écrire `docs/design/references.md` avec le contenu validé.
2. [x] Ajouter le renvoi dans `docs/design-system.md`, section Direction.
3. [x] Vérifier (tableau, lien, diff limité aux fichiers listés) et écrire `docs/verif/design-references.md`.
