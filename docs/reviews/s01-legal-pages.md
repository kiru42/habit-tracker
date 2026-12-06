# Review — Story s01-legal-pages

> Fresh-context review. Each issue classified: critical / major / minor.
> Diff reviewed: `git diff main...feature/s01-legal-pages` (3bbe17b test commit + e891ece code commit)

Review status: complete
Reviewed head: e891ece62168a6b94993b6da594b68594d6cea2e
Review scope: full story diff

## Fix history

| Attempt | Trigger | Before | After | Status | Duration / evidence |
| --- | --- | --- | --- | --- | --- |

Critical fixes used: 0 / 2
Major fixes used: 0 / 1
Fix level: critical
Fix action: none

## Plan compliance
- [x] The code does what the plan specifies, nothing more — tasks 1–7 present: `routes` exported and `router = createBrowserRouter(routes)`; slice `pages/legal` (index, `model/legal-meta.ts`, two pages, each one `DocumentTemplate`); `PublicShell` group carrying `/`, `/cgu`, `/confidentialite` with `HydrateFallback` and `homeLoader` kept on `/`; drawer `#cgu`/`#confidentialite` → `/cgu`/`/confidentialite`; `HomePage` `<main>` → `<div>`; `layout-gabarits.md` aligned (`DocumentTemplate` in text and grep). Section lists match the plan's Decisions table exactly (8 CGU, 7 privacy). Nothing outside "Files touched".
- [x] Run interdicts respected — checked one by one: `git diff --stat main...HEAD` empty on `apps/web/src/shared`, `apps/web/e2e`, `apps/api`, `packages`, every `package.json`, `pnpm-lock.yaml`, `apps/web/src/pages/template-samples`; `data-slot` grep on `app`/`pages` empty; `vous|votre|vos` grep empty; `(text|bg)-(white|black)` grep empty; no hard-coded color/radius/size in the diff; no 404, no auth guard, no CGU link in a form.

## Anti-hallucination
- [x] No invented API/function/import — opened: `PublicShell`, `PublicLink` (`shared/ui/public-shell.tsx`, `links` prop, nav `aria-label="Liens utiles"`, `NavLink end`); `DocumentTemplate({header, notice?, children})`, `DocumentSection({title, children})`, `PageHeader({title, eyebrow?…})` exported from `shared/ui/page.tsx`; `HomePage`, `homeLoader`, `HomeData` in `pages/home`; `createMemoryRouter`, `RouterProvider`, `RouteObject` from `react-router` (already used in the repo; build and typecheck green).
- [x] No plausible-but-wrong value or logic — `HydrateFallback` stays on the child `/` (the only route with a loader) under a pathless layout without loader; production build green; drawer/footer hrefs are real routes.
- [x] The code matches what it claims to do.

## Rules compliance
- [x] Repo conventions followed (FSD slice with `index.ts`, content in `model/`, routes only in `app/router.tsx`, tutoiement).
- [x] docs/review-rules.md absent — no project rule applied.
- [x] No accepted ADR contradicted (ADR 005 data-mode routing in `app/`; ADR 011 path layout untouched — SPA at root, API under `/api`).
- [x] Only the tools the project profile names (vitest component test, Playwright for UI check).
- [x] Design system respected — `PublicShell`, `DocumentTemplate`, `PageHeader`, `DocumentSection` only; no token or component added; screen matches `docs/designs/s01-legal-pages/design.md` (eyebrow date, provisional `page-notice`, sections, footer with current link muted).

## Tests
- [x] `docs/verif/` holds only `.md` records (`find docs/verif -mindepth 1 \( -type d -o ! -name '*.md' \)` printed nothing; `ztp-gate` unavailable).
- [x] Verification record checked by hand: `Tree: dd47ce4e…` equals `HEAD^{tree}`; `git diff --quiet dd47ce4e… HEAD -- . ':(exclude)docs'` exit 0; `Verification status: complete`; every recorded exit code 0 (`pnpm exec vitest run apps/web/src/app/router.test.tsx` 3/3, `pnpm test` 8 passed, `pnpm typecheck` 0 errors). Current → taken as proof; suite and type check not re-run. Its "Not proven here" read (E2E smoke and build at ship; UI check on dev server).
- [x] Freeze held: test commit 3bbe17b found by `--grep='test(s01-legal-pages): acceptance tests'`; `git diff --quiet 3bbe17b HEAD -- apps/web/src/app/router.test.tsx` exit 0.
- [x] One test per acceptance criterion, named by its id (AC1, AC2, AC3), each with real assertions; test mounts the exported `routes` table (no hand-rebuilt router), only the `/` loader stubbed. 3 tests / `Test budget: 25`. Component-test conditions stated in the plan and met (app route table; route/layout/links logic tested nowhere else; s02 signup depends on CGU).
- [x] Spot check (two neutralizations, `pnpm exec vitest run apps/web/src/app/router.test.tsx` only): (a) footer link `/cgu` → `#cgu` in `publicLinks` → 1 red (AC3), 2 green; (b) `/` moved out of the `PublicShell` group → 1 red (AC3), 2 green. Both restored with `git checkout`, `git diff --exit-code` clean.
- [x] Tests the story made redundant — none: no existing test covered these routes.

Also run, because the diff moves routes (the one exception to "build at ship"): `Build: pnpm build` → exit 0 (production bundle built). E2E (`E2E: pnpm e2e`) not run — `E2E stage: ship`.

## Regressions
- [x] No impact on existing code paths — `router` consumer `app/main.tsx` unchanged (same export). `/` now renders inside `PublicShell`: no nested `<main>`; smoke `apps/web/e2e/smoke.spec.ts` asserts heading "habit-tracker" (the shell brand is a link, not a heading — no ambiguity) and "API : ok", both kept. Dev-only `/gabarits/*` routes unchanged.

## Findings
- m1 — minor — `apps/web/src/pages/legal/ui/terms-page.tsx:43` — the provisional CGU states "Tu peux supprimer ton compte à tout moment.", which contradicts s14-subscribe-premium AC6 (a premium user's deletion request is refused until the subscription is cancelled) and promises a capability that does not exist before s12-delete-account. Text is marked provisional, so not a defect today; to correct when the definitive text is written — open.

## Not verified
- Rendering: not rendered by this review. The implementer's UI check (Pixel 7, light + dark) ran on the Vite dev server, not a production build. Gesture: after ship, open `https://<domaine>/cgu` and `/confidentialite` on a phone, light and dark; check the footer links and the "Texte provisoire" notice.
- Deep link in production: `/cgu` and `/confidentialite` are the first non-root routes reachable in production; the SPA history fallback (serving `index.html` for unknown paths) depends on the Dokploy/static server configuration, which `docs/deployment.md` still lists as "à définir". Gesture: load `https://<domaine>/cgu` directly (not by clicking) and reload it — it must not return a 404.
- "Sans session": no authentication exists yet, so the "accessible sans être connecté" part of AC1/AC2 cannot be tested by contrast; it must be re-checked when s02 adds the guard (the public pages must stay outside it).
- Legal content: provisional text only, not reviewed legally. Before opening: the controller's identity and a contact address (privacy page "Contact" has none), and consistency with billing/deletion rules (m1). A human must provide or approve the definitive text.
- E2E smoke on the new shell: runs at ship (`E2E stage: ship`).

## Verdict
Max severity: minor
Ship allowed: yes
