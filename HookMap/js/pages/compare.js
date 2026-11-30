/* js/pages/compare.js */

function comparePage(){
  return `
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <h2>Confronta laghi</h2>
          <p>Seleziona fino a 3 laghi per confrontare prezzi, dimensioni, profondità, catture, servizi e recensioni.</p>
        </div>
      </div>

      <div class="pick-grid">
        ${LAKES.map(l=>`
          <button class="pick ${compareSelection.includes(l.id) ? "selected":""}" data-pick="${l.id}">
            <img src="${l.image}" alt="${l.name}" />
            <span>
              <strong>${l.name}</strong>
              <small>${l.region} · ${money(l.price)}/notte</small>
            </span>
          </button>`).join("")}
      </div>

      <div id="compareResult"></div>
    </div>
  </section>`;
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
            ${selected.map(l=>`<th><div class="compare-lake"><img src="${l.image}" alt="${l.name}" /><strong>${l.name}</strong></div></th>`).join("")}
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

  document.getElementById("clearCompare").onclick = ()=>{
    compareSelection = [];
    router();
  };
}

function bindCompare(){
  document.querySelectorAll("[data-pick]").forEach(btn=>{
    btn.addEventListener("click",()=>{
      const id = btn.dataset.pick;
      if(compareSelection.includes(id)){
        compareSelection = compareSelection.filter(x=>x!==id);
      }else{
        if(compareSelection.length>=3){
          showToast("Puoi confrontare massimo 3 laghi.");
          return;
        }
        compareSelection.push(id);
      }
      router();
    });
  });
}
