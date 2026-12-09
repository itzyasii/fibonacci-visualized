# React migration

## Approved direction

- Framework: Next.js App Router with React and TypeScript.
- Rendering: server-rendered/static HTML by default; interactive features will be isolated into client components.
- Design: modern mathematical editorial, warm light palette, serif display typography, restrained gold and sage accents.
- Hosting: preserve the existing Netlify site and production domain.
- SEO: retain the established page title, description, keyword coverage, Google verification token, Open Graph and Twitter metadata, WebApplication structured data, and the root URL.

## Migration principles

1. Keep the existing static implementation available as a reference until its features have been migrated and verified.
2. Preserve crawlable educational content in server-rendered page markup.
3. Use BigInt for exact integer sequence calculations.
4. Keep the root route stable; introduce additional routes only with an explicit SEO and redirect plan.
5. Validate metadata, canonical URLs, structured data, mobile layouts, accessibility, and production build output before deployment.

## Phases

- Phase 0 — baseline audit of indexed URLs, metadata, content, deployment and current behavior.
- Phase 1 — React/Next.js foundation, editorial design tokens, typed math utilities, and CI.
- Phase 2 — migrate the existing visualizer, spiral, controls, statistics, export, keyboard shortcuts, facts and quiz. In progress: interactive lab, autoplay, custom seeds, theme toggle, BigInt-safe sequence state, CSV/JSON export, keyboard shortcuts and quiz integrated; final QA and remaining visual parity still required.
- Phase 3 — add the interactive math playground and new sequence tools.
- Phase 4 — responsive, accessibility, motion and performance refinement.
- Phase 5 — SEO parity and regression validation.
- Phase 6 — preview deployment, acceptance checks, production release and Search Console monitoring.

## Local development

Use Node.js 22.

```bash
npm install
npm run dev
```

Validation:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```
