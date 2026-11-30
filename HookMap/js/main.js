/* js/main.js */

/* ---------- Bindings ---------- */
function bindHome(){
  document.getElementById("heroSearch")?.addEventListener("submit",e=>{
    e.preventDefault();
    const region = document.getElementById("hRegion").value;
    const people = document.getElementById("hPeople").value;
    const session = document.getElementById("hSession").value;
    showToast(`Ricerca demo: ${region || "tutte le regioni"} · ${people} pescatori · ${session} ore`);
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

function bindCommunity(){
  document.getElementById("communityAuth")?.addEventListener("click",()=>{
    if(currentUser) location.hash="#/dashboard";
    else openAuth("register","community");
  });

  document.getElementById("postForm")?.addEventListener("submit",e=>{
    e.preventDefault();
    if(!requireAuth("community")) return;

    const text = document.getElementById("postText").value.trim();
    const lake = document.getElementById("postLake").value.trim() || "Lago non specificato";
    const catchText = document.getElementById("postCatch").value.trim();
    const image = document.getElementById("postImage").value.trim();

    POSTS.unshift({
      id:Date.now(),
      user:currentUser.name,
      lake,
      text,
      image:image || null,
      likes:0,
      liked:false,
      comments:[],
      catch:catchText
    });

    document.getElementById("postsGrid").innerHTML = POSTS.map(postCard).join("");
    e.target.reset();
    bindCommunityActions();
    showToast("Catch Report pubblicato nella demo community.");
  });

  bindCommunityActions();
}

function bindCommunityActions(){
  document.querySelectorAll("[data-like]").forEach(btn=>{
    btn.onclick = ()=>{
      const post = POSTS.find(p=>p.id===Number(btn.dataset.like));
      post.liked = !post.liked;
      post.likes += post.liked ? 1 : -1;
      btn.classList.toggle("liked",post.liked);
      btn.innerHTML = `♥ ${post.likes} Mi piace`;
    };
  });

  document.querySelectorAll("[data-comments]").forEach(btn=>{
    btn.onclick = ()=>{
      const box = document.getElementById(`comments-${btn.dataset.comments}`);
      box.style.display = box.style.display==="none" ? "block":"none";
    };
  });

  document.querySelectorAll("[data-share]").forEach(btn=>{
    btn.onclick = ()=>showToast("Link del post demo copiato.");
  });

  document.querySelectorAll("[data-group]").forEach(btn=>{
    btn.onclick = ()=>{
      if(!requireAuth(`group:${btn.dataset.group}`)) return;
      showToast(`Richiesta di accesso inviata a ${btn.dataset.group}.`);
    };
  });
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

/* ---------- Account type ---------- */
function selectAccountType(type){
  const input = document.querySelector(`input[name="accountType"][value="${type}"]`);
  if(input) input.checked = true;

  const isBusiness = type === "business";
  document.getElementById("userPlanBox").style.display = isBusiness ? "none" : "block";
  document.getElementById("businessPlanBox").style.display = isBusiness ? "block" : "none";
  document.getElementById("authTitle").textContent = isBusiness
    ? "Crea il tuo account Azienda"
    : "Crea il tuo account HOOKMAP";
}

/* ---------- Global events ---------- */
document.addEventListener("click",e=>{
  if(e.target.closest("[data-close-modal]")) closeAuth();
});

document.getElementById("menuToggle").addEventListener("click",()=>{
  document.getElementById("mainNav").classList.toggle("open");
});

document.querySelectorAll(".main-nav a").forEach(a=>{
  a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open"));
});

document.getElementById("loginBtn").addEventListener("click",()=>openAuth("login"));
document.getElementById("registerBtn").addEventListener("click",()=>openAuth("register"));
document.getElementById("footerLogin").addEventListener("click",()=>openAuth("login"));
document.getElementById("footerRegister").addEventListener("click",()=>openAuth("register"));

document.querySelectorAll('input[name="accountType"]').forEach(input=>{
  input.addEventListener("change",()=>selectAccountType(input.value));
});

document.getElementById("authForm").addEventListener("submit",e=>{
  e.preventDefault();

  const name = document.getElementById("authUser").value.trim();
  const type = document.querySelector('input[name="accountType"]:checked').value;

  currentUser = type === "business"
    ? {
        type:"business",
        name,
        plan:document.getElementById("businessPlan").value,
        lakeId:BUSINESS_LAKE_ID
      }
    : {
        type:"user",
        name,
        plan:document.getElementById("userPlan").value
      };

  const next = document.getElementById("authModal").dataset.next;
  closeAuth();

  showToast(
    currentUser.type === "business"
      ? `Area azienda attivata per ${name}.`
      : `Benvenuto in HOOKMAP, ${name}!`
  );

  if(next?.startsWith("book:")){
    location.hash = `#/lake/${next.split(":")[1]}`;
  }else if(next){
    location.hash = `#/${next}`;
  }else{
    location.hash = "#/dashboard";
  }
});

window.addEventListener("hashchange",router);
document.getElementById("year").textContent = new Date().getFullYear();
router();
