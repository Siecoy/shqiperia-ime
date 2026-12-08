const menuButton = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");

menuButton.addEventListener("click", function () {
  siteNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", siteNav.classList.contains("open"));
});

function formatPrice(amount) {
  return "€" + amount.toFixed(2);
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

function findDestination(id) {
  return destinations.find(function (destination) {
    return destination.id === id;
  });
}

const destinations = [
  {
    id: "berat", name: "Berat", location: "Berat", region: "Central", category: "History",
    lat: 40.7058, lng: 19.9522, pricePerNight: 35, rating: 4.8, bestSeason: "Apr–Oct",
    description: "UNESCO town of a thousand windows.",
    images: ["img/berat-1.webp", "img/berat-2.webp"], alts: ["Gorica bridge in Berat", "Houses of Mangalem"],
    activities: [
      { id: "berat-a1", name: "Berat Castle & Onufri Museum", pricePerPerson: 8, hours: 2 },
      { id: "berat-a2", name: "Osumi Canyon rafting", pricePerPerson: 45, hours: 5 }
    ]
  },
  {
    id: "theth", name: "Theth", location: "Shkodër", region: "North", category: "Mountain",
    lat: 42.3956, lng: 19.7744, pricePerNight: 30, rating: 4.9, bestSeason: "Jun–Sep",
    description: "Mountain village in the Albanian Alps.",
    images: ["img/theth-1.webp", "img/theth-2.webp"], alts: ["Church of Theth", "Grunas waterfall"],
    activities: [
      { id: "theth-a1", name: "Grunas waterfall hike", pricePerPerson: 0, hours: 3 },
      { id: "theth-a3", name: "Guided Theth–Valbona pass", pricePerPerson: 40, hours: 8 }
    ]
  },
  {
    id: "ksamil", name: "Ksamil", location: "Sarandë", region: "Riviera", category: "Beach",
    lat: 39.7700, lng: 20.0000, pricePerNight: 60, rating: 4.6, bestSeason: "Jun–Sep",
    description: "Turquoise water and small islands.",
    images: ["img/ksamil-1.webp", "img/ksamil-2.webp"], alts: ["Beach bar in Ksamil", "Ksamil islands"],
    activities: [
      { id: "ksamil-a1", name: "Boat trip to the islands", pricePerPerson: 15, hours: 3 },
      { id: "ksamil-a2", name: "Snorkeling tour", pricePerPerson: 25, hours: 2 }
    ]
  }
];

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
