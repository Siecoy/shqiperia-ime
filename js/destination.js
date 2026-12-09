const detailsContainer = document.querySelector("#destination-root");
const destinationId = new URLSearchParams(window.location.search).get("id");
const destination = findDestination(destinationId);
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-img");
const lightboxCaption = document.querySelector("#lightbox-caption");
let currentImage = 0;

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
          <button type="button" class="gallery-main" id="gallery-main" aria-label="Open image in full size">
            <img id="main-img" src="${destination.images[0]}" alt="${destination.alts[0]}" width="800" height="533">
          </button>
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
        <div class="detail-actions">
          <button type="button" class="btn btn-primary" id="trip-btn"></button>
          <button type="button" class="btn btn-outline" id="fav-btn"></button>
          <a href="planner.html">Go to trip planner</a>
        </div>
      </aside>
    </div>`;

  updateButtons();
  showImage(0);
  addDetailListeners();
}

function updateButtons() {
  const favButton = document.querySelector("#fav-btn");
  if (isFavorite(destination.id)) {
    favButton.textContent = "♥ Saved to favorites";
  } else {
    favButton.textContent = "♡ Save to favorites";
  }
  favButton.setAttribute("aria-pressed", isFavorite(destination.id));

  const tripButton = document.querySelector("#trip-btn");
  if (isInTrip(destination.id)) {
    tripButton.textContent = "Already in your trip";
    tripButton.disabled = true;
  } else {
    tripButton.textContent = "+ Add to trip";
    tripButton.disabled = false;
  }
}

function isInTrip(id) {
  const itinerary = JSON.parse(localStorage.getItem("itinerary")) || [];
  return itinerary.some(function (stop) {
    return stop.id === id;
  });
}

function showImage(index) {
  if (index >= destination.images.length) {
    index = 0;
  }
  if (index < 0) {
    index = destination.images.length - 1;
  }
  currentImage = index;

  document.querySelector("#main-img").src = destination.images[index];
  document.querySelector("#main-img").alt = destination.alts[index];
  lightboxImage.src = destination.images[index];
  lightboxImage.alt = destination.alts[index];
  lightboxCaption.textContent = (index + 1) + " / " + destination.images.length + " · " + destination.alts[index];

  document.querySelectorAll(".thumb").forEach(function (thumb) {
    thumb.setAttribute("aria-current", Number(thumb.dataset.index) === index);
  });
}

function addDetailListeners() {
  document.querySelectorAll(".thumb").forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      showImage(Number(thumb.dataset.index));
    });
  });

  document.querySelector("#gallery-main").addEventListener("click", function () {
    lightbox.showModal();
  });

  document.querySelector("#fav-btn").addEventListener("click", function () {
    toggleFavorite(destination.id);
    updateButtons();
    if (isFavorite(destination.id)) {
      showMessage("Saved to favorites");
    } else {
      showMessage("Removed from favorites");
    }
  });

  document.querySelector("#trip-btn").addEventListener("click", function () {
    const itinerary = JSON.parse(localStorage.getItem("itinerary")) || [];
    itinerary.push({ id: destination.id, nights: 3, activityIds: [] });
    localStorage.setItem("itinerary", JSON.stringify(itinerary));
    updateButtons();
    showMessage(destination.name + " added to your trip (3 nights)");
  });
}

document.querySelector("#lightbox-close").addEventListener("click", function () {
  lightbox.close();
});
document.querySelector("#lightbox-prev").addEventListener("click", function () {
  showImage(currentImage - 1);
});
document.querySelector("#lightbox-next").addEventListener("click", function () {
  showImage(currentImage + 1);
});
lightbox.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight") {
    showImage(currentImage + 1);
  }
  if (event.key === "ArrowLeft") {
    showImage(currentImage - 1);
  }
});

if (destination) {
  displayDetails();
} else {
  detailsContainer.innerHTML = emptyStateHtml(
    "Destination not found",
    "The link may be wrong or the destination was removed.",
    '<a class="btn btn-primary" href="explore.html">Back to Explore</a>'
  );
}
