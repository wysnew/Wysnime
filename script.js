// Simple Wysnime demo script
const sampleShows = [
  { id:1, title:"Naruto Shippuden", desc:"Petualangan ninja yatim piatu", thumb:"https://placehold.co/400x240?text=Naruto", episodes:[
    {title:"Episode 1", src:"https://v1.samehadaku.how/naruto-kecil-episode-001/"},
    {title:"Episode 2", src:"https://www.w3schools.com/html/mov_bbb.mp4"},
    {title:"Episode 3", src:"https://www.w3schools.com/html/mov_bbb.mp4"}
  ]},
  { id:2, title:"One Piece", desc:"Petualangan Luffy dan kru", thumb:"https://placehold.co/400x240?text=One+Piece"},
  { id:3, title:"Demon Slayer", desc:"Pemburu iblis", thumb:"https://placehold.co/400x240?text=Demon+Slayer"},
  { id:4, title:"Spy x Family", desc:"Komedi mata-mata", thumb:"https://placehold.co/400x240?text=Spy+x+Family"},
  { id:5, title:"My Hero Academia", desc:"Pahlawan muda", thumb:"https://placehold.co/400x240?text=MHA"},
  { id:6, title:"Sample Show", desc:"Contoh lainnya", thumb:"https://placehold.co/400x240?text=Show"}
];

const mainVideo = document.getElementById('mainVideo');
const playlistList = document.getElementById('playlistList');
const gridList = document.getElementById('gridList');
const spotlightList = document.getElementById('spotlightList');
const playerTitle = document.querySelector('#playerTitle span');
const heroTitle = document.getElementById('heroTitle');
const heroDesc = document.getElementById('heroDesc');
const searchInput = document.getElementById('searchInput');
const themeToggle = document.getElementById('themeToggle');

// initialize state
let currentShow = sampleShows[0];
let currentEpisodeIndex = 0;

// fill playlist for show that has episodes (if none, show placeholder)
function renderPlaylist(show){
  playlistList.innerHTML = '';
  if(show.episodes && show.episodes.length){
    show.episodes.forEach((ep, idx) => {
      const li = document.createElement('li');
      li.textContent = ep.title;
      li.dataset.src = ep.src;
      if(idx === currentEpisodeIndex) li.classList.add('active');
      li.addEventListener('click', () => {
        currentEpisodeIndex = idx;
        setVideoSource(ep.src, ep.title);
        // update active style
        document.querySelectorAll('.playlist li').forEach(n=>n.classList.remove('active'));
        li.classList.add('active');
      });
      playlistList.appendChild(li);
    });
  } else {
    const li = document.createElement('li');
    li.textContent = 'No episodes available';
    playlistList.appendChild(li);
  }
}

// set main video source and update UI
function setVideoSource(src, title){
  const s = mainVideo.querySelector('source');
  s.src = src;
  mainVideo.load();
  mainVideo.play().catch(()=>{ /* autoplay may be blocked */});
  playerTitle.textContent = title || 'Episode';
}

// render grid of shows
function renderGrid(shows){
  gridList.innerHTML = '';
  shows.forEach(show => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img class="thumb" src="${show.thumb}" alt="${escapeHtml(show.title)}" />
      <div class="card-body">
        <div class="card-title">${escapeHtml(show.title)}</div>
        <div class="card-meta">${escapeHtml(show.desc || '')}</div>
      </div>
    `;
    card.addEventListener('click', () => {
      // when clicked, if show has episodes set video; else set hero info
      currentShow = show;
      heroTitle.textContent = show.title;
      heroDesc.textContent = show.desc || '';
      currentEpisodeIndex = 0;
      if(show.episodes && show.episodes.length){
        renderPlaylist(show);
        setVideoSource(show.episodes[0].src, show.episodes[0].title);
      } else {
        playlistList.innerHTML = '<li>No episodes</li>';
        // set a default sample video
        setVideoSource('https://v1.samehadaku.how/naruto-kecil-episode-001/','Sample');
      }
      window.scrollTo({top:0,behavior:'smooth'});
    });
    gridList.appendChild(card);
  });
}

// render spotlight (few items)
function renderSpotlight(shows){
  spotlightList.innerHTML = '';
  shows.slice(0,5).forEach(s => {
    const li = document.createElement('li');
    li.innerHTML = `<img src="${s.thumb}" alt="${escapeHtml(s.title)}"><div><strong>${escapeHtml(s.title)}</strong><div style="font-size:12px;color:var(--muted)">${escapeHtml(s.desc||'')}</div></div>`;
    spotlightList.appendChild(li);
  });
}

// search filter
searchInput.addEventListener('input', (e)=>{
  const q = e.target.value.toLowerCase().trim();
  const filtered = sampleShows.filter(s => s.title.toLowerCase().includes(q) || (s.desc||'').toLowerCase().includes(q));
  renderGrid(filtered);
});

// theme toggle (remember in localStorage)
const body = document.body;
if(localStorage.getItem('wys_theme') === 'light'){
  body.classList.add('light');
  themeToggle.textContent = '☀️';
} else {
  themeToggle.textContent = '🌙';
}
themeToggle.addEventListener('click', ()=>{
  body.classList.toggle('light');
  const isLight = body.classList.contains('light');
  themeToggle.textContent = isLight ? '☀️' : '🌙';
  localStorage.setItem('wys_theme', isLight ? 'light' : 'dark');
});

// helper: escape
function escapeHtml(t){ return String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}

// initial render
renderGrid(sampleShows);
renderSpotlight(sampleShows);

// init playlist & video
if(currentShow.episodes) {
  renderPlaylist(currentShow);
  setVideoSource(currentShow.episodes[0].src, currentShow.episodes[0].title);
} else {
  setVideoSource('https://v1.samehadaku.how/naruto-kecil-episode-001/','Sample');
}
