/* js/pages/trips.js */

function tripsPage(){
  return `
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <h2>Fishing Trips</h2>
          <p>Viaggi organizzati con tutor esperti, pensati per migliorare tecnica, lettura dell’acqua e gestione della sessione.</p>
        </div>
      </div>
      <div class="grid grid-3">${TRIPS.map(tripCard).join("")}</div>
    </div>
  </section>`;
}

function bindTrips(){
  document.querySelectorAll("[data-trip]").forEach(btn=>{
    btn.onclick = ()=>{
      if(!requireAuth(`trip:${btn.dataset.trip}`)) return;
      const trip = TRIPS.find(t=>t.id===btn.dataset.trip);
      showToast(`Prenotazione demo confermata: ${trip.title}.`);
    };
  });
}
