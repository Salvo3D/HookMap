/*generato da AI*/

Architettura attuale
La versione attuale è un’applicazione front-end statica basata su HTML, CSS e JavaScript vanilla.

Non utilizza framework front-end, ma organizza il codice in moduli logici separati per facilitare la manutenzione e la futura integrazione con un backend.

```text
Hookmap/
│
├─ index.html
│
├─css/
|  ├─base.css
|  ├─light.css
|  └─dark.css
|
├─ js/
│  ├─ main.js
│  ├─ state.js
│  ├─ utils.js
│  ├─ components.js
│  ├─ map.js
│  ├─ global-actions.js
│  ├─ auth.js
│  ├─ router.js
|  ├─ theme.js
│  │
│  ├─ data/
│  │  ├─ lakes.js
│  │  ├─ trips.js
│  │  ├─ community.js
│  │  └─ business.js
│  │
│  └─ pages/
│     ├─ home.js
│     ├─ explore.js
│     ├─ lake.js
│     ├─ compare.js
│     ├─ community.js
│     ├─ trips.js
│     └─ dashboard.js
│
├─ assets/
│  └─ images/
│     ├─ HookMap_logo.png
│     ├─ HookMap_logo_mini.png
│     ├─ HookMap_logo_mini_blankBG.png
│     └─ HookMap_logo_testo.png
│
└─ vendor/
   └─ leaflet/
      ├─ leaflet.css
      ├─ leaflet.js
      └─images/
         ├─ layers-2x.png
         ├─ layers.png
         ├─ marker-icon-2x.png
         ├─ marker-icon.png
         └─ marker-shadow.png
```



## Stack tecnico

| Area | Tecnologia attuale | Evoluzione prevista |
|---|---|---|
| Interfaccia | HTML5, CSS3, JavaScript | Possibile migrazione a React, Vue o Svelte |
| Mappe | Leaflet | Leaflet o Mapbox GL JS |
| Dati | Array JavaScript locali | API REST o GraphQL |
| Autenticazione | Simulata lato client | JWT, OAuth2 o sessioni sicure |
| Database | Non presente | PostgreSQL, MySQL o MongoDB |
| Backend | Non presente | Node.js, Laravel, Django o NestJS |
| Pagamenti | Non presenti | Stripe, PayPal o altro provider |
| Storage immagini | URL esterni | Cloud storage, CDN e ottimizzazione immagini |
| Notifiche | Toast locali | Email, push e notifiche in-app |

## Routing

HookMap utilizza un hash router lato client.

Le rotte sono gestite attraverso l’URL:

```text
#/explore
#/lake/lago-di-levico
#/compare
#/community
#/trips
#/dashboard
```

La funzione `router()` legge l’hash corrente, individua la pagina richiesta e renderizza il contenuto nel contenitore principale:

```js
const app = document.getElementById("app");
```

Dopo il rendering, vengono collegati gli eventi interattivi della pagina tramite le funzioni `bind*()`.

### Rotte principali

| Rotta | Funzione |
|---|---|
| `#/` | Home page |
| `#/explore` | Ricerca e mappa dei laghi |
| `#/lake/:id` | Scheda dettagliata del lago |
| `#/compare` | Confronto tra laghi |
| `#/community` | Community e catch report |
| `#/trips` | Fishing Trip |
| `#/dashboard` | Area personale o aziendale |

## Modello dei dati

Il modello centrale dell’applicazione è il lago, o più precisamente l’area di pesca.

Un lago può avere più aree, postazioni, prezzi e regolamenti diversi. Per questo motivo, ogni voce del catalogo rappresenta una specifica area o offerta di pesca.

```js
{
  id: "lago-di-levico",
  name: "Lago di Levico",
  region: "Trentino-Alto Adige",
  province: "Trento",
  coords: [46.015, 11.118],
  price: 45,
  swims: 12,
  boat: false,
  accessible: true,
  services: [],
  species: [],
  catches: []
}
```

### Entità future

In una versione production, il modello dati sarà organizzato in entità relazionali o documentali, tra cui:

| Entità | Descrizione |
|---|---|
| `User` | Pescatore, gestore, tutor o amministratore |
| `Lake` | Lago o corpo idrico |
| `FishingArea` | Area o zona di pesca all’interno di un lago |
| `Swim` | Postazione prenotabile |
| `Booking` | Prenotazione di una postazione |
| `Review` | Recensione di un lago o area |
| `CatchReport` | Report di pesca pubblicato dalla community |
| `Trip` | Fishing Trip organizzato con tutor |
| `Equipment` | Attrezzatura disponibile al noleggio |
| `Payment` | Transazione e stato del pagamento |
| `Message` | Messaggi tra utenti |

## Struttura dati dei laghi

Ogni lago contiene informazioni tecniche, commerciali e geografiche.

| Campo | Descrizione |
|---|---|
| `id` | Identificatore univoco |
| `name` | Nome dell’area o del lago |
| `region` | Regione italiana |
| `province` | Provincia |
| `coords` | Coordinate geografiche `[lat, lng]` |
| `image` | Immagine principale |
| `gallery` | Galleria fotografica |
| `price` | Prezzo base per notte |
| `rating` | Valutazione media |
| `reviews` | Numero di recensioni |
| `size` | Dimensione dell’acqua |
| `depth` | Profondità massima |
| `species` | Specie ittiche presenti |
| `maxCarp` | Peso massimo registrato |
| `swims` | Numero di postazioni |
| `boat` | Disponibilità di pesca dalla barca |
| `accessible` | Accessibilità dell’area |
| `services` | Servizi disponibili |
| `description` | Descrizione dell’area |
| `rules` | Regolamento di pesca |
| `catches` | Catture documentate |
| `availability` | Disponibilità delle postazioni |

## Mappa e geolocalizzazione

La mappa è basata su Leaflet e utilizza coordinate nel formato WGS84:

```js
coords: [latitudine, longitudine]
```

Ogni lago o area di pesca è associato a un marker sulla mappa.

La pagina **Esplora** consente di:

- Visualizzare tutti i laghi disponibili
- Cercare per nome, provincia o regione
- Filtrare i risultati
- Aprire il popup del lago
- Accedere direttamente alla scheda dettagliata

I layer cartografici disponibili includono:

- OpenStreetMap
- Esri Street Map
- Esri Topographic Map
- Esri Satellite Imagery
- OpenTopoMap

Le coordinate devono essere il più precise possibile, soprattutto per identificare accessi, parcheggi e postazioni.

Si consiglia l’uso di almeno cinque decimali:

```js
coords: [45.72200, 10.08700]
```

## Ricerca e filtri

La ricerca consente di filtrare i laghi in base a:

- Regione
- Provincia
- Prezzo massimo
- Numero di pescatori
- Durata della sessione
- Servizi
- Accessibilità
- Pesca dalla barca
- Tipo di sessione

La funzione `applyExploreFilters()` applica i filtri all’array `LAKES` e aggiorna la mappa e la griglia dei risultati.

In una versione production, la ricerca sarà eseguita dal backend tramite query ottimizzate, indici geografici e filtri avanzati.

## Prenotazioni

Il flusso di prenotazione permette all’utente di selezionare:

- Postazione
- Data di arrivo
- Data di partenza
- Numero di pescatori
- Tipologia di sessione

Il sistema calcola il totale stimato:

```text
Totale = prezzo per notte × notti × numero di pescatori
```

Nella versione attuale la prenotazione è simulata.

Nella versione production, il flusso sarà:

```text
Selezione postazione
   ↓
Verifica disponibilità
   ↓
Autenticazione utente
   ↓
Riepilogo prenotazione
   ↓
Pagamento
   ↓
Conferma e notifica
   ↓
Aggiornamento disponibilità
```

## Community

La community consente ai pescatori di condividere:

- Foto delle sessioni
- Catch report
- Tecniche utilizzate
- Condizioni meteo e dell’acqua
- Consigli su esche e postazioni
- Recensioni dei laghi

I contenuti saranno associati agli utenti, ai laghi e alle specie catturate.

In una versione production sarà necessario implementare:

- Autenticazione reale
- Moderazione dei contenuti
- Segnalazione di contenuti inappropriati
- Storage delle immagini
- Notifiche
- Limiti anti-spam

## Account e ruoli

HookMap prevede diversi ruoli utente:

| Ruolo | Funzionalità |
|---|---|
| Guest | Ricerca e consultazione dei laghi |
| Pescatore | Prenotazioni, community, preferiti e messaggi |
| Gestore | Gestione del lago, postazioni e prenotazioni |
| Tutor | Creazione e gestione dei Fishing Trip |
| Amministratore | Moderazione, gestione utenti e configurazione piattaforma |

L’autenticazione attuale è simulata.

In produzione sarà necessario implementare:

- Registrazione e login sicuri
- Hashing delle password
- Token di sessione o JWT
- Recupero password
- Verifica email
- Ruoli e permessi
- Protezione delle API
- Rate limiting e protezione da abusi

## Area azienda

L’area azienda è destinata ai gestori di laghi e aree di pesca.

Consente di gestire:

- Informazioni della struttura
- Postazioni e prezzi
- Calendario delle disponibilità
- Prenotazioni ricevute
- Noleggio attrezzature
- Report e incassi

I piani previsti sono:

| Piano | Funzionalità |
|---|---|
| Business Basic | Gestione base di lago, postazioni e prenotazioni |
| Business Pro | Funzionalità avanzate, report, promozioni e strumenti di gestione |

## Fishing Trip

I Fishing Trip sono esperienze organizzate con tutor esperti.

Ogni trip include:

- Titolo
- Destinazione
- Lago
- Tutor
- Date
- Durata
- Prezzo
- Numero massimo di partecipanti
- Livello richiesto
- Attrezzatura inclusa
- Descrizione dell’esperienza

In futuro sarà possibile gestire:

- Disponibilità dei posti
- Pagamenti
- Cancellazioni
- Recensioni dei partecipanti
- Certificazioni dei tutor

## Avvio in locale

Per avviare il progetto è possibile aprire direttamente `index.html` nel browser.

Per uno sviluppo più stabile, si consiglia un server locale.

Con Node.js:

```bash
npx serve .
```

Con Python:

```bash
python -m http.server 8000
```

Poi aprire:

```text
http://localhost:8000
```

## Roadmap

### Fase 1 — Front-end stabile

- Consolidamento dell’interfaccia
- Pulizia dei dati dei laghi
- Coordinate precise
- Miglioramento filtri e ricerca
- Ottimizzazione mobile

### Fase 2 — Backend e database

- API REST
- Database relazionale
- Autenticazione reale
- Gestione utenti e ruoli
- Persistenza di laghi, postazioni e prenotazioni

### Fase 3 — Marketplace

- Pagamenti
- Commissioni
- Gestione disponibilità in tempo reale
- Recensioni verificate
- Notifiche email e push
- Dashboard avanzata per i gestori

### Fase 4 — Crescita

- App mobile
- Mappe offline
- Meteo e condizioni dell’acqua
- Integrazione con dati ambientali
- Sistema di badge e reputazione
- Partnership con gestori e negozi di pesca

## Note di sviluppo

- I dati attuali sono dimostrativi e non costituiscono offerte commerciali reali.
- Le coordinate di alcuni laghi sono approssimative e vanno verificate singolarmente.
- Le regole di pesca locali devono sempre essere verificate presso gli enti competenti e i gestori.
- La piattaforma dovrà rispettare la normativa sulla privacy, sui dati personali e sui contenuti generati dagli utenti.
