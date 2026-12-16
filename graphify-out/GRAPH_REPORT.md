# Graph Report - neighbourhood_finder  (2026-12-15)

## Corpus Check
- 289 files · ~261,068 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 40 file(s) not represented in the graph (top: .css 31, (none) 3, .geojson 2)

## Summary
- 1753 nodes · 3966 edges · 109 communities (87 shown, 22 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 112 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `01dd77a0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- results/page.tsx
- NeighborhoodShowcase.tsx
- Resources.tsx
- StepHousing.tsx
- localSources.ts
- dashboardData.ts
- fetch-real-data.ts
- env
- next
- Neighborhood Dashboard — Design Spec
- package.json
- compilerOptions
- ChampionsArchive.tsx
- dependencies
- Architecture
- sceneGuides.ts
- EducationDirectory.tsx
- requireUser
- WhereToGo.tsx
- WeekendPlanner.tsx
- AI Chat Assistant — Design
- today.ts
- Pre-computed sources (baked into `neighborhoods.json`)
- fetch-boston-schools.py
- app/page.tsx
- mbtaTransit.ts
- mbtaAlerts.ts
- CareDirectory.tsx
- today/page.tsx
- Boston Neighborhood Finder
- Scoring algorithm
- regionalTravel.ts
- News & MBTA Alerts Implementation Plan
- scripts
- News & MBTA Alerts — Design
- collection.ts
- eslint.config.mjs
- jest.setup.ts
- utils.ts
- sign-in/page.tsx
- BostonDirectory.tsx
- Live sources (hit at request time)
- TradeoffSlider.tsx
- ARCHITECTURE.md
- AGENTS.md
- Artwork.tsx
- postcss.config.mjs
- zillow-average-rent-by-neighborhood-name-2026-04-09.md
- zillow-rent-by-neighborhood-name-2026-04-09.md
- zillow-rent-snapshot-2026-04-09.md
- zillow-rental-manager-bedroom-rent-by-neighborhood-name-2026-04-09.md
- package.json
- repository
- chat/route.ts
- react
- MbtaAlert
- bostonCatalog.ts
- Data Sources
- ui.js
- PhotoRibbon
- NeighborhoodGallery
- neighborhoodCulture.ts
- guideLinks.ts
- types.ts
- ComparableScreenSize
- Icon
- MovingChecklist.tsx
- NeighborhoodGallery.tsx
- champions.test.tsx
- GuideUpdates.tsx
- galleryData.ts
- CityData.tsx
- Posters.tsx
- Greater Boston website audit
- Boston homepage implementation plan
- NeighborhoodProfile.tsx
- NeighborhoodProfile.tsx
- neighborhoodGallery.test.tsx
- Getting started
- Supabase Auth — Design Spec
- Neighborhood gallery implementation plan
- news.ts
- LocalTeams.tsx
- proxy.ts
- neighborhoodExtras.ts
- 7. Environment setup
- TheScene.tsx
- champions/page.tsx
- LocalPicks.tsx
- news/route.ts
- TheScene
- Neighborhood Dashboard Implementation Plan
- bostonDate
- Where Greater Boston fits among Boston guides

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 117 edges
2. `next` - 67 edges
3. `react` - 59 edges
4. `ResultsInner()` - 32 edges
5. `NeighborhoodGallery()` - 31 edges
6. `TheScene()` - 30 edges
7. `UserInput` - 30 edges
8. `formatDay()` - 28 edges
9. `@testing-library/jest-dom` - 27 edges
10. `@testing-library/react` - 27 edges

## Surprising Connections (you probably didn't know these)
- `3.2 `SignInButtons` (Client Component)` --references--> `SignInButtons()`  [INFERRED]
  docs/superpowers/specs/2026-04-10-supabase-auth-design.md → app/sign-in/SignInButtons.tsx
- `Task 8: Build `UserMenu` and wire it into the root layout` --references--> `UserMenu()`  [INFERRED]
  docs/superpowers/plans/2026-04-10-supabase-auth.md → components/UserMenu.tsx
- `4.1 `UserMenu` component` --references--> `UserMenu()`  [INFERRED]
  docs/superpowers/specs/2026-04-10-supabase-auth-design.md → components/UserMenu.tsx
- `Navigation entry point:` --references--> `UserMenu()`  [INFERRED]
  docs/superpowers/specs/2026-04-13-neighborhood-dashboard-design.md → components/UserMenu.tsx
- `Task 9: Build `ChatPanel` component` --references--> `ChatPanel()`  [INFERRED]
  docs/superpowers/plans/2026-04-10-ai-chat-assistant.md → components/results/ChatPanel.tsx

## Import Cycles
- None detected.

## Communities (109 total, 22 thin omitted)

### Community 0 - "results/page.tsx"
Cohesion: 0.13
Nodes (30): ARRANGEMENT_SHORT, NeighborhoodMap, QUICK_SPOTS, ResultsInner(), scoreAll(), ResultsPage(), SAMPLE_PROFILE, 4. Post-TOPSIS adjustments (+22 more)

### Community 1 - "NeighborhoodShowcase.tsx"
Cohesion: 0.12
Nodes (25): BRAND_SPECS, BrandLogoBox(), BrandSpec, BuildingMonogramBox(), CATEGORY_META, getInitials(), getVenueCategoryLabel(), ParsedPlace (+17 more)

### Community 2 - "Resources.tsx"
Cohesion: 0.06
Nodes (46): FoodHallsPage(), metadata, metadata, News(), ResourcesPage(), Skyline(), BackToTop(), Directory (+38 more)

### Community 3 - "StepHousing.tsx"
Cohesion: 0.06
Nodes (43): MatchmakerPage(), metadata, MoneyField(), Props, readSavedInput(), saveInput(), ages, Props (+35 more)

### Community 4 - "localSources.ts"
Cohesion: 0.17
Nodes (20): dynamic, metadata, ScenePage(), bostonStart(), BrattleNode, brattleShows(), clean(), clock (+12 more)

### Community 5 - "dashboardData.ts"
Cohesion: 0.17
Nodes (20): Task 2: Value Score and Commute Score, CommuteEntry, computeBestValue(), computeCommuteFriendly(), computeCommuteScore(), computeDashboardData(), computeLifestyleClusters(), computeMedianRent() (+12 more)

### Community 6 - "fetch-real-data.ts"
Cohesion: 0.09
Nodes (39): Centroid, clamp(), deriveCommunityScore(), deriveLifestyleProfile(), deriveTransitScore(), deriveWalkScore(), intensityToScale(), loadApiKey() (+31 more)

### Community 7 - "env"
Cohesion: 0.09
Nodes (22): ANTHROPIC_API_KEY, GOOGLE_MAPS_API_KEY, NEXT_PUBLIC_GOOGLE_MAPS_API_KEY, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_SUPABASE_URL, jobs, verify, name (+14 more)

### Community 8 - "next"
Cohesion: 0.12
Nodes (18): GoogleRoute, parseRoute(), POST(), GET(), safeRedirectPath(), DashboardPage(), metadata, config (+10 more)

### Community 9 - "Neighborhood Dashboard — Design Spec"
Cohesion: 0.10
Nodes (19): 1. Hero Stats Row, 2. Rent Leaderboard, 3. Best Value for Money, 4. Commute-Friendly, 5. Safety Rankings, 6. Lifestyle Clusters, Architecture, Header (+11 more)

### Community 10 - "package.json"
Cohesion: 0.11
Nodes (19): devDependencies, jest@^30.3.0, tailwindcss@^4, @tailwindcss/postcss@^4, @testing-library/jest-dom@^6.9.1, @testing-library/react@^16.3.2, ts-jest@^29.4.9, @types/jest@^30.0.0 (+11 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "ChampionsArchive.tsx"
Cohesion: 0.15
Nodes (15): ArchiveFeature(), program, stories, Story, allYears, axisYears, bySport, categories (+7 more)

### Community 13 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, @anthropic-ai/sdk@^0.87.0, chart.js@4.4.1, cheerio@^1.2.0, fast-xml-parser@^5.5.11, framer-motion@^12.38.0, next@16.2.3, react@19.2.4 (+13 more)

### Community 14 - "Architecture"
Cohesion: 0.15
Nodes (13): API routes, Architecture, Authentication, Chat route specifics ([app/api/chat/route.ts](./app/api/chat/route.ts)), Data flow: wizard → results, Data pipeline ([scripts/fetch-real-data.ts](./scripts/fetch-real-data.ts)), Deployment notes, Directory layout (+5 more)

### Community 15 - "sceneGuides.ts"
Cohesion: 0.18
Nodes (13): bovasBakery, galleriaUmberto, modernPastry, modernPhoto, ogCategories, ThriftShop, thriftShops, LocalGuide (+5 more)

### Community 16 - "EducationDirectory.tsx"
Cohesion: 0.08
Nodes (34): EducationPage(), metadata, BookSeal(), CampusPhotos(), photos, collegeOrder, EducationDirectory(), chooseDirectory() (+26 more)

### Community 17 - "requireUser"
Cohesion: 0.08
Nodes (33): POST(), POST(), Final verification, Out-of-band prereqs for production deploy, Prerequisites (the human does these before Task 1), Supabase Auth Implementation Plan, Task 10: Client-side 401 / 429 handling, Task 11: GitHub Actions CI workflow (+25 more)

### Community 18 - "WhereToGo.tsx"
Cohesion: 0.06
Nodes (45): GET(), dynamic, metadata, PlacesPage(), CategoryIcon(), icons, byTwo, placePhotos (+37 more)

### Community 19 - "WeekendPlanner.tsx"
Cohesion: 0.10
Nodes (29): metadata, WeekendPage(), budgets, CopyPlan(), dayNames, money(), paces, Schedule() (+21 more)

### Community 20 - "AI Chat Assistant — Design"
Cohesion: 0.04
Nodes (47): PersistedState, AI Chat Assistant Implementation Plan, Task 11: Final checks, Task 1: Install dependencies and document env vars, Task 2: Add `ChatMessage` type, Task 3: Implement `lib/rateLimit.ts` with TDD, Task 4: Retrofit `/api/ai-summary` with the rate limiter, Task 5: Retrofit `/api/ai-overview` with the rate limiter (+39 more)

### Community 21 - "today.ts"
Cohesion: 0.15
Nodes (21): GET(), alertsQuery, gasRegion, getBikes(), getGas(), getService(), getWeather(), lines (+13 more)

### Community 22 - "Pre-computed sources (baked into `neighborhoods.json`)"
Cohesion: 0.22
Nodes (9): Boston Open Data + FBI UCR — crime, Google Places API, Logan Airport and regional rail, MBTA station and route map, MBTA v3 API — stations and bus routes, Pre-computed sources (baked into `neighborhoods.json`), US Census American Community Survey (optional), Walk Score API (+1 more)

### Community 23 - "fetch-boston-schools.py"
Cohesion: 0.23
Nodes (3): grade_ranges(), key(), main()

### Community 24 - "app/page.tsx"
Cohesion: 0.13
Nodes (9): Home(), stories, CityBrief(), NeighborhoodLoop(), sides, landmarks, photos, PhotoTrail() (+1 more)

### Community 25 - "mbtaTransit.ts"
Cohesion: 0.14
Nodes (20): Props, Testing, MBTA_STOPS, MbtaStop, addEdge(), ADJ, BOSTON_DESTINATIONS, BY_STOP (+12 more)

### Community 26 - "mbtaAlerts.ts"
Cohesion: 0.26
Nodes (9): GET(), VALID_LINES, File Structure, EXCLUDED_EFFECTS, filterAndNormalizeAlerts(), LINE_TO_ROUTES, mapLinesToRoutes(), RawAlert (+1 more)

### Community 27 - "CareDirectory.tsx"
Cohesion: 0.08
Nodes (37): areas, CarePage(), metadata, CareDirectory(), chooseArea(), clear(), resetList(), CareMap (+29 more)

### Community 28 - "today/page.tsx"
Cohesion: 0.19
Nodes (17): Bikes(), clock, Events(), Fuel(), Headlines(), Loading(), metadata, Missing() (+9 more)

### Community 29 - "Boston Neighborhood Finder"
Cohesion: 0.18
Nodes (11): Boston Neighborhood Finder, Contributing, Credits, Disclaimers, Documentation, Features, License, Project layout (at a glance) (+3 more)

### Community 30 - "Scoring algorithm"
Cohesion: 0.40
Nodes (5): 1. Dimension scoring (each 0–100), 2. Weight derivation ([lib/weights.ts](./lib/weights.ts)), 3. TOPSIS ([lib/scoring.ts](./lib/scoring.ts) — `computeMatchScoresTopsis`), 5. Budget tiers ([lib/budget.ts](./lib/budget.ts)), Scoring algorithm

### Community 31 - "regionalTravel.ts"
Cohesion: 0.17
Nodes (13): Center, RegionalTravel(), Service, ServiceDetail(), ServiceIcon(), services, AMTRAK_STATIONS, COMMUTER_RAIL_STATIONS (+5 more)

### Community 32 - "News & MBTA Alerts Implementation Plan"
Cohesion: 0.13
Nodes (17): CategorizedNewsItem, NewsPanel(), relativeTime(), Status, Summary: attribution checklist before you deploy, Done, News & MBTA Alerts Implementation Plan, Task 10: Wire `MbtaAlertsPanel` into neighborhood profile (+9 more)

### Community 33 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, start, sync:city-data, test, test:watch

### Community 34 - "News & MBTA Alerts — Design"
Cohesion: 0.15
Nodes (11): Caching, Component Interfaces, Dependencies, Error Handling, Goal, `MbtaAlertsPanel` behavior, News & MBTA Alerts — Design, `NewsPanel` behavior (+3 more)

### Community 35 - "collection.ts"
Cohesion: 0.19
Nodes (19): toggleSaved(), address(), array(), ids(), keys, lists, plans(), read() (+11 more)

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
Cohesion: 0.16
Nodes (13): metadata, NotFound(), destinations, dynamic, ERROR_MESSAGES, metadata, SignInPage(), UserCount() (+5 more)

### Community 40 - "BostonDirectory.tsx"
Cohesion: 0.16
Nodes (14): metadata, MyBostonPage(), metadata, SearchPage(), BostonDirectory(), kinds, Props, savedCityEvents() (+6 more)

### Community 43 - "Live sources (hit at request time)"
Cohesion: 0.29
Nodes (7): Anthropic Claude API, Google Maps Directions API, Google Maps JavaScript API, Google News RSS, Live sources (hit at request time), MBTA v3 API, Supabase Auth

### Community 45 - "ARCHITECTURE.md"
Cohesion: 0.29
Nodes (4): [Flyers](../public/images/scene/flyers.webp), The Scene, [Thrift](../public/images/scene/thrift.webp), [Winter](../public/images/scene/winter.webp)

### Community 47 - "Artwork.tsx"
Cohesion: 0.19
Nodes (9): FilterSelect(), choose(), handleKey(), renderOption(), Option, Props, GuidePicker(), options (+1 more)

### Community 54 - "package.json"
Cohesion: 0.14
Nodes (13): author, react-leaflet@^5.0.0, description, jest-environment-jsdom@^30.3.0, @types/react-dom@^19, homepage, keywords, license (+5 more)

### Community 55 - "repository"
Cohesion: 0.67
Nodes (3): repository, type, url

### Community 56 - "chat/route.ts"
Cohesion: 0.11
Nodes (22): isValidMessage(), POST(), refusalStream(), RequestBody, validateBody(), Guardrails, Layer 1 — `preCheck(text)` in `lib/chatPrompt.ts`, Layer 2 — `GUARDRAILS` constant and `buildSystemPrompt` (+14 more)

### Community 57 - "react"
Cohesion: 0.12
Nodes (14): body, display, metadata, RootLayout(), metadata, GoogleIcon(), SignInButtons(), Dimensions (+6 more)

### Community 58 - "MbtaAlert"
Cohesion: 0.29
Nodes (7): Task 5: `lib/mbtaAlerts.ts` — line mapping + filter (TDD), Data Sources, Files, MBTA Alerts (`lib/mbtaAlerts.ts`), Yahoo News (`lib/news.ts`), MbtaAlert, NewsItem

### Community 59 - "bostonCatalog.ts"
Cohesion: 0.16
Nodes (14): covers, foodStops, guides, guideTerms, stops, BostonTour, tours, CityEvent (+6 more)

### Community 60 - "Data Sources"
Cohesion: 0.14
Nodes (14): Boston City Data, Boston City Guide, Boston Resources, City of Champions, Data Sources, Dependencies that ship with the app, Food halls and food courts, Greater Boston education guide (+6 more)

### Community 63 - "ui.js"
Cohesion: 0.20
Nodes (3): applyTableSort(), bindSortableTables(), parseSortValue()

### Community 64 - "PhotoRibbon"
Cohesion: 0.17
Nodes (12): PhotoRibbon(), draw(), frame(), wake(), preference(), RibbonPhoto, trackMotion(), edge() (+4 more)

### Community 65 - "NeighborhoodGallery"
Cohesion: 0.20
Nodes (8): GuideMenu(), money(), NeighborhoodGallery(), focusSearch(), openSearch(), preview(), toggleSaved(), galleryStop()

### Community 66 - "neighborhoodCulture.ts"
Cohesion: 0.16
Nodes (15): generateMetadata(), generateStaticParams(), loadNeighborhoods(), NeighborhoodDetailPage(), VenueCategory, toCard(), CommuterRailInfo, CulturalVenue (+7 more)

### Community 67 - "guideLinks.ts"
Cohesion: 0.15
Nodes (14): Brand(), Props, SiteHeader(), close(), outside(), data, guide, mainNavigation() (+6 more)

### Community 68 - "types.ts"
Cohesion: 0.15
Nodes (14): BudgetSelector(), Props, TIER_OPTIONS, Task 1: Add shared types, calculateBudgetTiers(), getActiveTiers(), Amenities, BudgetPriority (+6 more)

### Community 69 - "ComparableScreenSize"
Cohesion: 0.22
Nodes (4): ComparableScreenSize, ScreenSize, sizeOrder, useScreenSize()

### Community 70 - "Icon"
Cohesion: 0.18
Nodes (22): LocationRow(), Icon(), Bookshop(), addressMap(), CityGuide(), Cover(), External(), FreeDay() (+14 more)

### Community 71 - "MovingChecklist.tsx"
Cohesion: 0.21
Nodes (11): KeyTag(), metadata, MovingPage(), MovingChecklist(), restore(), Progress, readProgress(), stages (+3 more)

### Community 72 - "NeighborhoodGallery.tsx"
Cohesion: 0.14
Nodes (19): symbols, GalleryDialog(), Prompt, categories, defaultFilters, lineOptions, Props, rentOptions (+11 more)

### Community 73 - "champions.test.tsx"
Cohesion: 0.18
Nodes (9): sports, garden, Team, teams, Title, titleCount, LocalTeam, SportName (+1 more)

### Community 74 - "GuideUpdates.tsx"
Cohesion: 0.17
Nodes (12): entries(), GuideFeed, GuideUpdates(), publications, Source, sourceByGuide, topics, categories (+4 more)

### Community 75 - "galleryData.ts"
Cohesion: 0.22
Nodes (7): areas, { bestValue, commuteFriendly, lifestyleClusters }, featured, galleryCards, introductions, rank, defaults

### Community 76 - "CityData.tsx"
Cohesion: 0.05
Nodes (38): dynamic, DataPage(), metadata, asCSV(), axis(), change(), Chart(), ChartProps (+30 more)

### Community 79 - "Posters.tsx"
Cohesion: 0.21
Nodes (15): ListingDialog(), artwork, Artwork(), categoryArt, Flyer(), Headline(), headlines, highlights (+7 more)

### Community 80 - "Greater Boston website audit"
Cohesion: 0.33
Nodes (5): Findings and changes, Greater Boston website audit, Limits and follow-up, Summary, Verification

### Community 81 - "Boston homepage implementation plan"
Cohesion: 0.22
Nodes (7): Boston homepage implementation plan, Global constraints, Review focus, Tasks, Experience, Greater Boston home, Scope

### Community 83 - "NeighborhoodProfile.tsx"
Cohesion: 0.17
Nodes (16): Props, CellHighlight(), CompareView(), Props, Props, Props, Props, RecommendationCards() (+8 more)

### Community 86 - "NeighborhoodProfile.tsx"
Cohesion: 0.18
Nodes (17): ChatPanel(), loadPersisted(), persist(), stripMarkdown(), APT_SLUGS, getRentalUrls(), NeighborhoodProfile(), REGION_LABELS (+9 more)

### Community 87 - "neighborhoodGallery.test.tsx"
Cohesion: 0.20
Nodes (4): cards, featuredName(), row(), spotlight()

### Community 88 - "Getting started"
Cohesion: 0.50
Nodes (4): 1. Clone and install, 2. Bring your own API keys, 3. Run it, Getting started

### Community 92 - "Supabase Auth — Design Spec"
Cohesion: 0.08
Nodes (24): 10. Risks and tradeoffs, 11. Continuous Integration (GitHub Actions), 12. Out-of-band prerequisites (the human must do these), 1. Scope and motivation, 2.1 Library choice, 2.2 Client factories, 2.3 Route map after auth, 2.4 Middleware (enforcement layer) (+16 more)

### Community 93 - "Neighborhood gallery implementation plan"
Cohesion: 0.20
Nodes (8): Authentication, Data and filters, Gallery and integration, Global constraints, Neighborhood gallery implementation plan, Review focus, Greater Boston neighborhood gallery, filterGallery()

### Community 94 - "news.ts"
Cohesion: 0.27
Nodes (8): feeds, headlines(), hostnameOf(), parseRss(), RawItem, stripHtml(), textOf(), toIsoDate()

### Community 95 - "LocalTeams.tsx"
Cohesion: 0.27
Nodes (6): filters, LocalTeams(), cheer(), Pennant(), useRemovalFocus(), localTeams

### Community 96 - "proxy.ts"
Cohesion: 0.32
Nodes (6): @supabase/ssr@^0.10.2, config, proxy(), @supabase/ssr, mockGetUser, visit()

### Community 97 - "neighborhoodExtras.ts"
Cohesion: 0.24
Nodes (10): averageSliders(), computeVibeStrength(), Props, StepPreferences(), VIBE_OPTIONS, HOBBY_OPTIONS, HobbyOption, NEIGHBORHOOD_EXTRAS (+2 more)

### Community 98 - "7. Environment setup"
Cohesion: 0.29
Nodes (7): 7.1 New env vars, 7.2 `.env.local.example` update, 7.3 Supabase dashboard setup, 7.4 Google OAuth console setup, 7.5 GitHub OAuth app setup, 7.6 Vercel env var setup, 7. Environment setup

### Community 99 - "TheScene.tsx"
Cohesion: 0.20
Nodes (9): categories, eventTypes, guideLabels, guideStops, kinds, localIndex, localPlaces, View (+1 more)

### Community 100 - "champions/page.tsx"
Cohesion: 0.31
Nodes (5): ChampionsPage(), metadata, stats, varsity, Champions()

### Community 101 - "LocalPicks.tsx"
Cohesion: 0.25
Nodes (7): categories, guides, licenses, LocalPhotoCredits(), LocalPicks(), symbols, walkingRoute()

### Community 102 - "news/route.ts"
Cohesion: 0.60
Nodes (4): CATEGORIES, dedup(), GET(), rssUrl()

### Community 103 - "TheScene"
Cohesion: 0.28
Nodes (8): PosterWall(), motionPreference(), TheScene(), browse(), chooseGuide(), toggle(), trackMotion(), show()

### Community 106 - "Neighborhood Dashboard Implementation Plan"
Cohesion: 0.22
Nodes (8): Neighborhood Dashboard Implementation Plan, Task 1: Dashboard Data Logic — Types and Rent Rankings, Task 3: Safety Rankings and Lifestyle Clusters, Task 4: Hero Stats and computeDashboardData Orchestrator, Task 5: Dashboard Page — Header, Hero Stats, and Rent Leaderboard, Task 6: Dashboard Page — Value, Commute, Safety, and Lifestyle Sections, Task 7: Add Dashboard Link to UserMenu, Task 8: Run Full Test Suite and Lint

### Community 107 - "bostonDate"
Cohesion: 0.39
Nodes (6): dynamic, GuidePage(), Headlines(), metadata, getGuideNews(), bostonDate()

### Community 108 - "Where Greater Boston fits among Boston guides"
Cohesion: 0.40
Nodes (4): Is there already one site for all of this?, What each site adds, What I would build next, Where Greater Boston fits among Boston guides

## Knowledge Gaps
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `results/page.tsx`, `NeighborhoodShowcase.tsx`, `Resources.tsx`, `StepHousing.tsx`, `localSources.ts`, `ChampionsArchive.tsx`, `dependencies`, `EducationDirectory.tsx`, `requireUser`, `WhereToGo.tsx`, `WeekendPlanner.tsx`, `app/page.tsx`, `mbtaAlerts.ts`, `CareDirectory.tsx`, `today/page.tsx`, `sign-in/page.tsx`, `BostonDirectory.tsx`, `package.json`, `chat/route.ts`, `react`, `PhotoRibbon`, `neighborhoodCulture.ts`, `guideLinks.ts`, `Icon`, `MovingChecklist.tsx`, `NeighborhoodGallery.tsx`, `CityData.tsx`, `NeighborhoodProfile.tsx`, `NeighborhoodProfile.tsx`, `LocalTeams.tsx`, `proxy.ts`, `neighborhoodExtras.ts`, `TheScene.tsx`, `champions/page.tsx`, `LocalPicks.tsx`, `news/route.ts`, `bostonDate`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **Should `results/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12692307692307692 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `Icon` to `results/page.tsx`, `NeighborhoodShowcase.tsx`, `Resources.tsx`, `StepHousing.tsx`, `ChampionsArchive.tsx`, `EducationDirectory.tsx`, `WhereToGo.tsx`, `WeekendPlanner.tsx`, `app/page.tsx`, `CareDirectory.tsx`, `today/page.tsx`, `regionalTravel.ts`, `collection.ts`, `BostonDirectory.tsx`, `Artwork.tsx`, `PhotoRibbon`, `NeighborhoodGallery`, `guideLinks.ts`, `MovingChecklist.tsx`, `NeighborhoodGallery.tsx`, `GuideUpdates.tsx`, `CityData.tsx`, `Posters.tsx`, `NeighborhoodProfile.tsx`, `LocalTeams.tsx`, `TheScene.tsx`, `champions/page.tsx`, `LocalPicks.tsx`, `TheScene`, `bostonDate`?**
  _High betweenness centrality (0.151) - this node is a cross-community bridge._
- **Should `NeighborhoodShowcase.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12477718360071301 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `results/page.tsx`, `NeighborhoodShowcase.tsx`, `Resources.tsx`, `StepHousing.tsx`, `ChampionsArchive.tsx`, `dependencies`, `EducationDirectory.tsx`, `WhereToGo.tsx`, `WeekendPlanner.tsx`, `app/page.tsx`, `CareDirectory.tsx`, `today/page.tsx`, `News & MBTA Alerts Implementation Plan`, `collection.ts`, `BostonDirectory.tsx`, `Artwork.tsx`, `package.json`, `PhotoRibbon`, `guideLinks.ts`, `ComparableScreenSize`, `Icon`, `MovingChecklist.tsx`, `NeighborhoodGallery.tsx`, `GuideUpdates.tsx`, `CityData.tsx`, `Posters.tsx`, `NeighborhoodProfile.tsx`, `NeighborhoodProfile.tsx`, `LocalTeams.tsx`, `TheScene.tsx`, `champions/page.tsx`, `bostonDate`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Should `Resources.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06153846153846154 - nodes in this community are weakly interconnected._
- **Should `StepHousing.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06312098188194039 - nodes in this community are weakly interconnected._