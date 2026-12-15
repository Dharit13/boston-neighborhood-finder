# Graph Report - Boston_NH_FINDER  (2026-12-12)

## Corpus Check
- 104 files · ~103,092 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 3, .geojson 2, .example 1)

## Summary
- 803 nodes · 1523 edges · 47 communities (38 shown, 9 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 82 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `58384b43`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- results/page.tsx
- NeighborhoodShowcase.tsx
- WizardContainer.tsx
- WizardContainer.tsx
- Boston Neighborhood Finder
- dashboardData.ts
- fetch-real-data.ts
- env
- chat/route.ts
- Neighborhood Dashboard — Design Spec
- devDependencies
- compilerOptions
- 7. Environment setup
- dependencies
- 3. Sign-in UX
- news/route.ts
- next
- checkRateLimit
- layout.tsx
- react
- Supabase Auth Implementation Plan
- Supabase Auth — Design Spec
- ComparableScreenSize
- neighborhoodExtras.ts
- package.json
- News & MBTA Alerts Implementation Plan
- StepCommute.tsx
- types.ts
- 8. File-by-file change summary
- @supabase/ssr
- scripts
- jest.config.mjs
- eslint.config.mjs
- jest.setup.ts
- utils.ts
- sign-in/page.tsx
- commute/route.ts
- TradeoffSlider.tsx
- repository
- AGENTS.md
- postcss.config.mjs
- zillow-average-rent-by-neighborhood-name-2026-04-09.md
- zillow-rent-by-neighborhood-name-2026-04-09.md
- zillow-rent-snapshot-2026-04-09.md
- zillow-rental-manager-bedroom-rent-by-neighborhood-name-2026-04-09.md
- UserInput

## God Nodes (most connected - your core abstractions)
1. `UserInput` - 29 edges
2. `ResultsInner()` - 26 edges
3. `requireUser()` - 26 edges
4. `next` - 25 edges
5. `react` - 21 edges
6. `MbtaLine` - 18 edges
7. `scoreAll()` - 17 edges
8. `Supabase Auth Implementation Plan` - 17 edges
9. `NeighborhoodShowcase()` - 16 edges
10. `Neighborhood` - 16 edges

## Surprising Connections (you probably didn't know these)
- `3.2 `SignInButtons` (Client Component)` --references--> `SignInButtons()`  [INFERRED]
  docs/superpowers/specs/2026-04-10-supabase-auth-design.md → app/sign-in/SignInButtons.tsx
- `Task 8: Build `UserMenu` and wire it into the root layout` --references--> `UserMenu()`  [INFERRED]
  docs/superpowers/plans/2026-04-10-supabase-auth.md → components/UserMenu.tsx
- `4.1 `UserMenu` component` --references--> `UserMenu()`  [INFERRED]
  docs/superpowers/specs/2026-04-10-supabase-auth-design.md → components/UserMenu.tsx
- `Navigation entry point:` --references--> `UserMenu()`  [INFERRED]
  docs/superpowers/specs/2026-04-13-neighborhood-dashboard-design.md → components/UserMenu.tsx
- `Client consumption` --references--> `ChatPanel()`  [INFERRED]
  docs/superpowers/specs/2026-04-10-ai-chat-assistant-design.md → components/results/ChatPanel.tsx

## Import Cycles
- None detected.

## Communities (47 total, 9 thin omitted)

### Community 0 - "results/page.tsx"
Cohesion: 0.11
Nodes (34): ARRANGEMENT_SHORT, NeighborhoodMap, QUICK_SPOTS, ResultsInner(), scoreAll(), ResultsPage(), SAMPLE_PROFILE, 1. Dimension scoring (each 0–100) (+26 more)

### Community 1 - "NeighborhoodShowcase.tsx"
Cohesion: 0.05
Nodes (70): CATEGORIES, CategoryKey, DashboardPage(), REGION_LABELS, SortKey, generateMetadata(), generateStaticParams(), loadNeighborhoods() (+62 more)

### Community 2 - "WizardContainer.tsx"
Cohesion: 0.20
Nodes (11): Home(), StepCommute(), ARRANGEMENT_OPTIONS, Props, ROOMMATE_OPTIONS_OWN_ROOM, ROOMMATE_OPTIONS_SHARED_ROOM, StepHousing(), DEFAULT_INPUT (+3 more)

### Community 3 - "WizardContainer.tsx"
Cohesion: 0.22
Nodes (13): AGE_OPTIONS, INCOME_PRESETS, StepAboutYou(), AgeGroup, isMaxRentValid(), isMonthlyIncomeValid(), MAX_MAX_RENT, MAX_MONTHLY_INCOME (+5 more)

### Community 4 - "Boston Neighborhood Finder"
Cohesion: 0.04
Nodes (45): API routes, Architecture, Authentication, Chat route specifics ([app/api/chat/route.ts](./app/api/chat/route.ts)), Data flow: wizard → results, Data pipeline ([scripts/fetch-real-data.ts](./scripts/fetch-real-data.ts)), Directory layout, Mental model (+37 more)

### Community 5 - "dashboardData.ts"
Cohesion: 0.11
Nodes (26): Neighborhood Dashboard Implementation Plan, Task 1: Dashboard Data Logic — Types and Rent Rankings, Task 2: Value Score and Commute Score, Task 3: Safety Rankings and Lifestyle Clusters, Task 4: Hero Stats and computeDashboardData Orchestrator, Task 5: Dashboard Page — Header, Hero Stats, and Rent Leaderboard, Task 6: Dashboard Page — Value, Commute, Safety, and Lifestyle Sections, Task 7: Add Dashboard Link to UserMenu (+18 more)

### Community 6 - "fetch-real-data.ts"
Cohesion: 0.09
Nodes (39): Centroid, clamp(), deriveCommunityScore(), deriveLifestyleProfile(), deriveTransitScore(), deriveWalkScore(), intensityToScale(), loadApiKey() (+31 more)

### Community 7 - "env"
Cohesion: 0.09
Nodes (22): ANTHROPIC_API_KEY, GOOGLE_MAPS_API_KEY, NEXT_PUBLIC_GOOGLE_MAPS_API_KEY, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_SUPABASE_URL, jobs, verify, name (+14 more)

### Community 8 - "chat/route.ts"
Cohesion: 0.05
Nodes (48): isValidMessage(), POST(), refusalStream(), RequestBody, validateBody(), Props, AI Chat Assistant — Design, API Contract — `POST /api/chat` (+40 more)

### Community 9 - "Neighborhood Dashboard — Design Spec"
Cohesion: 0.10
Nodes (19): 1. Hero Stats Row, 2. Rent Leaderboard, 3. Best Value for Money, 4. Commute-Friendly, 5. Safety Rankings, 6. Lifestyle Clusters, Architecture, Header (+11 more)

### Community 10 - "devDependencies"
Cohesion: 0.11
Nodes (19): devDependencies, jest@^30.3.0, jest-environment-jsdom@^30.3.0, tailwindcss@^4, @tailwindcss/postcss@^4, @testing-library/react@^16.3.2, ts-jest@^29.4.9, @types/jest@^30.0.0 (+11 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "7. Environment setup"
Cohesion: 0.29
Nodes (7): 7.1 New env vars, 7.2 `.env.local.example` update, 7.3 Supabase dashboard setup, 7.4 Google OAuth console setup, 7.5 GitHub OAuth app setup, 7.6 Vercel env var setup, 7. Environment setup

### Community 13 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, @anthropic-ai/sdk@^0.87.0, fast-xml-parser@^5.5.11, framer-motion@^12.38.0, leaflet@^1.9.4, next@16.2.3, react@19.2.4, react-dom@19.2.4 (+13 more)

### Community 14 - "3. Sign-in UX"
Cohesion: 0.40
Nodes (5): 3.1 `/sign-in` page, 3.2 `SignInButtons` (Client Component), 3.3 `/auth/callback` route handler, 3.4 User count rendering rules, 3. Sign-in UX

### Community 15 - "news/route.ts"
Cohesion: 0.09
Nodes (26): GET(), VALID_LINES, CATEGORIES, dedup(), GET(), rssUrl(), File Structure, Task 5: `lib/mbtaAlerts.ts` — line mapping + filter (TDD) (+18 more)

### Community 16 - "next"
Cohesion: 0.26
Nodes (9): GET(), safeRedirectPath(), RequireUserResult, createClient(), getUser(), nextConfig, next, @supabase/supabase-js (+1 more)

### Community 17 - "checkRateLimit"
Cohesion: 0.15
Nodes (17): POST(), POST(), Task 2: Update rate limiter for per-user keying, Task 3: Create `requireUser()` helper with unit tests, Task 9: Protect all six API routes, 5.1 Shared guard helper, 5.2 Usage in API routes, 5.3 Routes to modify (+9 more)

### Community 18 - "layout.tsx"
Cohesion: 0.20
Nodes (10): instrumentSans, jetbrainsMono, metadata, RootLayout(), GoogleIcon(), SignInButtons(), Props, UserMenu() (+2 more)

### Community 19 - "react"
Cohesion: 0.09
Nodes (28): Deployment notes, Dimensions, ChatPanel(), loadPersisted(), persist(), PersistedState, Props, stripMarkdown() (+20 more)

### Community 21 - "Supabase Auth Implementation Plan"
Cohesion: 0.14
Nodes (12): Final verification, Out-of-band prereqs for production deploy, Prerequisites (the human does these before Task 1), Supabase Auth Implementation Plan, Task 10: Client-side 401 / 429 handling, Task 11: GitHub Actions CI workflow, Task 12: Update documentation, Task 1: Install Supabase, create client factories, update env example (+4 more)

### Community 22 - "Supabase Auth — Design Spec"
Cohesion: 0.11
Nodes (19): 10. Risks and tradeoffs, 11. Continuous Integration (GitHub Actions), 12. Out-of-band prerequisites (the human must do these), 1. Scope and motivation, 2.1 Library choice, 2.2 Client factories, 2.3 Route map after auth, 2.4 Middleware (enforcement layer) (+11 more)

### Community 23 - "ComparableScreenSize"
Cohesion: 0.22
Nodes (4): ComparableScreenSize, ScreenSize, sizeOrder, useScreenSize()

### Community 24 - "neighborhoodExtras.ts"
Cohesion: 0.20
Nodes (10): averageSliders(), computeVibeStrength(), Props, StepPreferences(), VIBE_OPTIONS, HOBBY_OPTIONS, HobbyOption, NEIGHBORHOOD_EXTRAS (+2 more)

### Community 25 - "package.json"
Cohesion: 0.14
Nodes (13): author, description, @testing-library/jest-dom@^6.9.1, @types/react-dom@^19, typescript@^5, homepage, keywords, license (+5 more)

### Community 26 - "News & MBTA Alerts Implementation Plan"
Cohesion: 0.05
Nodes (47): effectLabel(), LINE_COLORS, LINE_LABELS, MbtaAlertsPanel(), Props, Status, CategorizedNewsItem, NewsPanel() (+39 more)

### Community 28 - "StepCommute.tsx"
Cohesion: 0.22
Nodes (9): BOSTON_BOUNDS, DISPLAY_OPTIONS, MBTA_LINES, POPULAR_DESTINATIONS, Props, GOOGLE_MAPS_LIBRARIES, OfficeDays, @react-google-maps/api@^2.20.8 (+1 more)

### Community 29 - "types.ts"
Cohesion: 0.19
Nodes (10): Props, TIER_OPTIONS, Amenities, BudgetPriority, BudgetTiers, CommuteResult, LifestyleProfile, RentRange (+2 more)

### Community 30 - "8. File-by-file change summary"
Cohesion: 0.50
Nodes (4): 8. File-by-file change summary, Modified files, New dependencies, New files

### Community 31 - "@supabase/ssr"
Cohesion: 0.40
Nodes (3): @supabase/ssr@^0.10.2, config, @supabase/ssr

### Community 33 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 36 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.2.3, eslint, eslint-config-next

### Community 37 - "jest.setup.ts"
Cohesion: 0.33
Nodes (3): PolyfillHeaders, PolyfillRequest, PolyfillRequestInit

### Community 38 - "utils.ts"
Cohesion: 0.33
Nodes (4): clsx@^2.1.1, tailwind-merge@^3.5.0, clsx, tailwind-merge

### Community 39 - "sign-in/page.tsx"
Cohesion: 0.27
Nodes (8): dynamic, ERROR_MESSAGES, SignInPage(), UserCount(), getTotalUserCount(), renderUserCountLabel(), MockClient, mockCreateClient

### Community 40 - "commute/route.ts"
Cohesion: 0.50
Nodes (4): GoogleRoute, parseRoute(), POST(), CommuteStep

### Community 45 - "repository"
Cohesion: 0.67
Nodes (3): repository, type, url

### Community 55 - "UserInput"
Cohesion: 0.38
Nodes (6): CellHighlight(), CompareView(), MBTA_LABELS, Props, Props, UserInput

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `results/page.tsx`, `NeighborhoodShowcase.tsx`, `WizardContainer.tsx`, `jest.config.mjs`, `chat/route.ts`, `commute/route.ts`, `dependencies`, `news/route.ts`, `checkRateLimit`, `layout.tsx`, `react`, `package.json`, `@supabase/ssr`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **Are the 11 inferred relationships involving `requireUser()` (e.g. with `Authentication` and `Supabase Auth Implementation Plan`) actually correct?**
  _`requireUser()` has 11 INFERRED edges - model-reasoned connections that need verification._
- **Should `results/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11205073995771671 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `results/page.tsx`, `NeighborhoodShowcase.tsx`, `WizardContainer.tsx`, `sign-in/page.tsx`, `dependencies`, `layout.tsx`, `ComparableScreenSize`, `package.json`, `News & MBTA Alerts Implementation Plan`, `StepCommute.tsx`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Should `NeighborhoodShowcase.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05421686746987952 - nodes in this community are weakly interconnected._
- **Why does `requireUser()` connect `checkRateLimit` to `Boston Neighborhood Finder`, `chat/route.ts`, `commute/route.ts`, `news/route.ts`, `next`, `Supabase Auth Implementation Plan`, `Supabase Auth — Design Spec`, `8. File-by-file change summary`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `Boston Neighborhood Finder` be split into smaller, more focused modules?**
  _Cohesion score 0.0425531914893617 - nodes in this community are weakly interconnected._