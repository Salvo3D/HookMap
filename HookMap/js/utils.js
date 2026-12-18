/* js/utils.js */

const money = n => `€${n}`;

const stars = r => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));

let toastTimer;
function showToast(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove("show"), 3200);
}
