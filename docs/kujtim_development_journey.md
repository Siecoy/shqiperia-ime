# Kujtim's Development Journey

## Pages and File Structure

My work covers three user-facing pages, a stylesheet, and a testing log, all powered by `js/trip.js` for shared trip state, validation, and cost calculations.

| File / Page | Purpose | Scripts |
| :--- | :--- | :--- |
| **`planner.html`** | Trip dates, traveler count, budget, and a multi-stop itinerary with a live summary. | `js/planner.js`, `js/trip.js` |
| **`budget.html`** | Per-stop cost table, transport choice, day-by-day summary, and print view. | `js/budget.js`, `js/trip.js` |
| **`about.html`** | Project background, interactive FAQ, and a validated contact form. | `js/contact.js`, `js/trip.js` |
| **`css/planner.css`** | Layout and styling for forms, itinerary panels, and the cost table. | — |
| **`docs/testing.md`** | 10 functional test cases with pass/fail results. | — |

## Version-by-Version Progress

| Version | Core Milestones | My Personal Additions |
| :--- | :--- | :--- |
| **v1** | Plain HTML for all three pages: labeled inputs, `<details>` FAQ, and contact form (no CSS/JS). | — |
| **v2** | Added `planner.css` with responsive grids, panels, cost table, and mobile menu using shared color variables from `main.css`. | Increased spacing between form fields (`--space-3` to `--space-4`). |
| **v3** | Built the `localStorage`-backed itinerary (add/remove stops, nights, activities) using 3 placeholder destinations. | Added Durrës as a fourth test destination. |
| **v4** | Added trip validation, cost formulas, a 3-tier budget warning, the Budget page, and contact validation. | Added a 500-character limit to contact messages. |
| **v5** | Merged with Rubin's branch to use `data.js` (15 destinations), `main.js`, and `main.css`, replacing the test list so "Add to trip" feeds into my planner. | Added an extra question to the FAQ. |

## Key Technical Decisions

* **Contract-first integration:** We defined shared destination IDs, `localStorage` keys (`itinerary`, `trip`, `favorites`, `inquiries`), and stop objects (`{ id, nights, activityIds }`) in `docs/contract.md` before coding, ensuring seamless integration in v5.
* **Lightweight stop storage:** Each stop stores only `id`, `nights`, and `activityIds`, allowing single-line saving via `JSON.stringify` and on-demand lookups via `findDestination(id)`. Fallback parsing (`|| []`) handles empty storage cleanly without `try/catch`.
* **Event delegation & native HTML:** A single click listener on the itinerary container handles `plus`, `minus`, and `remove` buttons across `innerHTML` re-renders, while `<details>` and `<summary>` power the FAQ without JavaScript.
* **Unified validation (`novalidate`):** Disabling native browser bubbles lets `showError()` display consistent inline messages across both the trip and contact forms.
* **Cost and validation rules:**
  * **Accommodation & Activities:** `nightly rate × nights × rooms` (2 travelers/room) plus `activity rate × travelers`.
  * **Distance & Transport:** Straight-line distance $\times 1.3$ starting/ending in Tirana. Bus at €0.05/km per person; own car at €0.11/km; rental car at €35/day + fuel (1 car per 4 travelers).
  * **Boundaries & Alerts:** Future arrival date, $\ge 1$ night stay, 1–12 travelers, $\ge €50$ budget, and 1–14 nights per stop. Budget status turns green (within budget), yellow ($< 10\%$ remaining), or red (over budget with exact excess).

## Challenges and Solutions

* **Unrelated Git histories:** Starting on a separate laptop prevented a standard GitHub PR. Rubin merged my work via `git merge --allow-unrelated-histories` into `final` with zero file conflicts.
* **Missing styles after v5:** Linking Rubin's `main.css` appeared unstyled locally until I ran `git switch final` to pull in his files.
* **Preserving custom edits:** Copying new blueprint versions overwrote earlier tweaks, so I used `git diff` after each update to spot and reapply my changes.
* **Unsaved changes & Cloudflare cache:** After forgetting to save before a commit, I relied on `git status` to verify edits. To bypass Cloudflare's JS cache on the live site, I versioned the script URL (`js/main.js?v=2`).

## Testing

All 10 test cases in `docs/testing.md` were verified in Chrome and Firefox across mobile (`375 px`), tablet (`768 px`), and desktop (`1440 px`) viewports.

