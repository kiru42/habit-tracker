---
paths:
  - "**/apps/api/src/modules/**"
  - "**/apps/web/src/features/**"
---
# Règles métier — chacune a son test

- Une règle métier (invariant, limite, refus, calcul : tout ce qu'un critère d'acceptation impose)
  a **un** test, à **un** seul niveau, nommé `AC<n> — …`.
- Avant le code, la règle est inscrite dans `.claude/rules/tests/strategie.md` : dans « Règles à
  protéger » (couche, risque, niveau, fichier), ou dans « Règles sans test » avec sa raison.
- Le test tombe au rouge quand la règle est neutralisée ; sinon il ne compte pas (« Contrôles par
  neutralisation » de `strategie.md`).
- Une règle ajoutée sans test et sans ligne dans « Règles sans test » bloque la revue.
- Le niveau, l'emplacement et le nombre de tests : `strategie.md` et le skill `testing-doctrine`.

## Comment vérifier
Depuis la racine du dépôt ; n'affiche rien quand c'est conforme. Liste chaque fichier marqué
« (à écrire) » dans `strategie.md` qui existe déjà, et chaque fichier « (existant) » qui manque.

```sh
grep -oE '`[^`]+` \((à écrire|existant)\)' .claude/rules/tests/strategie.md | sed -E 's/^`([^`]+)` \((.*)\)$/\1|\2/' | while IFS='|' read -r f etat; do if find "${f%/*}" -maxdepth 1 -name "${f##*/}" 2>/dev/null | grep -q .; then e=oui; else e=non; fi; case "$etat:$e" in "à écrire:oui") echo "existe déjà, marqué (à écrire) : $f";; "existant:non") echo "manque, marqué (existant) : $f";; esac; done
```

Anchor: .claude/rules/tests/strategie.md
