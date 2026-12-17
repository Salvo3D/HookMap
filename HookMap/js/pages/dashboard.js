/* js/pages/dashboard.js */

function dashboardPage(){
  if(!currentUser){
    return `
    <section class="section">
      <div class="container">
        <div class="empty">
          <h3>Area personale</h3>
          <p>Accedi come Pescatore o Azienda per accedere alla tua dashboard.</p>
          <button class="btn btn-primary" id="dashLogin" style="margin-top:18px">Accedi / Registrati</button>
        </div>
      </div>
    </section>`;
  }

  const isBusiness = currentUser.type === "business";
  const planLabel = isBusiness
    ? (currentUser.plan === "business-pro" ? "Business Pro" : "Business Basic")
    : (currentUser.plan === "premium" ? "Premium" : "Free");

  return `
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <h2>Ciao, ${currentUser.name}</h2>
          <p>${isBusiness
            ? "Gestisci il tuo lago, le postazioni, i noleggi e le prenotazioni ricevute."
            : "Gestisci prenotazioni, preferiti, catch report, gruppi e messaggi."}</p>
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          <span class="plan-badge ${isBusiness ? "business" : (currentUser.plan === "premium" ? "" : "free")}">
            ${isBusiness ? "🏢 " : "🎣 "}${planLabel}
          </span>
          <button class="btn btn-ghost" id="logoutBtn">Esci</button>
        </div>
      </div>

      <div class="dash-layout">
        <aside class="dash-nav">
          ${isBusiness ? `
            <button class="active" data-dash="business-overview">Panoramica azienda</button>
            <button data-dash="business-lake">Il mio lago</button>
            <button data-dash="business-swims">Postazioni e prezzi</button>
            <button data-dash="business-calendar">Disponibilità</button>
            <button data-dash="business-bookings">Prenotazioni</button>
            <button data-dash="business-equipment">Noleggio attrezzature</button>
            <button data-dash="business-reports">Report e incassi</button>
          ` : `
            <button class="active" data-dash="overview">Panoramica</button>
            <button data-dash="bookings">Prenotazioni</button>
            <button data-dash="favorites">Laghi preferiti</button>
            <button data-dash="catches">Catch Report</button>
            <button data-dash="groups">Gruppi</button>
            <button data-dash="messages">Messaggi</button>
            <button data-dash="trips">Viaggi prenotati</button>
            ${currentUser.plan === "premium" ? `<button data-dash="premium">Vantaggi Premium</button>` : ""}
          `}
        </aside>

        <div id="dashContent"></div>
      </div>
    </div>
  </section>`;
}

function renderDash(section){
  const box = document.getElementById("dashContent");
  if(!box) return;

  const isBusiness = currentUser?.type === "business";

  const userViews = {
    overview:()=>`
      <div class="stat-grid">
        <div class="stat"><span>Prenotazioni</span><strong>2</strong></div>
        <div class="stat"><span>Preferiti</span><strong>3</strong></div>
        <div class="stat"><span>Catch report</span><strong>5</strong></div>
        <div class="stat"><span>Gruppi</span><strong>2</strong></div>
      </div>
      <div class="panel">
        <h3>Prossima sessione</h3>
        <div class="booking-row">
          <div><strong>Lago di Levico</strong><p class="small muted">Postazione 4 · 2 pescatori</p></div>
          <span class="badge gold">Demo</span>
        </div>
      </div>`,
    bookings:()=>`
      <div class="panel"><h3>Prenotazioni</h3>
        <div class="booking-row"><div><strong>Lago di Levico</strong><p class="small muted">Demo · 2 notti · 2 pescatori</p></div><span class="badge">Confermata</span></div>
        <div class="booking-row"><div><strong>Lago Trasimeno</strong><p class="small muted">Demo · 1 notte · 1 pescatore</p></div><span class="badge gold">In attesa</span></div>
      </div>`,
    favorites:()=>`<div class="grid grid-2">${LAKES.slice(0,2).map(lakeCard).join("")}</div>`,
    catches:()=>`
      <div class="panel"><h3>Catch Report personali</h3>
        <div class="review"><strong>Carpa specchio — 22,8 kg</strong><p class="small muted">Lago di Levico · demo</p></div>
        <div class="review"><strong>Carpa amur — 18,9 kg</strong><p class="small muted">Lago Trasimeno · demo</p></div>
      </div>`,
    groups:()=>`
      <div class="grid grid-2">
        <div class="panel"><h3>Carp Night Crew</h3><p class="small">Membro demo</p></div>
        <div class="panel"><h3>Session Buddies</h3><p class="small">Membro demo</p></div>
      </div>`,
    messages:()=>`
      <div class="panel"><h3>Messaggi</h3>
        <div class="booking-row"><div><strong>Marco R.</strong><p class="small muted">Demo: ci vediamo sabato alla postazione 4?</p></div><span class="badge">Nuovo</span></div>
      </div>`,
    trips:()=>`
      <div class="panel"><h3>Viaggi prenotati</h3>
        <div class="trip-row"><div><strong>Carp Session nelle Alpi</strong><p class="small muted">12–15 giugno · Lago di Levico</p></div><span class="badge gold">Confermato</span></div>
      </div>`,
    premium:()=>`
      <div class="panel">
        <h3>Vantaggi Premium</h3>
        <ul class="list-check">
          <li>Prenotazione prioritaria delle postazioni demo.</li>
          <li>Salvataggio illimitato di catch report.</li>
          <li>Confronto avanzato tra laghi.</li>
          <li>Notifiche per nuove disponibilità.</li>
        </ul>
      </div>`
  };

  const businessViews = {
    "business-overview":()=>`
      <div class="stat-grid">
        <div class="stat"><span>Prenotazioni</span><strong>${BUSINESS_BOOKINGS.length}</strong></div>
        <div class="stat"><span>Postazioni</span><strong>${BUSINESS_SWIMS.length}</strong></div>
        <div class="stat"><span>Attrezzature</span><strong>${EQUIPMENT.length}</strong></div>
        <div class="stat"><span>Incassi demo</span><strong>€450</strong></div>
      </div>
      <div class="panel">
        <h3>Il tuo lago</h3>
        <p class="small muted">Lago di Levico · Trentino-Alto Adige · piano ${currentUser.plan === "business-pro" ? "Business Pro" : "Business Basic"}</p>
        <div class="manager-actions">
          <button class="btn btn-primary" data-manager="business-lake">Modifica scheda lago</button>
          <button class="btn btn-outline" data-manager="business-swims">Gestisci postazioni</button>
          <button class="btn btn-outline" data-manager="business-equipment">Gestisci noleggi</button>
          <button class="btn btn-ghost" data-manager="business-bookings">Vedi prenotazioni</button>
        </div>
      </div>`,
    "business-lake":()=>`
      <div class="panel">
        <h3>Scheda del lago</h3>
        <form id="lakeManagerForm">
          <div class="filter-group"><label>Nome lago</label><input value="Lago di Levico" /></div>
          <div class="filter-group"><label>Regione</label><input value="Trentino-Alto Adige" /></div>
          <div class="filter-group"><label>Prezzo base per notte</label><input type="number" value="45" /></div>
          <div class="filter-group"><label>Descrizione</label><textarea rows="4">Demo: ambiente alpino con postazioni organizzate e fondali variabili.</textarea></div>
          <button class="btn btn-primary" type="submit">Salva modifiche</button>
        </form>
      </div>`,
    "business-swims":()=>`
      <div class="panel">
        <h3>Postazioni e prezzi</h3>
        ${BUSINESS_SWIMS.map(s=>`
          <div class="booking-row">
            <div>
              <strong>${s.name}</strong>
              <p class="small muted">${money(s.price)}/notte · ${s.status}</p>
            </div>
            <button class="btn btn-ghost" data-edit-swim="${s.id}">Modifica</button>
          </div>`).join("")}
        <button class="btn btn-primary" id="addSwim" style="margin-top:16px">Aggiungi postazione</button>
      </div>`,
    "business-calendar":()=>`
      <div class="panel">
        <h3>Disponibilità</h3>
        <p class="small muted">Demo: blocca date, apre stagioni e imposta limiti di pescatori per postazione.</p>
        <div class="filter-group"><label>Data inizio blocco</label><input type="date" /></div>
        <div class="filter-group"><label>Data fine blocco</label><input type="date" /></div>
        <button class="btn btn-primary" id="blockDates">Blocca date</button>
      </div>`,
    "business-bookings":()=>`
      <div class="panel">
        <h3>Prenotazioni ricevute</h3>
        ${BUSINESS_BOOKINGS.map(b=>`
          <div class="booking-row">
            <div>
              <strong>${b.user} — ${b.swim}</strong>
              <p class="small muted">${b.lake} · ${b.dates} · ${b.people} pescatori · ${b.total}</p>
            </div>
            <div style="display:flex;gap:8px;align-items:center">
              <span class="badge ${b.status === "Confermata" ? "" : "gold"}">${b.status}</span>
              ${b.status !== "Confermata" ? `<button class="btn btn-primary" data-confirm="${b.id}">Conferma</button>` : ""}
            </div>
          </div>`).join("")}
      </div>`,
    "business-equipment":()=>`
      <div class="panel">
        <h3>Noleggio attrezzature</h3>
        ${EQUIPMENT.map(eq=>`
          <div class="booking-row">
            <div>
              <strong>${eq.name}</strong>
              <p class="small muted">${money(eq.price)}/giorno · ${eq.available ? "Disponibile" : "Noleggiata"}</p>
            </div>
            <button class="btn ${eq.available ? "btn-outline":"btn-danger"}" data-toggle-eq="${eq.id}">
              ${eq.available ? "Segna noleggiata" : "Segna disponibile"}
            </button>
          </div>`).join("")}
        <button class="btn btn-primary" id="addEquipment" style="margin-top:16px">Aggiungi attrezzatura</button>
      </div>`,
    "business-reports":()=>`
      <div class="panel">
        <h3>Report e incassi</h3>
        <div class="spec-grid">
          <div class="spec"><span>Prenotazioni mese</span><strong>12</strong></div>
          <div class="spec"><span>Incasso demo</span><strong>€1.240</strong></div>
          <div class="spec"><span>Noleggi</span><strong>8</strong></div>
          <div class="spec"><span>Occupazione</span><strong>68%</strong></div>
        </div>
      </div>`
  };

  const views = isBusiness ? businessViews : userViews;
  box.innerHTML = (views[section] || views[isBusiness ? "business-overview" : "overview"])();
  bindDashboardActions();
}

function bindDashboardActions(){
  document.querySelectorAll("[data-manager]").forEach(btn=>{
    btn.onclick = ()=>{
      document.querySelectorAll("[data-dash]").forEach(b=>b.classList.remove("active"));
      document.querySelector(`[data-dash="${btn.dataset.manager}"]`)?.classList.add("active");
      renderDash(btn.dataset.manager);
    };
  });

  document.querySelectorAll("[data-confirm]").forEach(btn=>{
    btn.onclick = ()=>{
      const booking = BUSINESS_BOOKINGS.find(b=>b.id===btn.dataset.confirm);
      booking.status = "Confermata";
      renderDash("business-bookings");
      showToast(`Prenotazione ${booking.id} confermata.`);
    };
  });

  document.querySelectorAll("[data-toggle-eq]").forEach(btn=>{
    btn.onclick = ()=>{
      const eq = EQUIPMENT.find(e=>e.id===btn.dataset.toggleEq);
      eq.available = !eq.available;
      renderDash("business-equipment");
      showToast(`${eq.name} aggiornato.`);
    };
  });

  document.getElementById("lakeManagerForm")?.addEventListener("submit",e=>{
    e.preventDefault();
    showToast("Modifiche alla scheda lago salvate nella demo.");
  });

  document.getElementById("addSwim")?.addEventListener("click",()=>showToast("Nuova postazione aggiunta alla demo."));
  document.getElementById("blockDates")?.addEventListener("click",()=>showToast("Date bloccate nella demo."));
  document.getElementById("addEquipment")?.addEventListener("click",()=>showToast("Nuova attrezzatura aggiunta alla demo."));

  document.querySelectorAll("[data-edit-swim]").forEach(btn=>{
    btn.onclick = ()=>showToast(`Modifica postazione ${btn.dataset.editSwim} aperta nella demo.`);
  });
}

function bindDashboard(){
  document.getElementById("dashLogin")?.addEventListener("click",()=>openAuth("login","dashboard"));
  document.getElementById("logoutBtn")?.addEventListener("click",()=>{
    currentUser = null;
    updateHeaderAuth();
    showToast("Sessione demo terminata.");
    router();
  });

  document.querySelectorAll("[data-dash]").forEach(btn=>{
    btn.addEventListener("click",()=>{
      document.querySelectorAll("[data-dash]").forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");
      renderDash(btn.dataset.dash);
    });
  });

  renderDash(currentUser?.type === "business" ? "business-overview" : "overview");
}
