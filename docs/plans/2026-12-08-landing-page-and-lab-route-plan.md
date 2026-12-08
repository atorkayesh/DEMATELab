# Add A Landing Page At `/` And Move The Analysis Tool To `/lab`

**Date:** 8 December, 2026
**Status:** Implemented
**Owner:** Claude Code for Youpele Michael

## Summary

DEMATELab opens on a landing page that explains what the tool does (hero, illustrative preview card,
method strip, "Why it matters", "How it works", FAQ). The one-question-per-step analysis flow moves unchanged
from `/` to `/lab`. Old `/?step=…` links redirect to `/lab?step=…`. Every page shares one top bar: logo and
name (link home), the landing sections' links, and "Open DEMATELab" (on `/`) or "Home" (elsewhere).

## Related Work

- Design mockup supplied by the user in the conversation (an image, not in the repository): a light page with
  a top bar (logo and name, three section links, a dark "Open …" button), a two-column hero (eyebrow with a
  short rule, a very large two-line headline, body text, a primary and an outline call to action, a small meta
  line) beside a white preview card with two tabs, a thin method strip, and short sections below. Layout,
  spacing and hierarchy are followed; colours and fonts come from `apps/web/src/styles.css`.
- Decision: [Landing Page At `/`, The Analysis Tool At `/lab`](../decisions/2026-12-08-landing-page-and-lab-route.md)
  (the routes, the redirect, the fixed preview sample as a constants exception, copy checked against the code).
- Plan: [Rebuild The DEMATELab UI In TanStack Start](./2026-11-16-rebuild-ui-in-tanstack-start-plan.md)
  (defined `/` as the flow; this plan moves it).
- Decision: [Warm-white variant of the ice2kg theme](../decisions/2026-11-16-warm-white-variant-of-the-ice2kg-theme.md)
  (the palette the landing page uses).
- Policy Coherence Kit made the same split at the same time (its tool at `/toolkit`); `SectionLink` follows its
  smooth-scroll pattern.
- No JuGit issue identified; the request came from the user directly.

## Problem

`/` dropped visitors straight into "Solver type" with no explanation of DEMATEL, the four methods, or what
the results look like. New users (and people following a shared link) need a short introduction and an
obvious way into the tool.

## Goals

- `/` is a landing page following the mockup: top bar, hero with headline, two calls to action ("Open
  DEMATELab", "Explore the method") and a meta line, an illustrative preview card with working "Causal
  diagram" / "Total relation matrix" tabs, a method strip, and short "Why it matters", "How it works" and
  "FAQ" sections reachable from the top bar's links.
- `/lab` runs the existing flow with no behaviour change (steps, `?step=`, Back/Forward, redirects,
  Start over, results).
- `/?step=<x>` redirects (replace) to `/lab?step=<x>`.
- Every "Open DEMATELab" button goes to `/lab`. On `/lab` and `/status` the top bar shows a "Home"
  button instead, and the logo always links to `/`.
- Section links scroll smoothly (instantly under reduced motion), move keyboard focus to the section, and
  leave the URL unchanged (no hash), as the user asked.
- Every claim on the landing page matches what `apps/api` and `apps/web` do.
- The loaded project survives `/` ↔ `/lab` navigation within the session.
- Every page works from 305–320px wide without horizontal page scroll or overlapping controls.
- Page titles, internal links, tests and docs reflect the new routes.

## Non-Goals

- No change to the API, the store, the flow logic, or the Qt app.
- No persistence across reloads (still "nothing is saved", as in Qt).
- No dark-mode work (the app has no theme switch).
- No new shadcn components or dependencies.
- No live API call for the preview (see the decision record).

## Current State

State before this plan, and the constraints it works within:

- `apps/web/src/routes/index.tsx` was `/` with `validateSearch: flowSearchSchema` (`step?: string`) and
  component `FlowShell`.
- `FlowShell.tsx` (`useSearch`/`useNavigate` and the `Navigate` redirect) and `StartOverButton.tsx` used
  `from: "/"` / `to="/"`; `FlowHistory.test.tsx` built its memory router at `/`.
- `AppHeader.tsx` was the logo, name and subtitle as one link to `/`, with no navigation (asserted by
  `AppHeader.test.tsx`). `AppLayout.tsx` wrapped header, `<main>` and footer in `max-w-layout`.
- `NotFound.tsx` linked "Go to the analysis" to `/`.
- `store/analysis.store.ts` is a module-level Zustand store with no persistence: it lives as long as the
  page (client-side navigation keeps it, a reload clears it).
- `apps/web/AGENTS.md` → Conventions: constants hold only UI text and numbers the API does not provide; no
  DEMATEL maths in the browser.
- The app's causal diagram PNG (`apps/api/features/causal_diagram_chart_feature.py`) puts prominence on x and
  relation on y with a zero line, a mean-prominence line and arrows for total relation above the threshold;
  it colours nodes with matplotlib red/green (`apps/api/constants/chart_constants.py:34-35`), while the web
  result badges use the `cause`/`effect` theme tokens.
- Public repository: `https://github.com/atorkayesh/DEMATELab` (`git remote -v`, HTTP 200 unauthenticated).

## Phases

### Phase 1: Routes

- Added `routes/lab.tsx` (`/lab`, `flowSearchSchema`, `FlowShell`, title `Analysis · DEMATELab`).
- `routes/index.tsx` renders `LandingPage` with the landing description meta; `beforeLoad` calls
  `redirectLegacyFlowSearch` from `utils/route.utils.ts`, which throws
  `redirect({ to: "/lab", search: { step }, replace: true })` when a `step` param is present (SSR and client).
- `FlowShell`, `StartOverButton` and `FlowHistory.test.tsx` moved from `/` to `/lab`; `NotFound` links to
  `/lab`.

### Phase 2: Shared top bar

- `AppLayout`: full-width header with a bottom border; content and footer still `max-w-layout`.
- `AppHeader`: logo + "DEMATELab" (link `/`, `shrink-0 whitespace-nowrap`), `HeaderNav`, then
  `OpenLabButton` on `/` or a "Home" outline button elsewhere. Below 360px the button narrows (smaller
  padding and text, the arrow hidden through `OpenLabButton`'s `compact` prop) so it fits beside the name at
  305px.
- `HeaderNav` (`aria-label` "Sections", hidden below `md`): `SectionLink`s on `/`, `/` + hash elsewhere.
- `components/general/OpenLabButton.tsx`: the primary "Open DEMATELab →" link, used by header and hero.
- `constants/layout.constants.ts`: `HEADER_NAV` is built from `LANDING_SECTIONS`
  (`constants/landing.constants.ts`), so each section's id and label are defined once;
  `landing.constants.ts` does not import `layout.constants.ts`, so there is no cycle.

### Phase 3: Landing page

- `components/page-specific/landing/`: `LandingPage`, `LandingHero`, `Eyebrow`, `PreviewCard`,
  `PreviewCausalDiagram` (inline SVG), `PreviewLegend`, `PreviewMatrix` (table), `MethodStrip`,
  `LandingSection` (`tabIndex={-1}`, no outline, `aria-labelledby` its `h2`), `PointCard`,
  `WhyItMattersSection`, `HowItWorksSection`, `FaqSection`.
- `constants/landing.constants.ts`: copy, `LANDING_SECTIONS`, the documentation URL.
  `constants/landing-preview.constants.ts`: the preview text and a fixed, labelled illustrative sample
  produced once by the API (`POST /api/v1/analysis`: classical DEMATEL, average threshold 0.2593, one expert,
  factors F1–F4; the input is in the file comment): the total relation matrix, each factor's prominence,
  relation and group, the arrows (off-diagonal values above the threshold) and the mean prominence. This is
  the decision record's explicit exception to the constants rule; nothing is computed in the browser.
  Interfaces are in `interfaces/landing.interface.ts`; SVG geometry (scales, curved arrow paths, widths) in
  `utils/landing.utils.ts`.
- The causal diagram follows the app's chart layout (prominence on x, relation on y, dashed zero line,
  dotted mean-prominence line, arrows thicker for stronger influence) and colours cause and effect factors
  with the `cause`/`effect` theme tokens, matching the result badges. The matrix tab highlights the arrow
  cells and mutes the diagonal. The tabs are named after the app's result tabs.
- `PreviewCard`: the card title is a styled `<p>` (decorative, kept out of the heading outline); the
  "Illustrative preview" badge is hidden below `sm` (the footnote "Illustrative example · not actual study
  data" stays); the tab list wraps on narrow screens; the Documentation link (new tab) carries a visually
  hidden "(opens in a new tab)".
- `LandingHero`: the meta line stacks below `sm` with its separator hidden, so no line starts with "·".

### Phase 4: Smooth scrolling and focus

- In-page links (header section links on `/`, "Explore the method") use `components/general/SectionLink.tsx`
  and `utils/scroll.utils.ts`: `href="#id"` kept; on a plain left click, `scrollIntoView` smooth (`auto` under
  `prefers-reduced-motion`), then `focus({ preventScroll: true })` on the section; the default is prevented,
  so no hash is added to the URL. Modified clicks and missing targets are left to the browser. No global
  `scroll-behavior`, which would also animate the router's scroll to the top between `/lab` steps.

### Phase 5: Landing claim audit

Every claim was checked against the code and corrected where needed:

- Methods, threshold methods (average, quartiles, median, MMDE), 1–50 experts, 2–100 factors, equal default
  weights that must sum to 1, the scales, the exports (XLSX matrices, scores and groups; PNG summary and
  charts), API key handling (sent once, never stored).
- Import: `apps/api/utils/excel_matrix_utils.py:41` reads the first sheet of a per-expert file; lines 76-82
  require exactly one sheet per expert for a workbook; line 149 accepts only the five standard terms;
  `MatrixImportActions.tsx` offers no import for fuzzy Z-DEMATEL and "import all" only on the first matrix
  step. The FAQ says this.
- AI explanation: the browser sends the full analysis (experts included) to DEMATELab's API
  (`apps/api/models/explanation_models.py:14`), which recomputes it (`features/explanation_feature.py:91-92`)
  and sends the provider only the payload from `features/explanation_prompt_feature.py:43-72` (factor names,
  method, threshold, prominence, relation, groups). The FAQ says the server sends that, and that expert names
  and judgments are not sent to the provider.
- Saving: the server computes each result from the request without saving the project; it does log error
  details (`apps/api/errors/error_presenter.py:69`, import errors can include sheet names or cell text), so
  the FAQ no longer says "without storing it".

### Phase 6: Tests and docs

- Tests: header on `/` vs `/lab` (`AppHeader.test.tsx`, nav named "Sections"), landing page (links, section
  ids, `tabIndex`, tab switch, arrow cells, Documentation link name) in `LandingPage.test.tsx`, `SectionLink`
  (smooth, reduced motion, missing target, modified click, focus moves with `preventScroll` and the URL is
  unchanged), the preview sample's consistency (`landing-preview.constants.test.ts`), the SVG geometry
  (`landing.utils.test.ts`), the legacy redirect with a real memory router (`route.utils.test.ts`), and `/lab`
  flow history (`FlowHistory.test.tsx`).
- Docs: `apps/web/AGENTS.md` (routes, header, landing rules, folder tree), `apps/web/README.md`, the root
  `README.md` and `AGENTS.md`, and the decision record.

## Risks And Decision Gates

- Bookmarked `/?step=…` links: covered by the redirect.
- `/lab` with no `step` still redirects to the first unanswered step (existing behaviour), so "Open
  DEMATELab" resumes an in-progress project.
- Landing copy can drift from the features; the decision record and `apps/web/AGENTS.md` require checking it
  when features change.
- The preview sample would go stale only if the classical solver changed, which needs regenerated parity
  fixtures and a decision anyway; the consistency test guards hand edits.
- The Documentation link points at the GitHub README, which still opens with the legacy Qt app; flagged for
  the user.

## Testing And Validation

- `just format`, `just check-web` (Biome format check, lint, typecheck, Vitest), `docker exec dematelab-web
  pnpm run lint` (no diagnostics), `just check-api` (unchanged API, run as the repository's pre-commit check),
  and the 300-line check for `apps/web/src`.
- Manual (agent-browser): `/` at 1280 and at 305/320px (no overlap in the top bar, preview tabs and badge
  inside the card, `scrollWidth` equal to the viewport's client width), both preview tabs, a header section
  link click (smooth, URL stays `http://localhost:3000/`, `document.activeElement.id` is the section),
  `/?step=threshold` redirect, `/lab` header, `/` ↔ `/lab` keeps answers.

### Results (8 December, 2026)

- `just format`: no fixes needed. `just check-web`: Biome format and lint clean, `tsc` clean, Vitest 32 files /
  148 tests passed. `docker exec dematelab-web pnpm run lint`: "Checked 180 files … No fixes applied", no
  diagnostics. `just check-api`: Ruff clean, 155 passed.
- Every code file in `apps/web/src` is at or below 300 lines (largest 226).
- Browser (agent-browser): at 305px (client width 290) the name ends at x=140 and "Open DEMATELab" spans
  157–274 (the header's inner right edge is 274); at 320px 140 vs 172–289; at 360px and above the full button
  with its arrow fits. The preview tabs wrap inside the card (32–258 at 305px), the badge is hidden, and the
  matrix sits below the tabs. `scrollWidth` equalled the client width at 305, 320, 359, 360, 375 and 1280px.
  Clicking "FAQ" scrolled smoothly (sampled `scrollY` 121 → 953 → 1594 → … → 2133), the URL stayed
  `http://localhost:3000/`, focus landed on `section#faq` with no outline; Enter on "How it works" did the
  same. `/lab` showed "Home", the nav "Sections" with `/#…` links, and the title "Analysis · DEMATELab".
  At 320px the hero meta line stacks with no leading "·". `curl /?step=threshold`: 307 to
  `/lab?step=threshold` (an empty project then moves on to `solver`, the existing first-unanswered rule).
- Earlier in the work (same day): `/?step=solver` → `/lab?step=solver` (SSR 307 and client); answering
  Solver, then Home and Open DEMATELab resumed at Threshold; the 404 page links to `/lab`.

## Acceptance Criteria

- `/` shows the landing page; `/lab` shows the flow; `/?step=x` lands on `/lab?step=x`.
- Section links scroll smoothly, focus the section and keep the URL clean.
- Every landing claim matches the code.
- All checks pass; the visual check matches the mockup's layout with DEMATELab's colours, from 305px up.

## Open Questions

- Landing copy (hero, sections, FAQ, "Research-grade causal analysis") needs the user's review.
- Should the Documentation link move to dedicated user documentation once it exists?
