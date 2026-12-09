const tripForm = document.querySelector("#trip-form");
const startInput = document.querySelector("#start-date");
const endInput = document.querySelector("#end-date");
const travelersInput = document.querySelector("#travelers");
const budgetInput = document.querySelector("#budget");
const tripStatus = document.querySelector("#trip-status");

startInput.value = trip.startDate;
endInput.value = trip.endDate;
travelersInput.value = trip.travelers;
budgetInput.value = trip.budget;
startInput.min = getToday();
endInput.min = getToday();

startInput.addEventListener("change", function () {
  endInput.min = startInput.value;
});

tripForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const travelers = Number(travelersInput.value);
  const budget = Number(budgetInput.value);
  const errors = validateTrip(startInput.value, endInput.value, travelers, budget);

  showError(startInput, errors.startDate);
  showError(endInput, errors.endDate);
  showError(travelersInput, errors.travelers);
  showError(budgetInput, errors.budget);

  if (!isTripValid(errors)) {
    tripStatus.textContent = "Please fix the highlighted fields.";
    tripStatus.className = "form-status fail";
    return;
  }

  trip.startDate = startInput.value;
  trip.endDate = endInput.value;
  trip.travelers = travelers;
  trip.budget = budget;
  saveTrip();

  tripStatus.textContent = "Saved: " + getTripNights() + " nights for " + travelers + " traveler(s).";
  tripStatus.className = "form-status ok";
  displaySummary();
});

const addStopForm = document.querySelector("#add-stop-form");
const destinationSelect = document.querySelector("#add-destination");
const addStopButton = document.querySelector("#add-stop-button");
const itineraryList = document.querySelector("#itinerary-list");
const summaryContainer = document.querySelector("#planner-summary");

function fillDestinationSelect() {
  const available = destinations.filter(function (destination) {
    return !findStop(destination.id);
  });

  if (available.length === 0) {
    destinationSelect.innerHTML = '<option value="">All destinations are already in your trip</option>';
    addStopButton.disabled = true;
    return;
  }

  destinationSelect.innerHTML = available.map(function (destination) {
    return `<option value="${destination.id}">${destination.name} (${destination.category}, ${formatPrice(destination.pricePerNight)}/night)</option>`;
  }).join("");
  addStopButton.disabled = false;
}

function stopHtml(stop) {
  const destination = findDestination(stop.id);

  let activitiesHtml = "";
  destination.activities.forEach(function (activity) {
    let checked = "";
    if (stop.activityIds.includes(activity.id)) {
      checked = "checked";
    }
    let price = formatPrice(activity.pricePerPerson) + " / person";
    if (activity.pricePerPerson === 0) {
      price = "free";
    }
    activitiesHtml += `
      <li>
        <label>
          <input type="checkbox" data-id="${stop.id}" value="${activity.id}" ${checked}>
          ${activity.name} <span class="muted">(${price})</span>
        </label>
      </li>`;
  });

  return `
    <li class="stop">
      <img class="stop-img" src="${destination.images[0]}" alt="" width="110" height="110" loading="lazy">
      <div>
        <div class="stop-head">
          <h3><a href="destination.html?id=${stop.id}">${destination.name}</a></h3>
          <button type="button" class="link-btn remove" data-id="${stop.id}">Remove</button>
        </div>
        <div class="stop-row">
          <span>Nights</span>
          <div class="stepper">
            <button type="button" class="minus" data-id="${stop.id}" aria-label="One night less in ${destination.name}">−</button>
            <output>${stop.nights}</output>
            <button type="button" class="plus" data-id="${stop.id}" aria-label="One night more in ${destination.name}">+</button>
          </div>
          <span class="muted">${formatPrice(destination.pricePerNight)} / room / night</span>
        </div>
        <fieldset>
          <legend class="sr-only">Activities in ${destination.name}</legend>
          <ul class="check-list">${activitiesHtml}</ul>
        </fieldset>
      </div>
    </li>`;
}

function displayItinerary() {
  fillDestinationSelect();

  if (itinerary.length === 0) {
    itineraryList.innerHTML = "<li>" + emptyStateHtml(
      "Your itinerary is empty",
      "Add a destination above or use “Add to trip” on any destination page.",
      '<a class="btn btn-outline" href="explore.html">Explore destinations</a>'
    ) + "</li>";
  } else {
    itineraryList.innerHTML = itinerary.map(stopHtml).join("");
  }

  displaySummary();
}

addStopForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const id = destinationSelect.value;
  if (id === "") {
    return;
  }
  addStop(id);
  showMessage(findDestination(id).name + " added");
  displayItinerary();
});

itineraryList.addEventListener("click", function (event) {
  const button = event.target;
  const stop = findStop(button.dataset.id);

  if (button.classList.contains("plus") && stop.nights < 14) {
    stop.nights++;
  } else if (button.classList.contains("minus") && stop.nights > 1) {
    stop.nights--;
  } else if (button.classList.contains("remove")) {
    showMessage(findDestination(stop.id).name + " removed");
    removeStop(stop.id);
  } else {
    return;
  }

  saveItinerary();
  displayItinerary();
});

itineraryList.addEventListener("change", function (event) {
  const box = event.target;
  const stop = findStop(box.dataset.id);

  if (box.checked) {
    stop.activityIds.push(box.value);
  } else {
    stop.activityIds.splice(stop.activityIds.indexOf(box.value), 1);
  }

  saveItinerary();
  displaySummary();
});

function displaySummary() {
  const result = calculateTrip();
  const tripNights = getTripNights();
  let messages = "";

  if (tripNights === 0) {
    messages += '<div class="alert alert-warning">Save your trip dates to compare nights.</div>';
  } else if (result.nights !== tripNights) {
    messages += `<div class="alert alert-warning">Your trip has ${tripNights} nights, but the stops add up to ${result.nights}.</div>`;
  }

  if (result.total > trip.budget) {
    messages += `<div class="alert alert-danger" role="alert">⚠ Over budget by ${formatPrice(result.total - trip.budget)}.</div>`;
  }

  summaryContainer.innerHTML = `
    ${messages}
    <dl class="summary-list">
      <dt>Stops</dt><dd>${itinerary.length}</dd>
      <dt>Nights planned</dt><dd>${result.nights}</dd>
      <dt>Route distance</dt><dd>${result.km} km</dd>
      <dt>Accommodation</dt><dd>${formatPrice(result.accommodation)}</dd>
      <dt>Activities</dt><dd>${formatPrice(result.activities)}</dd>
      <dt>Transport</dt><dd>${formatPrice(result.transport)}</dd>
      <dt class="total">Total</dt><dd class="total">${formatPrice(result.total)}</dd>
    </dl>
    <label for="budget-meter">Budget used: ${formatPrice(result.total)} of ${formatPrice(trip.budget)}</label>
    <meter id="budget-meter" min="0" max="${trip.budget}" low="${trip.budget * 0.75}" high="${trip.budget * 0.95}" optimum="0" value="${result.total}"></meter>`;
}

displayItinerary();
