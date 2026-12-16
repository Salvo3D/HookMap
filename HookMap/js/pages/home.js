/* js/pages/home.js */

function homePage(){
  return `
  <section class="hero">
    <div class="hero-bg"></div>
    <div class="container hero-content">
      <span class="eyebrow">🎣 Carp Fishing · Italia</span>
      <h1>YOUR NEXT SESSION STARTS HERE.</h1>
      <p>Scopri i migliori laghi per il Carp Fishing in Italia.<br>Confronta, scegli e prenota la tua prossima avventura.</p>

      <form class="search-panel" id="heroSearch">
        <div class="field">
          <label for="hRegion">Regione</label>
          <select id="hRegion">
            <option value="">Tutte le regioni</option>
            ${[...new Set(LAKES.map(l=>l.region))].map(r=>`<option>${r}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="hDate">Date di pesca</label>
          <input type="date" id="hDate" />
        </div>
        <div class="field">
          <label for="hPeople">Pescatori</label>
          <select id="hPeople">
            <option value="1">1 pescatore</option>
            <option value="2">2 pescatori</option>
            <option value="3">3 pescatori</option>
            <option value="4">4 pescatori</option>
          </select>
        </div>
        <div class="field">
          <label for="hSize">Taglia pesci</label>
          <select id="hSize">
            <option value="">Tutte le taglie</option>
            <option value="0-10">Fino a 10 kg</option>
            <option value="10-20">10 – 20 kg</option>
            <option value="20-30">20 – 30 kg</option>
            <option value="30-99">Oltre 30 kg</option>
          </select>
        </div>
        <button class="btn btn-gold" type="submit">Cerca lago</button>
      </form>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <h2>Laghi più popolari</h2>
          <p>Una selezione dimostrativa di spot italiani pensati per il Carp Fishing, con servizi, postazioni e informazioni tecniche.</p>
        </div>
        <a href="#/explore" class="btn btn-outline">Esplora tutti</a>
      </div>
      <div class="grid grid-3">${LAKES.slice(0,3).map(lakeCard).join("")}</div>
    </div>
  </section>

  <section class="section dark">
    <div class="container">
      <div class="section-head">
        <div>
          <h2>Come funziona HOOKMAP</h2>
          <p>Trova l’acqua giusta, confronta le caratteristiche e organizza la sessione in pochi passaggi.</p>
        </div>
      </div>
      <div class="grid grid-4">
        <div class="card" style="background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12)">
          <div class="card-body">
            <span class="badge gold">01</span>
            <h3 style="margin:12px 0">Cerca</h3>
            <p>Filtra per regione, prezzo, durata, servizi, accessibilità e pesca dalla barca.</p>
          </div>
        </div>
        <div class="card" style="background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12)">
          <div class="card-body">
            <span class="badge gold">02</span>
            <h3 style="margin:12px 0">Confronta</h3>
            <p>Aggiungi fino a tre laghi e confronta prezzi, dimensioni, profondità e recensioni.</p>
          </div>
        </div>
        <div class="card" style="background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12)">
          <div class="card-body">
            <span class="badge gold">03</span>
            <h3 style="margin:12px 0">Prenota</h3>
            <p>Scegli postazione, date e numero di pescatori. La prenotazione è simulata in questa demo.</p>
          </div>
        </div>
        <div class="card" style="background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12)">
          <div class="card-body">
            <span class="badge gold">04</span>
            <h3 style="margin:12px 0">Condividi</h3>
            <p>Pubblica foto, racconti e catch report nella community di HOOKMAP.</p>
          </div>
        </div>
      </div>

      <div class="grid grid-2" style="margin-top:24px">
        <div class="card" style="background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12)">
          <div class="card-body">
            <span class="badge gold">Per pescatori</span>
            <h3 style="margin:12px 0">Free o Premium</h3>
            <p>Cerca laghi, salva i preferiti, prenota e condividi i tuoi catch report con la community.</p>
            <button class="btn btn-gold full" id="userCta" style="margin-top:16px">Crea account pescatore</button>
          </div>
        </div>
        <div class="card" style="background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12)">
          <div class="card-body">
            <span class="badge gold">Per gestori</span>
            <h3 style="margin:12px 0">Gestisci il tuo lago</h3>
            <p>Pubblica postazioni, prezzi, disponibilità, servizi e noleggio attrezzature con l’account Azienda.</p>
            <button class="btn btn-gold full" id="businessCta" style="margin-top:16px">Area aziende</button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section sand">
    <div class="container">
      <div class="section-head">
        <div>
          <h2>Fishing Trips con tutor</h2>
          <p>Impara tecniche, lettura dell’acqua e gestione della sessione insieme a pescatori esperti.</p>
        </div>
        <a href="#/trips" class="btn btn-primary">Vedi tutti i viaggi</a>
      </div>
      <div class="grid grid-3">${TRIPS.map(tripCard).join("")}</div>
    </div>
  </section>`;
}

function bindHome(){
  document.getElementById("heroSearch")?.addEventListener("submit",e=>{
    e.preventDefault();
    const region = document.getElementById("hRegion").value;
    const people = document.getElementById("hPeople").value;
    const size = document.getElementById("hSize").value;
    showToast(`Ricerca demo: ${region || "tutte le regioni"} · ${people} pescatori · ${size ? size + " kg" : "tutte le taglie"}`);
    homeSearch = { region };
    location.hash = "#/explore";
   });

  document.getElementById("userCta")?.addEventListener("click",()=>{
    openAuth("register");
    selectAccountType("user");
  });

  document.getElementById("businessCta")?.addEventListener("click",()=>{
    openAuth("register");
    selectAccountType("business");
  });

  bindGlobalCardActions();
}
