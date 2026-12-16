# Neighborhood gallery implementation plan

**Goal** — Browse and compare all 44 places before signing in.

**Architecture** — Serve a compact catalog on both entry pages. Share a client gallery with a native sign-in dialog and the existing Google callback.

**Tech stack** — Next.js App Router, TypeScript, CSS modules and Jest.

**Spec** — [Gallery design](../specs/2026-12-15-neighborhood-gallery-design.md)

## Global constraints

Use the repository photos and rent data. Preserve authenticated routes and the existing matching wizard. Keep the gallery usable with a keyboard, reduced motion and small screens.

## Review focus

Check zero results, closed sign-in dialogs, selected guide destinations, failed sign-in attempts, and saved places after a reload.

## Data and filters

- [x] Cover all 44 previews, category and price combinations and ordering in `__tests__/gallery.test.ts`. Run the tests before implementing.
- [x] Project the existing JSON and dashboard calculations into `galleryCards` in `lib/galleryData.ts`. Implement `filterGallery` in `lib/gallery.ts`. Rerun the tests.

## Authentication

- [x] Test a guide destination and a failed request in `__tests__/signInButtons.test.tsx`.
- [x] Give `app/sign-in/SignInButtons.tsx` an explicit destination and retry handling. Verify the mocked Google request.

## Gallery and integration

- [x] Test searching, clearing, saving and selecting a guide in `__tests__/neighborhoodGallery.test.tsx` before creating the component.
- [x] Connect `components/gallery/NeighborhoodGallery.tsx` to `app/sign-in/page.tsx` and `app/dashboard/page.tsx`. Adapt the site navigation for the gallery and keep existing guide and matching paths.
- [x] Check Jest, TypeScript, lint, production build, responsive behavior, navigation and authentication boundaries. Refresh Graphify after the code changes.
