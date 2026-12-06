---
paths:
  - "**/apps/web/src/app/**"
  - "**/apps/web/src/pages/**"
---
# Web — implémentation d'un écran

Avant de rendre un écran : relire `docs/design-system.md` (« UI patterns », « Do / Don't »).

## Quoi
- Aucune couleur ni aucun rayon en dur : un token. (candidate contrôle auto : lint / hook git)
- Aucun composant réinventé : `@/shared/ui`, sinon écart signalé via `/ztp-design-system`.
  (candidate contrôle auto : lint)
- Aucun écran hors `AppShell` ni hors gabarit, sauf exceptions de la rule layout-gabarits.
  (candidate contrôle auto : hook git)
- Tutoiement partout, jamais « vous / votre / vos ». (candidate contrôle auto : hook git)
- Jamais de texte blanc : sur `primary` et `success`, le `-foreground` du token.
  (candidate contrôle auto : lint)
- Une habit n'a qu'un nom : ni icône ni emoji par habit, la pastille montre son initiale.
- Cibles tactiles : les tailles de `Button` du design system, jamais réduites.
- Une seule action principale (`primary`) par écran ou par carte.

## Comment vérifier
Depuis la racine du dépôt ; chaque commande n'affiche rien quand c'est conforme. Les commandes de
`design-system.md` et `layout-gabarits.md` couvrent les trois premières lignes.

```sh
grep -rniE '\b(vous|votre|vos)\b' --include='*.tsx' apps/web/src
grep -rnE '(text|bg)-(white|black)\b' --include='*.tsx' apps/web/src/app apps/web/src/pages
```

Les trois dernières lignes se vérifient à l'écran (`UI check`, profil Pixel 7).
