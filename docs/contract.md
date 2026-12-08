# Interface contract

Agreed at the start so that Rubin's and Kujtim's parts fit together in version 5.

## 1. Destination IDs

Lowercase, no special letters (ë → e, ç → c):

`tirana, berat, gjirokaster, ksamil, sarande, theth, valbona, shkoder, himare, llogara, durres, korce, pogradec, permet, vlore`

## 2. Destination object (one item of the data array)

```js
{
  id: "berat",
  name: "Berat",
  location: "Berat",
  region: "Central",          // North, Central, South, East, Riviera
  category: "History",        // Beach, City, History, Mountain, Nature
  lat: 40.7058, lng: 19.9522, // for the transport distance
  pricePerNight: 35,          // euro per room, 1 room per 2 travelers
  rating: 4.8,
  bestSeason: "Apr–Oct",
  description: "…",
  images: ["img/berat-1.webp", "img/berat-2.webp"],
  alts: ["…", "…"],
  activities: [{ id: "berat-a1", name: "Berat Castle", pricePerPerson: 8, hours: 2 }]
}
```

## 3. localStorage keys

| Key | Owner | Content |
|---|---|---|
| `favorites` | Rubin | `["berat", "theth"]` (array of IDs) |
| `itinerary` | Kujtim | `[{ "id": "berat", "nights": 2, "activityIds": ["berat-a1"] }]` |
| `trip` | Kujtim | `{ "startDate": "2027-06-01", "endDate": "2027-06-08", "travelers": 2, "budget": 1000, "transport": "bus" }` |
| `inquiries` | Kujtim | array of sent contact forms |

Rubin's "Add to trip" button (version 5) adds `{ id, nights: 2, activityIds: [] }` to `itinerary`.

## 4. Design tokens (the same in both CSS files)

```css
:root {
  --color-primary: #0e5e6f;   /* teal: links, main buttons */
  --color-accent: #c8102e;    /* Albanian red: highlights */
  --color-sand: #f4ebdd;      /* section backgrounds */
  --color-bg: #fbf8f3;        /* page background */
  --color-ink: #1d2530;       /* text */
  --color-muted: #55606c;     /* secondary text */
  --font-heading: Georgia, "Times New Roman", serif;
  --font-body: system-ui, "Segoe UI", Roboto, Arial, sans-serif;
}
```

## 5. Files

Each person only edits their own files until version 5.

| Rubin | Kujtim |
|---|---|
| index, explore, destination, favorites (.html) | planner, budget, about (.html) |
| css/main.css | css/planner.css |
| js/data.js, js/main.js, js/home.js, js/explore.js, js/destination.js, js/favorites.js | js/trip.js, js/planner.js, js/budget.js, js/contact.js |
