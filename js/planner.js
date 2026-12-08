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
  let nights = 0;
  itinerary.forEach(function (stop) {
    nights += stop.nights;
  });

  summaryContainer.innerHTML = `
    <dl class="summary-list">
      <dt>Stops</dt><dd>${itinerary.length}</dd>
      <dt>Nights planned</dt><dd>${nights}</dd>
    </dl>`;
}

displayItinerary();
