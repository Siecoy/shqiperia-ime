# Shqipëria Ime – Discover Albania

Responsive travel planner for Albania (ISTE-140 Web & Mobile I, Fall 2026, Option 2: Travel and tourism).
Plain HTML, CSS and vanilla JavaScript, no frameworks and no build step. Built by Rubin Shatku and Kujtim Alimehmeti in five versions. Both parts were developed separately and connected in v5 (see `docs/contract.md`).

- Main site: https://rubin.webandmobile.site
- Travel blog (WordPress): https://kujtim.webandmobile.site

## Features
- 15 destinations rendered from an array of objects in `js/data.js`
- Search (name/location, accent-insensitive), category and region filters, sort by price/rating/name
- Destination details with gallery and lightbox, activities and cost example
- Favorites, itinerary and trip details saved in `localStorage`
- Trip planner: add/remove stops, nights per stop, activities, date and traveler validation
- Budget calculator: accommodation (nights × rooms), activities (× travelers), transport by route distance, over-budget warning, day-by-day summary
- Validated contact form, FAQ, responsive navigation

## Structure
```
index.html, explore.html, destination.html, favorites.html   Rubin
planner.html, budget.html, about.html                         Kujtim
css/main.css       shared base, header, Rubin's pages
css/planner.css    Kujtim's pages (forms, tables, panels)
js/data.js         class Destination + 15 destinations (Rubin)
js/main.js         menu, favorites, cards, messages (Rubin)
js/trip.js         trip details, itinerary (class TripStop), costs (Kujtim)
js/home.js, explore.js, destination.js, favorites.js           Rubin
js/planner.js, budget.js, contact.js                           Kujtim
docs/contract.md   interface contract between both parts
docs/testing.md    test cases
```

## Run locally
Open `index.html` in the browser, or use VS Code **Live Server**.
No local server is needed.

## Deploy (VPS)
```
ssh -i ~/.ssh/oracle_cloudpanel_test ubuntu@130.61.143.252
cd /home/webandmobile-rubin/htdocs/rubin.webandmobile.site
sudo -u webandmobile-rubin git pull origin main
```
`.git` is blocked from web access by the Nginx rule described in the report.
