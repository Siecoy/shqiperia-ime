class Destination {
  constructor(info) {
    this.id = info.id;
    this.name = info.name;
    this.location = info.location;
    this.region = info.region;
    this.category = info.category;
    this.lat = info.lat;
    this.lng = info.lng;
    this.pricePerNight = info.pricePerNight;
    this.rating = info.rating;
    this.bestSeason = info.bestSeason;
    this.description = info.description;
    this.images = info.images;
    this.alts = info.alts;
    this.activities = info.activities;
  }

  getAccommodationCost(nights, travelers) {
    const rooms = Math.ceil(travelers / 2);
    return this.pricePerNight * nights * rooms;
  }
}

const destinationData = [
  {
    id: "tirana", name: "Tirana", location: "Tirana", region: "Central", category: "City",
    lat: 41.3275, lng: 19.8187, pricePerNight: 45, rating: 4.5, bestSeason: "all year",
    description: "Albania's colourful capital mixes Ottoman mosques, Italian boulevards and communist-era bunkers turned into museums. Spend the day around Skanderbeg Square, then the evening in the cafés and bars of Blloku.",
    images: ["img/tirana-1.webp", "img/tirana-2.webp"],
    alts: ["Tirana with Mount Dajti behind, seen from the south", "The renovated Pyramid of Tirana"],
    activities: [
      { id: "tirana-a1", name: "Bunk'Art 2 museum", pricePerPerson: 5, hours: 2 },
      { id: "tirana-a2", name: "Dajti Ekspres cable car", pricePerPerson: 12, hours: 3 },
      { id: "tirana-a3", name: "Blloku street-food walk", pricePerPerson: 25, hours: 3 }
    ]
  },
  {
    id: "berat", name: "Berat", location: "Berat", region: "Central", category: "History",
    lat: 40.7058, lng: 19.9522, pricePerNight: 35, rating: 4.8, bestSeason: "Apr–Oct",
    description: "The 'city of a thousand windows' is a UNESCO World Heritage town where white Ottoman houses climb the hill to a castle that is still lived in today.",
    images: ["img/berat-1.webp", "img/berat-2.webp"],
    alts: ["Stone arch bridge of Gorica over the Osum river in Berat", "White Ottoman houses of Mangalem climbing the hill in Berat"],
    activities: [
      { id: "berat-a1", name: "Berat Castle & Onufri Museum", pricePerPerson: 8, hours: 2 },
      { id: "berat-a2", name: "Osumi Canyon rafting", pricePerPerson: 45, hours: 5 },
      { id: "berat-a3", name: "Local winery tasting", pricePerPerson: 15, hours: 2 }
    ]
  },
  {
    id: "gjirokaster", name: "Gjirokastër", location: "Gjirokastër", region: "South", category: "History",
    lat: 40.0758, lng: 20.1389, pricePerNight: 35, rating: 4.7, bestSeason: "Apr–Oct",
    description: "The 'stone city', also on the UNESCO list, has slate-roofed tower houses, a huge hilltop castle and a lively old bazaar.",
    images: ["img/gjirokaster-1.webp", "img/gjirokaster-2.webp"],
    alts: ["Gjirokastër castle above the stone-roofed old town", "Gjirokastër old town and castle among green hills"],
    activities: [
      { id: "gjirokaster-a1", name: "Gjirokastër Castle", pricePerPerson: 4, hours: 2 },
      { id: "gjirokaster-a2", name: "Skenduli House tour", pricePerPerson: 3, hours: 1 },
      { id: "gjirokaster-a3", name: "Cold War tunnel visit", pricePerPerson: 3, hours: 1 }
    ]
  },
  {
    id: "ksamil", name: "Ksamil", location: "Sarandë", region: "Riviera", category: "Beach",
    lat: 39.77, lng: 20, pricePerNight: 60, rating: 4.6, bestSeason: "Jun–Sep",
    description: "Turquoise water, small islands you can swim or paddle to, and fresh seafood make Ksamil the postcard beach of the south.",
    images: ["img/ksamil-1.webp", "img/ksamil-2.webp"],
    alts: ["Beach bar and turquoise sea with a small island in Ksamil", "The Ksamil islands at dusk"],
    activities: [
      { id: "ksamil-a1", name: "Boat trip to the islands", pricePerPerson: 15, hours: 3 },
      { id: "ksamil-a2", name: "Snorkeling tour", pricePerPerson: 25, hours: 2 },
      { id: "ksamil-a3", name: "Sunbeds & umbrella (day)", pricePerPerson: 15, hours: 6 }
    ]
  },
  {
    id: "sarande", name: "Sarandë", location: "Sarandë", region: "Riviera", category: "Beach",
    lat: 39.8756, lng: 20.0053, pricePerNight: 50, rating: 4.4, bestSeason: "May–Oct",
    description: "A lively seaside town on a horseshoe bay, the best base for Butrint National Park and day trips to the Blue Eye spring.",
    images: ["img/sarande-1.webp", "img/sarande-2.webp"],
    alts: ["Sarandë bay with its beach and the town on the hills", "Sign at the Blue Eye spring near Sarandë"],
    activities: [
      { id: "sarande-a1", name: "Butrint National Park", pricePerPerson: 10, hours: 3 },
      { id: "sarande-a2", name: "Lëkurësi Castle sunset", pricePerPerson: 5, hours: 2 },
      { id: "sarande-a3", name: "Blue Eye half-day trip", pricePerPerson: 20, hours: 4 }
    ]
  },
  {
    id: "theth", name: "Theth", location: "Shkodër", region: "North", category: "Mountain",
    lat: 42.3956, lng: 19.7744, pricePerNight: 30, rating: 4.9, bestSeason: "Jun–Sep",
    description: "A remote village in the Accursed Mountains with stone guesthouses, a lock-in tower, waterfalls and some of the best hiking in the Balkans.",
    images: ["img/theth-1.webp", "img/theth-2.webp"],
    alts: ["Stone church of Theth below the mountains", "Grunas waterfall in Theth"],
    activities: [
      { id: "theth-a1", name: "Grunas waterfall hike", pricePerPerson: 0, hours: 3 },
      { id: "theth-a2", name: "Blue Eye of Theth hike", pricePerPerson: 0, hours: 5 },
      { id: "theth-a3", name: "Guided Theth–Valbona pass", pricePerPerson: 40, hours: 8 }
    ]
  },
  {
    id: "valbona", name: "Valbona", location: "Tropojë", region: "North", category: "Mountain",
    lat: 42.45, lng: 19.89, pricePerNight: 30, rating: 4.7, bestSeason: "Jun–Sep",
    description: "A green alpine valley reached by the spectacular Komani Lake ferry, loved by hikers looking for quiet trails.",
    images: ["img/valbona-1.webp", "img/valbona-2.webp"],
    alts: ["Wooden fence and green valley in Valbona", "The small green Lake of Xhema near Valbona"],
    activities: [
      { id: "valbona-a1", name: "Komani Lake ferry", pricePerPerson: 10, hours: 3 },
      { id: "valbona-a2", name: "Guided valley hike", pricePerPerson: 35, hours: 6 },
      { id: "valbona-a3", name: "Horse riding", pricePerPerson: 30, hours: 2 }
    ]
  },
  {
    id: "shkoder", name: "Shkodër", location: "Shkodër", region: "North", category: "City",
    lat: 42.0683, lng: 19.5126, pricePerNight: 35, rating: 4.4, bestSeason: "all year",
    description: "Cycling city on the biggest lake in the Balkans, with the Rozafa Castle above it and the famous Marubi photography museum.",
    images: ["img/shkoder-1.webp", "img/shkoder-2.webp"],
    alts: ["Shkodër and the Accursed Mountains seen from Rozafa Castle", "Pedestrian street in Shkodër with a mosque in the background"],
    activities: [
      { id: "shkoder-a1", name: "Rozafa Castle", pricePerPerson: 4, hours: 2 },
      { id: "shkoder-a2", name: "Lake Shkodër bike tour", pricePerPerson: 10, hours: 3 },
      { id: "shkoder-a3", name: "Marubi National Museum", pricePerPerson: 7, hours: 1 }
    ]
  },
  {
    id: "himare", name: "Himarë", location: "Vlorë", region: "Riviera", category: "Beach",
    lat: 40.1017, lng: 19.7447, pricePerNight: 55, rating: 4.5, bestSeason: "Jun–Sep",
    description: "A relaxed Riviera town with an old castle village above it and wild beaches like Gjipe and Llamani nearby.",
    images: ["img/himare-1.webp", "img/himare-2.webp"],
    alts: ["Long pebble beach in Himarë", "Hilltop old town of Himarë with white houses"],
    activities: [
      { id: "himare-a1", name: "Coastal boat tour", pricePerPerson: 25, hours: 4 },
      { id: "himare-a2", name: "Sea kayak rental", pricePerPerson: 20, hours: 2 },
      { id: "himare-a3", name: "Himarë Castle walk", pricePerPerson: 0, hours: 2 }
    ]
  },
  {
    id: "llogara", name: "Llogara Pass", location: "Vlorë", region: "Riviera", category: "Nature",
    lat: 40.2, lng: 19.5833, pricePerNight: 50, rating: 4.6, bestSeason: "May–Oct",
    description: "A pine-covered national park at 1,027 m with sweeping views over the Ionian Sea and Albania's best paragliding launch.",
    images: ["img/llogara-1.webp", "img/llogara-2.webp"],
    alts: ["Snow-capped mountains above the Llogara pass", "Wooden cabins among pine trees in Llogara tourist village"],
    activities: [
      { id: "llogara-a1", name: "Tandem paragliding", pricePerPerson: 70, hours: 1 },
      { id: "llogara-a2", name: "Forest hiking trail", pricePerPerson: 0, hours: 3 },
      { id: "llogara-a3", name: "Roast lamb lunch", pricePerPerson: 15, hours: 2 }
    ]
  },
  {
    id: "durres", name: "Durrës", location: "Durrës", region: "Central", category: "History",
    lat: 41.3231, lng: 19.4414, pricePerNight: 45, rating: 4.2, bestSeason: "May–Oct",
    description: "Albania's oldest city combines a long sandy beach with a Roman amphitheatre right in the town centre.",
    images: ["img/durres-1.webp", "img/durres-2.webp"],
    alts: ["The Venetian tower in Durrës", "Orthodox cathedral in Durrës with red flowers in front"],
    activities: [
      { id: "durres-a1", name: "Roman amphitheatre", pricePerPerson: 3, hours: 1 },
      { id: "durres-a2", name: "Archaeological Museum", pricePerPerson: 3, hours: 1 },
      { id: "durres-a3", name: "Sunbeds & umbrella (day)", pricePerPerson: 10, hours: 6 }
    ]
  },
  {
    id: "korce", name: "Korçë", location: "Korçë", region: "East", category: "City",
    lat: 40.6186, lng: 20.7808, pricePerNight: 35, rating: 4.5, bestSeason: "all year",
    description: "The 'little Paris' of Albania, known for its cobbled old bazaar, Orthodox cathedral, brewery and cosy winter atmosphere.",
    images: ["img/korce-1.webp", "img/korce-2.webp"],
    alts: ["Korçë Orthodox cathedral and city centre with mountains behind", "The Old Bazaar of Korçë lit up at night"],
    activities: [
      { id: "korce-a1", name: "Korça brewery visit", pricePerPerson: 10, hours: 2 },
      { id: "korce-a2", name: "Old Bazaar food tour", pricePerPerson: 20, hours: 3 },
      { id: "korce-a3", name: "Voskopojë churches trip", pricePerPerson: 15, hours: 4 }
    ]
  },
  {
    id: "pogradec", name: "Pogradec", location: "Korçë", region: "East", category: "Nature",
    lat: 40.9025, lng: 20.6525, pricePerNight: 40, rating: 4.3, bestSeason: "May–Sep",
    description: "A lakeside town on ancient Lake Ohrid, with the clear Drilon springs and quiet fishing villages like Lin nearby.",
    images: ["img/pogradec-1.webp", "img/pogradec-2.webp"],
    alts: ["Pogradec and the shore of Lake Ohrid seen from the castle hill", "Pavilion on Lake Ohrid in Pogradec with snowy mountains"],
    activities: [
      { id: "pogradec-a1", name: "Drilon springs boat ride", pricePerPerson: 5, hours: 2 },
      { id: "pogradec-a2", name: "Lin village & mosaic", pricePerPerson: 5, hours: 2 },
      { id: "pogradec-a3", name: "Lakeside fish dinner", pricePerPerson: 18, hours: 2 }
    ]
  },
  {
    id: "permet", name: "Përmet", location: "Gjirokastër", region: "South", category: "Nature",
    lat: 40.2336, lng: 20.3517, pricePerNight: 30, rating: 4.6, bestSeason: "Apr–Oct",
    description: "The 'city of roses' on the Vjosa, Europe's last wild river, with Benja thermal springs, rafting and local raki and wine.",
    images: ["img/permet-1.webp", "img/permet-2.webp"],
    alts: ["The City Stone rock and a mosque above the Vjosa river in Përmet", "The wide Vjosa river valley near Përmet"],
    activities: [
      { id: "permet-a1", name: "Benja thermal baths", pricePerPerson: 3, hours: 2 },
      { id: "permet-a2", name: "Vjosa river rafting", pricePerPerson: 35, hours: 4 },
      { id: "permet-a3", name: "Raki & wine tasting", pricePerPerson: 15, hours: 2 }
    ]
  },
  {
    id: "vlore", name: "Vlorë", location: "Vlorë", region: "Riviera", category: "Beach",
    lat: 40.4667, lng: 19.4897, pricePerNight: 50, rating: 4.4, bestSeason: "May–Oct",
    description: "The city where Albanian independence was declared in 1912, with a long seaside promenade (Lungomare), sandy beaches and boat trips to the Karaburun peninsula and Sazan Island.",
    images: ["img/vlore-1.webp", "img/vlore-2.webp"],
    alts: ["Vlorë bay and city lights at night", "Restored old-town street Rruga Justin Godart in Vlorë"],
    activities: [
      { id: "vlore-a1", name: "Boat trip to Karaburun & Haxhi Ali cave", pricePerPerson: 30, hours: 6 },
      { id: "vlore-a2", name: "Independence Museum", pricePerPerson: 3, hours: 1 },
      { id: "vlore-a3", name: "Kuzum Baba sunset viewpoint", pricePerPerson: 0, hours: 1 }
    ]
  }
];

const destinations = destinationData.map(function (info) {
  return new Destination(info);
});
