/* js/main.js */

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
document.getElementById("profileBtn").addEventListener("click",()=>{ location.hash = "#/dashboard"; });

document.querySelectorAll('input[name="accountType"]').forEach(input=>{
  input.addEventListener("change",()=>selectAccountType(input.value));
});

document.getElementById("authSwitchBtn").addEventListener("click",()=>{
  const mode = document.getElementById("authModal").dataset.mode;
  setAuthMode(mode === "login" ? "register" : "login");
});

document.getElementById("authForm").addEventListener("submit",async e=>{
  e.preventDefault();

  const modal = document.getElementById("authModal");
  const isLogin = modal.dataset.mode === "login";
  const errorBox = document.getElementById("authError");
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  errorBox.hidden = true;

  let payload;
  if(isLogin){
    payload = { email, password };
  }else{
    const type = document.querySelector('input[name="accountType"]:checked').value;
    payload = {
      name: document.getElementById("authUser").value.trim(),
      email,
      password,
      type,
      plan: document.getElementById(type === "business" ? "businessPlan" : "userPlan").value
    };
  }

  let res, data;
  try{
    res = await fetch(isLogin ? "/api/login" : "/api/register",{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify(payload)
    });
    data = await res.json();
  }catch(err){
    errorBox.textContent = "Server locale non raggiungibile. Avvia server.py e apri http://localhost:8000";
    errorBox.hidden = false;
    return;
  }

  if(!res.ok){
    errorBox.textContent = data.error || "Errore sconosciuto.";
    errorBox.hidden = false;
    return;
  }

  currentUser = data.type === "business"
    ? { type:"business", name:data.name, plan:data.plan, lakeId:BUSINESS_LAKE_ID }
    : { type:"user", name:data.name, plan:data.plan };

  updateHeaderAuth();

  const next = modal.dataset.next;
  closeAuth();

  showToast(
    currentUser.type === "business"
      ? `Area azienda attivata per ${currentUser.name}.`
      : `Benvenuto in HOOKMAP, ${currentUser.name}!`
  );

  let target = "#/dashboard";
  if(next?.startsWith("book:")) target = `#/lake/${next.split(":")[1]}`;
  else if(next?.startsWith("group:")) target = "#/community";
  else if(next?.startsWith("trip:")) target = "#/trips";
  else if(next) target = `#/${next}`;

  // se l'indirizzo è già quello, hashchange non scatta: aggiorno la pagina a mano
  if(location.hash === target) router();
  else location.hash = target;
});

window.addEventListener("hashchange",router);
document.getElementById("year").textContent = new Date().getFullYear();
router();
