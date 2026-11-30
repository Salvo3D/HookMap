/* js/global-actions.js */

function bindGlobalCardActions(){
  document.querySelectorAll("[data-book]").forEach(btn=>{
    btn.onclick = ()=>{
      if(!requireAuth(`book:${btn.dataset.book}`)) return;
      location.hash = `#/lake/${btn.dataset.book}`;
      setTimeout(()=>{
        document.querySelector(".booking-card")?.scrollIntoView({behavior:"smooth",block:"start"});
      },120);
    };
  });

  document.querySelectorAll("[data-compare]").forEach(btn=>{
    btn.onclick = ()=>{
      const id = btn.dataset.compare;
      if(!compareSelection.includes(id)){
        if(compareSelection.length>=3){
          showToast("Puoi confrontare massimo 3 laghi.");
          return;
        }
        compareSelection.push(id);
      }
      location.hash = "#/compare";
    };
  });
}
