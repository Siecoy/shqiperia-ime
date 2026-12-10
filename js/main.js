const menuButton = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");

menuButton.addEventListener("click", function () {
  siteNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", siteNav.classList.contains("open"));
});

function formatPrice(amount) {
  return "€" + amount.toFixed(2);
}

function findDestination(id) {
  return destinations.find(function (destination) {
    return destination.id === id;
  });
}

function emptyStateHtml(title, text, buttonHtml) {
  return `
    <div class="empty-state">
      <img src="img/icons/compass.svg" alt="" width="72" height="72">
      <h3>${title}</h3>
      <p>${text}</p>
      ${buttonHtml}
    </div>`;
}

let favorites = [];

try {
  favorites = JSON.parse(localStorage.getItem("favorites")) || [];
} catch (error) {
  console.warn("Saved favorites were broken, starting with an empty list.");
  favorites = [];
}

function isFavorite(id) {
  return favorites.includes(id);
}

function saveFavorites() {
  localStorage.setItem("favorites", JSON.stringify(favorites));
  updateFavoriteCount();
}

function toggleFavorite(id) {
  if (isFavorite(id)) {
    favorites.splice(favorites.indexOf(id), 1);
  } else {
    favorites.push(id);
  }
  saveFavorites();
}

function updateFavoriteCount() {
  document.querySelectorAll("[data-fav-count]").forEach(function (badge) {
    badge.textContent = favorites.length;
    badge.hidden = favorites.length === 0;
  });
}

function createCardHtml(destination) {
  const smallImage = destination.images[0].replace(".webp", "-400.webp");
  return `
    <article class="card">
      <div class="card-media">
        <img src="${smallImage}" alt="${destination.alts[0]}" width="400" height="267" loading="lazy">
      </div>
      <button type="button" class="icon-btn fav-button" data-id="${destination.id}" aria-pressed="${isFavorite(destination.id)}" aria-label="Save to favorites: ${destination.name}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.6h.1c.8-1.4 2.3-2.6 4.4-2.6 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg>
      </button>
      <div class="card-body">
        <p class="card-meta"><span class="tag">${destination.category}</span> <span>${destination.region} · ${destination.location}</span></p>
        <h3><a class="card-title-link" href="destination.html?id=${destination.id}">${destination.name}</a></h3>
        <div class="card-footer">
          <span class="price">${formatPrice(destination.pricePerNight)} <small>/ room / night</small></span>
          <span class="rating">★ ${destination.rating.toFixed(1)}</span>
        </div>
      </div>
    </article>`;
}

function addFavoriteListeners(afterClick) {
  document.querySelectorAll(".fav-button").forEach(function (button) {
    button.addEventListener("click", function () {
      const destination = findDestination(button.dataset.id);
      toggleFavorite(destination.id);
      button.setAttribute("aria-pressed", isFavorite(destination.id));

      if (isFavorite(destination.id)) {
        showMessage(destination.name + " saved to favorites");
      } else {
        showMessage(destination.name + " removed from favorites");
      }

      if (afterClick) {
        afterClick();
      }
    });
  });
}

const messageBox = document.querySelector("#message");
let messageTimer;

function showMessage(text) {
  messageBox.textContent = text;
  messageBox.classList.add("show");
  clearTimeout(messageTimer);
  messageTimer = setTimeout(function () {
    messageBox.classList.remove("show");
  }, 2500);
}

updateFavoriteCount();
