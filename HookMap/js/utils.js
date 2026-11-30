/* js/utils.js */

const money = n => `€${n}`;

const stars = r => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));

function showToast(message){
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"), 3200);
}
