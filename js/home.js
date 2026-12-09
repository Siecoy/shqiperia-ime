const featuredContainer = document.querySelector("#featured-grid");

const topRated = destinations.slice();
topRated.sort(function (a, b) {
  return b.rating - a.rating;
});

const featured = topRated.slice(0, 8);
featuredContainer.innerHTML = featured.map(createCardHtml).join("");
addFavoriteListeners();

const promoButton = document.querySelector("#promo-btn");

promoButton.addEventListener("click", function () {
  const itinerary = JSON.parse(localStorage.getItem("itinerary")) || [];
  const loop = [
    { id: "berat", nights: 2 },
    { id: "gjirokaster", nights: 2 },
    { id: "ksamil", nights: 3 }
  ];
  let added = 0;

  loop.forEach(function (stop) {
    const alreadyThere = itinerary.some(function (item) {
      return item.id === stop.id;
    });
    if (!alreadyThere) {
      itinerary.push({ id: stop.id, nights: stop.nights, activityIds: [] });
      added++;
    }
  });

  localStorage.setItem("itinerary", JSON.stringify(itinerary));

  if (added > 0) {
    showMessage(added + " stops added. Open the Trip planner to adjust them.");
  } else {
    showMessage("These stops are already in your planner.");
  }
});
