---
validated: yes
track: chore
---
# Plan — Chore rules-dependances-regles-metier

Branch: `chore/rules-dependances-regles-metier`

## Goal
Poser deux rules transverses dans `.claude/rules/` : « dépendance justifiée en ADR » et « chaque règle métier a son test » (critère 3 du livrable du jalon 04).

## Done when
- `.claude/rules/dependances.md`, avec `paths` `**/package.json` et `**/pnpm-workspace.yaml`. Elle dit :
  - toute dépendance **ajoutée**, ou montée d'une version majeure, dans un `package.json`, qu'elle
    soit d'exécution ou de dev, a un ADR dans `docs/decisions/` (format `templates/adr.md`) qui la
    nomme. L'ADR donne les options écartées, avec leur raison, dont « ne rien ajouter / l'écrire
    soi-même » ;
  - l'ADR est commité dans la même branche que la dépendance ; ajouter une dépendance fait passer
    la story en track `full` (AGENTS.md) ;
  - la dépendance va dans le paquet qui l'utilise (`pnpm --filter <paquet> add`), jamais à la racine,
    sauf l'outillage transverse ;
  - les dépendances présentes au 2026-12-07 relèvent des ADR de cadrage 001 à 012, au niveau de la
    pile ; la rule vaut pour la suite ;
  - une section « Comment vérifier » donne une commande qui ne sort **rien** quand c'est conforme :
    les noms de paquets ajoutés dans `git diff main...HEAD -- '**/package.json'` et absents de
    `docs/decisions/`. Lancée sur cette branche, elle ne sort rien (exit 0).
- `.claude/rules/regles-metier.md`, avec `paths` `**/apps/api/src/modules/**` et `**/apps/web/src/features/**`. Elle dit :
  - une règle métier (invariant, limite, refus, calcul — tout ce qu'un critère d'acceptation
    impose) a **un** test, à **un** seul niveau, nommé `AC<n> — …` ;
  - avant le code, la règle est inscrite dans `.claude/rules/tests/strategie.md` : soit dans
    « Règles à protéger » (couche, risque, niveau, fichier), soit dans « Règles sans test » avec
    sa raison ;
  - le test doit tomber au rouge quand la règle est neutralisée ; sinon il ne compte pas
    (contrôle par neutralisation) ;
  - une règle ajoutée sans test et sans ligne dans « Règles sans test » bloque la revue ;
  - elle renvoie vers `strategie.md` et `testing-doctrine` sans en recopier les tables ;
  - une section « Comment vérifier » donne une commande qui liste chaque fichier « (à écrire) »
    de `strategie.md` qui existe pourtant, ou chaque fichier « (existant) » qui manque. Sur cette
    branche, elle ne sort rien.
- Les deux rules figurent dans la table « Zone rules » de `AGENTS.local.md` et dans
  `RULES-INDEX.md`, avec les mêmes `paths`.

## Files
- `.claude/rules/dependances.md` (nouveau)
- `.claude/rules/regles-metier.md` (nouveau)
- `AGENTS.local.md` (deux lignes dans « Zone rules »)
- `RULES-INDEX.md` (deux lignes)
- `docs/plans/rules-dependances-regles-metier.md` (ce plan)

## Escalation check
- Code produit qui change de comportement : non
- Migration de schéma : non
- Autorisation : non
- Contrat d'API : non
- Règle métier : non (c'est une rule sur la manière de tester, pas une règle du produit)
- Dépendance d'exécution ajoutée ou mise à jour : non

## Verification
- Lancer une fois les deux commandes « Comment vérifier » sur la branche : sortie vide, exit 0.
- Mettre chaque commande à l'épreuve une fois, dans un dossier jetable du scratchpad (le worktree
  n'est jamais touché) :
  - ajouter un paquet fictif dans un `package.json` → la commande de dépendance l'affiche ;
  - passer une ligne « (à écrire) » sur un fichier existant → la commande de règle métier l'affiche.
- Relire la frontmatter `paths` des deux rules, et vérifier que les mêmes `paths` figurent dans
  `AGENTS.local.md` et dans `RULES-INDEX.md` (grep).
- Aucun test, typecheck ni build : aucun code ne change.

## Tasks (ordered)
1. [x] Écrire `.claude/rules/dependances.md`, avec sa commande de vérification.
2. [x] Écrire `.claude/rules/regles-metier.md`, avec sa commande de vérification.
3. [x] Ajouter les deux lignes dans « Zone rules » d'`AGENTS.local.md` et dans `RULES-INDEX.md`.
4. [x] Lancer la vérification, la noter dans `docs/verif/rules-dependances-regles-metier.md`,
       puis faire un seul commit `docs: rules dépendance justifiée en ADR et règle métier testée`.
