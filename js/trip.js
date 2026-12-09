let trip = JSON.parse(localStorage.getItem("trip")) || {
  startDate: "",
  endDate: "",
  travelers: 2,
  budget: 1000,
  transport: "bus"
};

function saveTrip() {
  localStorage.setItem("trip", JSON.stringify(trip));
}

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

function getTripNights() {
  if (trip.startDate === "" || trip.endDate === "") {
    return 0;
  }
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.round((new Date(trip.endDate) - new Date(trip.startDate)) / oneDay);
}

function validateTrip(startDate, endDate, travelers, budget) {
  const errors = { startDate: "", endDate: "", travelers: "", budget: "" };

  if (startDate === "") {
    errors.startDate = "Please choose an arrival date.";
  } else if (startDate < getToday()) {
    errors.startDate = "Arrival date cannot be in the past.";
  }

  if (endDate === "") {
    errors.endDate = "Please choose a departure date.";
  } else if (endDate <= startDate) {
    errors.endDate = "Departure must be at least one day after arrival.";
  }

  if (!Number.isInteger(travelers) || travelers < 1 || travelers > 12) {
    errors.travelers = "Travelers must be a whole number from 1 to 12.";
  }

  if (isNaN(budget) || budget < 50) {
    errors.budget = "Budget must be at least €50.";
  }

  return errors;
}

function isTripValid(errors) {
  return errors.startDate === "" && errors.endDate === "" && errors.travelers === "" && errors.budget === "";
}

function showError(input, message) {
  document.querySelector("#" + input.id + "-error").textContent = message;
  input.setAttribute("aria-invalid", message !== "");
  return message === "";
}

function getAccommodationCost(destination, nights) {
  const rooms = Math.ceil(trip.travelers / 2);
  return destination.pricePerNight * nights * rooms;
}

function getActivityCost(destination, activityIds) {
  let total = 0;
  destination.activities.forEach(function (activity) {
    if (activityIds.includes(activity.id)) {
      total += activity.pricePerPerson * trip.travelers;
    }
  });
  return total;
}

const tirana = { lat: 41.3275, lng: 19.8187 };

function getDistance(placeA, placeB) {
  const x = (placeB.lng - placeA.lng) * 84;
  const y = (placeB.lat - placeA.lat) * 111;
  return Math.sqrt(x * x + y * y) * 1.3;
}

function getTransportCost(km) {
  const cars = Math.ceil(trip.travelers / 4);
  if (trip.transport === "car") {
    return km * 0.11 * cars;
  }
  if (trip.transport === "rental") {
    return km * 0.11 * cars + 35 * (getTripNights() + 1) * cars;
  }
  return km * 0.05 * trip.travelers;
}

function calculateTrip() {
  const result = { accommodation: 0, activities: 0, transport: 0, total: 0, km: 0, nights: 0 };
  let previous = tirana;

  itinerary.forEach(function (stop) {
    const destination = findDestination(stop.id);
    result.accommodation += getAccommodationCost(destination, stop.nights);
    result.activities += getActivityCost(destination, stop.activityIds);
    result.km += getDistance(previous, destination);
    result.nights += stop.nights;
    previous = destination;
  });

  if (itinerary.length > 0) {
    result.km += getDistance(previous, tirana);
  }

  result.transport = getTransportCost(result.km);
  result.total = result.accommodation + result.activities + result.transport;
  result.km = Math.round(result.km);
  return result;
}

class TripStop {
  constructor(id, nights) {
    this.id = id;
    this.nights = nights;
    this.activityIds = [];
  }
}

let itinerary = JSON.parse(localStorage.getItem("itinerary")) || [];
itinerary = itinerary.filter(function (stop) {
  return findDestination(stop.id);
});

function saveItinerary() {
  localStorage.setItem("itinerary", JSON.stringify(itinerary));
}

function findStop(id) {
  return itinerary.find(function (stop) {
    return stop.id === id;
  });
}

function addStop(id) {
  itinerary.push(new TripStop(id, 2));
  saveItinerary();
}

function removeStop(id) {
  const index = itinerary.findIndex(function (stop) {
    return stop.id === id;
  });
  itinerary.splice(index, 1);
  saveItinerary();
}
