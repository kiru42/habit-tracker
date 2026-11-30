---
validated: yes
track: chore
---
# Plan — Chore rules-pistes

Branch: `chore/rules-pistes`

## Goal
Write the rules decided with the member, track by track (helpers, validation, errors), and
index them — flat layout, one prefix per layer.

## Done when
- `.claude/rules/` holds 6 flat files, each prefixed by its layer (`api-`, `web-`):
  `api-client`, `api-common` (new), `api-config` (new), `api-db`, `api-modules`, `web-fsd`.
- Each new or enriched rule states, in a few imperative lines limited to its paths:
  - `api-common`: pure functions without business logic; never imports a module; a helper
    moves here only when a 2nd module needs it.
  - `api-config`: every variable read is declared in `envSchema` and `.env.example`; read
    only through `loadEnv()` (never `process.env` elsewhere); validated once at startup.
  - `api-modules` (+3 bullets): helpers stay in their module · validation once at the
    boundary (request, webhook), types trusted inside, a business rule is a domain invariant,
    not Zod · errors = the Nest exception for the case, no `try/catch` building a status, no
    custom filter, the unexpected goes up as 500, each business error documented in `index.ts`.
  - `web-fsd` (+3 bullets): helper in the slice's `lib/`, moved to `shared/lib/<topic>/` when a
    2nd slice needs it · forms validated with Zod in the slice's `model/` (dependency added by
    the first story with a form, `full` track) · a loader reads `{ data, error }` from the
    client: expected error → page state, unexpected → `throw` to the route's `ErrorBoundary`.
- No rule exceeds 15 bullets; every `paths` glob of every rule matches ≥1 tracked file,
  except `**/apps/api/src/modules/*/schema.ts` (none yet), noted as such in the index.
- `RULES-INDEX.md` (repo root) lists all 6 rules: what each covers, its paths, when to read it,
  and the 3 tracks (helpers, validation, errors) with the rule that answers each, API and web.
- `AGENTS.local.md` "Zone rules" table has 6 rows, one per rule file, same paths as the rule;
  every `.claude/rules/*.md` is indexed there and every indexed file exists (the check
  `install.sh` runs).
- `AGENTS.md` = its unchanged method section + `AGENTS.local.md`, byte for byte after the
  separator (rebuilt without running `install.sh`, which would rewrite `.claude/`).

## Files
- `.claude/rules/api-common.md` (new), `.claude/rules/api-config.md` (new)
- `.claude/rules/api-modules.md`, `.claude/rules/web-fsd.md`
- `RULES-INDEX.md` (new)
- `AGENTS.local.md` (Zone rules table only), `AGENTS.md` (reassembled)
- `docs/plans/rules-pistes.md`

## Escalation check
- Product code changing behavior: no (agent rules and docs only)
- Schema migration: no · Authorization: no · API contract: no · Business rule: no
- Runtime dependency added/upgraded: no (Zod on the web is announced, added by a later story)

## Verification
- For each `paths` glob: `git ls-files` match count (≥1, except the noted `schema.ts`).
- Index check: each `.claude/rules/*.md` appears in `AGENTS.local.md`, each referenced file exists.
- `diff` of `AGENTS.md` after its separator against `AGENTS.local.md` → empty.
- Read each rule once against "Done when". Commit runs pre-commit (secretlint, lint) + commitlint.
- No test suite, typecheck, build or E2E: nothing executable changes.

## Tasks (ordered)
1. [x] Write `api-common.md` and `api-config.md`
2. [x] Enrich `api-modules.md` and `web-fsd.md`
3. [x] Add 2 rows to "Zone rules" in `AGENTS.local.md`, write `RULES-INDEX.md`
4. [x] Reassemble `AGENTS.md`
5. [x] Run the verification, commit `docs: rules helpers, validation et erreurs par couche`
