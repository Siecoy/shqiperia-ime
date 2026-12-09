const breakdownContainer = document.querySelector("#budget-breakdown");
const summaryBox = document.querySelector("#trip-summary");
const transportButtons = document.querySelectorAll('input[name="transport"]');

const transportNames = {
  bus: "Bus / furgon",
  car: "Own car",
  rental: "Rental car"
};

function displayBreakdown(result) {
  if (itinerary.length === 0) {
    breakdownContainer.innerHTML = emptyStateHtml(
      "No stops yet",
      "Add destinations in the Trip planner to see the cost breakdown.",
      '<a class="btn btn-primary" href="planner.html">Open Trip planner</a>'
    );
    return;
  }

  const rooms = Math.ceil(trip.travelers / 2);
  const remaining = trip.budget - result.total;
  let rows = "";

  itinerary.forEach(function (stop) {
    const destination = findDestination(stop.id);
    rows += `
      <tr>
        <td>${destination.name}</td>
        <td class="num">${stop.nights} × ${rooms} × ${formatPrice(destination.pricePerNight)}</td>
        <td class="num">${formatPrice(getAccommodationCost(destination, stop.nights))}</td>
        <td class="num">${formatPrice(getActivityCost(destination, stop.activityIds))}</td>
      </tr>`;
  });

  let status = `<div class="alert alert-ok">Within budget: ${formatPrice(remaining)} left for food and extras.</div>`;
  if (remaining < 0) {
    status = `<div class="alert alert-danger" role="alert">⚠ Your trip costs ${formatPrice(result.total)}, that is <strong>${formatPrice(-remaining)} over</strong> your budget of ${formatPrice(trip.budget)}. Try fewer nights, cheaper transport or free activities.</div>`;
  } else if (remaining < trip.budget * 0.1) {
    status = `<div class="alert alert-warning">Careful: only ${formatPrice(remaining)} left of your budget.</div>`;
  }

  breakdownContainer.innerHTML = `
    ${status}
    <div class="table-wrap">
      <table class="cost-table">
        <caption class="sr-only">Costs per stop for ${trip.travelers} travelers</caption>
        <thead>
          <tr><th scope="col">Stop</th><th scope="col" class="num">Nights × rooms × price</th><th scope="col" class="num">Accommodation</th><th scope="col" class="num">Activities</th></tr>
        </thead>
        <tbody>${rows}</tbody>
        <tfoot>
          <tr><td colspan="2">Subtotal</td><td class="num">${formatPrice(result.accommodation)}</td><td class="num">${formatPrice(result.activities)}</td></tr>
          <tr><td colspan="3">Transport (${transportNames[trip.transport]}, ${result.km} km)</td><td class="num">${formatPrice(result.transport)}</td></tr>
          <tr><td colspan="3">Total for ${trip.travelers} traveler(s)</td><td class="num">${formatPrice(result.total)}</td></tr>
          <tr><td colspan="3">Per person</td><td class="num">${formatPrice(result.total / trip.travelers)}</td></tr>
        </tfoot>
      </table>
    </div>
    <label for="budget-meter">Budget used</label>
    <meter id="budget-meter" min="0" max="${trip.budget}" low="${trip.budget * 0.75}" high="${trip.budget * 0.95}" optimum="0" value="${result.total}"></meter>`;
}

function displayTripSummary(result) {
  const errors = validateTrip(trip.startDate, trip.endDate, trip.travelers, trip.budget);
  if (!isTripValid(errors)) {
    summaryBox.innerHTML = '<div class="alert alert-warning">Your trip dates are missing or invalid. <a href="planner.html">Fix them in the planner</a>.</div>';
    return;
  }
  if (itinerary.length === 0) {
    summaryBox.innerHTML = '<p class="muted">Your summary appears here once you add stops.</p>';
    return;
  }

  const oneDay = 1000 * 60 * 60 * 24;
  let day = new Date(trip.startDate);
  let stopsHtml = "";
  let route = "";

  itinerary.forEach(function (stop) {
    const name = findDestination(stop.id).name;
    const from = day;
    day = new Date(day.getTime() + stop.nights * oneDay);
    stopsHtml += `<li><strong>${from.toDateString()} – ${day.toDateString()}:</strong> ${name} (${stop.nights} nights, ${stop.activityIds.length} activities)</li>`;
    route += " → " + name;
  });

  let nightsNote = "";
  if (result.nights !== getTripNights()) {
    nightsNote = `<div class="alert alert-warning">Stops cover ${result.nights} of ${getTripNights()} nights.</div>`;
  }

  summaryBox.innerHTML = `
    <p>${trip.travelers} traveler(s), ${getTripNights()} nights. Route: Tirana${route} → Tirana.</p>
    ${nightsNote}
    <ol>${stopsHtml}</ol>
    <p><strong>Estimated total: ${formatPrice(result.total)}</strong> (${formatPrice(result.total / trip.travelers)} per person).</p>`;
}

function updateBudget() {
  const result = calculateTrip();
  displayBreakdown(result);
  displayTripSummary(result);
}

transportButtons.forEach(function (button) {
  button.checked = button.value === trip.transport;
  button.addEventListener("change", function () {
    trip.transport = button.value;
    saveTrip();
    updateBudget();
  });
});

document.querySelector("#print-btn").addEventListener("click", function () {
  window.print();
});

updateBudget();
