# Test cases – Shqipëria Ime

Tested by: Kujtim Alimehmeti ·  Version: v5

Fill in "Actual result" and "Pass/Fail" after running each test yourself.

| # | Page | Test | Steps | Expected result | Actual result | Pass/Fail |
|---|---|---|---|---|---|---|
| 1 | Explore | Search | Type "shkoder" in Search | Shkodër and Theth (Shkodër county) are shown, "2 of 15 destinations" | | |
| 2 | Explore | Empty state | Type "zzz" in Search | "No destinations match your search" with a reset button | | |
| 3 | Explore | Filter and sort | Choose Beach, sort "Price: low to high" | 4 beach destinations, cheapest first | | |
| 4 | Favorites | Saved after refresh | Click a heart on Explore, press F5 | The heart stays filled, Favorites shows the destination | | |
| 5 | Planner | Invalid dates | Arrival 10 June 2027, departure 5 June 2027, Save | "Departure must be at least one day after arrival." | | |
| 6 | Planner | Invalid travelers | Travelers 0, Save | "Travelers must be a whole number from 1 to 12." | | |
| 7 | Planner | Nights change the cost | Add Berat, press + on nights | Accommodation and total in the summary go up | | |
| 8 | Planner | Over budget | Budget €100 with 2 stops, Save | Red warning "Over budget by …" | | |
| 9 | Integration | Destination → Planner → Budget | "Add to trip" on Valbona, open Planner, open Budget | Valbona appears in the itinerary and in the cost table | | |
| 10 | Contact | Validation | Press "Send inquiry" with empty fields | Error message under each required field, nothing is sent | | |

## Browsers and screen sizes

| Browser | 1440 px | 768 px | 375 px | Notes |
|---|---|---|---|---|
| Chrome | | | | |
| Firefox | | | | |
