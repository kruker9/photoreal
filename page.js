const $ = (s) => document.querySelector(s), root = document.documentElement;
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- textes anglais ; le français est dans la page ---- */
const EN = {
  n1: 'What it does', n2: 'Get started', n3: 'Changelog', nav: 'Sections', slider: 'Time of day',
  h1: 'This is not a photograph.',
  lead: 'This pool is computed by PhotoReal Engine, a photorealistic game engine for the browser. Step in: you play it right here, in the page.',
  entrer: 'Enter the scene', cta: 'Make my game with it', poids: '23 MB to start, nothing to install.', aide: 'Turn the hand, the sun follows.',
  h_reb: 'The sun lights one tile.\nThe tile lights the hall.',
  p_reb: 'No light is painted in advance. The engine computes the bounces while you play: change the hour, open a door, the light follows.',
  inter: 'Bounced light', h_vis: 'What the engine can do',
  t_soir: 'Sun and dust', p_soir: 'Each window draws its ray in the air. You choose the hour, and the colour of the evening follows.',
  t_lan: 'A flame lights like a flame', p_lan: 'It casts true shadows, shines on the wet tiles and warms the wall across from it.',
  t_eau: 'Water', p_eau: 'It ripples, mirrors the room and darkens with depth. When it is calm, you see the bottom.',
  t_nuit: 'Night, for real', p_nuit: 'The moon comes in through the windows, small lights take over, and the player has a flashlight.',
  t_mat: 'Worn materials', p_mat: 'Peeling paint, tiles, concrete, rust. You set damp, moss, dust and wear, area by area.',
  aussi: 'It also provides stained glass that tints the light, a sky and a landscape on the horizon, the player’s body and its shadow, moving parts, the echo of the room, and settings that adapt to the machine.',
  h_com: 'Open a place of your own', p_com: 'You provide the geometry, the materials, the water and the starting point. It is TypeScript, on top of three.js.',
  e1: 'Install it', e2: 'Give it a place and an hour', e3: 'Or ask your assistant',
  phrase: 'Use PhotoReal Engine (https://github.com/kruker9/photoreal, read AGENTS.md). Build me a chapel by a lake, at 7 in the morning, with a door that opens.',
  copier: 'Copy the sentence',
  p_ass: 'Claude, ChatGPT or another: the repository includes a guide written for them, AGENTS.md, and the code is ordinary TypeScript.',
  lieu: 'See the code of a complete place', l_dep: 'Open the GitHub repository', l_gui: 'Follow the getting started guide', l_web: 'Put a scene in a page',
  etat: 'GPL 3 license: the engine is free and open, and a game distributed with it publishes its code under the same license.',
  p_jeu: 'The survival game this engine was born for, still being built. You have just visited its pool. When it needs something new in its rendering, it goes into the engine, and your game gets it too.',
  h_jou: 'Changelog', t_man: 'Still missing',
  pied: 'Pictures computed by the engine, not retouched.', heberge: 'Site hosted by GitHub Pages, with no cookies and no analytics.',
  heroalt: 'An abandoned public swimming pool at sunset. On the far wall, above a flaking mural, a painted sign bears the name PhotoReal Engine.',
  a_avec: 'The arcades of the pool with indirect light: walls, doors and roof can be seen in the shade.', a_sans: 'The arcades lit by the sun only: everything in the shade is black.',
  a_soir: 'The pool at sunset, with long golden rays coming through the arched windows.', a_lan: 'A lit oil lantern on wet tiles, at night. Its flame is mirrored on the floor and casts the shadows of the rubble.',
  a_eau: 'Green pool water with sunlight passing through it. The tiles show at the bottom.', a_nuit: 'The pool at night: moonlight comes through the windows, a lantern burns at the edge of the pool.',
  a_mat: 'A wall of peeling paint, blue doors, a rusty pipe and a red life ring hanging on a pillar.', a_gal: 'The pool seen from the upper gallery, in the evening sun.',
};
/* ---- textes de la partie, dans les deux langues ---- */
const JEU = {
  fr: {
    etapes: { starting: 'On cherche la clé', 'building the level': 'On monte les murs', 'loading materials': 'On pose les matières', 'indirect light': 'La lumière rebondit', lighting: 'On règle la lumière', 'compiling materials': 'La carte graphique se prépare', ready: 'C’est prêt' },
    compile: 'La première visite demande quelques secondes de plus. Les suivantes sont plus rapides.',
    prete: 'Entrer', dit_prete: 'La scène a remplacé la photo : l’eau bouge. Cliquez pour entrer, Échap pour sortir.',
    reprendre: 'Reprendre', dit_pause: 'Partie en pause.', fermer: 'Fermer la scène', h1: 'À vous, maintenant.', lead: 'L’eau, les flammes et les ombres que vous venez de voir sont calculées par le moteur. Il ne manque que votre lieu.', lourd: 'Cette machine peine un peu : la scène s’est allégée. Cliquez pour entrer.',
    but: (n) => n ? `Encore ${n === 1 ? 'une lanterne' : n + ' lanternes'} à allumer` : 'Les lanternes brûlent. Regardez l’enseigne.', debut: 'La nuit tombe. Allumez les trois lanternes.',
    allumer: 'allumer la lanterne', eteindre: 'souffler la lanterne', fin: 'L’enseigne s’éclaire, la nuit tombe. Tout est calculé ici, pendant que vous regardez.',
    touches: [['ZQSD', 'marcher'], ['Maj', 'courir'], ['F', 'lampe torche'], ['Molette', 'bouger le soleil'], ['P', 'photo 4K'], ['Échap', 'sortir']], glisser: ['Glisser', 'regarder'],
    pose: 'La photo se développe…', prise: 'Photo 4K enregistrée', metres: 'm',
    seul: 'Cette piscine est calculée par PhotoReal Engine, un moteur de jeu photoréaliste pour le navigateur. Le soleil, l’eau et les ombres suivent l’heure que vous choisissez.',
    tactile: 'La scène se joue sur un ordinateur, avec un clavier. Ici, tournez l’aiguille.', refus: 'La scène demande une carte graphique récente. Ici, tournez l’aiguille : chaque heure vient du moteur.',
    echec: 'La scène ne s’est pas chargée. Vérifiez la connexion, puis réessayez.', perdu: 'La carte graphique a lâché la scène. Vous pouvez la relancer.', refaire: 'Réessayer',
  },
  en: {
    etapes: { starting: 'Looking for the key', 'building the level': 'Raising the walls', 'loading materials': 'Laying the materials', 'indirect light': 'The light is bouncing', lighting: 'Setting the light', 'compiling materials': 'The graphics card is getting ready', ready: 'Ready' },
    compile: 'The first visit takes a few more seconds. The next ones are faster.',
    prete: 'Step in', dit_prete: 'The scene has replaced the picture: the water is moving. Click to step in, Esc to leave.',
    reprendre: 'Resume', dit_pause: 'Game paused.', fermer: 'Close the scene', h1: 'Your turn now.', lead: 'The water, the flames and the shadows you have just seen are computed by the engine. Only your place is missing.', lourd: 'This machine struggles a little: the scene got lighter. Click to step in.',
    but: (n) => n ? `${n} ${n === 1 ? 'lantern' : 'lanterns'} left to light` : 'The lanterns burn. Look at the sign.', debut: 'Night is falling. Light the three lanterns.',
    allumer: 'light the lantern', eteindre: 'blow out the lantern', fin: 'The sign lights up, night falls. All of it is computed here, while you watch.',
    touches: [['WASD', 'walk'], ['Shift', 'run'], ['F', 'flashlight'], ['Wheel', 'move the sun'], ['P', '4K photo'], ['Esc', 'leave']], glisser: ['Drag', 'look around'],
    pose: 'Developing the photo…', prise: '4K photo saved', metres: 'm',
    seul: 'This pool is computed by PhotoReal Engine, a photorealistic game engine for the browser. Sun, water and shadows follow the hour you choose.',
    tactile: 'The scene plays on a computer, with a keyboard. Here, turn the hand.', refus: 'The scene needs a recent graphics card. Here, turn the hand: every hour comes from the engine.',
    echec: 'The scene did not load. Check the connection, then try again.', perdu: 'The graphics card dropped the scene. You can start it again.', refaire: 'Try again',
  },
};
const FR = {}, attrs = { 'data-i': null, 'data-i-alt': 'alt', 'data-i-label': 'aria-label' };
let langue = 'fr';
const chaque = (f) => { for (const [d, a] of Object.entries(attrs)) for (const e of document.querySelectorAll(`[${d}]`)) f(e, e.getAttribute(d), a); };
chaque((e, k, a) => { FR[k] = a ? e.getAttribute(a) : e.textContent; });
const el = (n, t, c) => { const e = document.createElement(n); if (t) e.textContent = t; if (c) e.append(...c); return e; };

/* ---- heures : une image du moteur par repère, toutes prises du même point ---- */
const H = [5, 5.5, 6, 6.5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 15.6, 16.1, 16.6, 17, 17.4, 17.8, 18.15, 18.5, 18.8, 19.1, 19.4, 19.65, 19.9, 20.15, 20.4, 20.65, 20.9, 21.25, 21.75, 22.4, 23.2];
const N = H.length - 1, OUVRE = H.indexOf(20.15);
const heureDe = (i) => { const a = Math.min(N - 1, Math.floor(i)); return H[a] + (H[a + 1] - H[a]) * (i - a); };
const placeDe = (h) => { let a = 0; while (a < N - 1 && H[a + 1] < h) a++; return a + (h - H[a]) / (H[a + 1] - H[a]); };
const dire = (h) => { const m = Math.round(h * 60), a = (m / 60) | 0, b = String(m % 60).padStart(2, '0'); return langue === 'fr' ? `${a}\u00a0h\u00a0${b}` : `${(a + 11) % 12 + 1}:${b} ${a < 12 ? 'am' : 'pm'}`; };

const salle = $('#haut'), vue = $('#decor'), toile = $('#jour'), cx = toile.getContext('2d', { alpha: false }), glissiere = $('#soleil');
const petit = matchMedia('(max-width: 820px) and (orientation: portrait)').matches;
const pixels = () => vue.clientWidth * Math.min(devicePixelRatio, 2);
let avif = false, large = false; // large : écran de plus de 1950 pixels, servi en 2560 (AVIF) pendant le geste
const formats = new Promise((r) => { const t = new Image(); t.onload = () => r(t.width === 2); t.onerror = () => r(false); t.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAIAAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAKG1kYXQSAAoIGAA2iAhoNCAyEhrHh4XhzDDDAoAAAJA1jjx+3A=='; }).then((v) => { avif = v; large = v && !petit && pixels() > 1950; });
const version = root.dataset.images ? '?v=' + root.dataset.images : ''; // data-images : posé par publier.sh
const fichier = (k, d, x) => `salle/${d}${String(Math.round(H[k] * 100)).padStart(4, '0')}.${x}${version}`;
const nom = (k) => large ? fichier(k, 'l/', 'avif') : fichier(k, petit ? 'm/' : '', 'webp');
const images = []; let but = OUVRE, ici = OUVRE, anime = 0, touche = false, scene = null;

/* à l'arrêt, les deux images voisines passent en 4K */
const grandes = new Map(); let repos = 0;
function affiner() {
  clearTimeout(repos); if (scene || petit || !avif || navigator.connection?.saveData || pixels() < 1800) return;
  repos = setTimeout(() => { for (const k of new Set([Math.floor(but), Math.ceil(but)])) {
    if (grandes.has(k)) continue; grandes.set(k, null); for (const j of grandes.keys()) if (grandes.size > 4 && Math.abs(j - but) >= 1) grandes.delete(j);
    const im = new Image(); im.src = fichier(k, 'g/', 'avif'); im.decode().then(() => { if (!grandes.has(k)) return; grandes.set(k, im); if (Math.abs(k - ici) < 1) peindre(); }, () => {}); } }, 140);
}
const pres = (k, sens) => { for (let j = k; j >= 0 && j <= N; j += sens) if (images[j]) return j; return -1; };
function peindre() {
  const w = Math.round(pixels()), h = Math.round(vue.clientHeight * Math.min(devicePixelRatio, 2));
  let a = pres(Math.floor(ici), -1), b = pres(Math.ceil(ici), 1); if (a < 0) a = b; if (b < 0) b = a; if (a < 0 || !w) return;
  if (toile.width !== w || toile.height !== h) { toile.width = w; toile.height = h; cx.imageSmoothingQuality = 'high'; }
  const poser = (k, o) => { const im = grandes.get(k) ?? images[k], e = Math.max(w / im.width, h / im.height); cx.globalAlpha = o; cx.drawImage(im, (w - im.width * e) / 2, (h - im.height * e) / 2, im.width * e, im.height * e); };
  const t = a === b ? 0 : (ici - a) / (b - a);
  poser(a, 1); if (t > .004) poser(b, t * t * (3 - 2 * t)); toile.classList.add('on');
}
function boucle() { ici += (but - ici) * .2; if (Math.abs(but - ici) < .004) { ici = but; anime = 0; } else anime = requestAnimationFrame(boucle); peindre(); }

/* le cadran fait un tour en 24 heures : midi en haut, minuit en bas, l'aiguille suit le soleil */
const angle = (h) => (h - 12) * 15;
function montrer(h) {
  const txt = dire(h); $('#aiguille').setAttribute('transform', `rotate(${angle(h).toFixed(2)} 100 100)`);
  glissiere.setAttribute('aria-valuetext', txt); $('#heure').textContent = txt; $('#nombre').textContent = h.toFixed(2);
}
function regler(i, net) {
  but = Math.max(0, Math.min(N, i)); glissiere.value = but; const h = heureDe(but); montrer(h);
  if (scene) { scene.soleil(h); ici = but; return; }
  if (net || calme) { ici = but; peindre(); } else if (!anime) anime = requestAnimationFrame(boucle);
  affiner();
}
{ const S = 'http://www.w3.org/2000/svg', g = $('#graduations'), pt = (r, a) => { const t = (a - 90) * Math.PI / 180; return [(100 + r * Math.cos(t)).toFixed(2), (100 + r * Math.sin(t)).toFixed(2)]; };
  const nuit = (h) => h < 5.6 || h > 20.5;
  $('#nuit').setAttribute('d', `M100 100L${pt(88, angle(20.5))}A88 88 0 0 1 ${pt(88, angle(5.6 + 24))}Z`);
  for (let h = 0; h < 24; h++) { const gros = h % 3 === 0, l = document.createElementNS(S, 'path'); l.setAttribute('d', `M${pt(gros ? 77 : 81, angle(h))}L${pt(86, angle(h))}`); l.setAttribute('stroke', nuit(h) ? '#efe4c8' : '#14202a'); l.setAttribute('stroke-width', gros ? 3 : 1.4); g.append(l);
    if (gros) { const t = document.createElementNS(S, 'text'), [x, y] = pt(65, angle(h)); t.setAttribute('x', x); t.setAttribute('y', +y + 6.4); t.textContent = h; if (nuit(h)) t.setAttribute('class', 'c'); g.append(t); } }
  const c = $('#cadran'); let tient = false;
  const tourner = (e) => { const b = c.getBoundingClientRect(), a = Math.atan2(e.clientX - b.left - b.width / 2, b.top + b.height / 2 - e.clientY) * 180 / Math.PI; let h = 12 + a / 15; if (h < 0) h += 24; if (h < H[0]) h = h < 2.1 ? H[N] : H[0]; h = Math.min(H[N], h); if (Math.abs(h - heureDe(but)) > 9 && e.type === 'pointermove') return; regler(placeDe(h)); };
  c.addEventListener('pointerdown', (e) => { if (e.button) return; tient = true; prendre(); c.setPointerCapture(e.pointerId); tourner(e); });
  c.addEventListener('pointermove', (e) => { if (tient) tourner(e); });
  for (const t of ['pointerup', 'pointercancel']) c.addEventListener(t, () => { tient = false; }); }
glissiere.addEventListener('input', () => { prendre(); regler(+glissiere.value); });
glissiere.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 4, PageDown: -4 }[e.key]; if (d) { e.preventDefault(); prendre(); regler(but + d * .5); } });
{ let x0 = null, b0 = 0; // glisser directement sur l'image
  vue.addEventListener('pointerdown', (e) => { if (e.button) return; x0 = e.clientX; b0 = but; prendre(); vue.setPointerCapture(e.pointerId); });
  vue.addEventListener('pointermove', (e) => { if (x0 !== null) regler(b0 + (e.clientX - x0) / vue.clientWidth * N); });
  for (const t of ['pointerup', 'pointercancel']) vue.addEventListener(t, () => { x0 = null; }); }
new ResizeObserver(() => { if (toile.classList.contains('on')) peindre(); affiner(); }).observe(vue);

const charger = (k) => new Promise((r) => { const im = new Image(); im.onload = () => { const f = () => { images[k] = im; r(); if (Math.abs(k - ici) < 5 && !scene) peindre(); }; im.decode().then(f, f); }; im.onerror = r; im.src = nom(k); });
const file = []; let retenues = false, prendre = () => {}; const soleilPris = new Promise((r) => { prendre = () => { touche = true; r(); }; }); // retenues : la scène se charge, les photos attendent
(async () => { // l'heure d'ouverture, puis une image sur quatre, puis les autres
  await formats; affiner(); await charger(OUVRE); const reste = H.map((_, k) => k).filter((k) => k !== OUVRE).sort((a, b) => (a % 4 ? a % 2 ? 2 : 1 : 0) - (b % 4 ? b % 2 ? 2 : 1 : 0) || Math.abs(a - OUVRE) - Math.abs(b - OUVRE));
  const debut = reste.filter((k) => Math.abs(k - OUVRE) <= 4 && k < OUVRE); file.push(...reste.filter((k) => !debut.includes(k)));
  await Promise.all(debut.map(charger));
  if (!calme && !touche && scrollY < 60) { const t0 = performance.now(), de = OUVRE - 4; ici = de; const f = (t) => { if (touche || scene) return; const u = Math.min(1, (t - t0) / 2800), v = 1 - (1 - u) ** 3; regler(de + 4 * v); if (u < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
  // d'abord une heure sur quatre ; les autres quand on touche au soleil
  const suite = async (L) => { while (L.length) { if (retenues) await new Promise((r) => setTimeout(r, 400)); else await charger(L.splice(L.reduce((a, k, i) => (Math.abs(k - but) < Math.abs(L[a] - but) ? i : a), 0), 1)[0]); } }; // la plus proche de l'aiguille en premier
  const gros = file.filter((k) => k % 4 === 1), fins = file.filter((k) => k % 4 !== 1);
  await Promise.all([suite(gros), suite(gros), suite(gros)]);
  if (navigator.connection?.saveData) return;
  await soleilPris; await Promise.all([suite(fins), suite(fins), suite(fins)]);
})();

/* ---- la scène jouable ---- */
const entrer = $('#entrer'), mot = $('#entrer-mot'), note = $('#note');
let machine = null, etat = 'photo', dernier = null, avis = 0, touches = {}, cacher = 0, souris = 0, fini = false, commence = false;
const L = () => JEU[langue];
const T = (k) => (langue === 'fr' ? FR : EN)[k] ?? FR[k];
function bouton() { // le bouton et sa note, selon l'état de la scène
  const l = L(), sans = machine && (machine.touch || !machine.ok);
  entrer.hidden = !!sans; entrer.disabled = etat === 'charge';
  mot.textContent = { photo: T('entrer'), charge: mot.textContent, prete: l.prete, pause: l.reprendre, echec: l.refaire }[etat] ?? mot.textContent;
  if (sans) note.textContent = machine.touch ? l.tactile : l.refus;
  else if (etat !== 'charge') note.textContent = { photo: T('poids'), prete: scene?.lourd ? l.lourd : l.dit_prete, pause: l.dit_pause, echec: note.dataset.pourquoi === 'perdu' ? l.perdu : l.echec }[etat] ?? '';
  const quitter = $('#fermer'); quitter.hidden = etat !== 'pause' && etat !== 'prete'; quitter.textContent = l.fermer;
  const suite = etat === 'pause' && fini; $('h1 [data-i]').textContent = suite ? l.h1 : T('h1'); $('.mot > p').textContent = suite ? l.lead : sans ? l.seul : T('lead'); $('#creer').classList.toggle('email', !!sans);
}
function passer(e) { etat = e; salle.dataset.scene = e === 'echec' ? 'photo' : e; bouton(); }
async function lancer() {
  passer('charge'); if (!touche) regler(OUVRE); retenues = true; touche = true; // un clic pendant l'arrivée du soleil : on joue quand même à l'heure d'ouverture
  entrer.style.setProperty('--eau', 0); mot.textContent = L().etapes.starting; note.textContent = L().compile;
  const c = el('canvas'); c.setAttribute('aria-hidden', 'true'); $('#scene').replaceChildren(c);
  try {
    const { ouvrir } = await import(`./scene/scene.js${version}`);
    const s = await ouvrir({
      canvas: c, heure: heureDe(but), modeste: (machine?.modest ?? true) || !!navigator.connection?.saveData, essai: new URLSearchParams(location.search).has('essai'),
      progres: (t, p) => { mot.textContent = L().etapes[t] ?? mot.textContent; entrer.style.setProperty('--eau', p); },
      jeu: (b) => { if (b) { passer('jeu'); debuter(); } else { passer('pause'); but = placeDe(scene.heure); glissiere.value = but; montrer(scene.heure); } },
      etat: suivre, photo: developper,
      perdu: () => { note.dataset.pourquoi = 'perdu'; fermer(); passer('echec'); },
    });
    s.soleil(heureDe(but)); scene = s; window.__scene = s;
    passer('prete');
    s.mesurer().then((m) => { s.mesure = m; s.lourd = !m.smooth; if (etat === 'prete') bouton(); }, () => {});
  } catch (e) { console.error(e); note.dataset.pourquoi = ''; $('#scene').replaceChildren(); passer('echec'); }
  retenues = false;
}
function fermer() { const s = scene; scene = dernier = null; fini = commence = false; $('#mot-fin').classList.remove('on'); $('#scene').replaceChildren(); try { s?.fermer(); } catch {} ici = but; peindre(); affiner(); }
entrer.addEventListener('click', () => { if (etat === 'photo' || etat === 'echec') lancer(); else if (scene) { scrollTo({ top: 0, behavior: 'instant' }); scene.entrer(); } });
$('#fermer').addEventListener('click', () => { fermer(); passer('photo'); entrer.style.setProperty('--eau', 0); entrer.focus({ preventScroll: true }); });
entrer.addEventListener('pointerenter', () => { import(`./scene/scene.js${version}`).catch(() => {}); }, { once: true });
$('#scene').addEventListener('click', () => { if (scene && etat === 'prete') scene.entrer(); });

const LANTERNE = '<svg viewBox="0 0 24 34"><path d="M7 9.5C7 4 9 1.5 12 1.5s5 2.5 5 8M6 32.5h12l-1.5-4h-9zM8 9.5h8l1 3.5H7zM7.5 13C5.5 18 5.5 23 7.5 28.5h9c2-5.5 2-10.5 0-15.5"/><path class="feu" d="M12 15.5c2.600 3.400 3.300 5.600 3.300 7.400a3.300 3.300 0 0 1-6.600 0c0-1.800.7-4 3.300-7.400z"/></svg>';
async function clavier() { try { const m = await navigator.keyboard.getLayoutMap(); touches = Object.fromEntries(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyE', 'KeyF', 'KeyP'].map((k) => [k, (m.get(k) ?? k.slice(3)).toUpperCase()])); } catch { touches = {}; } }
const cle = (k) => touches[k] ?? k.slice(3);
function debuter() {
  const l = L(); clearTimeout(cacher); if (!commence) { commence = true; $('#but').textContent = l.debut; }
  $('#touches').replaceChildren(...l.touches.map(([k, t], i) => el('li', '', [el('kbd', i || !touches.KeyW ? k : cle('KeyW') + cle('KeyA') + cle('KeyS') + cle('KeyD')), t])));
  $('#touches').classList.remove('efface'); cacher = setTimeout(() => $('#touches').classList.add('efface'), 14000);
  // le navigateur a refusé la souris : on regarde en glissant
  clearTimeout(souris); souris = setTimeout(() => { if (etat === 'jeu' && !document.pointerLockElement) $('#touches').prepend(el('li', '', [el('kbd', l.glisser[0]), l.glisser[1]])); }, 700);
}
function suivre(e) {
  const l = L(), avant = dernier; dernier = e;
  if ($('#lanternes').childElementCount !== e.total) $('#lanternes').innerHTML = LANTERNE.repeat(e.total);
  if (avant?.allumees !== e.allumees) { [...$('#lanternes').children].forEach((s, i) => s.classList.toggle('on', i < e.allumees)); if (avant) $('#but').textContent = l.but(e.total - e.allumees); }
  const inv = $('#invite'); inv.classList.toggle('on', !!e.proche); if (e.proche) { const t = e.proche.allumee ? l.eteindre : l.allumer; if (inv.dataset.t !== t) { inv.dataset.t = t; inv.replaceChildren(el('kbd', cle('KeyE')), t); } }
  const c = $('#cap'); c.style.opacity = e.cap ? 1 : 0; if (e.cap) { c.firstElementChild.style.rotate = e.cap.angle + 'deg'; c.lastElementChild.textContent = `${e.cap.distance} ${l.metres}`; }
  if (e.fini && !fini) { fini = true; const f = $('#mot-fin'); f.textContent = l.fin; setTimeout(() => f.classList.add('on'), 2200); setTimeout(() => f.classList.remove('on'), 10500); }
}
function developper(p) {
  const a = $('#avis'); clearTimeout(avis); a.classList.add('on'); a.textContent = L()[p.etape === 'pose' ? 'pose' : 'prise'];
  if (p.etape !== 'prete') return; const u = URL.createObjectURL(p.image), lien = el('a'); lien.href = u; lien.download = 'photoreal-engine.png'; lien.click(); setTimeout(() => URL.revokeObjectURL(u), 60000); avis = setTimeout(() => a.classList.remove('on'), 2600);
}
import('./scene/appareil.js').then(({ inspectDevice }) => { machine = inspectDevice(); if (new URLSearchParams(location.search).has('essai')) Object.assign(machine, { ok: true, touch: false }); bouton(); clavier(); }, () => {});

/* ---- l'interrupteur des rebonds ---- */
$('#rebonds').addEventListener('click', (e) => { const b = e.currentTarget, on = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', on); $('#plan').classList.toggle('eteint', !on); });

/* ---- journal : tout vient de journal.json ---- */
let journal = null;
const TYPE = { nouveau: ['Nouveau', 'New'], mieux: ['Amélioré', 'Improved'], corrige: ['Corrigé', 'Fixed'], note: ['À savoir', 'Note'] };
function ecrireJournal() {
  if (!journal) return; const en = +(langue === 'en'), l = (o) => o[langue] ?? o.fr;
  $('#versions').replaceChildren(...journal.versions.map((v) => {
    const [y, m, d] = v.date.split('-').map(Number), quand = el('time', new Date(y, m - 1, d).toLocaleDateString(langue === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })); quand.dateTime = v.date;
    const gauche = el('div', '', [el('h3', typeof v.version === 'string' ? v.version : l(v.version)), quand]); if (v.etat) gauche.append(el('p', l(v.etat)));
    const droite = el('div'); if (v.titre) droite.append(el('h4', l(v.titre))); const liste = (L) => el('ul', '', L.map((t) => el('li', '', [el('b', TYPE[t.type][en]), el('span', l(t))])));
    // une longue version montre l'essentiel, le reste se déplie
    const vues = v.lignes.length > 12 ? 8 : v.lignes.length, reste = v.lignes.slice(vues); droite.append(liste(v.lignes.slice(0, vues)));
    if (reste.length) droite.append(el('details', '', [el('summary', en ? `See the ${reste.length} other lines` : `Voir les ${reste.length} autres lignes`), liste(reste)]));
    const a = el('article', '', [gauche, droite]); a.className = 'version'; return a; }));
  $('#manques').replaceChildren(...journal.manque.map((t) => el('li', l(t))));
}
fetch('journal.json', { cache: 'no-cache' }).then((r) => r.json()).then((j) => { journal = j; ecrireJournal(); }).catch(() => { $('#versions').textContent = langue === 'fr' ? 'Le journal ne s’est pas chargé. Rechargez la page.' : 'The changelog did not load. Reload the page.'; });

/* ---- langue ---- */
function parler(l) {
  langue = l; root.lang = l; chaque((e, k, a) => { const t = T(k); a ? e.setAttribute(a, t) : e.textContent = t; });
  const b = $('#langue'); b.textContent = l === 'fr' ? 'English' : 'Français'; b.lang = l === 'fr' ? 'en' : 'fr';
  montrer(heureDe(but)); ecrireJournal(); bouton();
}
$('#langue').addEventListener('click', () => { const l = langue === 'fr' ? 'en' : 'fr'; try { localStorage.setItem('langue', l); } catch {} parler(l); });
let voulue = null; try { voulue = localStorage.getItem('langue'); } catch {}
regler(OUVRE, true); parler(voulue ?? (/^fr/i.test(navigator.language || 'fr') ? 'fr' : 'en'));

$('#copier').addEventListener('click', async (e) => { const b = e.currentTarget.firstElementChild; try { await navigator.clipboard.writeText($('#phrase').textContent); b.textContent = langue === 'fr' ? 'Phrase copiée' : 'Sentence copied'; } catch { getSelection().selectAllChildren($('#phrase')); b.textContent = langue === 'fr' ? 'Phrase sélectionnée' : 'Sentence selected'; } setTimeout(() => { b.textContent = T('copier'); }, 2200); });
