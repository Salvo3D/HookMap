/* js/components.js */

function lakeCard(lake){
  return `
    <article class="card">
      <div class="card-media">
        <img src="${lake.image}" alt="${lake.name}" loading="lazy" />
      </div>
      <div class="card-body">
        <div class="card-top">
          <div>
            <span class="badge">${lake.region}</span>
            <h3 style="margin-top:10px">${lake.name}</h3>
            <p class="small muted">${lake.province} · Carp Fishing</p>
          </div>
          <div class="rating">${stars(lake.rating)}<span>${lake.rating}</span></div>
        </div>
        <div class="meta-row">
          <span class="meta">${lake.size}</span>
          <span class="meta">${lake.depth}</span>
          <span class="meta">${lake.swims} postazioni</span>
          ${lake.boat ? `<span class="meta gold">Barca</span>` : ""}
        </div>
        <div class="card-top" style="margin-top:16px">
          <span class="price">${money(lake.price)} <small>/ notte</small></span>
          <div class="card-actions" style="margin:0">
            <a class="btn btn-outline" href="#/lake/${lake.id}">Dettagli</a>
            <button class="btn btn-primary" data-book="${lake.id}">Prenota</button>
          </div>
        </div>
      </div>
    </article>`;
}

function tripCard(trip){
  return `
    <article class="card trip-card">
      <div class="card-media"><img src="${trip.image}" alt="${trip.title}" loading="lazy" /></div>
      <div class="card-body">
        <span class="badge gold">${trip.destination}</span>
        <h3 style="margin-top:12px">${trip.title}</h3>
        <p class="small muted">${trip.lake} · Tutor: ${trip.tutor}</p>
        <div class="trip-info">
          <div><span>Date</span><strong>${trip.dates}</strong></div>
          <div><span>Durata</span><strong>${trip.duration}</strong></div>
          <div><span>Partecipanti</span><strong>${trip.participants}</strong></div>
          <div><span>Livello</span><strong>${trip.level}</strong></div>
        </div>
        <p class="small" style="margin-top:14px">${trip.description}</p>
        <div class="card-top" style="margin-top:16px">
          <span class="price">${money(trip.price)} <small>/ persona</small></span>
          <button class="btn btn-gold" data-trip="${trip.id}">Prenota il tuo viaggio</button>
        </div>
      </div>
    </article>`;
}

function postCard(post){
  const initials = post.user.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
  return `
  <article class="post">
    <div class="post-head">
      <div class="avatar">${initials}</div>
      <div>
        <strong>${post.user}</strong>
        <p class="small muted">${post.lake}</p>
      </div>
    </div>
    ${post.catch ? `<span class="catch-tag">🐟 ${post.catch}</span>` : ""}
    <p>${post.text}</p>
    ${post.image ? `<img class="post-image" src="${post.image}" alt="Foto sessione" loading="lazy" />` : ""}
    <div class="post-actions">
      <button data-like="${post.id}" class="${post.liked ? "liked":""}">♥ ${post.likes} Mi piace</button>
      <button data-comments="${post.id}">💬 ${post.comments.length} Commenti</button>
      <button data-share="${post.id}">↗ Condividi</button>
    </div>
    <div id="comments-${post.id}" style="display:none;margin-top:14px">
      ${post.comments.map(c=>`<p class="small">• ${c}</p>`).join("")}
    </div>
  </article>`;
}
