const detailsContainer = document.querySelector("#destination-root");
const destinationId = new URLSearchParams(window.location.search).get("id");
const destination = findDestination(destinationId);

function displayDetails() {
  document.title = destination.name + " – Shqipëria Ime";

  let activitiesHtml = "";
  destination.activities.forEach(function (activity) {
    let price = formatPrice(activity.pricePerPerson);
    if (activity.pricePerPerson === 0) {
      price = "Free";
    }
    activitiesHtml += `
      <li>
        <span><strong>${activity.name}</strong><br><small class="muted">about ${activity.hours} h</small></span>
        <span class="price">${price} <small>/ person</small></span>
      </li>`;
  });

  let thumbsHtml = "";
  destination.images.forEach(function (image, index) {
    thumbsHtml += `
      <button type="button" class="thumb" data-index="${index}" aria-label="Show photo ${index + 1}">
        <img src="${image}" alt="" width="400" height="267" loading="lazy">
      </button>`;
  });

  detailsContainer.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <ol><li><a href="explore.html">Explore</a></li><li aria-current="page">${destination.name}</li></ol>
    </nav>
    <div class="detail-layout">
      <div>
        <p class="eyebrow">${destination.category} · ${destination.region}</p>
        <h1>${destination.name}</h1>
        <section aria-label="Photo gallery">
          <div class="gallery-main">
            <img id="main-img" src="${destination.images[0]}" alt="${destination.alts[0]}" width="800" height="533">
          </div>
          <div class="gallery-thumbs">${thumbsHtml}</div>
        </section>
        <section class="section" aria-labelledby="about-dest">
          <h2 id="about-dest">About ${destination.name}</h2>
          <p>${destination.description}</p>
        </section>
        <section aria-labelledby="activities-title">
          <h2 id="activities-title">Activities</h2>
          <ul class="activity-list">${activitiesHtml}</ul>
        </section>
      </div>
      <aside class="panel sticky-aside" aria-labelledby="costs-title">
        <h2 id="costs-title">Estimated costs</h2>
        <dl class="facts">
          <dt>Location</dt><dd>${destination.location}</dd>
          <dt>Rating</dt><dd class="rating">★ ${destination.rating.toFixed(1)} / 5</dd>
          <dt>Best time</dt><dd>${destination.bestSeason}</dd>
          <dt>Room</dt><dd>${formatPrice(destination.pricePerNight)} per night</dd>
        </dl>
        <p class="cost-example">Example: 2 travelers, 2 nights =
          <strong>${formatPrice(destination.getAccommodationCost(2, 2))}</strong> accommodation (1 room).</p>
      </aside>
    </div>`;
}

if (destination) {
  displayDetails();
} else {
  detailsContainer.innerHTML = emptyStateHtml(
    "Destination not found",
    "The link may be wrong or the destination was removed.",
    '<a class="btn btn-primary" href="explore.html">Back to Explore</a>'
  );
}
