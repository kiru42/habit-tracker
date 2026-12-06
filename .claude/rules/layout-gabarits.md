---
paths:
  - "**/apps/web/src/app/router.tsx"
  - "**/apps/web/src/pages/**"
  - "**/apps/web/src/shared/ui/app-shell.tsx"
  - "**/apps/web/src/shared/ui/page.tsx"
---
# Web — layout et gabarits de page

Source : `docs/design-system.md`, section « Layout and page templates » (zones, gabarits, pages
d'exemple) ; rendu de référence `docs/design/app.html`. Les tables de zones n'y sont pas recopiées.
Les chemins s'étendront à `widgets/` quand cette couche apparaîtra.

## Quoi
- Tout écran connecté est une route enfant du route-layout sans chemin `AppShell` dans
  `app/router.tsx`. Seuls connexion, inscription et pages légales restent hors `AppShell` :
  ils sont routes enfants du route-layout sans chemin `PublicShell`, qui porte le pied de page
  public (liens CGU et Confidentialité).
- Onglets et compte sont passés par `app/router.tsx` ; `AppShell` ne connaît aucune route.
- Une page (`pages/<slice>/ui/*-page.tsx`) rend exactement un gabarit de `@/shared/ui/page` :
  `ListTemplate`, `DetailTemplate`, `FormTemplate` ou `DocumentTemplate`, selon son type. (candidate contrôle auto :
  hook git)
- Partir de la page d'exemple du même gabarit dans `pages/template-samples`. Un écran qui
  n'entre dans aucun gabarit est un écart : s'arrêter et proposer l'ajout par `/ztp-design-system`.
- Un écran n'ajoute aucune zone `data-slot` ni zone de premier niveau (fil d'Ariane, recherche,
  pagination) : les zones sont fixées par le shell et les gabarits. (candidate contrôle auto :
  hook git)
- États d'une liste : ceux de `PageList` (vide, chargement, erreur, rempli), jamais réécrits.
- Exception nommée : `pages/home`, page provisoire de la fondation, sans gabarit (sous
  `PublicShell`) jusqu'à ce que la première story à interface la remplace. Aucune autre exception.

## Comment vérifier
Depuis la racine du dépôt ; chaque commande n'affiche rien quand c'est conforme.

```sh
for f in apps/web/src/pages/*/ui/*-page.tsx; do case $f in */pages/home/*) continue;; esac; grep -qE '(List|Detail|Form|Document)Template' "$f" || echo "$f"; done
grep -rn 'data-slot' --include='*.tsx' apps/web/src/app apps/web/src/pages
```

Le rattachement à `AppShell` se vérifie à la lecture de `app/router.tsx`, puis à l'écran
(`UI check`) : barre du haut et onglets présents.
