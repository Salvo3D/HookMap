/* js/map.js */

function makeBaseLayers(){
  return {
    "Strade (Esri)": L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
      {maxZoom:19,attribution:"Tiles &copy; Esri"}),
    "Topografica (Esri)": L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
      {maxZoom:19,attribution:"Tiles &copy; Esri"}),
    "Satellite (Esri)": L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {maxZoom:19,attribution:"Tiles &copy; Esri"}),
    "OpenTopoMap": L.tileLayer("https://tile.opentopomap.org/{z}/{x}/{y}.png",
      {maxZoom:17,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, SRTM | &copy; <a href="https://opentopomap.org">OpenTopoMap</a>'}),
    "OpenStreetMap": L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'})
  };
}

function createMap(el, center, zoom){
  // Elimina l'eventuale mappa precedente: il contenitore viene ricreato a ogni cambio pagina
  if(maps.current){ try{ maps.current.remove(); }catch(e){} maps.current = null; }

  const map = L.map(el,{scrollWheelZoom:true}).setView(center, zoom);
  const layers = makeBaseLayers();
  layers["Strade (Esri)"].addTo(map);
  L.control.layers(layers, null, {collapsed:true, position:"topright"}).addTo(map);

  requestAnimationFrame(()=> map.invalidateSize());
  setTimeout(()=> map.invalidateSize(), 250);
  maps.current = map;
  return map;
}

function initExploreMap(){
  const el = document.getElementById("exploreMap");
  if(!el || typeof L === "undefined") return;

  const map = createMap(el,[43.8,11.2],6);
  const bounds = [];
  map._lakeMarkers = {};
  LAKES.forEach(lake=>{
    map._lakeMarkers[lake.id] = L.marker(lake.coords).addTo(map)
      .bindPopup(`<strong>${lake.name}</strong><br>${money(lake.price)}/notte<br><a href="#/lake/${lake.id}">Apri scheda</a>`);
    bounds.push(lake.coords);
  });
  if(bounds.length) map.fitBounds(bounds,{padding:[40,40],maxZoom:8});
  bindMapSearch(map);
}

function bindMapSearch(map){
  const input = document.getElementById("mapSearch");
  const box = document.getElementById("mapSearchResults");
  if(!input || !box) return;
  const norm = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");

  const goTo = lake => {
    box.hidden = true;
    input.value = lake.name;
    map.flyTo(lake.coords, 12, {duration:1.2});
    map.once("moveend", ()=> map._lakeMarkers[lake.id]?.openPopup());
    document.getElementById("exploreMap")?.scrollIntoView({behavior:"smooth",block:"center"});
  };

  const render = () => {
    const q = norm(input.value.trim());
    if(!q){ box.hidden = true; return; }
    const found = LAKES.filter(l=> norm(l.name+" "+l.province+" "+l.region).includes(q)).slice(0,8);
    box.innerHTML = found.length
      ? found.map(l=>`<button type="button" data-lake="${l.id}"><strong>${l.name}</strong><small>${l.province} · ${l.region}</small></button>`).join("")
      : `<div class="map-search-empty">Nessun lago trovato</div>`;
    box.hidden = false;
    box.querySelectorAll("[data-lake]").forEach(b=> b.addEventListener("click",()=> goTo(LAKES.find(l=>l.id===b.dataset.lake))));
  };

  input.addEventListener("input", render);
  input.addEventListener("keydown", e=>{
    if(e.key==="Enter"){
      e.preventDefault();
      const first = box.querySelector("[data-lake]");
      if(first) first.click();
    }
  });
  // un solo listener alla volta: tolgo quello della visita precedente
  if(window._mapSearchOutside) document.removeEventListener("click", window._mapSearchOutside);
  window._mapSearchOutside = e=>{ if(!e.target.closest(".map-search")) box.hidden = true; };
  document.addEventListener("click", window._mapSearchOutside);
}

function initLakeMap(lake){
  const el = document.getElementById("lakeMap");
  if(!el || typeof L === "undefined") return;

  const map = createMap(el,lake.coords,12);
  L.marker(lake.coords).addTo(map).bindPopup(`<strong>${lake.name}</strong>`).openPopup();
}
