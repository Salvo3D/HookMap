/* js/pages/community.js */

function communityPage(){
  return `
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <h2>Community</h2>
          <p>Condividi sessioni, foto, catch report e trova compagni di pesca.</p>
        </div>
        <button class="btn btn-primary" id="communityAuth">${currentUser ? "Il mio profilo" : "Registrati"}</button>
      </div>

      <div class="composer">
        <h3>Pubblica un Catch Report</h3>
        <form id="postForm">
          <input type="text" id="postLake" placeholder="Lago di provenienza" required />
          <div class="composer-row">
            <input type="text" id="postCatch" placeholder="Specie e peso, es. Carpa specchio — 20 kg" />
            <input type="url" id="postImage" placeholder="URL foto della sessione" />
          </div>
          <textarea id="postText" rows="3" placeholder="Racconta la sessione: condizioni, strategia, esche e risultati." required></textarea>
          <button class="btn btn-gold" type="submit">Pubblica</button>
        </form>
      </div>

      <div class="grid grid-2" id="postsGrid">
        ${POSTS.map(postCard).join("")}
      </div>

      <div class="section" style="padding-bottom:0">
        <div class="section-head">
          <div>
            <h3>Gruppi e compagni di sessione</h3>
            <p>Entra in un gruppo demo o cerca pescatori disponibili per una sessione condivisa.</p>
          </div>
        </div>
        <div class="grid grid-3">
          <div class="card"><div class="card-body">
            <span class="badge">Gruppo</span><h3 style="margin:10px 0">Carp Night Crew</h3>
            <p class="small">Sessioni notturne, bait boat e tecniche su grandi acque.</p>
            <button class="btn btn-outline full" data-group="Carp Night Crew" style="margin-top:14px">Entra nel gruppo</button>
          </div></div>
          <div class="card"><div class="card-body">
            <span class="badge">Gruppo</span><h3 style="margin:10px 0">Session Buddies</h3>
            <p class="small">Trova compagni per weekend di pesca e condivisione attrezzatura.</p>
            <button class="btn btn-outline full" data-group="Session Buddies" style="margin-top:14px">Entra nel gruppo</button>
          </div></div>
          <div class="card"><div class="card-body">
            <span class="badge">Gruppo</span><h3 style="margin:10px 0">Fondali & Mappe</h3>
            <p class="small">Confronta mappe, ostacoli e strategie di lettura dell’acqua.</p>
            <button class="btn btn-outline full" data-group="Fondali & Mappe" style="margin-top:14px">Entra nel gruppo</button>
          </div></div>
        </div>
      </div>
    </div>
  </section>`;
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
