# Greater Boston website audit

December 15, 2026 · Local guest and signed-out previews

## Summary

The biggest usability problems appeared between steps. A renter could get sample recommendations without realizing it, clear a search and land back at the hero, or scroll through eight results to reach the map. I kept the existing design and guide categories and fixed these transitions.

**The mobile shortlist is the best place to see the changes.** At 390 pixels wide, the map started about 3,622 pixels down the page in the test run. Map now sits next to Filters. The selected neighborhood stays active as you use Previous, Next, Map and List. Two comparison columns fit together at 320 pixels. Longer comparisons scroll horizontally and keep the metric names in view.

## Findings and changes

| Priority | Area | Finding | Change and verification |
| --- | --- | --- | --- |
| High | Matching | The selected rent tier and the shortlist cap could disagree. An unknown address could silently use Downtown Crossing. | Applied the same tier limits as the questionnaire. Tests cover all three tiers and unresolved destinations. Unresolved trips show an explanation and omit commute times. |
| High | Shortlist | Missing answers looked personalized. Failed or empty data could leave a loading screen indefinitely. | Clearly labeled sample matches and their cap. Added retry, an alternate route to the gallery and a separate no-match state. Tested failures with simulated responses. |
| High | Map and comparison | Filters were inaccessible at phone widths. The map was below the cards, a floating button could cover attribution and a second comparison column was cut off. | Added a mobile view switch, in-page Q&A control and direct comparison shortcut. Tested selection across views, keyboard focus and two full columns at 320 and 390 pixels. |
| High | Search and saved items | Clearing an empty mobile search jumped to the hero. Removing an item from filtered saved lists could drop focus onto the page. | Restored the search position after the list resized. Removing a save now moves focus to a nearby item or the empty-state action. Verified with gallery interactions and guide regression tests. |
| Medium | Home and navigation | The ribbon placed 28 moving links before the pause control. Some headers sat inside the main landmark. Several pages shared the same title. | Moved playback controls earlier in keyboard order, added skip controls and separated page landmarks. Confirmed the homepage skip link focuses the first guide section below the sticky header. The 66 pages have distinct titles. |
| Medium | Sign-in and dialogs | Signed-out Shortlist visitors saw an unexplained gallery. Closing a neighborhood preview could lose focus. | Added a destination-specific prompt and restored focus to the opening button. Checked Escape on Financial District and the displayed State stop with Orange and Blue lines. |
| Medium | Neighborhoods and pricing | Guide sections started fully transparent until JavaScript ran. Rent range midpoints were called medians. | Kept guide text visible at first render, honored reduced motion and labeled estimates in the preview and profile. Current rental listings remain separate. No price data was refreshed. |
| Medium | Results and Q&A | The summary could disappear while someone was clicking a card. A failed summary could leave no useful explanation. | The summary now loads when expanded. It can fall back to the local top match, rent and available travel time. Retested immediate comparison clicks and simulated unavailable services. |
| Medium | Care, education, resources and City Guide | Map clusters and several directory controls lacked keyboard feedback. Focus could be lost after filtering. | Added named, keyboard-operable map controls and focus or result announcements. Opened a Back Bay clinic popup, searched for Harvard and parking, and checked the campus map. |
| Medium | Outings and sports | History navigation, saved lists, ticket movement and delayed food-hall vendor data could give confusing results. | Fixed selection and focus when lists change, honored reduced motion and distinguished loading from unavailable vendor data. Checked all 13 food halls and 12 outing categories, Local Picks, Boston OGs and team switching. |
| Medium | City Data | Report tabs, sorting, charts and payroll controls were difficult to use without a mouse or visual chart interpretation. | Added keyboard tabs, sorting controls, named fields, main landmarks, skip links and expandable data tables for 121 charts. Rebuilt from the same source revision and verified all eight data files and the series snapshot were unchanged. |
| Medium | Missing pages | Invalid addresses led to a generic error or the sign-in gallery. | Added a branded missing-page view with Home and City Guide links. Invalid links now return a 404 even after the signed-out redirect. Confirmed that a valid neighborhood link, Shortlist and a saved questionnaire step still reach sign-in. |

## Verification

| Check | Result |
| --- | --- |
| Page inventory | 66 successful local page responses, comprising 14 fixed application routes, 44 neighborhood profiles and eight reports. No duplicate HTML IDs were detected. |
| Navigation and files | Checked internal destinations and 76 distinct local asset paths in the rendered HTML. The app icon was verified over HTTP. All 57 links depending on client-side selection resolved to 35 distinct choices, which were also checked in the browser. |
| Visual review | All 15 application templates at 320 and 1,280 pixels, with targeted 390- and 1,024-pixel checks. All eight reports at 390 and 1,280 pixels. No page-level horizontal overflow in the measured layouts. |
| Key journey | Completed the four-step Matchmaker with sample preferences, opened the personalized shortlist and tested changing the active neighborhood, returning to Filters, comparison and map selection. Verified signed-out prompts separately. |
| Accessibility | Static axe checks across 23 representative documents returned no violations under the selected WCAG A/AA rules. Browser checks covered keyboard navigation, visible focus, zoom controls, dialogs, search and chart/table switching. The shortlist renders its main content on the client and was checked after loading. |
| Automated regression checks | 413 tests passed in 49 suites. ESLint, the production build, TypeScript and the Git whitespace check passed. |

## Limits and follow-up

- These checks used the local in-app browser at several viewport sizes. A real iPhone, Android device, screen reader and full contrast audit remain useful before making a WCAG conformance claim. Static axe checks excluded color contrast and did not execute the app.
- Google sign-in was checked through the prompt and mocked callback tests. No real Google account was connected. Live AI answers, external bookings, third-party service availability and every outbound URL were outside the end-to-end check.
- All 44 profiles were checked for rendering and internal links. Individual rents, safety scores, opening hours, listings and transit schedules were not independently re-researched. Labeling an estimate improves clarity but does not make a snapshot current.
- The local guest preview permits browsing protected pages. The signed-out preview retained the existing Google account requirements for full guides and personalized matching.

The companion Boston guide comparison covers 12 products and three proposed next steps.
