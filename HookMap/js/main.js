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
      
  updateHeaderAuth();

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
