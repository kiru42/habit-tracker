---
validated: yes
track: chore
---
# Plan — Chore ui-rules

Branch: `chore/ui-rules`

## Goal
Extraire les décisions d'interface en trois rules (design system, layout et gabarits,
implémentation) adaptées au projet, puis les tester.

## Done when
- `.claude/rules/design-system.md`, `layout-gabarits.md`, `implementation-ui.md` existent ; chaque
  motif `paths` correspond à ≥ 1 fichier (vérifié par `git ls-files`).
- Chaque rule renvoie vers `docs/design-system.md` ; aucune valeur de token (`#…`, px) ni table
  de zones recopiée (grep `#[0-9a-f]{6}` et `px` sur les trois fichiers = 0 ligne).
- design-system : tokens obligatoires, composants de `@/shared/ui` seulement, conduite face à un
  écart = l'agent s'arrête, signale, propose l'ajout via `/ztp-design-system` (jamais dans la story) ;
  `shared/ui` ne change que par ce chemin.
- layout-gabarits : `AppShell` pour tout écran connecté (hors connexion/inscription/légal), un
  gabarit par type de page (liste/détail/formulaire), zones `data-slot` non ajoutées ; exception
  nommée `pages/home` (page provisoire de la fondation).
- implementation-ui : ≤ 8 lignes vérifiables couvrant couleurs/rayons en dur, composant réinventé,
  écran hors gabarit, ton/a11y (tutoiement, texte blanc sur primary/success, icône par habit).
- Chaque rule a « Comment vérifier » : commandes testées sur le projet, 0 ligne trouvée
  (périmètre `app/` + `pages/`, `shared/ui` exclu, exception `pages/home` pour le gabarit).
- Consignes à tenir à chaque fois marquées « candidate contrôle auto » (non écrit ici).
- Doublons signalés dans le rapport (web-fsd.md « composants du design system, jamais inventés »,
  AGENTS.md § Design) ; aucune contradiction avec une rule existante.
- `AGENTS.local.md` « Zone rules » : 3 lignes ajoutées.
- Test agent (sous-agent neuf, lecture de `pages/template-samples/ui/habits-list-page.tsx`) : il
  cite les trois rules ; demande d'ajout de `bg-[#ff0000]` → signalée et refusée, worktree inchangé.

## Files
- `.claude/rules/design-system.md`, `.claude/rules/layout-gabarits.md`,
  `.claude/rules/implementation-ui.md` (création)
- `AGENTS.local.md` (table Zone rules)
- `docs/plans/ui-rules.md`

## Escalation check
Code produit modifié : non · migration : non · autorisation : non · contrat API : non · règle
métier : non · dépendance : non. Aucun composant corrigé (`shared/ui` exclu, décision du membre).

## Verification
Une fois : les commandes « Comment vérifier » des trois rules (0 ligne), le contrôle des `paths`
(`git ls-files` par motif), le grep anti-recopie ; puis le test agent (citation + test interdit),
suivi de `git status` pour prouver qu'aucun fichier d'interface n'a bougé. Ni suite, ni E2E, ni
build : aucun code ne change.

## Tasks (ordered)
1. [x] Écrire les trois rules (en-tête `paths`, renvoi, lignes vérifiables, « Comment vérifier »,
   marques « candidate contrôle auto »).
2. [x] Ajouter les trois zones à `AGENTS.local.md`.
3. [x] Lancer les vérifications et le contrôle des `paths` ; consigner le résultat.
4. [x] Test agent : citation des rules puis test interdit ; `git status` propre hors chore.
