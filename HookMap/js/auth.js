/* js/auth.js */

function setAuthMode(mode){
  const isLogin = mode === "login";
  document.getElementById("authModal").dataset.mode = mode;

  document.querySelector(".account-type").style.display = isLogin ? "none" : "";
  const nameInput = document.getElementById("authUser");
  nameInput.closest("label").style.display = isLogin ? "none" : "";
  nameInput.required = !isLogin;

  if(isLogin){
    document.getElementById("userPlanBox").style.display = "none";
    document.getElementById("businessPlanBox").style.display = "none";
    document.getElementById("authTitle").textContent = "Accedi a HOOKMAP";
  }else{
    selectAccountType(document.querySelector('input[name="accountType"]:checked').value);
  }

  document.getElementById("authPassword").autocomplete = isLogin ? "current-password" : "new-password";
  document.querySelector('#authForm button[type="submit"]').textContent = isLogin ? "Accedi" : "Registrati";
  document.getElementById("authSwitchText").textContent = isLogin ? "Non hai un account?" : "Hai già un account?";
  document.getElementById("authSwitchBtn").textContent = isLogin ? "Registrati" : "Accedi";
}

function openAuth(mode="login", next=null){
  const modal = document.getElementById("authModal");
  document.getElementById("authError").hidden = true;
  setAuthMode(mode);

  modal.dataset.next = next || "";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
}

function closeAuth(){
  const modal = document.getElementById("authModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.getElementById("authForm").reset();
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
