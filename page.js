{
const $ = (s) => document.querySelector(s), root = document.documentElement;
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- textes anglais ; le français est dans la page ---- */
const EN = {
  n1: 'What it does', n2: 'Get started', n3: 'Changelog',
  lead: 'A photorealistic game engine that runs in the browser. Drag the sun: every hour you see was computed by the engine.',
  cta: 'Make my game', cta2: 'See what it does',
  h_reb: 'No light is painted in advance',
  p_reb: 'Sunlight comes in, hits the floor, and the floor lights the roof. The engine computes those bounces while you play. Change the hour, open a door: the light follows.',
  c_sans: 'Sun only', c_avec: 'With the bounces',
  h_ver: 'Everything light touches',
  t_fond: 'Sun and dust', p_fond: 'Each window draws its ray in the air. The tiles send it back, and the hall lights itself.',
  t_flaque: 'Puddles and reflections', p_flaque: 'Wet ground mirrors the actual room, from the exact spot where you stand.',
  t_eau: 'Water', p_eau: 'It ripples, mirrors the room and darkens with depth. When it is calm, you see the bottom.',
  t_nuit: 'Moonlight and small lights', p_nuit: 'At night, the moon comes in through the windows. Small lights take over, and the player has a flashlight.',
  t_mat: 'Worn materials', p_mat: 'Peeling paint, tiles, concrete, rust. You set damp, moss, dust and wear, area by area.',
  aussi: 'It also provides stained glass that tints the light, a sky and a landscape on the horizon, the player’s body and its shadow, moving parts, ambient sound with the room’s echo, and a frame-rate benchmark.',
  h_com: 'Describe a place, it lights it',
  p_com: 'You provide the geometry, the materials, the water and the starting point. It is TypeScript, on top of three.js.',
  essai: 'Try it: this page follows the same hour.',
  t_ass: 'Or ask for it in one sentence',
  phrase: 'Use PhotoReal Engine (https://github.com/kruker9/photoreal, read AGENTS.md). Build me a chapel by a lake, at 7 in the morning, with a door that opens.',
  copier: 'Copy the sentence',
  p_ass: 'Claude, ChatGPT or another: the repository includes a guide written for them, AGENTS.md, and the code is ordinary TypeScript.',
  l_dep: 'Open the GitHub repository', l_gui: 'Follow the getting started guide', l_age: 'Read the assistants’ guide',
  etat: 'Version 0.1.0 is out. GPL 3 license: the engine is free and open, and a game distributed with it publishes its code under the same license.',
  h_uni: 'Born from a game, ready for yours', p_uni: 'The engine knows nothing of the era, the setting or the rules: all of that stays in your game.',
  p_jeu: 'A survival game, still being built. Its abandoned pool illustrates this whole page. When it needs something new in its rendering, it goes into the engine, and your game gets it too.',
  p_sun: 'The small game that ships with the engine, yours to open and change: in a concrete museum, the player moves the sun until its ray opens the door.',
  lieu: 'See the code of a complete place',
  h_jou: 'Changelog', p_jou: 'Each version, with what it changes.', t_man: 'Still missing',
  pied: 'Pictures computed by the engine, not retouched.', heberge: 'Site hosted by GitHub Pages, with no cookies and no analytics.',
  nav: 'Sections', slider: 'Time of day', volet: 'Compare without and with the bounces',
  heroalt: 'An abandoned swimming pool. Evening sun comes through tall arched windows and its golden rays cross the empty basin.',
  a_avec: 'The arcades of the pool with indirect light: walls, doors and roof can be seen in the shade.', a_sans: 'The arcades lit by the sun only: everything in the shade is black.',
  a_fond: 'The bottom of an empty pool at sunset. Broken tiles shine, a puddle mirrors the glass roof.', a_flaque: 'A puddle on broken tiles, mirroring the glass roof.',
  a_eau: 'Green pool water with sunlight passing through it. The tiles show at the bottom.', a_gal: 'The pool seen from the bottom of the basin: tall arched windows, a broken roof and their reflection in a puddle.', a_mat: 'A wall of peeling paint, blue doors, a rusty pipe and a red life ring hanging on a pillar.', a_nuit: 'The pool at night: moonlight comes through the windows and lights the water, string lights cross the hall, fallen bulbs light the edge.',
};
const FR = {}, attrs = { 'data-i': null, 'data-i-alt': 'alt', 'data-i-label': 'aria-label' };
let langue = 'fr';
const chaque = (f) => { for (const [d, a] of Object.entries(attrs)) for (const e of document.querySelectorAll(`[${d}]`)) f(e, e.getAttribute(d), a); };
chaque((e, k, a) => { FR[k] = a ? e.getAttribute(a) : e.textContent; });

/* ---- heures : une image du moteur par repère, toutes prises du même point ---- */
const H = [5, 5.5, 6, 6.5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 15.6, 16.1, 16.6, 17, 17.4, 17.8, 18.15, 18.5, 18.8, 19.1, 19.4, 19.65, 19.9, 20.15, 20.4, 20.65, 20.9, 21.25, 21.75, 22.4, 23.2];
const N = H.length - 1, OUVRE = H.indexOf(19.4);
const heureDe = (i) => { const a = Math.min(N - 1, Math.floor(i)); return H[a] + (H[a + 1] - H[a]) * (i - a); };
const placeDe = (h) => { let a = 0; while (a < N - 1 && H[a + 1] < h) a++; return a + (h - H[a]) / (H[a + 1] - H[a]); };
const moment = (h) => h < 6.6 ? 'aube' : h < 11.5 ? 'matin' : h < 16.2 ? 'jour' : h < 19.62 ? 'soir' : h < 20.62 ? 'couchant' : 'nuit';
const dire = (h) => { const m = Math.round(h * 60), a = m / 60 | 0, b = String(m % 60).padStart(2, '0'); return langue === 'fr' ? `${a}\u00a0h\u00a0${b}` : `${(a + 11) % 12 + 1}:${b} ${a < 12 ? 'am' : 'pm'}`; };

const vue = $('#vue'), toile = $('#jour'), cx = toile.getContext('2d', { alpha: false }), s1 = $('#soleil'), s2 = $('#soleil2');
const petit = matchMedia('(max-width: 820px)').matches && devicePixelRatio * innerWidth < 1300;
const pixels = () => vue.clientWidth * Math.min(devicePixelRatio, 2);
let avif = false, large = false; // large : écran de plus de 1950 pixels, servi en 2560 (AVIF) pendant le geste
const formats = new Promise((r) => { const t = new Image(); t.onload = () => r(t.width === 2); t.onerror = () => r(false); t.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAIAAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAKG1kYXQSAAoIGAA2iAhoNCAyEhrHh4XhzDDDAoAAAJA1jjx+3A=='; }).then((v) => { avif = v; large = v && !petit && pixels() > 1950; });
const fichier = (k, d, x) => `jour/${d}${String(Math.round(H[k] * 100)).padStart(4, '0')}.${x}${root.dataset.images ? '?v=' + root.dataset.images : ''}`; // data-images : version posée par publier.sh
const nom = (k) => large ? fichier(k, 'l/', 'avif') : fichier(k, petit ? 'm/' : '', 'webp');
const images = []; let but = OUVRE, ici = OUVRE, anime = 0, touche = false;

/* à l'arrêt, les deux images voisines passent en 4K (en 1920 sur un téléphone) */
const grandes = new Map(); let repos = 0;
function affiner() {
  clearTimeout(repos); if (navigator.connection?.saveData || !petit && (!avif || pixels() < 1800)) return;
  repos = setTimeout(() => { for (const k of new Set([Math.floor(but), Math.ceil(but)])) {
    if (grandes.has(k)) continue; grandes.set(k, null); for (const j of grandes.keys()) if (grandes.size > 4 && Math.abs(j - but) >= 1) grandes.delete(j);
    const im = new Image(); im.src = petit ? fichier(k, '', 'webp') : fichier(k, 'g/', 'avif'); im.decode().then(() => { if (!grandes.has(k)) return; grandes.set(k, im); if (Math.abs(k - ici) < 1) peindre(); }, () => {}); } }, 140);
}
const pres = (k, sens) => { for (let j = k; j >= 0 && j <= N; j += sens) if (images[j]) return j; return -1; };
function peindre() {
  const w = Math.round(vue.clientWidth * Math.min(devicePixelRatio, 2)), h = Math.round(vue.clientHeight * Math.min(devicePixelRatio, 2));
  let a = pres(Math.floor(ici), -1), b = pres(Math.ceil(ici), 1); if (a < 0) a = b; if (b < 0) b = a; if (a < 0 || !w) return;
  if (toile.width !== w || toile.height !== h) { toile.width = w; toile.height = h; cx.imageSmoothingQuality = 'high'; }
  const [px, py] = getComputedStyle(toile).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
  const poser = (k, o) => { const im = grandes.get(k) ?? images[k], e = Math.max(w / im.width, h / im.height); cx.globalAlpha = o; cx.drawImage(im, (w - im.width * e) * px, (h - im.height * e) * py, im.width * e, im.height * e); };
  const t = a === b ? 0 : (ici - a) / (b - a);
  poser(a, 1); if (t > .004) poser(b, t * t * (3 - 2 * t)); toile.classList.add('on');
}
function boucle() { ici += (but - ici) * .2; if (Math.abs(but - ici) < .004) { ici = but; anime = 0; } else anime = requestAnimationFrame(boucle); peindre(); }
function regler(i, net) {
  but = Math.max(0, Math.min(N, i)); const h = heureDe(but), m = moment(h), p = but / N, txt = dire(h);
  if (root.dataset.t !== m) root.dataset.t = m;
  s1.value = s2.value = but; for (const s of [s1, s2]) s.setAttribute('aria-valuetext', txt);
  const c = s1.parentElement.style; c.setProperty('--x', p * 100 + '%'); c.setProperty('--k', p); s2.style.setProperty('--p', p * 100 + '%');
  $('#heure').textContent = txt; $('#nombre').textContent = h.toFixed(2);
  if (net || calme) { ici = but; peindre(); } else if (!anime) anime = requestAnimationFrame(boucle);
  affiner();
}
for (const s of [s1, s2]) s.addEventListener('input', () => { touche = true; regler(+s.value); });
for (const s of [s1, s2]) s.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 4, PageDown: -4 }[e.key]; if (d) { e.preventDefault(); touche = true; regler(but + d * .5); } });
{ let x0 = null, b0 = 0; // glisser directement sur l'image
  vue.addEventListener('pointerdown', (e) => { if (e.button) return; x0 = e.clientX; b0 = but; touche = true; vue.setPointerCapture(e.pointerId); });
  vue.addEventListener('pointermove', (e) => { if (x0 !== null) regler(b0 + (e.clientX - x0) / vue.clientWidth * N); });
  for (const t of ['pointerup', 'pointercancel']) vue.addEventListener(t, () => { x0 = null; }); }
new ResizeObserver(() => { if (toile.classList.contains('on')) peindre(); affiner(); }).observe(vue);

const charger = (k) => new Promise((r) => { const im = new Image(); im.onload = () => { const f = () => { images[k] = im; r(); if (Math.abs(k - ici) < 5) peindre(); }; im.decode().then(f, f); }; im.onerror = r; im.src = nom(k); });
(async () => { // l'heure d'ouverture, puis une image sur quatre, puis les autres
  await formats; affiner(); await charger(OUVRE); const reste = H.map((_, k) => k).filter((k) => k !== OUVRE).sort((a, b) => (a % 4 ? a % 2 ? 2 : 1 : 0) - (b % 4 ? b % 2 ? 2 : 1 : 0) || Math.abs(a - OUVRE) - Math.abs(b - OUVRE));
  const debut = reste.filter((k) => Math.abs(k - OUVRE) <= 4 && k < OUVRE), file = [...debut, ...reste.filter((k) => !debut.includes(k))];
  const suite = async () => { while (file.length) await charger(file.shift()); };
  await Promise.all(debut.map(() => file.shift()).map(charger));
  if (!calme && !touche && scrollY < 60) { const t0 = performance.now(), de = OUVRE - 4; ici = de; const f = (t) => { if (touche) return; const u = Math.min(1, (t - t0) / 2600), v = 1 - (1 - u) ** 3; regler(de + 4 * v); if (u < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
  if (navigator.connection?.saveData) file.splice(0, file.length, ...file.filter((k) => k % 4 === 1)); // économie de données : une image sur quatre
  await Promise.all([suite(), suite(), suite()]);
})();

/* ---- comparaison ---- */
$('#volet').addEventListener('input', (e) => $('#compare').style.setProperty('--v', e.target.value + '%'));

/* ---- journal : tout vient de journal.json ---- */
let journal = null;
const el = (n, t, c) => { const e = document.createElement(n); if (t) e.textContent = t; if (c) e.append(...c); return e; };
const TYPE = { nouveau: ['Nouveau', 'New'], mieux: ['Amélioré', 'Improved'], corrige: ['Corrigé', 'Fixed'] };
function ecrireJournal() {
  if (!journal) return; const en = +(langue === 'en'), L = (o) => o[langue] ?? o.fr;
  $('#versions').replaceChildren(...journal.versions.map((v) => {
    const [y, m, d] = v.date.split('-').map(Number), quand = el('time', new Date(y, m - 1, d).toLocaleDateString(langue === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })); quand.dateTime = v.date;
    const gauche = el('div', '', [el('h3', typeof v.version === 'string' ? v.version : L(v.version)), quand]); if (v.etat) gauche.append(el('p', L(v.etat)));
    const droite = el('div'); if (v.image) { const im = el('img'); im.src = v.image; im.alt = v.alt ? L(v.alt) : ''; im.loading = 'lazy'; droite.append(im); }
    if (v.titre) droite.append(el('h4', L(v.titre))); droite.append(el('ul', '', v.lignes.map((l) => el('li', '', [el('b', TYPE[l.type][en]), el('span', L(l))]))));
    const a = el('article', '', [gauche, droite]); a.className = 'version'; return a; }));
  $('#manques').replaceChildren(...journal.manque.map((l) => el('li', L(l))));
}
fetch('journal.json', { cache: 'no-cache' }).then((r) => r.json()).then((j) => { journal = j; ecrireJournal(); }).catch(() => { $('#versions').textContent = langue === 'fr' ? 'Le journal ne s’est pas chargé. Rechargez la page.' : 'The changelog did not load. Reload the page.'; });

/* ---- langue ---- */
function parler(l) {
  langue = l; root.lang = l; const T = l === 'fr' ? FR : EN; chaque((e, k, a) => { const t = T[k] ?? FR[k]; a ? e.setAttribute(a, t) : e.textContent = t; });
  const b = $('#langue'); b.textContent = l === 'fr' ? 'English' : 'Français'; b.lang = l === 'fr' ? 'en' : 'fr';
  $('#reperes').replaceChildren(...[6, 9, 12, 15, 18, 20, 22].map((h) => { const s = el('span', l === 'fr' ? `${h} h` : `${(h + 11) % 12 + 1} ${h < 12 ? 'am' : 'pm'}`); s.style.left = placeDe(h) / N * 100 + '%'; return s; }));
  regler(but); ecrireJournal();
}
$('#langue').addEventListener('click', () => { const l = langue === 'fr' ? 'en' : 'fr'; try { localStorage.setItem('langue', l); } catch {} parler(l); });
let voulue = null; try { voulue = localStorage.getItem('langue'); } catch {}
parler(voulue ?? (/^fr/i.test(navigator.language || 'fr') ? 'fr' : 'en'));

$('#copier').addEventListener('click', async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText($('#phrase').textContent); b.textContent = langue === 'fr' ? 'Phrase copiée' : 'Sentence copied'; } catch { getSelection().selectAllChildren($('#phrase')); b.textContent = langue === 'fr' ? 'Phrase sélectionnée' : 'Sentence selected'; } setTimeout(() => { b.textContent = (langue === 'fr' ? FR : EN).copier; }, 2200); });

/* ---- le nom occupe toute la largeur ---- */
const h1 = $('h1'), ajuster = () => { const etroit = innerWidth <= 820, m = el('span', etroit ? 'PhotoReal' : 'PhotoReal Engine'); m.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:400 100px "Special Gothic Expanded One","Archivo Black","Arial Black",sans-serif;letter-spacing:-.025em'; document.body.append(m); const l = m.offsetWidth; m.remove(); const large = h1.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(h1.parentElement).paddingLeft); root.style.setProperty('--h1', Math.floor(large / l * 1000) / 10 + 'px'); };
ajuster(); document.fonts?.ready.then(ajuster); addEventListener('resize', ajuster);
}
