const featuredContainer = document.querySelector("#featured-grid");

const topRated = destinations.slice();
topRated.sort(function (a, b) {
  return b.rating - a.rating;
});

const featured = topRated.slice(0, 8);
featuredContainer.innerHTML = featured.map(createCardHtml).join("");
addFavoriteListeners();
