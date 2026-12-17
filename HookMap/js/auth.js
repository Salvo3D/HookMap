/* js/auth.js */

function openAuth(mode="login", next=null){
  const modal = document.getElementById("authModal");
  document.getElementById("authTitle").textContent =
    mode === "register" ? "Crea il tuo account HOOKMAP" : "Accedi a HOOKMAP";

  modal.dataset.next = next || "";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
}

function closeAuth(){
  const modal = document.getElementById("authModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
}

function requireAuth(action){
  if(!currentUser){
    openAuth("register", action);
    return false;
  }
  return true;
}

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


function updateHeaderAuth(){
  const logged = !!currentUser;
  document.getElementById("loginBtn").hidden = logged;
  document.getElementById("registerBtn").hidden = logged;

  const profile = document.getElementById("profileBtn");
  profile.hidden = !logged;
  if(logged){
    profile.textContent = currentUser.name.split(" ").filter(Boolean).map(w=>w[0]).join("").slice(0,2).toUpperCase();
    profile.title = currentUser.name;
  }
}
