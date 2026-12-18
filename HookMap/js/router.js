/* js/router.js */

let lastRouteKey = null;
function router(){
  const hash = location.hash.replace("#","") || "/";
  const [path, param] = hash.split("/").filter(Boolean);

  // torna in cima solo se cambia pagina, non quando la stessa pagina viene ridisegnata
  const routeKey = (path || "") + "/" + (param || "");
  if(routeKey !== lastRouteKey) window.scrollTo({top:0,behavior:"instant"});
  lastRouteKey = routeKey;
  document.querySelectorAll("[data-nav]").forEach(a=>a.classList.remove("active"));

  if(!path){
    app.innerHTML = homePage();
    document.querySelector('[data-nav="home"]')?.classList.add("active");
    bindHome();
  }
  else if(path==="explore"){
    app.innerHTML = explorePage();
    document.querySelector('[data-nav="explore"]')?.classList.add("active");
    initExploreMap();
    if(homeSearch){
      if(homeSearch.region){
        document.getElementById("fRegion").value = homeSearch.region;
        fillProvinces();
      }      homeSearch = null;
    }
    applyExploreFilters();
    bindExplore();
  }
  else if(path==="lake" && param){
    app.innerHTML = lakePage(param);
    const lake = LAKES.find(l=>l.id===param);
    if(lake){
      initLakeMap(lake);
      bindLake(lake);
    }
  }
  else if(path==="compare"){
    app.innerHTML = comparePage();
    document.querySelector('[data-nav="compare"]')?.classList.add("active");
    renderCompare();
    bindCompare();
  }
  else if(path==="community"){
    app.innerHTML = communityPage();
    document.querySelector('[data-nav="community"]')?.classList.add("active");
    bindCommunity();
  }
  else if(path==="trips"){
    app.innerHTML = tripsPage();
    document.querySelector('[data-nav="trips"]')?.classList.add("active");
    bindTrips();
  }
  else if(path==="dashboard"){
    app.innerHTML = dashboardPage();
    bindDashboard();
  }
  else{
    app.innerHTML = `<section class="section"><div class="container"><div class="empty">Pagina non trovata.</div></div></section>`;
  }
}
