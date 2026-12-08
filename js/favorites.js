const favoritesContainer = document.querySelector("#favorites-grid");
const favoritesCount = document.querySelector("#fav-count-text");
const clearButton = document.querySelector("#clear-favorites");
const clearDialog = document.querySelector("#clear-dialog");

function displayFavorites() {
  const saved = favorites.map(findDestination);

  favoritesCount.textContent = saved.length + " saved destination(s)";
  clearButton.disabled = saved.length === 0;

  if (saved.length === 0) {
    favoritesContainer.innerHTML = emptyStateHtml(
      "No favorites yet",
      "Tap the heart on any destination to save it here.",
      '<a class="btn btn-primary" href="explore.html">Explore destinations</a>'
    );
  } else {
    favoritesContainer.innerHTML = saved.map(createCardHtml).join("");
    addFavoriteListeners(displayFavorites);
  }
}

clearButton.addEventListener("click", function () {
  clearDialog.showModal();
});

document.querySelector("#cancel-clear").addEventListener("click", function () {
  clearDialog.close();
});

document.querySelector("#confirm-clear").addEventListener("click", function () {
  favorites = [];
  saveFavorites();
  clearDialog.close();
  displayFavorites();
  showMessage("All favorites removed");
});

displayFavorites();
