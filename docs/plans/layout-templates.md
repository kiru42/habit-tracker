---
validated: yes
track: chore
---
# Plan — Chore layout-templates

Branch: `chore/layout-templates`

## Goal
Définir le layout et les gabarits de page du lot 1 à partir de `docs/design/app.html` :
onglets en bas + avatar qui ouvre un drawer (menu utilisateur) ; gabarits Liste, Détail,
Formulaire ; pages d'exemple seulement.

## Done when
- `AppShell` = route-layout sans chemin : barre d'onglets en bas (Aujourd'hui, Habits, Groupe),
  barre du haut avec bouton avatar (`aria-label="Menu utilisateur"`) qui ouvre un drawer latéral
  (`shared/ui/sheet.tsx`, Base UI Dialog déjà installé) : nom affiché, Profil, CGU,
  Confidentialité, Déconnexion (liens d'exemple). Un lien du drawer ferme le drawer.
- Le shell n'est pas remonté en changeant d'onglet (même nœud DOM avant/après navigation,
  vérifié à l'écran).
- Zones fixes, chacune avec un `data-slot` : `page-back` (Détail, Formulaire), `page-header`
  (titre + action), `page-body` (contenu), état vide (`PageList` `empty`, Liste). Ni fil
  d'Ariane, ni recherche, ni pagination.
- 6 pages d'exemple, 2 par gabarit, données d'exemple statiques, sous `/gabarits/*`, déclarées
  dans `app/router.tsx` **seulement en développement** (`import.meta.env.DEV`) : rien ne change
  en production. Liste : habits, groupes (une page en état vide via `?etat=vide`). Détail :
  une habit, un groupe. Formulaire : nouvelle habit, nom affiché.
- Les deux pages d'un même gabarit ont la même suite de `data-slot` de premier niveau (vérifié).
- 0 valeur arbitraire de couleur/police/espacement/taille (`-[…px]`, `-[#…]`, `text-[`) dans
  `app-shell.tsx`, `page.tsx`, `sheet.tsx` et la slice d'exemple : les valeurs existantes
  (`max-w-[480px]`, `text-[12px]`, `size-[26px]`, `h-[74px]`, `pb-[max(20px,…)]`) deviennent
  des tokens de `index.css` (`--container-app`, `--text-caption`…), documentés.
- Aucun débordement horizontal (`scrollWidth <= clientWidth`) sur les 6 pages + drawer ouvert,
  en clair et sombre, en 412px (Pixel 7) et 1280px.
- `docs/design-system.md` : section « Layout and page templates » réécrite (zones du shell,
  drawer, chaque gabarit et ses zones, routes d'exemple), nouveaux tokens listés.

## Files
- `apps/web/src/shared/ui/app-shell.tsx`, `apps/web/src/shared/ui/page.tsx`
- `apps/web/src/shared/ui/sheet.tsx` (création, `pnpm dlx shadcn@latest add sheet` puis adapté)
- `apps/web/src/app/styles/index.css` (tokens), `apps/web/src/app/router.tsx`
- `apps/web/src/pages/template-samples/**` (création : `index.ts`, `ui/`, `model/samples.ts`)
- `docs/design-system.md`, `docs/plans/layout-templates.md`
- Hors commit : `.ztp/evidence/layout-templates/` (script Playwright et captures)

## Escalation check
- Code produit qui change un comportement : non — routes d'exemple en dev seulement, `/` inchangé
- Migration de schéma : non · Autorisation : non · Contrat d'API : non · Règle métier : non
- Dépendance runtime ajoutée ou mise à jour : non (`@base-ui/react`, `lucide-react` déjà là ;
  si shadcn tente d'ajouter un paquet → arrêt et signalement)

## Verification
Une fois chacun : `pnpm --filter web typecheck`, `pnpm --filter web lint` (oxlint + steiger) ;
grep des valeurs arbitraires sur les fichiers listés ; un script Playwright jetable dans
`.ztp/evidence/layout-templates/` contre `pnpm --filter web dev` (port 4090, sans API) : captures
des 6 pages + drawer, clair/sombre (`colorScheme`), 412 et 1280px, mesure de débordement,
comparaison des `data-slot` par paire, persistance du nœud du shell. Pas de suite unitaire ni
d'E2E : aucun comportement produit ne change.

## Tasks (ordered)
1. [x] Tokens dans `index.css` pour les valeurs arbitraires actuelles ; `app-shell.tsx` et `page.tsx` les utilisent
2. [x] `sheet.tsx` (shadcn, adapté aux tokens, sans relief ni blanc sur pêche)
3. [x] `AppShell` : barre du haut + avatar + drawer, onglets ; `data-slot` sur chaque zone
4. [x] `page.tsx` : `PageBack`, `data-slot` des zones ; Détail et Formulaire prennent `back`
5. [x] Slice `pages/template-samples` : 6 pages + données d'exemple
6. [x] `router.tsx` : layout `AppShell` + routes `/gabarits/*` en dev seulement
7. [x] `docs/design-system.md` mis à jour
8. [x] Vérification (typecheck, lint, grep, script Playwright) consignée dans `docs/verif/layout-templates.md`
