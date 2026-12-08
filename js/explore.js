const resultsContainer = document.querySelector("#results");
const resultCount = document.querySelector("#result-count");

const sorted = destinations.slice();
sorted.sort(function (a, b) {
  return b.rating - a.rating;
});

resultCount.textContent = sorted.length + " destinations";
resultsContainer.innerHTML = sorted.map(createCardHtml).join("");
