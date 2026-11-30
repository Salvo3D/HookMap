/* js/data/business.js */

const BUSINESS_LAKE_ID = "lago-di-levico";

const BUSINESS_SWIMS = [
  { id: 1, name: "Postazione 1", price: 45, status: "Disponibile" },
  { id: 2, name: "Postazione 2", price: 45, status: "Disponibile" },
  { id: 3, name: "Postazione 3", price: 55, status: "Occupata" },
  { id: 4, name: "Postazione 4", price: 45, status: "Disponibile" }
];

const EQUIPMENT = [
  { id: "eq-1", name: "Set canne Carp 12ft", price: 25, available: true },
  { id: "eq-2", name: "Bivvy 2 posti", price: 40, available: true },
  { id: "eq-3", name: "Barca di servizio", price: 70, available: false },
  { id: "eq-4", name: "Echobot", price: 55, available: true }
];

const BUSINESS_BOOKINGS = [
  {
    id: "BK-1042",
    user: "Marco R.",
    lake: "Lago di Levico",
    swim: "Postazione 4",
    dates: "12–14 del mese",
    people: 2,
    total: "€180",
    status: "Confermata"
  },
  {
    id: "BK-1043",
    user: "Giulia M.",
    lake: "Lago di Levico",
    swim: "Postazione 7",
    dates: "20–22 del mese",
    people: 3,
    total: "€270",
    status: "In attesa"
  }
];
