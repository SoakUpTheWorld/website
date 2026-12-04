/* TRAVEL ADVICE PAGE TEXT */
export const travel = {
  eyebrow: "Custom itinerary planning",
  title: "Travel advice",
  intro:
    "We've been to more than 30 countries, and building the itinerary is our favorite part of any trip. Tell us where you're headed and we'll design a day-by-day plan around how you like to travel.",
  // The "we're new" note near the top of the page. Delete this block (or set it to null) to remove it.
  newNotice: {
    label: "We're new",
    text: "Travel advice is brand new and still growing. We're adding more places and details as we go, and we'd love to hear where you're headed.",
  } as { label: string; text: string } | null,

  placesTitle: "Places we've been",
  placesText:
    "Every place we've explored is on the map, and the ones we know best are on the list in the form below. If the place you're headed isn't listed yet, ask anyway.",

  offersTitle: "What's in your itinerary",
  offers: [
    "Day-by-day plans that fit how you like to travel",
    "Where to stay, eat, and spend a slow morning",
    "What's worth the line and what isn't",
  ],

  /*
    PLACES WE'VE BEEN. One line per place — it feeds both the search box in the form
    and the pins on the map.

      name: what people see (a city, a region, or a US state — e.g. "Oregon, USA")
      lat, lng: where the pin goes. Find them by right-clicking the place in Google Maps and
                clicking the numbers at the top of the menu (latitude first, then longitude).
                Leave them off and the place still appears in the search box, just not on the map.

    The country (or US state) the pin is in is shaded on the map automatically.
    The last two lines are examples — replace them with your own.
  */
  destinations: [
    { name: "Venice, Italy", lat: 45.4408, lng: 12.3155 },
    { name: "Auckland, New Zealand", lat: -36.8485, lng: 174.7633 },
    { name: "La Fortuna, Costa Rica", lat: 10.4678, lng: -84.6427 },
    { name: "Colorado, USA", lat: 39.0, lng: -105.55 },
    { name: "Oregon, USA", lat: 43.9, lng: -120.55 },
  ] as Destination[],

  /*
    THE MAP. It's drawn as small regional maps instead of one world map, so no continent
    ever looks oversized. A region only appears once at least one place above falls inside
    it. All the panels are the same size — Africa, Asia and South America (and every other
    region) show up the moment you add a pin there, and not before.
    box = [west, south, east, north] in degrees.
  */
  map: {
    showLabels: true, // set to false when the list gets long and the names start to overlap
    regions: [
      { name: "North & Central America", box: [-128, 6, -64, 50] },
      { name: "Europe", box: [-12, 34, 34, 62] },
      { name: "Oceania", box: [110, -48, 180, -8] },
      { name: "South America", box: [-84, -56, -33, 14] },
      { name: "Africa", box: [-20, -36, 52, 38] },
      { name: "Asia", box: [60, -11, 150, 56] },
    ] as MapRegion[],
  },

  /* The "what matters most" choices in the form. */
  interests: ["Food & drink", "History & culture", "Hiking & outdoors", "Slow & relaxing", "Nightlife", "Hidden gems"],

  form: {
    title: "Tell us about your trip",
    submit: "Request an itinerary",
    success: "Thank you! Your request is on its way — we'll reply by email soon.",
    searchPlaceholder: "Search a country or city",
    notesPlaceholder: "What you've already booked, what you're unsure about, what a perfect day looks like",
  },
};

export type Destination = { name: string; lat?: number; lng?: number };
export type MapRegion = { name: string; box: [number, number, number, number] };
