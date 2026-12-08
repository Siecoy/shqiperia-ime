const filterForm = document.querySelector("#filters");
const searchInput = document.querySelector("#search");
const regionSelect = document.querySelector("#region");
const sortSelect = document.querySelector("#sort");
const categoryButtons = document.querySelectorAll('input[name="category"]');
const resultsContainer = document.querySelector("#results");
const resultCount = document.querySelector("#result-count");

function simplifyText(text) {
  return text.toLowerCase().replaceAll("ë", "e").replaceAll("ç", "c");
}

function displayDestinations() {
  const search = simplifyText(searchInput.value.trim());
  const region = regionSelect.value;
  const category = document.querySelector('input[name="category"]:checked').value;

  const results = destinations.filter(function (destination) {
    const matchesSearch = simplifyText(destination.name).includes(search) || simplifyText(destination.location).includes(search);
    const matchesRegion = region === "all" || destination.region === region;
    const matchesCategory = category === "all" || destination.category === category;
    return matchesSearch && matchesRegion && matchesCategory;
  });

  if (sortSelect.value === "price-asc") {
    results.sort(function (a, b) { return a.pricePerNight - b.pricePerNight; });
  } else if (sortSelect.value === "price-desc") {
    results.sort(function (a, b) { return b.pricePerNight - a.pricePerNight; });
    } else if (sortSelect.value === "name-asc") {
    results.sort(function (a, b) { return a.name.localeCompare(b.name); });
  } else if (sortSelect.value === "rating-asc") {
    results.sort(function (a, b) { return a.rating - b.rating; });
  } else {
    results.sort(function (a, b) { return b.rating - a.rating; });
  }

  resultCount.textContent = results.length + " of " + destinations.length + " destinations";

  if (results.length === 0) {
    resultsContainer.innerHTML = emptyStateHtml(
      "No destinations match your search",
      "Try another word or remove some filters.",
      '<button type="button" class="btn btn-primary" id="empty-reset">Show all destinations</button>'
    );
    document.querySelector("#empty-reset").addEventListener("click", resetFilters);
  } else {
    resultsContainer.innerHTML = results.map(createCardHtml).join("");
    addFavoriteListeners();
  }
}

function resetFilters() {
  filterForm.reset();
  displayDestinations();
}

filterForm.addEventListener("input", displayDestinations);
filterForm.addEventListener("submit", function (event) {
  event.preventDefault();
});
document.querySelector("#reset-filters").addEventListener("click", resetFilters);

const params = new URLSearchParams(window.location.search);
if (params.get("q")) {
  searchInput.value = params.get("q");
}
categoryButtons.forEach(function (button) {
  if (button.value === params.get("category")) {
    button.checked = true;
  }
});

displayDestinations();
