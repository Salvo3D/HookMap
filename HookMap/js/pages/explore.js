/* js/pages/explore.js */

function explorePage(){
  return `
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <h2>Esplora laghi in Italia</h2>
          <p>Usa la mappa e i filtri per trovare l’area più adatta alla tua prossima sessione di Carp Fishing.</p>
        </div>
      </div>

      <div class="explore-layout">
        <aside class="filters">
          <h3>Filtri</h3>
          <div class="filter-group">
            <label for="fRegion">Regione</label>
            <select id="fRegion">
              <option value="">Tutte</option>
              ${[...new Set(LAKES.map(l=>l.region))].map(r=>`<option>${r}</option>`).join("")}
            </select>
          </div>
          <div class="filter-group">
            <label for="fProvince">Provincia</label>
            <select id="fProvince">
              <option value="">Tutte</option>
              ${[...new Set(LAKES.map(l=>l.province))].map(p=>`<option>${p}</option>`).join("")}
            </select>
          </div>
          <div class="filter-group">
            <label for="fMaxPrice">Prezzo massimo per notte</label>
            <input type="range" id="fMaxPrice" min="30" max="80" value="80" />
            <p class="small muted" id="priceLabel">Fino a €80</p>
          </div>
          <div class="filter-group">
            <label for="fNights">Notti</label>
            <select id="fNights">
              <option value="1">1 notte</option>
              <option value="2">2 notti</option>
              <option value="3">3 notti</option>
            </select>
          </div>
          <div class="filter-group">
            <label for="fPeople">Numero pescatori</label>
            <select id="fPeople">
              <option value="1">1</option><option value="2">2</option>
              <option value="3">3</option><option value="4">4</option>
            </select>
          </div>
          <div class="filter-group">
            <label>Tipo di sessione</label>
            <div class="checks">
              <label class="check"><input type="checkbox" id="fSolo" /> Pesca in solitaria</label>
              <label class="check"><input type="checkbox" id="fGroup" /> Pesca in gruppo</label>
              <label class="check"><input type="checkbox" id="f24" /> 24 ore</label>
              <label class="check"><input type="checkbox" id="f48" /> 48 ore</label>
              <label class="check"><input type="checkbox" id="f72" /> 72 ore</label>
            </div>
          </div>
          <div class="filter-group">
            <label>Servizi e caratteristiche</label>
            <div class="checks">
              <label class="check"><input type="checkbox" id="fServices" /> Servizi completi</label>
              <label class="check"><input type="checkbox" id="fAccess" /> Accessibilità</label>
              <label class="check"><input type="checkbox" id="fBoat" /> Pesca dalla barca</label>
            </div>
          </div>
          <button class="btn btn-primary full" id="applyFilters">Applica filtri</button>
          <button class="btn btn-ghost full" id="resetFilters" style="margin-top:10px">Reset</button>
        </aside>

        <div>
          <div class="map-search">
            <input type="search" id="mapSearch" placeholder="Cerca un lago sulla mappa (es. Trasimeno, Garda, Bolsena…)" autocomplete="off" />
            <div class="map-search-results" id="mapSearchResults" hidden></div>
          </div>
          <div class="map-box"><div id="exploreMap"></div></div>
          <p class="results-count" id="resultsCount"></p>
          <div class="grid grid-2" id="lakeResults"></div>
        </div>
      </div>
    </div>
  </section>`;
}

function applyExploreFilters(){
  const region = document.getElementById("fRegion")?.value || "";
  const province = document.getElementById("fProvince")?.value || "";
  const maxPrice = Number(document.getElementById("fMaxPrice")?.value || 80);
  const services = document.getElementById("fServices")?.checked;
  const accessible = document.getElementById("fAccess")?.checked;
  const boat = document.getElementById("fBoat")?.checked;

  const results = LAKES.filter(l=>
    (!region || l.region===region) &&
    (!province || l.province===province) &&
    l.price<=maxPrice &&
    (!services || l.services.length>=4) &&
    (!accessible || l.accessible) &&
    (!boat || l.boat)
  );

  const count = document.getElementById("resultsCount");
  const grid = document.getElementById("lakeResults");

  if(count) count.textContent = `${results.length} laghi disponibili nella demo`;
  if(grid) grid.innerHTML = results.length ? results.map(lakeCard).join("") : `<div class="empty">Nessun lago corrisponde ai filtri selezionati.</div>`;

  bindGlobalCardActions();
}

function bindExplore(){
  const price = document.getElementById("fMaxPrice");
  const label = document.getElementById("priceLabel");

  price?.addEventListener("input",()=>{
    label.textContent = `Fino a €${price.value}`;
  });

  document.getElementById("applyFilters")?.addEventListener("click",applyExploreFilters);
  document.getElementById("resetFilters")?.addEventListener("click",()=>{
    ["fRegion","fProvince"].forEach(id=>document.getElementById(id).value="");
    document.getElementById("fMaxPrice").value = 80;
    label.textContent = "Fino a €80";
    ["fSolo","fGroup","f24","f48","f72","fServices","fAccess","fBoat"].forEach(id=>{
      const el=document.getElementById(id); if(el) el.checked=false;
    });
    applyExploreFilters();
  });

  bindGlobalCardActions();
}
