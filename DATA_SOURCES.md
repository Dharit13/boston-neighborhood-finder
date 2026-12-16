# Data Sources

Every piece of data this app shows comes from one of the sources below. Some are fetched live on every request; others are pre-computed into [public/data/neighborhoods.json](./public/data/neighborhoods.json) by the scripts in [scripts/](./scripts/) and committed to the repo.

**If you fork this project, it is your responsibility to verify that your use of each data source complies with its terms of service** — especially for the scraped Zillow rent data, which is included in the repo as a snapshot and may not be redistributable.

## Quick reference

| Source | Live or pre-computed? | What it provides | Attribution needed? | License / terms |
|---|---|---|---|---|
| Supabase Auth | Live | Sign-in gate, session management, user count | No (service) | [Supabase ToS](https://supabase.com/terms) |
| Anthropic Claude API | Live | Per-neighborhood summaries, overview, chat | No (service) | Commercial API, per-token |
| Google Maps Directions API | Live | Commute routes (transit + walking) | Required ("powered by Google") | [Google Maps Platform ToS](https://cloud.google.com/maps-platform/terms) |
| Google Maps JavaScript API | Live | Map rendering on results page | Required | Same |
| Google News RSS | Live (cached 15m) | Latest Boston headlines | Link back to publisher | [Google News ToS](https://news.google.com/) |
| MBTA v3 API (alerts) | Live (cached 3m) | Service alerts for preferred lines | Suggested ("data from MBTA") | Public domain, [MBTA developer portal](https://www.mbta.com/developers) |
| MBTA v3 API (stops/routes) | Pre-computed | Station names, line coverage, bus routes | Same | Same |
| Walk Score API | Pre-computed | Walk / transit / bike scores | Required per [Walk Score ToS](https://www.walkscore.com/tile/) | Free tier for non-commercial use |
| Google Places API | Pre-computed | Amenity counts (restaurants, nightlife, gyms, grocery, parks) | Required | Same as Google Maps Platform |
| Zillow rent snapshots | Pre-computed (snapshot only) | Median studio / 1BR / 2BR rent per neighborhood | **Verify before redistributing** | [Zillow ToS](https://www.zillow.com/z/corp/terms/) — see warning below |
| Boston Open Data + FBI UCR | Pre-computed | Safety scores and trends | Recommended | Public domain |
| US Census ACS | Optional, pipeline | Demographic context (if queried) | Recommended | Public domain |

## Boston City Guide

The public guide at `/guide` combines dated reporting with live headlines. [Boston.com restaurant openings](https://www.boston.com/tag/restaurant-openings/feed/) and [BPL news](https://www.bpl.org/news/feed/) refresh on request after an hour. Each publisher contributes up to two headlines from the last 90 days. The guide still works when either feed is unavailable. Dated features in `lib/guideOpenings.ts` point to the reporting behind each entry and move below the headlines once the newest opening is 90 days old.

Museum prices, eligibility and booking steps were checked December 15, 2026 against [Boston Public Library](https://www.bpl.org/museum-passes/), its [reservation calendar](https://bpl.libcal.com/passes) and the venue pages linked in `lib/museumGuide.ts`. Only the reservation system can confirm availability. Tour verdicts are editorial. Each tour links to its operator or public guide in `lib/bostonTours.ts`. Recheck seasonal service and prices when updating the guide. The Harbor Loop outing uses the [state fare announcement](https://www.mass.gov/news/governor-healey-celebrates-new-mbta-harbor-loop-ferry-service) and [MBTA timetable](https://www.mbta.com/schedules/Boat-F10/timetable). Photo sources, authors and licenses are stored in `components/guide/photos.json` and displayed on the page.

## Greater Boston hospitals and urgent care

The public directory at `/care` covers 16 hospital emergency departments and 19 urgent care sites selected across Greater Boston. Contact information, entrance notes and age restrictions in `lib/careHospitals.ts` and `lib/careUrgent.ts` were checked on December 15, 2026. Each site links to the provider. Additional references are listed in the source records. Check provider pages again before updating. The directory links to [Massachusetts guidance on where to get care](https://www.mass.gov/info-details/where-to-go-for-medical-care-when-you-are-sick-or-hurt). It does not track capacity or predict wait times.

Map pins use the [hospital layer](https://www.mass.gov/info-details/massgis-data-hospitals) and [master address points](https://www.mass.gov/info-details/massgis-data-master-address-data-statewide-address-points-for-geocoding) from MassGIS (Bureau of Geographic Information), Commonwealth of Massachusetts EOTSS. Two storefronts use their providers’ published coordinates. Run `node scripts/geocode-care.mjs` with Node 22.18 or later after changing addresses. Review unresolved matches and the provider exceptions in the script. Distance sorting uses straight-line miles from the selected neighborhood’s center. Directions use the provider’s street address because a map point may represent a building or campus. No device location is requested.

## Boston City Data

The public page at `/data` uses eight locally hosted briefings from [Boston Public Data Analysis](https://github.com/Dharit13/boston_public_data_analysis), based on [Analyze Boston](https://data.boston.gov/). It links to the exact source commit and shows its date. Each report supplies an annual total and three related measures. These measures can overlap and need not sum to the total. The chart, table and CSV use the same complete years. The payroll series is in nominal billions, with a separate series in constant 2024 dollars. The CSV converts all currency columns to dollars and exports failure rates as percentages. For a local rebuild of the annual figures from the bundled briefing scripts, run `npm run sync:city-data -- --local`.

To refresh, review the upstream commit in a trusted local clone and run `npm run sync:city-data -- /path/to/boston_public_data_analysis` from this app. The script reads committed files under `docs/` at the clone’s HEAD, checks the expected report structure and writes `public/briefings/` and `lib/citySeries.json`. It never writes to the source repository. The imported HTML includes executable scripts, so review changes before publishing. The import applies a shared report menu, headline and expandable coverage note, loads the local Chart.js package and shared theme, and prevents an infinite re-sort loop. Verify the dated editorial notes in `components/data/CityData.tsx` and `app/data/page.tsx` against any replacement reports and run the tests after importing.

## Where to go in Greater Boston

The 63 places and clubs in `lib/wherePlaces.ts`, `lib/whereFood.ts` and `lib/whereNights.ts` are editorial picks by occasion. Venue, park and club links were checked December 15, 2026. Local reporting includes [Eater Boston’s café guide](https://boston.eater.com/maps/best-cafes-boston), [Eater’s essential restaurants](https://boston.eater.com/maps/best-restaurants-boston-38) and [Boston Magazine’s restaurant picks](https://www.bostonmagazine.com/restaurants/2026/07/10/best-of-boston-2026-restaurants/). Recheck details with the linked operators when updating entries, especially [running routes](https://www.frontrunnersboston.org/), [training sessions](https://heartbreak.run/pages/boston) and [weekly meetups](https://notchrunclub.com/).

`lib/cityHallEvents.ts` reads the public [Boston events calendar](https://www.boston.gov/events), its Downtown filter and [City Hall galleries](https://www.boston.gov/departments/arts-and-culture/city-hall-galleries) with 30-minute revalidation. Only matching venues on the returned calendar pages and current or upcoming exhibitions are included. The city links remain usable if a feed is unavailable. Bookmarks stay in local storage. The guide footer lists sources and licenses for the category photos in `components/where/photos.ts`.

## Food halls and food courts

The public guide at `/food-halls` covers a selection of Greater Boston halls, markets and food courts. The editorial picks, addresses, venue links and opening reports in `lib/foodHalls.ts` were checked December 15, 2026. Only venues with a sourced opening date appear in the 2026 openings filter. The T badges use parent station IDs in `lib/mbtaStops.ts`. The map links leave the starting point up to the visitor.

Vendor previews use seven official directories in `lib/foodHallVendors.ts`, including the [High Street Place directory](https://www.highstreetplace.com/food-and-beverage/). The server revalidates the sources on request after six hours. Some listings are partial. A slow or unavailable directory hides only that preview. Menu suggestions are reviewed separately. The [Boston Public Market photograph](https://commons.wikimedia.org/wiki/File:Boston_Public_Market_Q%27s_Nuts.jpg) by NewtonCourt is resized and cropped for display under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Boston Resources

The public resource directory in `lib/bostonResources.ts` links directly to city services, transportation providers, community organizations and newsrooms. The [Greenway schedule](https://www.rosekennedygreenway.org/food) covers food trucks along the Rose Kennedy Greenway. The [Boston food truck program](https://www.boston.gov/departments/small-business-development/food-trucks) publishes separate citywide season and vendor information.

The news panel links to dated headlines from the [WBUR news feed](https://rss.wbur.org/news/rss) and [City of Boston feed](https://www.boston.gov/rss/news). It revalidates on request after 15 minutes, displays up to three recent items per source and keeps the publisher links available during outages.

Photographs come from Wikimedia Commons. [Food trucks in Boston](https://commons.wikimedia.org/wiki/File:Food_trucks_in_Boston_-_2024_-_DSC3955_%2854192945616%29.jpg) by Jan Mark Holzer is [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). [Food stands in Copley Square](https://commons.wikimedia.org/wiki/File:Food_stands_in_Copley_Square_-_Boston,_MA_-_DSC04787.jpg) by Daderot is [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Both are resized and cropped for display.

## Greater Boston education guide

The public guide features 24 colleges and universities and 24 K–12 schools in the 14 municipalities covered by the neighborhood guides. It is a selection across locations, sectors and grade levels. Placement in the guide has no bearing on admissions or eligibility.

The college list defaults to [EduRank’s March 2026 Massachusetts ranking](https://edurank.org/geo/massachusetts/). Statewide numbers stay the same after filtering. The three campuses absent from this edition follow the ranked schools alphabetically. [EduRank’s methodology](https://edurank.org/methodology/) weighs research performance, external visibility and alumni impact. [The Ivy League](https://ivyleague.com/sports/2017/8/13/HISTORY_0813173057.aspx) lists its members. Each college’s academic highlight links to its own program page.

- [MassGIS colleges and universities](https://www.mass.gov/info-details/massgis-data-colleges-and-universities) from October 2026, [Massachusetts Department of Higher Education](https://www.mass.edu/foradmin/closures/home.asp) and individual institution websites inform the campus records in `lib/colleges.ts`. Study areas are examples.
- The November 2026 [MassGIS school data](https://www.mass.gov/info-details/massgis-data-massachusetts-schools-pre-k-through-high-school) reflects state school profiles from October 23. Each selected school in `public/data/boston-schools.json` links to its DESE profile. Run `python3 scripts/fetch-boston-schools.py` with GeoPandas to refresh the existing selection. The script stops if a selected name, city or organization ID has changed.
- Map tiles and geographic context come from [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Directions open in Google Maps.
- Campus photos are resized and compressed Wikimedia Commons files. [Gasson Hall in Autumn](https://commons.wikimedia.org/wiki/File:Gasson_Hall_in_Autumn.jpg) by BCLicious is [CC0](https://creativecommons.org/publicdomain/zero/1.0/). [MIT Killian Court](https://commons.wikimedia.org/wiki/File:MIT_Killian_Court.jpg) by Madcoverboy at English Wikipedia is [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). [Widener Library](https://commons.wikimedia.org/wiki/File:Widener_Library,_Harvard_University.jpg) by Kenneth C. Zirkel is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Live sources (hit at request time)

### Supabase Auth

- **Endpoint:** `https://<project-ref>.supabase.co/auth/v1`
- **Used by:** [proxy.ts](./proxy.ts), [lib/supabase/server.ts](./lib/supabase/server.ts), [lib/supabase/client.ts](./lib/supabase/client.ts), [app/sign-in/page.tsx](./app/sign-in/page.tsx), [app/auth/callback/route.ts](./app/auth/callback/route.ts)
- **Env vars:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Providers:** Google, GitHub (OAuth 2.0)
- **Attribution:** Not required (service)
- **Notes:** Visitors can browse Explore previews and City of Champions. Full guides and personalized matches require sign-in when Supabase is configured. Rate limiting on AI routes is keyed on `user.id` (20 req/hour). Also provides a public user-count RPC (`get_total_users`) used for social proof on `/sign-in` — see the SQL migration at [supabase/migrations/001_get_total_users.sql](./supabase/migrations/001_get_total_users.sql).

### Anthropic Claude API

- **Endpoint:** `https://api.anthropic.com/v1/messages`
- **Model:** `claude-haiku-4-5-20251001`
- **Used by:** [app/api/ai-summary/route.ts](./app/api/ai-summary/route.ts), [app/api/ai-overview/route.ts](./app/api/ai-overview/route.ts), [app/api/chat/route.ts](./app/api/chat/route.ts)
- **Env var:** `ANTHROPIC_API_KEY` — [get one here](https://console.anthropic.com/settings/keys)
- **Rate limit:** 20 requests per hour per authenticated user (enforced by [lib/rateLimit.ts](./lib/rateLimit.ts), backed by Upstash Redis, keyed on `user.id`)
- **Notes:** Haiku is used everywhere for cost — the three AI routes are bounded at 200, 300, and 600 output tokens respectively. The chat route uses streaming (SSE). All prompts are built from the static neighborhood dataset, not from any external source.

### Google Maps Directions API

- **Endpoint:** `https://maps.googleapis.com/maps/api/directions/json`
- **Used by:** [app/api/commute/route.ts](./app/api/commute/route.ts)
- **Env var:** `GOOGLE_MAPS_API_KEY` (server-side)
- **Parameters:** Origin lat/lng, destination address, `mode=transit` and `mode=walking` in parallel, `departure_time` set to the next weekday 8:30 AM
- **Usage in app:** If the user has `officeDays > 2`, the results page batches requests for all 44 neighborhoods and picks the fastest transit route, falling back to walking only if no transit route exists
- **Attribution requirement:** Google Maps Platform requires a "powered by Google" attribution visible on any page that renders results derived from their API — currently this is implicit via the Google Map embed. If you use the commute API without rendering a Google Map, add the attribution text manually.

### Google Maps JavaScript API

- **Used by:** [components/results/NeighborhoodMap.tsx](./components/results/NeighborhoodMap.tsx)
- **Env var:** `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` (client-side — restrict by HTTP referrer in Google Cloud Console)
- **Renders:** Recommendation pins, selected neighborhood highlight, optional office marker
- **Notes:** The map is dynamically imported with `ssr: false` to avoid SSR issues with the Google Maps runtime.

### Google News RSS

- **Endpoint:** `https://news.google.com/rss/search?q=Boston&hl=en-US&gl=US&ceid=US:en`
- **Used by:** [app/api/news/route.ts](./app/api/news/route.ts)
- **Parsed by:** [lib/news.ts](./lib/news.ts) using `fast-xml-parser`
- **Env var:** None
- **Cache:** Next.js `revalidate: 900` (15 minutes)
- **Rendering:** [components/results/NewsPanel.tsx](./components/results/NewsPanel.tsx) shows up to 8 items, sorted latest first, with a clickable link to the publisher
- **Attribution:** Each item displays its source (e.g., "WCVB", "MassLive"), and clicking the title deep-links to the publisher's site via the Google News redirect

### MBTA v3 API

- **Endpoint:** `https://api-v3.mbta.com/alerts`
- **Used by:** [app/api/mbta-alerts/route.ts](./app/api/mbta-alerts/route.ts)
- **Env var:** None (the v3 API allows unauthenticated requests with a lower rate limit)
- **Cache:** Revalidate 180 seconds
- **Filter:** Only alerts with `severity >= 3`; excludes `ELEVATOR_CLOSURE` / `FACILITY_CLOSURE` effects
- **Rendering:** [components/results/MbtaAlertsPanel.tsx](./components/results/MbtaAlertsPanel.tsx) shows alerts for the lines the user selected in the wizard
- **Attribution:** MBTA data is public domain. A soft "data from MBTA" line is suggested but not legally required.

## Pre-computed sources (baked into `neighborhoods.json`)

These are fetched by the pipeline scripts and written into [public/data/neighborhoods.json](./public/data/neighborhoods.json). The app itself never calls them at runtime.

### MBTA v3 API — stations and bus routes

- **Endpoints:** `https://api-v3.mbta.com/stops`, `https://api-v3.mbta.com/routes`
- **Fetched by:** [scripts/fetch-real-data.ts](./scripts/fetch-real-data.ts) (run with `--mbta`)
- **Fields populated:** `neighborhood.mbtaLines`, `neighborhood.mbtaStations`, `neighborhood.busRoutes`
- **License:** Public domain

### MBTA station and route map

The [MBTA GTFS feed](https://cdn.mbta.com/MBTA_GTFS.zip) supplies the December 14, 2026 snapshot (Winter 2027, version D). [Station data](./lib/mbtaStops.ts) groups platforms by GTFS parent station, with distinct IDs for street stops. [Line colors](./lib/mbtaLines.ts) follow `routes.txt` with one adjustment. The Orange Line uses a deeper orange (`#FA6400`) to distinguish it from yellow bus badges. [Map and routing](./lib/mbtaTransit.ts) use the stop order in representative trips from `route_patterns.txt` and `stop_times.txt`. Map segments connect stations directly. The map represents scheduled service and does not track temporary detours.

[Neighborhood connections](./lib/neighborhoodTransit.ts) show one entry per station. The gallery highlights a recognizable local stop or a nearby station, keeping every serving line on the same row. Walking estimates assume three miles per hour from the neighborhood center using straight-line distance. The station snapshot and branch definitions are separate from the neighborhood API refresh. Update both from the same feed when the network changes.

### Logan Airport and regional rail

[Regional travel](./lib/regionalTravel.ts) measures straight-line miles from each guide’s center to the nearest [Logan terminal](https://www.massport.com/logan-airport/getting-to-logan/public-transportation) arrivals curb on the SL1, Amtrak station and MBTA Commuter Rail station. These distances can cross water and differ from travel routes.

[Station coordinates and services](./lib/regionalStations.ts) come from the [MBTA GTFS feed](https://cdn.mbta.com/MBTA_GTFS.zip) dated December 14, 2026 and the [Amtrak GTFS feed](https://content.amtrak.com/content/gtfs/GTFS.zip) dated December 15, 2026. For each rail route, join trips and passenger stop times to parent stations. Include regular weekday and weekend MBTA services. Keep stations within 20 miles of downtown Boston (42.36, −71.06). When refreshing, check the nearest stations for all guides against the full feeds.

### Walk Score API

- **Endpoint:** `https://api.walkscore.com/score`
- **Fetched by:** [scripts/fetch-real-data.ts](./scripts/fetch-real-data.ts)
- **Fields populated:** `neighborhood.walkScore`, `neighborhood.transitScore`, `neighborhood.bikeScore`
- **Terms:** Walk Score offers a free tier for non-commercial use. **Required attribution** is a "Walk Score" link visible somewhere on any page that shows the score. The pre-computed values are committed into `neighborhoods.json` — if you publish your deployment, add the attribution to the footer of your neighborhood profile page.
- **Get a key:** https://www.walkscore.com/professional/api.php

### Google Places API

- **Endpoint:** `https://maps.googleapis.com/maps/api/place/nearbysearch/json`
- **Fetched by:** [scripts/fetch-real-data.ts](./scripts/fetch-real-data.ts) (run with `--places`)
- **Fields populated:** `neighborhood.amenities` (restaurants, nightlife, gyms, grocery, parks)
- **Methodology:** The pipeline uses two radii — a "tight" 400m radius for dense-area differentiation and a "full" 1km radius for coverage. The tight counts feed into lifestyle-profile derivation (e.g., 15+ bars in 400m = nightlife-heavy).
- **Terms:** Google Maps Platform ToS; attribution required

### Zillow rent snapshots

- **Files:** [public/data/zillow-rent-snapshot-2026-04-09.md](./public/data/), [public/data/zillow-*.csv](./public/data/), plus historical subdirectories `2022/`, `2023/`, `2024/`
- **Fields populated:** `neighborhood.rent.studio`, `neighborhood.rent.oneBr`, `neighborhood.rent.twoBr` (each as `[low, high]` ranges)
- **Methodology:** See the markdown methodology files next to each snapshot for how the numbers were collected and normalized.

⚠️ **Legal warning:** Zillow's terms of service restrict automated scraping and redistribution of their data. The snapshots in this repository are historical and were collected for research purposes. **Before publishing this repo publicly or using it commercially, you should:**

1. Review the current [Zillow terms of service](https://www.zillow.com/z/corp/terms/)
2. Consider replacing the Zillow data with a source that permits redistribution — for example:
   - [HUD Fair Market Rent](https://www.huduser.gov/portal/datasets/fmr.html) (public domain)
   - [Apartment List Rent Estimates](https://www.apartmentlist.com/research/category/data-rent-estimates) (public, with attribution)
   - [Census ACS B25064 (median gross rent)](https://api.census.gov/data/2022/acs/acs5) (public domain)
3. If you keep the Zillow snapshot, make it clear in your UI that the numbers are an outdated research snapshot, not live listings.

The pre-computed nature of the data at least means your deployed app doesn't hit Zillow at request time — the scraping risk is in the pipeline, not the app.

### Boston Open Data + FBI UCR — crime

- **Sources:**
  - Boston: https://data.boston.gov/dataset/crime-incident-reports
  - FBI UCR: https://crime-data-explorer.fr.cloud.gov/api (for suburbs)
- **Fetched by:** [scripts/fetch-real-data.ts](./scripts/fetch-real-data.ts) (run with `--crime`)
- **Fields populated:** `neighborhood.safety` (0–100), `neighborhood.safetyTrend` (improving / stable / declining)
- **Methodology:** The pipeline normalizes incident rates per 100k population across all neighborhoods and scales the result into a 30–95 safety band, then classifies trend based on year-over-year change. See script source for the exact formula.
- **License:** Public domain — both datasets are open government data.

### US Census American Community Survey (optional)

- **Endpoint:** `https://api.census.gov/data/2021/acs/acs5`
- **Fetched by:** [scripts/fetch-real-data.ts](./scripts/fetch-real-data.ts) when demographic context is needed
- **License:** Public domain

## Pre-computed data files in the repo

Everything under [public/data/](./public/data/) is either committed output of the pipeline or input the pipeline consumes:

| File | What it is | Source |
|---|---|---|
| `neighborhoods.json` | The 44-neighborhood dataset — the main thing the app reads | Pipeline output |
| `boston-neighborhoods.geojson` | Neighborhood polygon boundaries (Boston proper) | City of Boston open data |
| `ma-towns.geojson` | Town polygons for inner-ring suburbs | MassGIS |
| `zillow-rent-snapshot-2026-04-09.md` | Methodology notes for the April 2026 rent snapshot | Manual |
| `zillow-*.csv` | Raw rent data per neighborhood | Zillow (see warning above) |
| `2022/`, `2023/`, `2024/` | Historical Zillow snapshots | Zillow |

## City of Champions

[More local champions](./components/champions/archiveStories.ts) pairs five seasons with photographs from the same year, plus a reproduction of the [1914 World Series program](https://commons.wikimedia.org/wiki/File:1914_Braves.png). Each caption identifies the scene, which may show a regular-season game. The sports timeline marks each distinct year in the [local honors archive](./lib/otherChampions.ts), including cups and regular-season awards. These records are separate from the four featured teams’ title count.

The [local team directory](./lib/localTeams.ts) links to official team or league schedules and profiles. Venue notes reflect information available on December 15, 2026. Check [Legacy FC’s 2027 home venue](https://bostonlegacyfc.com/blogs/press/boston-legacy-fc-launches-two-year-season-ticket-memberships), the [Fleet’s arena schedule](https://www.thepwhl.com/en/teams/boston-fleet/schedule) and each league’s touring stops when a new season starts. Flags are saved in the visitor’s browser.

The [four featured teams](./lib/championships.ts) and [additional champions](./lib/otherChampions.ts) each link to their records. The women’s club results also draw on the US Women’s Rugby Foundation’s [1980s](https://www.uswrf.org/museum-1980s) and [1990s](https://www.uswrf.org/museum-1990s) records and USA Ultimate’s [Brute Squad history](https://usaultimate.org/club/teams/boston-brute-squad/) and [2026 championship results](https://usaultimate.org/news/2026/10/national-champions-crowned-in-san-diego/). The page’s [photo credits](./components/champions/ChampionsArchive.tsx) list the authors, source files, and licenses for the sports photographs.

## Dependencies that ship with the app

These are npm packages, not external data — but they're worth noting for attribution purposes:

- **[components/ui/pixel-trail.tsx](./components/ui/pixel-trail.tsx)** and **[components/ui/gooey-filter.tsx](./components/ui/gooey-filter.tsx)** — visual effects adapted from **[Fancy Components](https://fancycomponents.dev)** by Daniel Petho ([github.com/danielpetho/fancy](https://github.com/danielpetho/fancy), MIT License). Attribution comments are at the top of each file.

## If you want to refresh the data

Run the pipeline with whichever flag(s) you need:

```bash
# Pull new MBTA station / bus route data
npx tsx scripts/fetch-real-data.ts --mbta

# Refresh rent data (requires manually updating the CSVs first)
npx tsx scripts/fetch-real-data.ts --rent

# Refresh crime data
npx tsx scripts/fetch-real-data.ts --crime

# Refresh amenity counts
npx tsx scripts/fetch-real-data.ts --places

# Run everything
npx tsx scripts/fetch-real-data.ts --all
```

Note: `--places` requires a `GOOGLE_MAPS_API_KEY` with the Places API enabled, and `--crime` may require a Boston Open Data API token depending on rate limits. Check the script source for the exact requirements.

## Summary: attribution checklist before you deploy

If you publish a live deployment of this app, make sure your UI includes visible attribution for:

- [ ] **Google Maps** — satisfied by the map embed itself, but check that the "Powered by Google" badge is visible
- [ ] **Walk Score** — add a footer link wherever walk/transit/bike scores are shown
- [ ] **MBTA** — optional but polite ("MBTA alerts provided by api-v3.mbta.com")
- [ ] **News sources** — already handled per-item by `NewsPanel`
- [ ] **Zillow** — **either add attribution per their ToS, or replace the data source**
- [ ] **Anthropic** — no attribution required, but you may want to disclose "AI summaries by Claude" to users for transparency

## The Scene

[Boston OGs](./lib/bostonOGs.ts) groups 18 Boston places into six categories. Each links to a venue or local reporting, including [Eater’s history of three pizzerias](https://boston.eater.com/2019/7/23/20679251/boston-pizza-galleria-umberto-pizzeria-regina-santarpios), [Mission Hill Gazette on Mike’s Donuts](https://missionhillgazette.com/2026/01/02/mikes-donuts-a-classic-donut-shop-offering-more-than-just-sweet-treats/) and [Wally’s jam sessions](https://wallyscafe.com/ritual/). The linked readings and storefront photos change with the category. Shared North End stops use a single bookmark.

The separate Legacy businesses list uses the [city’s published award winners](https://www.boston.gov/departments/small-business/legacy-business-program). Its seven [editorial categories](./lib/legacyCategories.ts) cover the 120 names listed on December 15, 2026. New names remain visible in All categories until reviewed. The city supplies the award year and neighborhood.

[Local picks](./lib/sceneGuides.ts) pairs walks and recommendations with [public listings](./lib/localSources.ts). The six neighborhood walks open in Google Maps with stops in guide order. The editorial notes link to venues, historical sites and local reporting including [WBUR’s visit to three North End bakeries](https://www.wbur.org/news/2023/12/21/cannoli-italian-boston-north-end-mikes-pastry-bovas), [BU Today’s secondhand guide](https://www.bu.edu/articles/2026/thrift-stores-boston/) and [Eater Boston’s classic restaurants](https://boston.eater.com/maps/classic-boston-restaurants-map). [Bova’s FAQ](https://bovabakeryboston.net/faqs/) lists the bakery’s hours. Bringing cash to Modern Pastry is an editorial tip.

The server checks five sources in parallel and revalidates cached responses on request after one hour. The [City of Boston](https://www.boston.gov/departments/small-business/legacy-business-program) lists annual Legacy Business award recipients by neighborhood. Awards reflect the year of recognition and do not guarantee current opening hours. The [Freedom Trail Foundation](https://www.thefreedomtrail.org/trail-sites) supplies the walking order. [Coolidge After Midnite](https://coolidge.org/programs/after-midnite), [The Brattle](https://brattlefilm.org/) and the public calendar linked by [Brighton Bazaar](https://linktr.ee/thebrightonbazaar) supply Boston-local dates. For the Bazaar, only confirmed, standalone events with UTC start times are imported. If a source is unavailable or has no upcoming dates, its direct link stays available.

The guide photographs come from Wikimedia Commons and Unsplash. The guide data records the original file, photographer and license, also available under **Local photography** on the page. The photos are resized and cropped for display. The vintage rack illustrates the category and does not depict a listed shop.

[Events](./lib/cityEvents.ts) and [thrift shops](./lib/cityThrift.ts) are editorial selections checked against the linked organizers, venues and retailers in December 2026. These lists need periodic updates. Times are local to Boston. The guide shows each event’s next listed day, drops expired dates and treats Friday through Sunday as the weekend. Prices and ticket availability can change. See [the artwork notes](./docs/scene-artwork.md) for the Framer reference and illustrations.
