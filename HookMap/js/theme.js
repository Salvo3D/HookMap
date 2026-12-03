/* js/theme.js */

(function(){
  const KEY = "theme";
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");
  const mq = matchMedia("(prefers-color-scheme: dark)");

  const current = () => root.getAttribute("data-theme") || (mq.matches ? "dark" : "light");

  function updateIcon(){
    if(!btn) return;
    const dark = current() === "dark";
    btn.textContent = dark ? "☀️" : "🌙";
    btn.setAttribute("aria-pressed", String(dark));
  }

  btn?.addEventListener("click", ()=>{
    const next = current() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem(KEY, next);
    updateIcon();
  });

  mq.addEventListener("change", updateIcon);
  updateIcon();
})();