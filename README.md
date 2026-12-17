## Come provare:

- Scarica o clona la repository.
- da terminale della cartella esegui ```python server.py``` e nel browser apri ```http://localhost:8000```.
- dopo la registrazione nella radice del progetto si crea la cartella ```local/``` con il file ```user.json``` che contiene i dati dell'utente.

  La cartella ```local/``` è nel ```.gitignore```, quindi non viene salvata su GitHub, resta locale nel PC.

--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

# HookMap

HookMap è una piattaforma digitale per scoprire, confrontare e prenotare laghi e aree di pesca dedicate al Carp Fishing in Italia.

Il progetto collega pescatori, gestori di laghi e tutor di fishing trip in un’unica piattaforma: ricerca delle acque, informazioni tecniche, disponibilità delle postazioni, prenotazioni, community e contenuti di pesca.

La versione attuale è una base funzionale front-end. L’architettura è stata pensata per evolvere verso una piattaforma completa, con backend, database, autenticazione reale, pagamenti e gestione multi-tenant per i gestori.

## Obiettivo del progetto

HookMap vuole risolvere tre problemi principali:

- Trovare acque adatte al Carp Fishing (non solo) in base a regione, servizi, accessibilità, dimensioni e modalità di pesca
- Confrontare in modo trasparente laghi, postazioni, prezzi e caratteristiche
- Consentire ai gestori di pubblicare e gestire la propria struttura, le postazioni e le prenotazioni

La piattaforma è pensata per crescere da un catalogo nazionale di laghi a un marketplace di pesca sportiva.

## Funzionalità previste

### Per i pescatori

- Ricerca avanzata di laghi e aree di pesca
- Mappa interattiva con marker, ricerca e filtri
- Schede dettagliate dei laghi
- Confronto tra più acque
- Prenotazione di postazioni
- Gestione di preferiti e prenotazioni
- Pubblicazione di catch report
- Partecipazione a gruppi e ricerca di compagni di sessione
- Prenotazione di Fishing Trip con tutor
- Account gratuito e Premium

### Per i gestori

- Creazione e gestione della scheda del lago
- Gestione delle postazioni
- Impostazione di prezzi, stagioni e disponibilità
- Gestione delle prenotazioni
- Gestione del noleggio attrezzature
- Report su prenotazioni, occupazione e incassi
- Piani Business Basic e Business Pro

### Per la piattaforma

- Catalogo nazionale di laghi e aree di pesca
- Sistema di recensioni e valutazioni
- Moderazione dei contenuti della community
- Gestione di account, ruoli e permessi
- Sistema di pagamenti e commissioni
- Notifiche per disponibilità, prenotazioni e messaggi

## Architettura attuale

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
