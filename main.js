/* ─────────────────────────────────────────────────────────────
   CONTENT — edit these lists to change what the site shows.
   Images currently load from the old Wix site. To use local files,
   put them in a /media folder and change `src()` below.
   ───────────────────────────────────────────────────────────── */

/* Earlier reels, shown on the Lighting page. The current reel is private (see the Reel page). */
const REELS = [
  { id: '666084953',  name: 'VFX Lighting & Compositing Reel',               tag: 'Technicolor Academy', year: 2022 },
  { id: '1050573343', name: 'Unreal Project — Lighting, Comp, Set Design',   tag: 'Unreal Engine', year: 2021 },
  { id: '666085881',  name: 'Lighting & Compositing Reel — Animation',       tag: 'Reel',     year: 2022 },
];

// [file, title]  — all 2.35:1
const SHOTS = [
  ['ffc307c9927445c084c974dc87bb1813.png', 'Gas Station'],
  ['a5740199a71a4697a9e6a7199f7660a7.png', 'The Forest'],
  ['3e8e613a1bd14f4e868cda2d6bb6b6ed.png', 'The Laboratory'],
  ['6f825370a2164f2da1c819ab93deb977.jpg', 'The Beast'],
  ['c5da99243bb842018a41981b64677492.png', 'Into the Spider-Verse'],
  ['93a86de7b1324f0798b078b79c08518a.png', "The One's"],
];

// [file, aspect ratio (width / height)]
/* Photography grid: 'l' = large (featured), 'w' = wide, '' = small. Order matters: the grid fills in this order. */
const PHOTOS = [
  ['d1aa9a6fea1f4dbbbe51b47b28da488d.jpg', 0.80, 'l'], ['047b46d4a1214a3db338f4b17064ddd8.jpg', 1.50, 'w'],
  ['b7ecdf29d5824b3aaf0bf6866436d58e.jpg', 0.80, ''],  ['2056d00efabb45ef8a824e6059433ea2.jpg', 0.67, ''],
  ['14128869414a4d7bbe34c8596b6fbe3d.jpg', 0.80, ''],  ['30817c43f86043f2baa539eb90861eb6.jpg', 0.80, ''],
  ['6ce47395333541b4a361ec4e0bad777d.png', 0.80, 'l'], ['90b7b57a6882441c8aa6bf900cedaa7c.jpg', 1.50, 'w'],
  ['7578cbe4cb3e43c58f197511b22c725e.jpg', 0.80, 'l'], ['b913a47bb858497cb554b46295c7eea6.jpg', 0.80, 'l'],
  ['9b75dd1bdd194df58eb63bec7e6372b8.jpg', 0.66, ''],  ['21207e7a5bf5474f876b0ac414e69476.jpg', 0.80, ''],
  ['c8841ffe6a7e485ca68d2dd0194f6483.jpg', 0.80, ''],  ['847c2e5060b942249dfee6891c69d422.jpg', 0.67, ''],
];

const FILM = [
  ['ec5698eec9044f35980f72be206b7a97.jpg', 1.57], ['f0b63093b6d94051b4163c3f78e5b798.jpg', 1.78],
  ['8fa218bc5c00485cb9985fc29ba53693.jpg', 1.78], ['204fcef64fac474b885425a1be47e38f.jpg', 1.78],
  ['1f1d6acab8cc400b81d523a44fb90c5e.jpg', 1.78], ['60f6ad5775af46d38c6d00d3cd7b0379.jpg', 1.78],
  ['58d4c4ea4d9b45d084345acf5c472b21.jpg', 1.78], ['38dbbde79784454caa9cb4e3788bddc0.jpg', 1.78],
  ['53d82cfa23ea410e8051deedcac39696.jpg', 2.14], ['e3850e47357c42c0b59217da8e7bd36e.jpg', 1.78],
  ['b83a9d66e2024ba5b3830aae3985239e.jpg', 1.33], ['04f8cc5d07724bf2a6265df9ae8d63bd.jpg', 1.78],
  ['903c83098b344efaac38863a0f3e3ae6.jpg', 1.78], ['39b58b4df30b433a9c9d9649f3d38f64.jpg', 1.78],
  ['746cd36fe18845bea5aa3b2df16323fa.jpg', 1.78], ['bc707a6d1f9c4f27b93926271ad43d72.jpg', 2.14],
  ['b6d4d7fccd2241ce8cd9c47e85aa6190.jpg', 1.79], ['c69e0570c0c643abbc20501e513deb1c.jpg', 2.14],
  ['4ff0371a296949c183b1da8a28fe7584.jpg', 1.79], ['6ef90929aa5f49c49f300892c24a732a.jpg', 2.14],
  ['3ca4fc9146c84711b36c7f1fd0f2749f.jpeg', 2.15], ['463e8f8fdee143cbb810a3540d3fe2b4.jpg', 1.78],
  ['f83fe55e0c4c428fa34fb8219498805e.jpg', 1.78], ['a9414c2ad16b4becbe752e605bf63e89.jpg', 1.78],
  ['4bc4a7a0ed9641339f54d6fe80d5a920.jpg', 1.78], ['9f5cef355a304adbb28609c55cd19bf6.jpg', 2.14],
  ['3148a26dce204421bcbaaea99d515fcc.jpg', 2.15], ['ffc4b301a39e48bfbabdd1cfb3b06d97.jpg', 1.78],
  ['b0888b8323a84954bc17989f6e0a0099.jpg', 0.56], ['6f84b802606e4d928a65140a227a54a0.jpg', 1.79],
  ['5972e1fd33804663ba7a144009931d46.jpg', 1.78], ['6e17ac59293a492d886021a23ebab3a7.jpg', 1.78],
  ['cf91af2c2e744f1881018e85d8e4cfe2.jpg', 1.78], ['f49bc7ae566142459650efea49c8e832.jpg', 1.78],
  ['834428e82b6b492a8056b380e1421648.jpg', 1.78], ['feab570dfd1c453381029f9d8accb4b9.jpg', 1.78],
  ['27250d69e9c6403884b9e3e626710080.jpg', 1.33], ['568e37bcc5e8456bb8f29ddd11ccd22e.jpg', 0.56],
];

/* Image URL builder. `w` is the wanted width in px, `ar` the aspect ratio. */
function src(file, w, ar) {
  const [id, ext] = file.split('.');
  const base = `https://static.wixstatic.com/media/4960fc_${id}~mv2.${ext}/v1/`;
  return ar
    ? `${base}fill/w_${w},h_${Math.round(w / ar)},al_c,q_80,enc_auto/${file}`
    : `${base}fit/w_${w},h_${w},q_90,enc_auto/${file}`;
}

/* ───────────────────────────────────────────────────────────── */

const $ = (s, el = document) => el.querySelector(s);
const pad = n => String(n).padStart(2, '0');

/* Shared layout: nav, footer and image viewer are injected on every page */
const PAGES = [['reel', 'Reel'], ['lighting', 'Lighting'], ['photo', 'Film & Photo'], ['about', 'About'], ['contact', 'Contact']];
const here = document.body.dataset.page;
document.body.insertAdjacentHTML('afterbegin', `
<header class="nav" id="nav">
  <a class="nav__logo" href="index.html" aria-label="Joan Montes — home">
    <img src="media/signature.webp" alt="Joan Montes">
  </a>
  <button class="nav__toggle" id="nav-toggle" aria-expanded="false" aria-controls="nav-links">Menu</button>
  <nav class="nav__links" id="nav-links" aria-label="Main">
    ${PAGES.map(([p, t]) => `<a href="${p}.html"${p === 'contact' ? ' class="nav__cta"' : ''}${p === here ? ' aria-current="page"' : ''}>${t.replace('&', '&amp;')}</a>`).join('')}
  </nav>
</header>`);
const nextIdx = PAGES.findIndex(([p]) => p === here) + 1;
const next = here === 'index' ? null : PAGES[nextIdx % PAGES.length];
document.body.insertAdjacentHTML('beforeend', `
${next ? `<a class="pager wrap" href="${next[0]}.html"><span class="label">Next</span><strong>${next[1].replace('&', '&amp;')}</strong><span class="pager__arrow" aria-hidden="true">→</span></a>` : ''}
<footer class="footer wrap">
  <span>© ${new Date().getFullYear()} Joan Montes</span>
  <span class="footer__links">
    <a href="mailto:joanm.creations@gmail.com">Email</a>
    <a href="https://www.linkedin.com/in/joanmontes/" target="_blank" rel="noopener">LinkedIn</a>
    <a href="reel.html">Reel</a>
  </span>
</footer>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Image viewer" hidden>
  <button class="lb__close" id="lb-close" aria-label="Close">Close</button>
  <button class="lb__nav lb__nav--prev" id="lb-prev" aria-label="Previous image">←</button>
  <img id="lb-img" alt="">
  <button class="lb__nav lb__nav--next" id="lb-next" aria-label="Next image">→</button>
  <p class="lb__cap"><span id="lb-title"></span><span id="lb-count"></span></p>
</div>`);

const nav = $('#nav');
const onScroll = () => nav.classList.toggle('is-stuck', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
onScroll();
const toggle = $('#nav-toggle');
toggle.onclick = () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', open);
  toggle.textContent = open ? 'Close' : 'Menu';
};

/* Reveal on scroll */
const io = new IntersectionObserver(entries => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}, { rootMargin: '0px 0px -8% 0px' });
const observe = el => io.observe(el);
document.querySelectorAll('.reveal').forEach(observe);

/* A player plus a clickable list of videos; the list hides when there is only one. */
const embed = (r, auto) => r.type === 'youtube'
  ? `https://www.youtube-nocookie.com/embed/${r.id}?rel=0&modestbranding=1${auto ? '&autoplay=1' : ''}`
  : `https://player.vimeo.com/video/${r.id}?title=0&byline=0&portrait=0&dnt=1&color=ffffff${auto ? '&autoplay=1' : ''}`;
function reelList(all, player, list) {
  player.src = embed(all[0]);
  list.hidden = all.length < 2;
  all.forEach((r, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<button aria-current="${i === 0}">
      <span class="n">${pad(i + 1)}</span><span class="name">${r.name}</span>
      <span class="t">${r.tag}</span><span class="y">${r.year}</span></button>`;
    li.firstChild.addEventListener('click', e => {
      list.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', 'false'));
      e.currentTarget.setAttribute('aria-current', 'true');
      player.src = embed(r, true);
      player.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
    list.append(li);
  });
}
if ($('#old-reels')) reelList(REELS, $('#old-player'), $('#old-reels'));

/* Reel page: private. The reel list and CV are stored encrypted (media/reel.lock.js,
   built by tools/lock.mjs) and only decrypt in the browser with the right password. */
const lock = $('#lock');
if (lock && window.REEL_LOCK) {
  const L = window.REEL_LOCK, msg = $('#lock-msg'), input = $('#lock-pass');
  const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

  async function decrypt(password) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: bytes(L.salt), iterations: L.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(L.iv) }, key, bytes(L.ct));
    return JSON.parse(new TextDecoder().decode(plain));
  }

  function show(data) {
    reelList(data.reels, $('#player'), $('#reels'));
    if (data.cv) {
      const a = $('#cv-link');
      a.href = URL.createObjectURL(new Blob([bytes(data.cv.b64)], { type: 'application/pdf' }));
      a.download = data.cv.name; a.hidden = false;
    }
    lock.hidden = true; $('#reel-content').hidden = false;
  }

  async function tryUnlock(password, quiet) {
    try {
      const data = await decrypt(password);
      try { sessionStorage.setItem('reel', password); } catch {}
      show(data);
    } catch {
      try { sessionStorage.removeItem('reel'); } catch {}
      if (!quiet) { msg.textContent = 'That password is not right. Try again.'; input.select(); }
    }
  }

  lock.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = lock.querySelector('button'); btn.disabled = true; msg.textContent = '';
    await tryUnlock(input.value.trim(), false);
    btn.disabled = false;
  });
  let saved = null; try { saved = sessionStorage.getItem('reel'); } catch {}
  if (saved) tryUnlock(saved, true);
}

/* Lightbox */
const lb = $('#lb'), lbImg = $('#lb-img'), lbTitle = $('#lb-title'), lbCount = $('#lb-count');
let set = [], at = 0, opener = null;
function show(i) {
  at = (i + set.length) % set.length;
  const [file, , title] = set[at];
  lbImg.src = src(file, 2400);
  lbImg.alt = title || '';
  lbTitle.textContent = title || '';
  lbCount.textContent = `${pad(at + 1)} / ${pad(set.length)}`;
  const [next] = set[(at + 1) % set.length];
  new Image().src = src(next, 2400); // preload neighbour
}
function open(items, i, from) {
  set = items; opener = from;
  lb.hidden = false; document.body.style.overflow = 'hidden';
  show(i); $('#lb-close').focus();
}
function close() {
  lb.hidden = true; document.body.style.overflow = ''; lbImg.src = '';
  opener && opener.focus();
}
$('#lb-close').onclick = close;
$('#lb-prev').onclick = () => show(at - 1);
$('#lb-next').onclick = () => show(at + 1);
lb.addEventListener('click', e => { if (e.target === lb) close(); });
addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') show(at - 1);
  if (e.key === 'ArrowRight') show(at + 1);
});
let tx = 0;
lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - tx;
  if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
});

/* Lighting shots */
const shotItems = SHOTS.map(([f, t]) => [f, 2.35, t]);
if ($('#shots')) SHOTS.forEach(([file, title], i) => {
  const b = document.createElement('button');
  b.className = 'shot reveal';
  b.innerHTML = `<div class="shot__frame"><img loading="lazy" decoding="async" alt="${title} — lighting shot" src="${src(file, 1400, 2.35)}"></div>
    <div class="shot__cap"><span class="label">${pad(i + 1)}</span><span>${title}</span></div>`;
  b.onclick = () => open(shotItems, i, b);
  $('#shots').append(b); observe(b);
});

/* Film & photo gallery */
const SETS = { photo: PHOTOS, film: FILM };
const gallery = $('#gallery');

function renderGallery(key) {
  const items = SETS[key];
  const grid = key === 'photo';
  gallery.classList.toggle('gallery--grid', grid);
  gallery.replaceChildren(...items.map(([file, ar, size], i) => {
    const b = document.createElement('button');
    b.style.setProperty('--ar', ar);
    b.setAttribute('aria-label', `Open image ${i + 1}`);
    if (grid && size) b.classList.add('is-' + size);
    const img = new Image();
    img.loading = 'lazy'; img.decoding = 'async'; img.alt = '';
    img.onload = () => img.classList.add('is-in');
    img.src = !grid ? src(file, ar < 1 ? 600 : 900, ar)
      : size === 'w' ? src(file, 1200, 1.5) : src(file, size === 'l' ? 1200 : 600, 0.75);
    b.append(img);
    b.onclick = () => open(items, i, b);
    return b;
  }));
}
document.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(t => {
    const on = t === tab;
    t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on);
  });
  renderGallery(tab.dataset.set);
}));
if (gallery) {
  $('#count-photo').textContent = PHOTOS.length;
  $('#count-film').textContent = FILM.length;
  renderGallery('photo');
}
