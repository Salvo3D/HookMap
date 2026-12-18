/* js/pages/compare.js */

const compareNorm = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");

function comparePage(){
  const sorted = list => [...new Set(list)].sort((a,b)=>a.localeCompare(b,"it"));
  const regions = sorted(LAKES.map(l=>l.region));
  const provinces = sorted(LAKES.map(l=>l.province));

  return `
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <h2>Confronta laghi</h2>
          <p>Seleziona fino a 3 laghi per confrontare prezzi, dimensioni, profondità, catture, servizi e recensioni.</p>
        </div>
      </div>

      <div class="compare-tools">
        <div class="filter-group">
          <label for="cSearch">Cerca per nome</label>
          <input type="search" id="cSearch" placeholder="Es. Garda, Trasimeno, Bolsena…" autocomplete="off" />
        </div>

        <div class="compare-filters">
          <div class="filter-group">
            <label for="cRegion">Regione</label>
            <select id="cRegion">
              <option value="">Tutte</option>
              ${regions.map(r=>`<option>${r}</option>`).join("")}
            </select>
          </div>
          <div class="filter-group">
            <label for="cProvince">Provincia</label>
            <select id="cProvince">
              <option value="">Tutte</option>
              ${provinces.map(p=>`<option>${p}</option>`).join("")}
            </select>
          </div>
          <div class="filter-group">
            <label for="cMaxPrice">Prezzo massimo per notte</label>
            <input type="range" id="cMaxPrice" min="30" max="80" value="80" />
            <p class="small muted" id="cPriceLabel">Fino a €80</p>
          </div>
          <div class="filter-group">
            <label>Caratteristiche</label>
            <div class="checks">
              <label class="check"><input type="checkbox" id="cServices" /> Servizi completi</label>
              <label class="check"><input type="checkbox" id="cAccess" /> Accessibilità</label>
              <label class="check"><input type="checkbox" id="cBoat" /> Pesca dalla barca</label>
            </div>
          </div>
        </div>

        <div class="compare-tools-foot">
          <p class="small muted" id="cCount"></p>
          <button type="button" class="btn btn-ghost" id="cReset">Reset filtri</button>
        </div>
      </div>

      <div class="pick-grid" id="pickGrid"></div>

      <div id="compareResult"></div>
    </div>
  </section>`;
}

function fillCompareProvinces(){
  const region = document.getElementById("cRegion").value;
  const select = document.getElementById("cProvince");
  const current = select.value;
  const provinces = [...new Set(LAKES.filter(l=>!region || l.region===region).map(l=>l.province))]
    .sort((a,b)=>a.localeCompare(b,"it"));
  select.innerHTML = `<option value="">Tutte</option>` + provinces.map(p=>`<option>${p}</option>`).join("");
  if(provinces.includes(current)) select.value = current;
}

function renderPicks(){
  const grid = document.getElementById("pickGrid");
  if(!grid) return;

  const q = compareNorm(document.getElementById("cSearch").value.trim());
  const region = document.getElementById("cRegion").value;
  const province = document.getElementById("cProvince").value;
  const maxPrice = Number(document.getElementById("cMaxPrice").value);
  const services = document.getElementById("cServices").checked;
  const accessible = document.getElementById("cAccess").checked;
  const boat = document.getElementById("cBoat").checked;

  const list = LAKES.filter(l=>
    (!q || compareNorm(l.name).includes(q)) &&
    (!region || l.region===region) &&
    (!province || l.province===province) &&
    l.price<=maxPrice &&
    (!services || l.services.length>=4) &&
    (!accessible || l.accessible) &&
    (!boat || l.boat)
  );

  document.getElementById("cCount").textContent =
    `${list.length} ${list.length===1 ? "lago" : "laghi"} su ${LAKES.length}`;

  grid.innerHTML = list.length
    ? list.map(l=>`
        <button type="button" class="pick ${compareSelection.includes(l.id) ? "selected":""}" data-pick="${l.id}">
          <img src="${l.image}" alt="${l.name}" loading="lazy" />
          <span>
            <strong>${l.name}</strong>
            <small>${l.region} · ${money(l.price)}/notte</small>
          </span>
        </button>`).join("")
    : `<div class="empty" style="grid-column:1/-1">Nessun lago corrisponde alla ricerca.</div>`;
}

function toggleCompare(id){
  if(compareSelection.includes(id)){
    compareSelection = compareSelection.filter(x=>x!==id);
  }else{
    if(compareSelection.length>=3){
      showToast("Puoi confrontare massimo 3 laghi.");
      return;
    }
    compareSelection.push(id);
  }
  renderPicks();
  renderCompare();
}

function renderCompare(){
  const box = document.getElementById("compareResult");
  if(!box) return;

  if(compareSelection.length === 0){
    box.innerHTML = `<div class="empty">Seleziona almeno un lago per avviare il confronto.</div>`;
    return;
  }

  const selected = LAKES.filter(l=>compareSelection.includes(l.id));
  const rows = [
    ["Prezzo per notte", l=>money(l.price)],
    ["Dimensioni", l=>l.size],
    ["Profondità", l=>l.depth],
    ["Peso massimo catture", l=>l.maxCarp],
    ["Numero postazioni", l=>`${l.swims}`],
    ["Servizi", l=>l.services.join(", ")],
    ["Disponibilità", l=>l.availability],
    ["Recensioni", l=>`${l.rating} / 5 · ${l.reviews} recensioni demo`],
    ["Barca", l=>l.boat ? "Disponibile" : "Non disponibile"],
    ["Accessibilità", l=>l.accessible ? "Sì" : "Da verificare"]
  ];

  box.innerHTML = `
    <div class="compare-wrap">
      <table class="compare-table">
        <thead>
          <tr>
            <th>Caratteristica</th>
            ${selected.map(l=>`<th><div class="compare-lake"><img src="${l.image}" alt="${l.name}" /><strong>${l.name}</strong><button type="button" class="link-btn" data-unpick="${l.id}">Rimuovi</button></div></th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${rows.map(([label,fn])=>`
            <tr>
              <td>${label}</td>
              ${selected.map(l=>`<td>${fn(l)}</td>`).join("")}
            </tr>`).join("")}
        </tbody>
      </table>
    </div>
    <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap">
      <button class="btn btn-ghost" id="clearCompare">Svuota confronto</button>
      ${selected.length===1 ? `<a class="btn btn-primary" href="#/lake/${selected[0].id}">Vai alla scheda</a>`:""}
    </div>`;

  box.querySelectorAll("[data-unpick]").forEach(btn=>{
    btn.onclick = ()=>toggleCompare(btn.dataset.unpick);
  });

  document.getElementById("clearCompare").onclick = ()=>{
    compareSelection = [];
    renderPicks();
    renderCompare();
  };
}

function bindCompare(){
  const grid = document.getElementById("pickGrid");
  if(!grid) return;

  renderPicks();

  grid.addEventListener("click",e=>{
    const btn = e.target.closest("[data-pick]");
    if(btn) toggleCompare(btn.dataset.pick);
  });

  const price = document.getElementById("cMaxPrice");
  price.addEventListener("input",()=>{
    document.getElementById("cPriceLabel").textContent = `Fino a €${price.value}`;
    renderPicks();
  });

  document.getElementById("cSearch").addEventListener("input",renderPicks);
  document.getElementById("cRegion").addEventListener("change",()=>{
    fillCompareProvinces();
    renderPicks();
  });
  ["cProvince","cServices","cAccess","cBoat"].forEach(id=>{
    document.getElementById(id).addEventListener("change",renderPicks);
  });

  document.getElementById("cReset").addEventListener("click",()=>{
    document.getElementById("cSearch").value = "";
    document.getElementById("cRegion").value = "";
    fillCompareProvinces();
    document.getElementById("cProvince").value = "";
    price.value = 80;
    document.getElementById("cPriceLabel").textContent = "Fino a €80";
    ["cServices","cAccess","cBoat"].forEach(id=>{ document.getElementById(id).checked = false; });
    renderPicks();
  });
}
