# Boston homepage implementation plan

**Goal**  Make the new Boston homepage an interactive front door for the existing guides.

**Architecture**  Render the page and its local photo credits on the server. Isolate animation and pointer handling in a client component. Move the wizard under its own route and retain existing step links.

**Tech stack**  Next.js App Router, TypeScript, React, CSS modules, Jest.

**Spec**  [Boston home](../specs/2026-12-15-boston-home-design.md)

## Global constraints

Preserve the personal matching gate, the gallery and public guide URLs. Use the existing local images. Support touch, keyboard and motion preferences.

## Review focus

Check old step links, signed-out navigation, image stacking on small screens, pointer release outside the loop and reduced motion.

## Tasks

- [x] Test and move the four-step form to `app/matchmaker/page.tsx`. Adjust `proxy.ts`, shared navigation, gallery prompts and results links.
- [x] Give each of the nine guide pages its own color and cover while preserving the directory controls, deep links and filters.
- [x] Add the public home in `app/page.tsx` and the photo loop in `components/home`. Test continuous geometry, keyboard actions, pause and navigation.
- [x] Check stacked guide links, mobile layout, the footer and the existing guide pages in the local preview. Run Jest, ESLint, the production build and Graphify.
