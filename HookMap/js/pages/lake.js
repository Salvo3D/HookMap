/* js/pages/lake.js */

function lakePage(id){
  const lake = LAKES.find(l=>l.id===id);
  if(!lake) return `<section class="section"><div class="container"><div class="empty">Lago non trovato.</div></div></section>`;

  return `
  <section class="lake-hero">
    <img src="${lake.image}" alt="${lake.name}" />
    <div class="container lake-hero-content">
      <p class="breadcrumb"><a href="#/">Home</a> / <a href="#/explore">Esplora laghi</a> / ${lake.name}</p>
      <h1>${lake.name}</h1>
      <p>${lake.region} · ${lake.province} · ${stars(lake.rating)} ${lake.rating} (${lake.reviews} recensioni demo)</p>
    </div>
  </section>

  <section class="section">
    <div class="container detail-layout">
      <div>
        <div class="gallery">
          <img src="${lake.gallery[0]}" alt="${lake.name} vista principale" />
          <img src="${lake.gallery[1]}" alt="${lake.name} dettaglio" />
        </div>

        <div class="panel">
          <h3>Descrizione</h3>
          <p>${lake.description}</p>
          <div class="spec-grid" style="margin-top:20px">
            <div class="spec"><span>Dimensioni</span><strong>${lake.size}</strong></div>
            <div class="spec"><span>Profondità</span><strong>${lake.depth}</strong></div>
            <div class="spec"><span>Postazioni</span><strong>${lake.swims}</strong></div>
            <div class="spec"><span>Peso massimo demo</span><strong>${lake.maxCarp}</strong></div>
          </div>
        </div>

        <div class="panel">
          <h3>Specie e catture documentate</h3>
          <div class="meta-row">
            ${lake.species.map(s=>`<span class="meta">${s}</span>`).join("")}
          </div>
          <div style="margin-top:18px">
            ${lake.catches.map(c=>`
              <div class="review">
                <strong>${c.species}</strong>
                <p class="small muted">${c.weight} · ${c.date}</p>
              </div>`).join("")}
          </div>
        </div>

        <div class="panel">
          <h3>Fondali, ostacoli e batimetria</h3>
          <ul class="list-check">
            <li>Fondali demo: alternanza di sabbia, ghiaia, fango e vegetazione sommersa.</li>
            <li>Ostacoli demo: alberi sommersi, canneti e strutture near-shore da mappare prima della sessione.</li>
            <li>Mappa batimetrica demo: da integrare con dati ufficiali del gestore.</li>
          </ul>
          <div class="map-box" style="margin-top:18px"><div id="lakeMap"></div></div>
        </div>

        <div class="panel">
          <h3>Regolamento di pesca</h3>
          <p>${lake.rules}</p>
        </div>

        <div class="panel">
          <h3>Recensioni dei pescatori</h3>
          <div class="review">
            <div class="post-head">
              <div class="avatar">MR</div>
              <div><strong>Marco R.</strong><p class="small muted">Demo — sessione di 48 ore</p></div>
            </div>
            <p>“Demo: postazioni ben organizzate e informazioni chiare sui fondali. Ottima esperienza complessiva.”</p>
          </div>
          <div class="review">
            <div class="post-head">
              <div class="avatar">GM</div>
              <div><strong>Giulia M.</strong><p class="small muted">Demo — sessione di gruppo</p></div>
            </div>
            <p>“Demo: ambiente curato e servizi utili per una sessione lunga. Consigliata la prenotazione anticipata.”</p>
          </div>
        </div>
      </div>

      <aside>
        <div class="panel booking-card">
          <h3>Prenota la postazione</h3>
          <p class="small muted">${lake.availability}</p>
          <form id="bookingForm" style="margin-top:18px">
            <div class="filter-group">
              <label for="bSwim">Postazione</label>
              <select id="bSwim">
                ${Array.from({length:lake.swims},(_,i)=>`<option>Postazione ${i+1}</option>`).join("")}
              </select>
            </div>
            <div class="filter-group">
              <label for="bArrival">Arrivo</label>
              <input type="date" id="bArrival" required />
            </div>
            <div class="filter-group">
              <label for="bDeparture">Partenza</label>
              <input type="date" id="bDeparture" required />
            </div>
            <div class="filter-group">
              <label for="bPeople">Pescatori</label>
              <select id="bPeople">
                <option value="1">1 pescatore</option>
                <option value="2">2 pescatori</option>
                <option value="3">3 pescatori</option>
                <option value="4">4 pescatori</option>
              </select>
            </div>
            <div class="filter-group">
              <label for="bType">Tipologia</label>
              <select id="bType">
                <option value="Individuale">Individuale</option>
                <option value="Gruppo">Gruppo</option>
              </select>
            </div>
            <div class="booking-summary">
              <div class="summary-row"><span>Prezzo per notte</span><strong id="bNight">${money(lake.price)}</strong></div>
              <div class="summary-row"><span>Notti</span><strong id="bNights">1</strong></div>
              <div class="summary-row"><span>Pescatori</span><strong id="bPeopleLabel">1</strong></div>
              <div class="summary-row total"><span>Totale stimato</span><strong id="bTotal">${money(lake.price)}</strong></div>
            </div>
            <button class="btn btn-gold full" type="submit" style="margin-top:18px">Conferma prenotazione</button>
          </form>
        </div>

        <div class="panel">
          <h3>Servizi</h3>
          <ul class="list-check">
            ${lake.services.map(s=>`<li>${s}</li>`).join("")}
          </ul>
        </div>

        <div class="panel">
          <h3>Confronta questo lago</h3>
          <p class="small muted">Aggiungi il lago al confronto e seleziona fino a 3 acque da analizzare.</p>
          <button class="btn btn-outline full" data-compare="${lake.id}" style="margin-top:14px">Aggiungi al confronto</button>
        </div>
      </aside>
    </div>
  </section>`;
}

function updateBooking(lake){
  const arrival = document.getElementById("bArrival")?.value;
  const departure = document.getElementById("bDeparture")?.value;
  const people = Number(document.getElementById("bPeople")?.value || 1);

  let nights = 1;
  if(arrival && departure){
    const diff = (new Date(departure) - new Date(arrival)) / 86400000;
    nights = diff > 0 ? Math.round(diff) : 1;
  }

  const total = lake.price * nights * people;
  document.getElementById("bNight").textContent = money(lake.price);
  document.getElementById("bNights").textContent = nights;
  document.getElementById("bPeopleLabel").textContent = people;
  document.getElementById("bTotal").textContent = money(total);
}

function bindLake(lake){
  const form = document.getElementById("bookingForm");
  if(form){
    ["bArrival","bDeparture","bPeople"].forEach(id=>{
      document.getElementById(id).addEventListener("change",()=>updateBooking(lake));
    });
    form.addEventListener("submit",e=>{
      e.preventDefault();
      if(!requireAuth(`book:${lake.id}`)) return;
      const swim = document.getElementById("bSwim").value;
      const total = document.getElementById("bTotal").textContent;
      showToast(`Prenotazione demo confermata: ${lake.name}, ${swim}. Totale ${total}.`);
    });
  }
  bindGlobalCardActions();
}
