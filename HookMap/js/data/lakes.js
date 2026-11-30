/* js/data/lakes.js */

const LAKES = [
  {
    "id": "lago-di-levico",
    "name": "Lago di Levico",
    "region": "Trentino-Alto Adige",
    "province": "Trento",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 45,
    "rating": 4.8,
    "reviews": 126,
    "size": "1.2 km²",
    "depth": "Fino a 18 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Carpa amur",
      "Lucerne"
    ],
    "maxCarp": "Demo: 24,5 kg",
    "swims": 12,
    "boat": false,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Elettricità",
      "Ristorazione",
      "Noleggio attrezzature"
    ],
    "coords": [
      46.015,
      11.118
    ],
    "description": "Demo dimostrativa: ambiente alpino adatto a sessioni di Carp Fishing, con postazioni organizzate e fondali variabili tra sabbia, ghiaia e vegetazione sommersa.",
    "rules": "Demo: pesca solo in postazioni assegnate, niente esche non biodegradabili, obbligo di tappetino di posa e disinfettante.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "22,8 kg",
        "date": "Demo — aprile"
      },
      {
        "species": "Carpa comune",
        "weight": "19,4 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa amur",
        "weight": "17,1 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 6 postazioni su 12"
  },
  {
    "id": "lago-di-garda",
    "name": "Lago di Garda — Area Carp",
    "region": "Lombardia",
    "province": "Brescia",
    "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 65,
    "rating": 4.6,
    "reviews": 214,
    "size": "Grandi acque",
    "depth": "Fino a 30 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Siluro",
      "Lucerne"
    ],
    "maxCarp": "Demo: 28,2 kg",
    "swims": 18,
    "boat": true,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Ristorazione",
      "Noleggio barche",
      "Lago navigabile",
      "Alloggi"
    ],
    "coords": [
      45.568,
      10.664
    ],
    "description": "Demo dimostrativa: area dedicata a sessioni lunghe su grandi acque, con possibilità di pesca dalla barca e postazioni panoramiche.",
    "rules": "Demo: prenotazione obbligatoria, divieto di abbandono di pasturazione, rispetto delle zone balneari.",
    "catches": [
      {
        "species": "Carpa comune",
        "weight": "26,4 kg",
        "date": "Demo — marzo"
      },
      {
        "species": "Carpa specchio",
        "weight": "24,0 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Siluro",
        "weight": "Oltre 100 kg",
        "date": "Demo — luglio"
      }
    ],
    "availability": "Disponibilità demo: 9 postazioni su 18"
  },
  {
    "id": "lago-di-trasimeno",
    "name": "Lago Trasimeno — Carp Zone",
    "region": "Umbria",
    "province": "Perugia",
    "image": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 38,
    "rating": 4.4,
    "reviews": 98,
    "size": "128 km²",
    "depth": "Fino a 6 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Carpa amur",
      "Persico reale"
    ],
    "maxCarp": "Demo: 21,7 kg",
    "swims": 24,
    "boat": true,
    "accessible": false,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Noleggio barche",
      "Ristorazione",
      "Servizi per famiglie"
    ],
    "coords": [
      43.133,
      12.107
    ],
    "description": "Demo dimostrativa: grande lago umbro con fondali prevalentemente fangosi, canneti e zone aperte ideali per sessioni prolungate.",
    "rules": "Demo: rispetto delle aree protette, divieto di accesso con mezzi motorizzati nelle zone delimitate.",
    "catches": [
      {
        "species": "Carpa comune",
        "weight": "20,3 kg",
        "date": "Demo — aprile"
      },
      {
        "species": "Carpa amur",
        "weight": "18,9 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 14 postazioni su 24"
  },
  {
    "id": "lago-di-iseo",
    "name": "Lago d’Iseo — Carp Retreat",
    "region": "Lombardia",
    "province": "Brescia",
    "image": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 55,
    "rating": 4.7,
    "reviews": 151,
    "size": "61 km²",
    "depth": "Fino a 250 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne",
      "Trota lacustre"
    ],
    "maxCarp": "Demo: 23,6 kg",
    "swims": 10,
    "boat": false,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Alloggi",
      "Ristorazione",
      "Elettricità"
    ],
    "coords": [
      45.722,
      10.087
    ],
    "description": "Demo dimostrativa: lago alpino con acque profonde e postazioni selezionate per pescatori che cercano sessioni tecniche.",
    "rules": "Demo: numero limitato di pescatori per postazione, obbligo di recupero completo delle lenze.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "23,6 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "18,2 kg",
        "date": "Demo — settembre"
      }
    ],
    "availability": "Disponibilità demo: 4 postazioni su 10"
  },
  {
    "id": "lago-di-viverone",
    "name": "Lago di Viverone",
    "region": "Piemonte",
    "province": "Biella",
    "image": "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 42,
    "rating": 4.3,
    "reviews": 74,
    "size": "5,7 km²",
    "depth": "Fino a 20 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Carpa amur",
      "Lucerne"
    ],
    "maxCarp": "Demo: 22,1 kg",
    "swims": 16,
    "boat": true,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Noleggio barche",
      "Ristorazione",
      "Servizi per famiglie"
    ],
    "coords": [
      45.426,
      8.043
    ],
    "description": "Demo dimostrativa: lago piemontese con rive accessibili, fondali misti e buone potenzialità per la pesca notturna.",
    "rules": "Demo: sessioni notturne solo su postazioni autorizzate.",
    "catches": [
      {
        "species": "Carpa comune",
        "weight": "21,1 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa specchio",
        "weight": "19,8 kg",
        "date": "Demo — agosto"
      }
    ],
    "availability": "Disponibilità demo: 11 postazioni su 16"
  },
  {
    "id": "lago-di-massaciuccoli",
    "name": "Lago di Massaciuccoli",
    "region": "Toscana",
    "province": "Lucca",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 36,
    "rating": 4.2,
    "reviews": 63,
    "size": "6,9 km²",
    "depth": "Fino a 4 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Carpa amur",
      "Anguilla"
    ],
    "maxCarp": "Demo: 18,4 kg",
    "swims": 14,
    "boat": true,
    "accessible": false,
    "services": [
      "Parcheggio",
      "Bagni",
      "Noleggio barche",
      "Ristorazione"
    ],
    "coords": [
      43.876,
      10.329
    ],
    "description": "Demo dimostrativa: ambiente palustre toscano con vegetazione abbondante e acque poco profonde.",
    "rules": "Demo: divieto di accesso alle zone di nidificazione, rispetto della fauna locale.",
    "catches": [
      {
        "species": "Carpa comune",
        "weight": "17,6 kg",
        "date": "Demo — aprile"
      },
      {
        "species": "Carpa amur",
        "weight": "15,2 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 8 postazioni su 14"
  },
  {
    "id": "lago-maggiore",
    "name": "Lago Maggiore",
    "region": "Piemonte",
    "province": "Verbano-Cusio-Ossola",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 30,
    "rating": 4.1,
    "reviews": 20,
    "size": "212 km²",
    "depth": "Fino a 370 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 18 kg",
    "swims": 6,
    "boat": true,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Ristorazione",
      "Noleggio barche",
      "Elettricità"
    ],
    "coords": [
      45.95,
      8.6
    ],
    "description": "Demo dimostrativa: Lago Maggiore è un lago reale (Verbano-Cusio-Ossola); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "15,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "13,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 3 postazioni su 6"
  },
  {
    "id": "lago-d-orta",
    "name": "Lago d'Orta",
    "region": "Piemonte",
    "province": "Novara",
    "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 37,
    "rating": 4.4,
    "reviews": 57,
    "size": "18 km²",
    "depth": "Fino a 143 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 21 kg",
    "swims": 11,
    "boat": true,
    "accessible": false,
    "services": [
      "Parcheggio",
      "Noleggio barche"
    ],
    "coords": [
      45.8,
      8.4
    ],
    "description": "Demo dimostrativa: Lago d'Orta è un lago reale (Novara); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "16,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "14,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 8 postazioni su 11"
  },
  {
    "id": "lago-di-mergozzo",
    "name": "Lago di Mergozzo",
    "region": "Piemonte",
    "province": "Verbano-Cusio-Ossola",
    "image": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 44,
    "rating": 4.7,
    "reviews": 94,
    "size": "1.8 km²",
    "depth": "Fino a 73 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 24 kg",
    "swims": 16,
    "boat": false,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce"
    ],
    "coords": [
      45.96,
      8.46
    ],
    "description": "Demo dimostrativa: Lago di Mergozzo è un lago reale (Verbano-Cusio-Ossola); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "17,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "15,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 13 postazioni su 16"
  },
  {
    "id": "lago-di-candia",
    "name": "Lago di Candia",
    "region": "Piemonte",
    "province": "Torino",
    "image": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 51,
    "rating": 4.1,
    "reviews": 131,
    "size": "1.5 km²",
    "depth": "Fino a 8 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 27 kg",
    "swims": 21,
    "boat": false,
    "accessible": false,
    "services": [
      "Parcheggio",
      "Ristorazione"
    ],
    "coords": [
      45.33,
      7.9
    ],
    "description": "Demo dimostrativa: Lago di Candia è un lago reale (Torino); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "18,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "16,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 18 postazioni su 21"
  },
  {
    "id": "lago-di-como",
    "name": "Lago di Como",
    "region": "Lombardia",
    "province": "Como",
    "image": "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 58,
    "rating": 4.4,
    "reviews": 168,
    "size": "146 km²",
    "depth": "Fino a 410 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 18 kg",
    "swims": 10,
    "boat": true,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Noleggio barche",
      "Elettricità"
    ],
    "coords": [
      46.0,
      9.26
    ],
    "description": "Demo dimostrativa: Lago di Como è un lago reale (Como); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "19,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "17,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 7 postazioni su 10"
  },
  {
    "id": "lago-d-iseo",
    "name": "Lago d'Iseo",
    "region": "Lombardia",
    "province": "Brescia",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 65,
    "rating": 4.7,
    "reviews": 25,
    "size": "65 km²",
    "depth": "Fino a 251 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 21 kg",
    "swims": 15,
    "boat": true,
    "accessible": false,
    "services": [
      "Parcheggio",
      "Noleggio barche"
    ],
    "coords": [
      45.72,
      10.06
    ],
    "description": "Demo dimostrativa: Lago d'Iseo è un lago reale (Brescia); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "20,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "18,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 12 postazioni su 15"
  },
  {
    "id": "lago-di-varese",
    "name": "Lago di Varese",
    "region": "Lombardia",
    "province": "Varese",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 72,
    "rating": 4.1,
    "reviews": 62,
    "size": "15 km²",
    "depth": "Fino a 26 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 24 kg",
    "swims": 20,
    "boat": true,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Ristorazione",
      "Noleggio barche"
    ],
    "coords": [
      45.82,
      8.73
    ],
    "description": "Demo dimostrativa: Lago di Varese è un lago reale (Varese); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "21,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "19,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 17 postazioni su 20"
  },
  {
    "id": "lago-di-comabbio",
    "name": "Lago di Comabbio",
    "region": "Lombardia",
    "province": "Varese",
    "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 33,
    "rating": 4.4,
    "reviews": 99,
    "size": "3.6 km²",
    "depth": "Fino a 8 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 27 kg",
    "swims": 9,
    "boat": false,
    "accessible": false,
    "services": [
      "Parcheggio"
    ],
    "coords": [
      45.77,
      8.67
    ],
    "description": "Demo dimostrativa: Lago di Comabbio è un lago reale (Varese); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "22,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "13,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 6 postazioni su 9"
  },
  {
    "id": "lago-di-pusiano",
    "name": "Lago di Pusiano",
    "region": "Lombardia",
    "province": "Como",
    "image": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 40,
    "rating": 4.7,
    "reviews": 136,
    "size": "5 km²",
    "depth": "Fino a 24 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 18 kg",
    "swims": 14,
    "boat": false,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Elettricità"
    ],
    "coords": [
      45.8,
      9.28
    ],
    "description": "Demo dimostrativa: Lago di Pusiano è un lago reale (Como); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "23,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "14,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 11 postazioni su 14"
  },
  {
    "id": "lago-di-garlate",
    "name": "Lago di Garlate",
    "region": "Lombardia",
    "province": "Lecco",
    "image": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 47,
    "rating": 4.1,
    "reviews": 173,
    "size": "4.6 km²",
    "depth": "Fino a 34 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 21 kg",
    "swims": 19,
    "boat": true,
    "accessible": false,
    "services": [
      "Parcheggio",
      "Ristorazione",
      "Noleggio barche"
    ],
    "coords": [
      45.83,
      9.4
    ],
    "description": "Demo dimostrativa: Lago di Garlate è un lago reale (Lecco); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "15,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "15,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 16 postazioni su 19"
  },
  {
    "id": "lago-di-mantova-superiore",
    "name": "Lago di Mantova (Superiore)",
    "region": "Lombardia",
    "province": "Mantova",
    "image": "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 54,
    "rating": 4.4,
    "reviews": 30,
    "size": "Lago fluviale",
    "depth": "Fino a 10 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 24 kg",
    "swims": 8,
    "boat": true,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Noleggio barche"
    ],
    "coords": [
      45.17,
      10.8
    ],
    "description": "Demo dimostrativa: Lago di Mantova (Superiore) è un lago reale (Mantova); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "16,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "16,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 5 postazioni su 8"
  },
  {
    "id": "lago-d-idro",
    "name": "Lago d'Idro",
    "region": "Lombardia",
    "province": "Brescia",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 61,
    "rating": 4.7,
    "reviews": 67,
    "size": "11 km²",
    "depth": "Fino a 122 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 27 kg",
    "swims": 13,
    "boat": true,
    "accessible": false,
    "services": [
      "Parcheggio",
      "Noleggio barche"
    ],
    "coords": [
      45.77,
      10.5
    ],
    "description": "Demo dimostrativa: Lago d'Idro è un lago reale (Brescia); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "17,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "17,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 10 postazioni su 13"
  },
  {
    "id": "lago-di-caldonazzo",
    "name": "Lago di Caldonazzo",
    "region": "Trentino-Alto Adige",
    "province": "Trento",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 68,
    "rating": 4.1,
    "reviews": 104,
    "size": "5.6 km²",
    "depth": "Fino a 49 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 18 kg",
    "swims": 18,
    "boat": true,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Ristorazione",
      "Noleggio barche",
      "Elettricità"
    ],
    "coords": [
      46.0,
      11.24
    ],
    "description": "Demo dimostrativa: Lago di Caldonazzo è un lago reale (Trento); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "18,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "18,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 15 postazioni su 18"
  },
  {
    "id": "lago-di-santa-giustina",
    "name": "Lago di Santa Giustina",
    "region": "Trentino-Alto Adige",
    "province": "Trento",
    "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 75,
    "rating": 4.4,
    "reviews": 141,
    "size": "3 km²",
    "depth": "Fino a 120 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 21 kg",
    "swims": 7,
    "boat": false,
    "accessible": false,
    "services": [
      "Parcheggio"
    ],
    "coords": [
      46.36,
      11.07
    ],
    "description": "Demo dimostrativa: Lago di Santa Giustina è un lago reale (Trento); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "19,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "19,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 4 postazioni su 7"
  },
  {
    "id": "lago-di-molveno",
    "name": "Lago di Molveno",
    "region": "Trentino-Alto Adige",
    "province": "Trento",
    "image": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 36,
    "rating": 4.7,
    "reviews": 178,
    "size": "3.2 km²",
    "depth": "Fino a 123 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 24 kg",
    "swims": 12,
    "boat": true,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Noleggio barche"
    ],
    "coords": [
      46.13,
      10.96
    ],
    "description": "Demo dimostrativa: Lago di Molveno è un lago reale (Trento); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "20,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "13,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 9 postazioni su 12"
  },
  {
    "id": "lago-di-santa-croce",
    "name": "Lago di Santa Croce",
    "region": "Veneto",
    "province": "Belluno",
    "image": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 43,
    "rating": 4.1,
    "reviews": 35,
    "size": "7 km²",
    "depth": "Fino a 40 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 27 kg",
    "swims": 17,
    "boat": true,
    "accessible": false,
    "services": [
      "Parcheggio",
      "Ristorazione",
      "Noleggio barche"
    ],
    "coords": [
      46.1,
      12.31
    ],
    "description": "Demo dimostrativa: Lago di Santa Croce è un lago reale (Belluno); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "21,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "14,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 14 postazioni su 17"
  },
  {
    "id": "lago-di-garda-sirmione",
    "name": "Lago di Garda — Sirmione",
    "region": "Lombardia",
    "province": "Brescia",
    "image": "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 50,
    "rating": 4.4,
    "reviews": 72,
    "size": "Grandi acque",
    "depth": "Fino a 346 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 18 kg",
    "swims": 6,
    "boat": true,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Noleggio barche",
      "Elettricità"
    ],
    "coords": [
      45.49,
      10.61
    ],
    "description": "Demo dimostrativa: Lago di Garda — Sirmione è un lago reale (Brescia); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "22,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "15,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 3 postazioni su 6"
  },
  {
    "id": "lago-di-fimon",
    "name": "Lago di Fimon",
    "region": "Veneto",
    "province": "Vicenza",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 57,
    "rating": 4.7,
    "reviews": 109,
    "size": "0.7 km²",
    "depth": "Fino a 4 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 21 kg",
    "swims": 11,
    "boat": false,
    "accessible": false,
    "services": [
      "Parcheggio"
    ],
    "coords": [
      45.46,
      11.55
    ],
    "description": "Demo dimostrativa: Lago di Fimon è un lago reale (Vicenza); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "23,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "16,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 8 postazioni su 11"
  },
  {
    "id": "lago-di-bilancino",
    "name": "Lago di Bilancino",
    "region": "Toscana",
    "province": "Firenze",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 64,
    "rating": 4.1,
    "reviews": 146,
    "size": "5 km²",
    "depth": "Fino a 30 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 24 kg",
    "swims": 16,
    "boat": true,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Ristorazione",
      "Noleggio barche"
    ],
    "coords": [
      43.97,
      11.29
    ],
    "description": "Demo dimostrativa: Lago di Bilancino è un lago reale (Firenze); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "15,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "17,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 13 postazioni su 16"
  },
  {
    "id": "lago-di-chiusi",
    "name": "Lago di Chiusi",
    "region": "Toscana",
    "province": "Siena",
    "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 71,
    "rating": 4.4,
    "reviews": 183,
    "size": "3.9 km²",
    "depth": "Fino a 4 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 27 kg",
    "swims": 21,
    "boat": false,
    "accessible": false,
    "services": [
      "Parcheggio"
    ],
    "coords": [
      43.05,
      11.95
    ],
    "description": "Demo dimostrativa: Lago di Chiusi è un lago reale (Siena); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "16,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "18,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 18 postazioni su 21"
  },
  {
    "id": "lago-di-montepulciano",
    "name": "Lago di Montepulciano",
    "region": "Toscana",
    "province": "Siena",
    "image": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 32,
    "rating": 4.7,
    "reviews": 40,
    "size": "2 km²",
    "depth": "Fino a 5 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 18 kg",
    "swims": 10,
    "boat": false,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Elettricità"
    ],
    "coords": [
      43.08,
      11.98
    ],
    "description": "Demo dimostrativa: Lago di Montepulciano è un lago reale (Siena); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "17,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "19,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 7 postazioni su 10"
  },
  {
    "id": "lago-di-suviana",
    "name": "Lago di Suviana",
    "region": "Emilia-Romagna",
    "province": "Bologna",
    "image": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 39,
    "rating": 4.1,
    "reviews": 77,
    "size": "5.9 km²",
    "depth": "Fino a 80 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 21 kg",
    "swims": 15,
    "boat": false,
    "accessible": false,
    "services": [
      "Parcheggio",
      "Ristorazione"
    ],
    "coords": [
      44.13,
      10.99
    ],
    "description": "Demo dimostrativa: Lago di Suviana è un lago reale (Bologna); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "18,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "13,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 12 postazioni su 15"
  },
  {
    "id": "lago-di-brasimone",
    "name": "Lago di Brasimone",
    "region": "Emilia-Romagna",
    "province": "Bologna",
    "image": "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 46,
    "rating": 4.4,
    "reviews": 114,
    "size": "3 km²",
    "depth": "Fino a 40 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 24 kg",
    "swims": 20,
    "boat": false,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce"
    ],
    "coords": [
      44.12,
      11.07
    ],
    "description": "Demo dimostrativa: Lago di Brasimone è un lago reale (Bologna); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "19,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "14,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 17 postazioni su 20"
  },
  {
    "id": "lago-trasimeno",
    "name": "Lago Trasimeno",
    "region": "Umbria",
    "province": "Perugia",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 53,
    "rating": 4.7,
    "reviews": 151,
    "size": "128 km²",
    "depth": "Fino a 6 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 27 kg",
    "swims": 9,
    "boat": true,
    "accessible": false,
    "services": [
      "Parcheggio",
      "Noleggio barche"
    ],
    "coords": [
      43.13,
      12.1
    ],
    "description": "Demo dimostrativa: Lago Trasimeno è un lago reale (Perugia); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "20,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "15,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 6 postazioni su 9"
  },
  {
    "id": "lago-di-piediluco",
    "name": "Lago di Piediluco",
    "region": "Umbria",
    "province": "Terni",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 60,
    "rating": 4.1,
    "reviews": 188,
    "size": "1.7 km²",
    "depth": "Fino a 20 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 18 kg",
    "swims": 14,
    "boat": true,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Ristorazione",
      "Noleggio barche",
      "Elettricità"
    ],
    "coords": [
      42.52,
      12.76
    ],
    "description": "Demo dimostrativa: Lago di Piediluco è un lago reale (Terni); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "21,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "16,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 11 postazioni su 14"
  },
  {
    "id": "lago-di-corbara",
    "name": "Lago di Corbara",
    "region": "Umbria",
    "province": "Terni",
    "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 67,
    "rating": 4.4,
    "reviews": 45,
    "size": "9 km²",
    "depth": "Fino a 50 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 21 kg",
    "swims": 19,
    "boat": false,
    "accessible": false,
    "services": [
      "Parcheggio"
    ],
    "coords": [
      42.69,
      12.24
    ],
    "description": "Demo dimostrativa: Lago di Corbara è un lago reale (Terni); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "22,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "17,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 16 postazioni su 19"
  },
  {
    "id": "lago-di-alviano",
    "name": "Lago di Alviano",
    "region": "Umbria",
    "province": "Terni",
    "image": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 74,
    "rating": 4.7,
    "reviews": 82,
    "size": "Riserva naturale",
    "depth": "Fino a 6 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 24 kg",
    "swims": 8,
    "boat": false,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce"
    ],
    "coords": [
      42.57,
      12.26
    ],
    "description": "Demo dimostrativa: Lago di Alviano è un lago reale (Terni); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "23,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "18,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 5 postazioni su 8"
  },
  {
    "id": "lago-di-bolsena",
    "name": "Lago di Bolsena",
    "region": "Lazio",
    "province": "Viterbo",
    "image": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 35,
    "rating": 4.1,
    "reviews": 119,
    "size": "114 km²",
    "depth": "Fino a 151 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 27 kg",
    "swims": 13,
    "boat": true,
    "accessible": false,
    "services": [
      "Parcheggio",
      "Ristorazione",
      "Noleggio barche"
    ],
    "coords": [
      42.6,
      11.94
    ],
    "description": "Demo dimostrativa: Lago di Bolsena è un lago reale (Viterbo); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "15,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "19,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 10 postazioni su 13"
  },
  {
    "id": "lago-di-vico",
    "name": "Lago di Vico",
    "region": "Lazio",
    "province": "Viterbo",
    "image": "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 42,
    "rating": 4.4,
    "reviews": 156,
    "size": "12 km²",
    "depth": "Fino a 50 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 18 kg",
    "swims": 18,
    "boat": true,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Noleggio barche",
      "Elettricità"
    ],
    "coords": [
      42.32,
      12.17
    ],
    "description": "Demo dimostrativa: Lago di Vico è un lago reale (Viterbo); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "16,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "13,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 15 postazioni su 18"
  },
  {
    "id": "lago-di-bracciano",
    "name": "Lago di Bracciano",
    "region": "Lazio",
    "province": "Roma",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 49,
    "rating": 4.7,
    "reviews": 193,
    "size": "57 km²",
    "depth": "Fino a 160 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 21 kg",
    "swims": 7,
    "boat": false,
    "accessible": false,
    "services": [
      "Parcheggio"
    ],
    "coords": [
      42.12,
      12.23
    ],
    "description": "Demo dimostrativa: Lago di Bracciano è un lago reale (Roma); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "17,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "14,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 4 postazioni su 7"
  },
  {
    "id": "lago-di-martignano",
    "name": "Lago di Martignano",
    "region": "Lazio",
    "province": "Roma",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 56,
    "rating": 4.1,
    "reviews": 50,
    "size": "2.5 km²",
    "depth": "Fino a 54 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 24 kg",
    "swims": 12,
    "boat": false,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Ristorazione"
    ],
    "coords": [
      42.12,
      12.27
    ],
    "description": "Demo dimostrativa: Lago di Martignano è un lago reale (Roma); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "18,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "15,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 9 postazioni su 12"
  },
  {
    "id": "lago-di-posta-fibreno",
    "name": "Lago di Posta Fibreno",
    "region": "Lazio",
    "province": "Frosinone",
    "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 63,
    "rating": 4.4,
    "reviews": 87,
    "size": "0.4 km²",
    "depth": "Fino a 12 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 27 kg",
    "swims": 17,
    "boat": false,
    "accessible": false,
    "services": [
      "Parcheggio"
    ],
    "coords": [
      41.69,
      13.7
    ],
    "description": "Demo dimostrativa: Lago di Posta Fibreno è un lago reale (Frosinone); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "19,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "16,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 14 postazioni su 17"
  },
  {
    "id": "lago-del-salto",
    "name": "Lago del Salto",
    "region": "Lazio",
    "province": "Rieti",
    "image": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 70,
    "rating": 4.7,
    "reviews": 124,
    "size": "9 km²",
    "depth": "Fino a 60 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 18 kg",
    "swims": 6,
    "boat": true,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Noleggio barche",
      "Elettricità"
    ],
    "coords": [
      42.22,
      13.1
    ],
    "description": "Demo dimostrativa: Lago del Salto è un lago reale (Rieti); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "20,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "17,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 3 postazioni su 6"
  },
  {
    "id": "lago-del-turano",
    "name": "Lago del Turano",
    "region": "Lazio",
    "province": "Rieti",
    "image": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 31,
    "rating": 4.1,
    "reviews": 161,
    "size": "9 km²",
    "depth": "Fino a 50 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 21 kg",
    "swims": 11,
    "boat": true,
    "accessible": false,
    "services": [
      "Parcheggio",
      "Ristorazione",
      "Noleggio barche"
    ],
    "coords": [
      42.22,
      13.2
    ],
    "description": "Demo dimostrativa: Lago del Turano è un lago reale (Rieti); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "21,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "18,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 8 postazioni su 11"
  },
  {
    "id": "lago-di-campotosto",
    "name": "Lago di Campotosto",
    "region": "Abruzzo",
    "province": "L'Aquila",
    "image": "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 38,
    "rating": 4.4,
    "reviews": 198,
    "size": "14 km²",
    "depth": "Fino a 60 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 24 kg",
    "swims": 16,
    "boat": false,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce"
    ],
    "coords": [
      42.55,
      13.37
    ],
    "description": "Demo dimostrativa: Lago di Campotosto è un lago reale (L'Aquila); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "22,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "19,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 13 postazioni su 16"
  },
  {
    "id": "lago-di-scanno",
    "name": "Lago di Scanno",
    "region": "Abruzzo",
    "province": "L'Aquila",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 45,
    "rating": 4.7,
    "reviews": 55,
    "size": "1.5 km²",
    "depth": "Fino a 32 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 27 kg",
    "swims": 21,
    "boat": false,
    "accessible": false,
    "services": [
      "Parcheggio"
    ],
    "coords": [
      41.9,
      13.88
    ],
    "description": "Demo dimostrativa: Lago di Scanno è un lago reale (L'Aquila); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "23,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "13,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 18 postazioni su 21"
  },
  {
    "id": "lago-di-occhito",
    "name": "Lago di Occhito",
    "region": "Puglia",
    "province": "Foggia",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 52,
    "rating": 4.1,
    "reviews": 92,
    "size": "13 km²",
    "depth": "Fino a 50 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 18 kg",
    "swims": 10,
    "boat": false,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Ristorazione",
      "Elettricità"
    ],
    "coords": [
      41.54,
      15.0
    ],
    "description": "Demo dimostrativa: Lago di Occhito è un lago reale (Foggia); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "15,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "14,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 7 postazioni su 10"
  },
  {
    "id": "lago-di-varano",
    "name": "Lago di Varano",
    "region": "Puglia",
    "province": "Foggia",
    "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 59,
    "rating": 4.4,
    "reviews": 129,
    "size": "60 km²",
    "depth": "Fino a 5 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 21 kg",
    "swims": 15,
    "boat": true,
    "accessible": false,
    "services": [
      "Parcheggio",
      "Noleggio barche"
    ],
    "coords": [
      41.89,
      15.76
    ],
    "description": "Demo dimostrativa: Lago di Varano è un lago reale (Foggia); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "16,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "15,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 12 postazioni su 15"
  },
  {
    "id": "lago-di-cecita",
    "name": "Lago di Cecita",
    "region": "Calabria",
    "province": "Cosenza",
    "image": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 66,
    "rating": 4.7,
    "reviews": 166,
    "size": "Lago artificiale",
    "depth": "Fino a 50 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 24 kg",
    "swims": 20,
    "boat": false,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce"
    ],
    "coords": [
      39.37,
      16.47
    ],
    "description": "Demo dimostrativa: Lago di Cecita è un lago reale (Cosenza); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "17,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "16,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 17 postazioni su 20"
  },
  {
    "id": "lago-omodeo",
    "name": "Lago Omodeo",
    "region": "Sardegna",
    "province": "Oristano",
    "image": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 73,
    "rating": 4.1,
    "reviews": 23,
    "size": "29 km²",
    "depth": "Fino a 70 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 27 kg",
    "swims": 9,
    "boat": true,
    "accessible": false,
    "services": [
      "Parcheggio",
      "Ristorazione",
      "Noleggio barche"
    ],
    "coords": [
      40.12,
      8.93
    ],
    "description": "Demo dimostrativa: Lago Omodeo è un lago reale (Oristano); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "18,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "17,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 6 postazioni su 9"
  },
  {
    "id": "lago-di-cedrino",
    "name": "Lago di Cedrino",
    "region": "Sardegna",
    "province": "Nuoro",
    "image": "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 34,
    "rating": 4.4,
    "reviews": 60,
    "size": "Lago artificiale",
    "depth": "Fino a 50 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 18 kg",
    "swims": 14,
    "boat": false,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Elettricità"
    ],
    "coords": [
      40.3,
      9.55
    ],
    "description": "Demo dimostrativa: Lago di Cedrino è un lago reale (Nuoro); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "19,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "18,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 11 postazioni su 14"
  },
  {
    "id": "lago-di-pozzillo",
    "name": "Lago di Pozzillo",
    "region": "Sicilia",
    "province": "Enna",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 41,
    "rating": 4.7,
    "reviews": 97,
    "size": "Lago artificiale",
    "depth": "Fino a 50 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 21 kg",
    "swims": 19,
    "boat": false,
    "accessible": false,
    "services": [
      "Parcheggio"
    ],
    "coords": [
      37.65,
      14.6
    ],
    "description": "Demo dimostrativa: Lago di Pozzillo è un lago reale (Enna); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "20,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "19,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 16 postazioni su 19"
  },
  {
    "id": "lago-di-ogliastro",
    "name": "Lago di Ogliastro",
    "region": "Sicilia",
    "province": "Enna",
    "image": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80"
    ],
    "price": 48,
    "rating": 4.1,
    "reviews": 134,
    "size": "Lago artificiale",
    "depth": "Fino a 30 m",
    "species": [
      "Carpa comune",
      "Carpa specchio",
      "Lucerne"
    ],
    "maxCarp": "Demo: 24 kg",
    "swims": 8,
    "boat": false,
    "accessible": true,
    "services": [
      "Parcheggio",
      "Bagni e docce",
      "Ristorazione"
    ],
    "coords": [
      37.47,
      14.62
    ],
    "description": "Demo dimostrativa: Lago di Ogliastro è un lago reale (Enna); posizione approssimativa. Dati della scheda (prezzi, servizi, catture) di esempio, da verificare.",
    "rules": "Demo: verificare regolamento e permessi di pesca locali prima di ogni sessione.",
    "catches": [
      {
        "species": "Carpa specchio",
        "weight": "21,2 kg",
        "date": "Demo — maggio"
      },
      {
        "species": "Carpa comune",
        "weight": "13,6 kg",
        "date": "Demo — giugno"
      }
    ],
    "availability": "Disponibilità demo: 5 postazioni su 8"
  }
];
