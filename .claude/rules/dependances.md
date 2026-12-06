---
paths:
  - "**/package.json"
  - "**/pnpm-workspace.yaml"
---
# Dépendances — chacune justifiée par un ADR

- Toute dépendance **ajoutée** à un `package.json`, ou montée d'une version majeure, d'exécution
  comme de dev, a un ADR dans `docs/decisions/` (format `templates/adr.md`) qui **nomme le paquet**.
- L'ADR donne les options écartées avec leur raison, dont « ne rien ajouter / l'écrire soi-même ».
- L'ADR est commité dans la même branche que la dépendance. Ajouter une dépendance fait passer la
  story en track `full` (AGENTS.md).
- La dépendance va dans le paquet qui l'utilise (`pnpm --filter <paquet> add`), jamais à la racine,
  sauf l'outillage transverse.
- Les dépendances présentes au 2026-12-07 relèvent des ADR de cadrage 001 à 012, au niveau de la
  pile ; cette rule vaut pour la suite.

## Comment vérifier
Depuis la racine du dépôt, sur la branche de la story ; n'affiche rien quand c'est conforme. Liste
les paquets ajoutés ou montés d'une majeure depuis `main` qu'aucun fichier de `docs/decisions/` ne
nomme.

```sh
git diff -U0 main...HEAD -- 'package.json' '*/package.json' | awk '/^[-+] *"[^"]+": *"/ { s = substr($0, 1, 1); l = substr($0, 2); match(l, /"[^"]+"/); n = substr(l, RSTART + 1, RLENGTH - 2); v = substr(l, RSTART + RLENGTH); sub(/^ *: *"/, "", v); if (n ~ /^(version|node|npm|pnpm)$/ || v !~ /^(workspace:|catalog:|npm:|[~^>=<v ]*[0-9])/) next; m = v; sub(/^[^0-9]*/, "", m); sub(/[^0-9].*/, "", m); if (s == "-") old[n] = m; else nouv[n] = m } END { for (n in nouv) if (!(n in old) || old[n] != nouv[n]) print n }' | while read -r p; do grep -rqwF -- "$p" docs/decisions || echo "sans ADR : $p"; done
```

Anchor: docs/decisions/009-outillage-vitest-oxlint-playwright.md
