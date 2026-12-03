/* js/theme.js */

(function(){
  const link = document.getElementById("themeCss");
  const btn  = document.getElementById("themeToggle");
  const current = () => link.getAttribute("href").includes("dark") ? "dark" : "light";

  function updateIcon(){
    const dark = current() === "dark";
    btn.textContent = dark ? "☀️" : "🌙";
    btn.setAttribute("aria-pressed", String(dark));
  }

  btn?.addEventListener("click", ()=>{
    const next = current() === "dark" ? "light" : "dark";
    link.setAttribute("href", `css/${next}.css`);
    localStorage.setItem("theme", next);
    updateIcon();
  });

  updateIcon();
})();