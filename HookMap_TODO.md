# HookMap – Cose da fare

Demo non pubblica, da usare come scheletro per una versione sicura e pubblica.
Legenda: `[x]` fatto, `[ ]` da fare.

## 0. Già fatto

- [x] Errore nella ricerca della home (`hSession` → `hSize`)
- [x] Funzioni duplicate rimosse da `js/main.js` (righe 3–198)
- [x] Regione scelta in home passata ai filtri di Esplora (`homeSearch`)
- [x] Filtro "Tipo di sessione" eliminato da Esplora
- [x] Mappa che copriva barra e finestra di accesso (`isolation` e `z-index` in `base.css`)

## 1. Bug veri

- [x] `router.js`: ogni `router()` porta la pagina in cima (in Confronto, ogni scelta ti riporta su)
- [x] `auth.js`: dopo il login, "gruppo" e "viaggio" vanno a una pagina non trovata (`#/group:...`, `#/trip:...`)
- [ ] `auth.js`: dopo il login l'azione iniziale (prenota, unisciti) non viene eseguita
- [x] `explore.js`: i filtri aggiornano la griglia ma non i marker della mappa
- [x] `explore.js`: il filtro provincia non dipende dalla regione (combinazioni impossibili, zero risultati)
- [x] `map.js` (`bindMapSearch`): aggiunge un nuovo listener `click` a ogni visita di Esplora
- [x] `components.js` (`showToast`): il timer precedente non viene fermato
- [ ] Mobile: il pulsante "Accedi" è nascosto, resta solo "Registrati"
- [ ] CSS: `.logo-img` senza stile, `.logo-mark` mai usata
- [ ] `lake.js`: prenotazione accetta date passate e partenza prima dell'arrivo (diventa 1 notte senza avviso)
- [ ] `lake.js`: i posti occupati non sono bloccati
- [ ] `lake.js`: le persone non sono confrontate con il posto scelto
- [ ] `lake.js`: il campo `bType` (tipo di sessione) viene ignorato

## 2. Funzioni vuote, finte o inutilizzate

- [ ] Campi mai letti: - [x]`authEmail`, - [ ]`hDate`, - [ ]`bType`, - [ ]`fNights`, - [ ]`fPeople`
- [ ] `hSize` e `hPeople` (home) usati solo per un messaggio
- [ ] Filtri **notti** e **numero pescatori**: implementarli (servono `maxAnglers` e dati sulle notti)
- [x] Login uguale alla registrazione: nessuna password, email non letta
- [x] "Tipo di account" mostrato anche in "Accedi"
- [ ] `currentUser` solo in memoria: dopo il refresh sei fuori
- [ ] `lakeId` dell'utente business salvato ma mai letto (sempre il lago di Levico)
- [ ] Dashboard: numeri e prenotazioni scritti a mano
- [ ] Dashboard: "Blocca date", "Aggiungi postazione", "Modifica" mostrano solo un messaggio
- [ ] Dashboard: 12 postazioni nel lago ma 4 nella lista
- [ ] Dashboard: importi come testo (`"€180"`) invece di numeri
- [ ] Piani Premium, Basic, Pro: cambiano solo l'etichetta, non le funzioni
- [ ] Preferiti: nessun pulsante (promessi nel README); in dashboard sempre i primi due laghi
- [ ] "Più popolari" in home: sono i primi 3 della lista
- [ ] Community: "Condividi" dice "link copiato" ma non copia
- [ ] Community: gruppi, commenti e post non salvati
- [ ] Community: lago del post come testo libero (usare un menu con i laghi)
- [ ] Prenotazioni, viaggi e gruppi: solo messaggio, nessun salvataggio
- [ ] Viaggi: laghi scritti come testo, senza collegamento alla scheda lago
- [ ] Recensioni e "Fondali": uguali per tutti i laghi

## 3. Dati (`js/data/lakes.js`)

- [ ] Doppioni: Iseo ×2, Garda ×2, Trasimeno ×2
- [ ] Solo 5 foto uniche in tutto il catalogo
- [ ] 14 gallerie con la stessa foto ripetuta
- [ ] 43 laghi su 49 con descrizione e regole dal testo modello
- [ ] Specie "Lucerne" in 47 laghi: probabile errore (lucioperca? luccio?), verificare
- [ ] 43 laghi su 49 con coordinate a 2 decimali: precisarle
- [ ] `size`: testo misto ("Grandi acque", "Lago fluviale", "N km²"): renderlo numerico
- [ ] `maxCarp`: testo ("Demo: 24,5 kg"): renderlo numerico
- [ ] Maggiore, Iseo, Omodeo: meno di 30 recensioni ma voto alto
- [ ] Aggiungere campi: `maxAnglers`, `sessions`, stagioni, prezzi per postazione, contatti, indirizzo, regolamento strutturato

## 4. Per renderlo pubblico
### Sicurezza
- [ ] XSS: nome utente, post, commenti e URL immagine finiscono in `innerHTML` → `escapeHTML` o `textContent`
- [ ] Backend con vero login (password hashata), sessioni, ruoli e permessi
- [ ] Validazione dei dati lato server
- [ ] Database
- [ ] Pagamenti
- [ ] Invio email
- [ ] Prenotazioni vere: calendario, disponibilità per postazione, controllo conflitti sul server
- [ ] HTTPS e intestazioni di sicurezza (CSP)

### Privacy e legale
- [ ] Google Fonts in locale (GDPR)
- [ ] Privacy policy, cookie, termini e condizioni, dati dell'azienda
- [ ] Provider di mappe con chiave (Esri e OpenTopoMap hanno condizioni d'uso per traffico reale)

### Contenuti
- [ ] Moderazione e segnalazioni per i contenuti degli utenti
- [ ] Caricamento vero delle immagini con limite di dimensione (non URL esterni)
- [ ] Foto reali dei laghi al posto di Unsplash
- [ ] Anteprime più leggere (`w=600`)

### Sito
- [ ] Favicon
- [ ] Meta Open Graph
- [ ] `theme-color`
- [ ] `noscript`
- [ ] `sitemap` e `robots`

## 5. Qualità del codice e usabilità

- [ ] Passare a moduli ES (ora tutto è globale e dipende dall'ordine degli script)
- [ ] Template HTML con `escapeHTML` incluso
- [ ] Router: aggiornare solo la parte che cambia, non tutta la pagina
- [ ] `theme.js`: togliere `document.write` nell'head (evita il lampo di colore)
- [ ] `localStorage` per utente, confronto e preferiti (demo)
- [ ] Filtri in tempo reale
- [x] Regioni e province in ordine alfabetico
- [ ] "Ordina per" (prezzo, voto, distanza)
- [ ] `Intl.NumberFormat` per prezzi e date vere
- [ ] Modal: `role="dialog"`, tasto Esc, gestione del focus
- [ ] Menu mobile: `aria-expanded`
- [ ] Toast: `aria-live`
- [ ] Hero mobile: `dvh` al posto di `100vh`
- [ ] Confronto: ricerca tra i 49 laghi

## 6. Repository

- [ ] `.gitignore` (`.idea/`, `tree.png`)
- [ ] Licenza
- [ ] ESLint e test automatici

## 7. Da `Miglioramenti.md` (non ancora fatti)

### 7.1 Catalogo
- [ ] Ampliare l'elenco dei laghi disponibili, per aumentare l'offerta territoriale e l'attrattività (vedi anche sezione 3: doppioni e dati da correggere)

### 7.2 Piani di abbonamento
- [ ] **Aziende/Proprietari laghi:**
  - gestione di più laghi (vedi sezione 2: `lakeId`)
  - sezione "Catture" con mappe e foto delle catture storiche, precedenti al lancio dell'app
  - acquisto della priorità in elenco
  - gestione di regolamenti e offerte
- [ ] **Utenti con piano a pagamento:**
  - batimetriche dettagliate
  - individuazione di spot e ostacoli
  - consigli di pesca specifici per luogo
- [ ] Collegare i piani alle funzioni reali (vedi sezione 2: Premium, Basic, Pro cambiano solo l'etichetta)

### 7.3 Funzioni nuove per i proprietari
- [ ] **Sezione Catture:** caricare mappe e foto delle catture storiche precedenti all'app, per validare la qualità del lago (richiede il caricamento vero delle immagini, sezione 4)
- [ ] **Priorità in elenco:** opzione a pagamento per un posizionamento prioritario del proprio lago (legata a "Ordina per" e "Più popolari")
- [ ] **Sezione Regolamento:** centralizzare le regole del lago (orari, tecniche vietate, limiti di cattura, ecc.), usando il regolamento strutturato della sezione 3
- [ ] **Sezione Recensioni e Avvertenze:** gli utenti lasciano feedback, consigli e avvertenze sulla pesca in quel luogo (richiede moderazione, sezione 4)
- [ ] **Offerte last minute:** sezione in cui i proprietari propongono posti liberi a prezzo ridotto, per massimizzare l'occupazione

### 7.4 Prenotazione e pagamento
- [ ] **Pagamento in-app:** integrare direttamente i metodi di pagamento (vedi sezione 4: Pagamenti)
- [ ] **Calendario flessibile:** sostituire le opzioni fisse 24-48-72 ore con un selettore di data completo, per scegliere liberamente la data di pescata
- [ ] **Penale di cancellazione scalare:** percentuali decrescenti in base alla vicinanza alla data di prenotazione
  - cancellazione molto vicina alla pescata → penale maggiore
  - cancellazione con più anticipo → penale minore

### 7.5 Sviluppi futuri
- [ ] **Negozio online (e-commerce integrato):** merchandising brandizzato e attrezzatura specializzata per la pesca
- [ ] Realizzarlo tramite partnership strategiche con altre aziende del settore, per ampliare il catalogo
