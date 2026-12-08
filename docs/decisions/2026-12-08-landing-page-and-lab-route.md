# Landing Page At `/`, The Analysis Tool At `/lab`

**Status:** Accepted
**Date:** 8 December, 2026
**Deciders:** Youpele Michael (with Claude Code)

## Decision

The web app's home page (`/`) is a landing page that introduces DEMATELab (hero, preview card, method strip,
"Why it matters", "How it works", FAQ). The one-question-per-step analysis flow lives at `/lab` with the same
`?step=` search parameter and no other behaviour change. A link to `/` that carries a `step`
(`/?step=threshold`) is redirected in `beforeLoad` to `/lab` with the same step, replacing the history entry
(`apps/web/src/utils/route.utils.ts`), so links and bookmarks from before the move keep working. Every
"Open DEMATELab" control links to `/lab`; the logo always links to `/`.

The landing preview (a causal diagram and its total relation matrix) is one fixed, clearly labelled
illustrative sample: classical DEMATEL, average threshold 0.2593, factors F1–F4. It was produced once by the
API (`POST /api/v1/analysis`) and is stored in `apps/web/src/constants/landing-preview.constants.ts` with its
input in the file comment. This is an explicit exception to the rule that constants hold only numbers the API
does not provide (`apps/web/AGENTS.md` → Conventions); it applies to this sample only. The browser computes
nothing for it, and `landing-preview.constants.test.ts` checks that the diagram's positions, groups and arrows
agree with the matrix.

Landing copy is a set of claims about the app (methods, limits, import, export, privacy, what the AI
explanation sends). It lives in `constants/landing.constants.ts` and must be checked against `apps/api` and
`apps/web` whenever it or the features change.

## Context

`/` opened directly on the "Solver type" question, with no explanation of DEMATEL, the four methods or what
the results look like; people following a shared link had no context. The user supplied a design mockup with a
top bar, a hero with an illustrative preview, and short "Why it matters", "How it works" and FAQ sections. The
sibling Policy Coherence Kit made the same split for its own tool at the same time.

The flow's state lives in an in-memory Zustand store (`store/analysis.store.ts`), so client-side navigation
between `/` and `/lab` keeps a project and a reload still clears it.

## Alternatives Considered

- **Keep the flow at `/` with an intro step:** no new route, but returning users would click through the intro
  every time, and the intro could not hold the sections, FAQ and preview without turning a question step into a
  page.
- **Another path for the tool (`/app`, `/workspace`):** `/app` is developer jargon when the whole site is the
  app, and `/workspace` suggests saved projects, which DEMATELab does not have. `/lab` matches the product name
  and reads well as the target of "Open DEMATELab".
- **Compute the preview live from the API on page load:** always current with the solver, but it adds a network
  call, a loading state and an error state to decoration on the first page a visitor sees, and the landing page
  would break when the API is down. The fixed sample with a consistency test was preferred.

## Consequences

- Flow components navigate with `from: "/lab"` (`FlowShell`, `StartOverButton`); tests that build a router use
  `/lab`. `NotFound` links to `/lab`.
- Old `/?step=…` bookmarks keep working through the redirect; `/lab` without a step still resumes at the first
  unanswered step.
- Landing copy must track the features: when solvers, limits, import, export or the AI payload change, the FAQ
  and sections are reviewed in the same change.
- The preview sample is edited only by rerunning the API with the input in its comment and pasting the result;
  the consistency test must keep passing.
- In-page links use `SectionLink` (`components/general/SectionLink.tsx`): smooth scroll per click, instant
  under reduced motion, focus moved to the section, and no hash added to the URL. Never set
  `scroll-behavior: smooth` on `html`: it would also animate the router's scroll to the top between `/lab`
  steps.
- Revisit the static preview if the app gains a public example project that the API can serve cheaply.

## Related Work

- Plan: [Add A Landing Page At `/` And Move The Analysis Tool To `/lab`](../plans/2026-12-08-landing-page-and-lab-route-plan.md)
- Plan: [Rebuild The DEMATELab UI In TanStack Start](../plans/2026-11-16-rebuild-ui-in-tanstack-start-plan.md)
  (defined `/` as the flow)
- Decision: [Stateless API with server-rendered charts](./2026-11-16-stateless-api-with-server-rendered-charts.md)
