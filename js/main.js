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

function createCardHtml(destination) {
  return `
    <article class="card">
      <div class="card-media">
        <img src="${destination.images[0]}" alt="${destination.alts[0]}" width="800" height="533" loading="lazy">
      </div>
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
