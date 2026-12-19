{
const $ = s => document.querySelector(s);
const C = DATA.c, Y = DATA.y;
const BYNUM = {};
for (const iso in C) if (C[iso].num) BYNUM[C[iso].num] = iso;
const ONMAP = new Set(WORLD.f.map(f => BYNUM[f.id]).filter(Boolean));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const lc = n => /^[A-Z]{2}/.test(n) ? n : n[0].toLowerCase() + n.slice(1);
const fmt = v => v == null ? 'no data' : Math.abs(v) >= 1000 ? Math.round(v).toLocaleString('en-GB') : String(+(+v).toFixed(2));

// ---------- saved progress ----------
const KEY = 'geosl1';
let S = { unit: 'pop', xp: 0, day: '', streak: 0, best: {}, miss: [] };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
function played(gameKey, score, total) {
  const t = today();
  if (S.day !== t) { const y = new Date(); y.setDate(y.getDate() - 1); const ys = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate(); S.streak = S.day === ys ? S.streak + 1 : 1; S.day = t; }
  S.xp += score * 10;
  const k = S.unit + ':' + gameKey, pct = Math.round(100 * score / Math.max(1, total));
  if (!(S.best[k] >= pct)) S.best[k] = pct;
  save();
}
const unit = () => UNITS.find(u => u.id === S.unit);

// ---------- colours ----------
const SEQ = ['#fbe7c6', '#f6c28b', '#ee9a5c', '#dc6a43', '#b23f3d', '#7a2537'];
function ramp(n) { return n >= 6 ? SEQ : SEQ.slice(6 - n); }
function colorOf(layer, iso) {
  const c = C[iso]; if (!c) return null;
  if (layer === 'reg') return REGIONS[c.reg];
  if (layer === 'inc') return INCOMES[c.inc];
  const L = LAYERS[layer], v = c.v[layer]; if (v == null) return null;
  let k = 0; while (k < L.bins.length && v >= L.bins[k]) k++;
  if (layer === 'nir' && k === 0) return '#5b8fc7';
  const r = ramp(L.bins.length + 1 - (layer === 'nir' ? 1 : 0));
  return r[layer === 'nir' ? k - 1 : k];
}
function legend(layer) {
  if (layer === 'reg' || layer === 'inc') {
    const m = layer === 'reg' ? REGIONS : INCOMES;
    return `<div class="legend cat">${Object.entries(m).map(([n, c]) => `<div><i style="background:${c}"></i>${esc(n)}</div>`).join('')}<div><i style="background:var(--land)"></i>No data</div></div>`;
  }
  const L = LAYERS[layer], b = L.bins;
  const cells = [];
  for (let k = 0; k <= b.length; k++) {
    const lab = k === 0 ? '< ' + fmt(b[0]) : k === b.length ? fmt(b[k - 1]) + '+' : fmt(b[k - 1]) + '–' + fmt(b[k]);
    const iso = null;
    let col;
    if (layer === 'nir' && k === 0) col = '#5b8fc7'; else { const r = ramp(b.length + 1 - (layer === 'nir' ? 1 : 0)); col = r[layer === 'nir' ? k - 1 : k]; }
    cells.push(`<div><i style="background:${col}"></i>${lab}</div>`);
  }
  return `<div class="legend">${cells.join('')}</div><div class="src">${esc(L.u)}</div>`;
}

// ---------- world map ----------
function worldSVG(layer, o = {}) {
  const paths = WORLD.f.map(f => {
    const iso = BYNUM[f.id];
    const fill = (layer && iso && colorOf(layer, iso)) || 'var(--land)';
    const cls = 'c' + (o.hl && iso === o.hl ? ' hl' : '');
    return `<path class="${cls}" data-iso="${iso || ''}" d="${f.d}" style="fill:${o.plain ? 'var(--land)' : fill}"/>`;
  }).join('');
  let vb = `0 0 ${WORLD.w} ${WORLD.h}`, ring = '';
  if (o.hl) {
    const f = WORLD.f.find(f => BYNUM[f.id] === o.hl);
    if (f) { const w = 380, h = w * WORLD.h / WORLD.w; vb = `${f.c[0] - w / 2} ${f.c[1] - h / 2} ${w} ${h}`; ring = `<circle class="ring" cx="${f.c[0]}" cy="${f.c[1]}" r="26"/>`; }
  }
  return `<svg class="world" viewBox="${vb}" role="img" aria-label="World map"><path class="sph" d="${WORLD.sphere}"/><path class="grat" d="${WORLD.grat}"/>${paths}${ring}</svg>`;
}
// pan, pinch and tap on a world svg
function interact(wrap, onTap) {
  const svg = wrap.querySelector('svg');
  let vb = svg.getAttribute('viewBox').split(' ').map(Number);
  const full = svg.dataset.full ? svg.dataset.full.split(' ').map(Number) : [0, 0, WORLD.w, WORLD.h];
  const home = vb.slice();
  const set = () => svg.setAttribute('viewBox', vb.join(' '));
  const pts = new Map(); let moved = 0, start = null, pinch = null;
  const scale = () => vb[2] / svg.clientWidth;
  const zoom = (f, cx, cy) => {
    const nw = Math.min(full[2], Math.max(40, vb[2] * f)), nh = nw * vb[3] / vb[2];
    if (cx == null) { cx = vb[0] + vb[2] / 2; cy = vb[1] + vb[3] / 2; }
    vb = [cx - (cx - vb[0]) * nw / vb[2], cy - (cy - vb[1]) * nh / vb[3], nw, nh]; clamp(); set();
  };
  const clamp = () => { vb[0] = Math.max(-vb[2] / 2, Math.min(full[2] - vb[2] / 2, vb[0])); vb[1] = Math.max(-vb[3] / 2, Math.min(full[3] - vb[3] / 2, vb[1])); };
  svg.addEventListener('pointerdown', e => { svg.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; start = [e.clientX, e.clientY, e.target]; if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
  svg.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    const p = pts.get(e.pointerId), dx = e.clientX - p[0], dy = e.clientY - p[1];
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(pinch / d); pinch = d; moved = 99; return; }
    moved += Math.abs(dx) + Math.abs(dy);
    if (moved > 6 && (vb[2] < full[2] || vb[3] < full[3])) { const s = scale(); vb[0] -= dx * s; vb[1] -= dy * s; clamp(); set(); }
  });
  const up = e => {
    if (pts.size === 1 && moved <= 6 && start) { const iso = start[2].dataset && start[2].dataset.iso; if (iso && onTap) onTap(iso, start[2]); }
    pts.delete(e.pointerId); if (pts.size < 2) pinch = null;
  };
  svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', e => { pts.delete(e.pointerId); pinch = null; });
  svg.addEventListener('wheel', e => { e.preventDefault(); const r = svg.getBoundingClientRect(), s = scale(); zoom(e.deltaY > 0 ? 1.2 : 1 / 1.2, vb[0] + (e.clientX - r.left) * s, vb[1] + (e.clientY - r.top) * s); }, { passive: false });
  const z = document.createElement('div'); z.className = 'zoom';
  z.innerHTML = '<button aria-label="Zoom in">+</button><button aria-label="Zoom out">−</button><button aria-label="Reset" style="font-size:14px">⤢</button>';
  z.children[0].onclick = () => zoom(1 / 1.6); z.children[1].onclick = () => zoom(1.6); z.children[2].onclick = () => { vb = home.slice(); set(); };
  wrap.appendChild(z);
}

// ---------- views ----------
const view = $('#view');
function drawUnits() {
  $('#units').innerHTML = UNITS.map(u => `<button data-u="${u.id}" class="${u.id === S.unit ? 'on' : ''}">${u.name}</button>`).join('');
  $('#units').querySelectorAll('button').forEach(b => b.onclick = () => { S.unit = b.dataset.u; save(); route(); });
}
let mapLayer = null;
const ICON = {
  map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',
  tap: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
  pin: '<path d="M12 21s-6-6-6-11a6 6 0 0112 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
  updown: '<path d="M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  chain: '<rect x="4" y="3" width="16" height="5" rx="2"/><rect x="4" y="16" width="16" height="5" rx="2"/><path d="M12 8v8M9 13l3 3 3-3"/>',
  sort: '<path d="M4 6h7M4 12h7M4 18h7M15 4v16M15 4l-3 3M15 4l3 3"/>',
  label: '<path d="M4 4h9l7 7-9 9-7-7z"/><circle cx="9" cy="9" r="1.5"/>',
  bar: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  est: '<path d="M4 20h16M4 20V4M8 16l4-5 3 3 5-7"/>',
  rel: '<circle cx="7" cy="16" r="1.5"/><circle cx="11" cy="12" r="1.5"/><circle cx="15" cy="10" r="1.5"/><circle cx="18" cy="6" r="1.5"/><path d="M4 20h16M4 20V4"/>',
  flaw: '<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
  mix: '<path d="M4 7h4l8 10h4M4 17h4l8-10h4"/>',
  redo: '<path d="M4 12a8 8 0 108-8H7M7 1v6h6"/>'
};
const ic = k => `<span class="ic"><svg viewBox="0 0 24 24">${ICON[k]}</svg></span>`;
const best = k => { const v = S.best[S.unit + ':' + k]; return v == null ? '' : `<span class="best">best ${v}%</span>`; };
const row = (k, icon, title, sub) => `<button class="row" data-g="${k}">${ic(icon)}<span><b>${title}</b><span class="mute">${sub}</span></span>${best(k)}</button>`;

function home() {
  const u = unit(), L = LESSONS[u.id];
  view.innerHTML = `<h1>${esc(u.name)}</h1><p class="mute">Pick a syllabus point. Each one ends with a quiz.</p>
  ${L.map(sec => `<h2>${esc(sec.sec)}</h2><div class="list">${sec.items.map(it => {
    const b = S.best[u.id + ':L-' + it.id];
    return `<button class="row" data-l="${it.id}"><span><b>${esc(it.t)}</b><span class="mute">${esc(it.main)}</span></span>${b == null ? '' : `<span class="best">${b}%</span>`}</button>`;
  }).join('')}</div>`).join('')}`;
  view.querySelectorAll('[data-l]').forEach(b => b.onclick = () => lesson(b.dataset.l));
}
const tok = s => s.replace(/\{(\w+):(\w+)\}/g, (m, l, i) => { const v = C[i] && C[i].v[l]; return v == null ? '?' : fmt(v); });
function figure(spec) {
  const [k, a, b] = spec.split(':');
  if (k === 'map') { const L = LAYERS[a]; return `<figure><div class="mapwrap">${worldSVG(a)}</div>${legend(a)}<figcaption>${esc(L.name)}. ${esc(L.note)} <span class="mute">${esc(L.src)}, ${Y[a]}.</span></figcaption></figure>`; }
  if (k === 'dia') { const D = DIAGRAMS[a], { svg, slots } = drawDiagram(a); return `<figure>${svg}<ol class="key">${slots.map(s => `<li>${esc(D.labels[s[2]])}</li>`).join('')}</ol><figcaption>${esc(D.t)}</figcaption></figure>`; }
  if (k === 'chain') { const c = UNITS.find(u => u.id === a).chains[+b]; return `<figure><div class="chain">${c.s.map(x => `<div class="link">${esc(x)}</div>`).join('<div class="arrow"></div>')}</div><figcaption>${esc(c.t)}</figcaption></figure>`; }
  if (k === 'scatter') { const { svg, rho } = scatter(a, b); return `<figure>${svg}<figcaption>Each dot is a country. Spearman's rank: ${rho.toFixed(2)} (${rho < 0 ? 'negative' : 'positive'}).</figcaption></figure>`; }
  if (k === 'bars') { const [t, d] = spec.slice(5).split('|'), rows = d.split(',').map(x => x.split('=')), mx = Math.max(...rows.map(r => +r[1])); return `<figure><div class="hbars">${rows.map(r => `<div><span>${esc(r[0])}</span><i style="width:${100 * r[1] / mx}%"></i><b>${esc(r[1])}</b></div>`).join('')}</div><figcaption>${esc(t)}</figcaption></figure>`; }
  if (k === 'hu' || k === 'hl') {
    const id = k === 'hu' ? 'CHN' : a, f0 = CTY.f.find(f => f.id === id), w = k === 'hu' ? 420 : 300, h = w * 0.62;
    let extra = '';
    if (k === 'hu') { const [p, q] = CTY.hu, dx = q[0] - p[0], dy = q[1] - p[1]; extra = `<line x1="${p[0] - dx * .15}" y1="${p[1] - dy * .15}" x2="${q[0] + dx * .15}" y2="${q[1] + dy * .15}" class="huline"/><text x="${p[0] + 8}" y="${p[1]}" class="mlab">Heihe</text><text x="${q[0] - 6}" y="${q[1] + 14}" class="mlab" text-anchor="end">Tengchong</text><text x="${f0.c[0] - 150}" y="${f0.c[1] - 10}" class="mlab big">West: ~6% of people</text><text x="${q[0] + 30}" y="${f0.c[1] + 30}" class="mlab big">East: ~94%</text>`; }
    const paths = CTY.f.map(f => f.d ? `<path class="c${f.id === id ? ' sel' : ''}" d="${f.d}"/>` : '').join('');
    return `<figure><div class="mapwrap"><svg class="world cty" viewBox="${f0.c[0] - w / 2} ${f0.c[1] - h / 2} ${w} ${h}"><path class="sph" d="${CTY.sphere}"/>${paths}${extra}</svg></div><figcaption>${k === 'hu' ? 'The Hu Line, from Heihe to Tengchong.' : esc(CTY.meta[id].n) + ' highlighted.'}</figcaption></figure>`;
  }
  return '';
}
function lesson(id) {
  const u = unit(), it = LESSONS[u.id].flatMap(s => s.items).find(x => x.id === id);
  G.hidden = false; document.body.style.overflow = 'hidden';
  G.innerHTML = `<div class="gtop"><button class="x" aria-label="Close">×</button><span class="mute small" style="flex:1">${esc(u.name)}</span></div>
  <article class="gbody lesson"><p class="mute small">Topic: ${esc(it.t)}</p><h1>${esc(it.main)}</h1>
  ${it.p.map((p, k) => `<section><h3>${esc(tok(p[0]))}</h3><p>${esc(tok(p[1]))}</p><p class="ex">${esc(tok(p[2]))}</p></section>${k === 0 && it.d[0] ? figure(it.d[0]) : ''}${k === 2 && it.d[1] ? figure(it.d[1]) : ''}`).join('')}
  ${it.d.slice(2).map(figure).join('')}
  <div class="evalbox"><b>Evaluate:</b> ${esc(tok(it.eval))}</div>
  <button class="btn wide" id="lq">Quiz this point (${it.q.length} questions)</button></article>`;
  G.scrollTop = 0;
  G.querySelector('.x').onclick = closeGame;
  $('#lq').onclick = () => { const qs = it.q.map(q => ({ q: q[0], opts: q[1], a: 0, why: q[2] })); runQuiz('L-' + it.id, it.t, i => qs[i], qs.length); };
}

function mapView() {
  const u = unit();
  const layers = ['reg', 'inc', ...u.layers.filter(l => l !== 'inc')];
  if (!layers.includes(mapLayer)) mapLayer = u.home;
  const L = LAYERS[mapLayer];
  view.innerHTML = `<div class="chips">${layers.map(l => `<button data-l="${l}" class="${l === mapLayer ? 'on' : ''}">${esc(LAYERS[l].name)}</button>`).join('')}</div>
  <div class="mapwrap" id="mw">${worldSVG(mapLayer)}</div>${legend(mapLayer)}
  <p class="note">${esc(L.note)}</p><p class="src">Source: ${esc(L.src)}${Y[mapLayer] ? ', ' + Y[mapLayer] : ''}. Pinch or use + to zoom. Tap a country.</p>
  <div id="info"></div>`;
  view.querySelectorAll('.chips button').forEach(b => b.onclick = () => { mapLayer = b.dataset.l; mapView(); });
  view.querySelector('.chips .on').scrollIntoView({ inline: 'center', block: 'nearest' });
  interact($('#mw'), (iso, el) => {
    view.querySelectorAll('#mw .sel').forEach(p => p.classList.remove('sel'));
    view.querySelectorAll(`#mw [data-iso="${iso}"]`).forEach(p => p.classList.add('sel'));
    const c = C[iso];
    const rows = u.layers.filter(l => !LAYERS[l].cat).map(l => `<tr><td>${esc(LAYERS[l].name)}</td><td>${c.v[l] == null ? '<span class="mute">no data</span>' : fmt(c.v[l]) + ' <span class="mute small">' + esc(LAYERS[l].u.split(' ')[0]) + '</span>'}</td></tr>`).join('');
    $('#info').innerHTML = `<div class="info"><h3>${esc(c.n)}</h3><p class="mute small">${esc(c.reg)} · ${esc(c.inc)}</p><table>${rows}</table></div>`;
  });
}
function playView() {
  const u = unit();
  view.innerHTML = `<h1>Play: ${u.name}</h1>
  <h2>Maps</h2><div class="list">
  ${row('tap', 'tap', 'Tap the map', 'Find every country in a group')}
  ${row('name', 'pin', 'Where is this?', 'Name the highlighted country, its region and income group')}
  ${row('hl', 'updown', 'Higher or lower', 'Which country has the higher value?')}
  ${row('pattern', 'eye', 'Pattern spotter', 'What does this untitled map show?')}
  </div>
  <h2>Cause and effect</h2><div class="list">
  ${u.chains.map((c, i) => row('chain' + i, 'chain', esc(c.t), c.s.length + ' steps')).join('')}
  </div>
  <h2>Sort it</h2><div class="list">
  ${u.sorts.map((s, i) => row('sort' + i, 'sort', esc(s.t), s.items.length + ' cards')).join('')}
  </div>
  <h2>Label the diagram</h2><div class="list">
  ${u.diagrams.map(d => row('dia_' + d, 'label', esc(DIAGRAMS[d].t), DIAGRAMS[d].labels.length + ' labels')).join('')}
  </div>`;
  bindRows();
}
function drillsView() {
  view.innerHTML = `<h1>Paper 2 drills</h1>
  <p class="mute">Real data, exam command terms. Fast rounds of 8.</p>
  <div class="list">
  ${row('identify', 'bar', 'Identify [1]', 'One answer, copied exactly from the resource')}
  ${row('estimate', 'est', 'Estimate [1]', 'One figure, with its unit')}
  ${row('relation', 'rel', 'Explain the relationship [2]', 'Direction, then a reason with "because"')}
  ${row('flaw', 'flaw', 'Spot the reliability flaw [6]', 'The strongest Section B evaluate point')}
  </div>
  <h2>How each command term is marked</h2>
  <div class="list">${[['Identify [1]', 'One answer, copied exactly.'], ['Estimate [1]', 'One figure with its unit.'], ['Explain the relationship [2]', 'Direction (1), reason with "because" (1).'], ['Explain two… [3+3]', 'Point, development, place detail or stat, for each.'], ['Interpret [2]', 'What it shows with the number (1), its significance (1).'], ['Evaluate [6]', 'Judgement (1) + developed points (2 each). Both sides, or max 3. Reliability beats design.'], ['Discuss [10]', 'Balanced, exceptions, specific processes, stats in every paragraph, justified conclusion.']].map(r => `<div class="row" style="cursor:default"><span><b>${r[0]}</b><span class="mute">${r[1]}</span></span></div>`).join('')}</div>`;
  bindRows();
}
function bindRows() { view.querySelectorAll('[data-g]').forEach(b => b.onclick = () => startGame(b.dataset.g)); }

function route() {
  const t = (location.hash || '#home').slice(1);
  drawUnits();
  document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('on', a.dataset.t === t));
  $('#units').style.visibility = t === 'cty' ? 'hidden' : '';
  ({ home, map: mapView, play: playView, drills: drillsView, cty: ctyView }[t] || home)();
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);

// ---------- game shell ----------
const G = $('#game');
function shell(title, total) {
  G.hidden = false; document.body.style.overflow = 'hidden';
  G.innerHTML = `<div class="gtop"><button class="x" aria-label="Close">×</button><div class="bar"><i style="width:0"></i></div><span class="sc">0</span></div><div class="gbody"></div>`;
  G.querySelector('.x').onclick = closeGame;
  G.scrollTop = 0;
  return { body: G.querySelector('.gbody'), prog: (i) => G.querySelector('.bar i').style.width = (100 * i / total) + '%', score: s => G.querySelector('.sc').textContent = s };
}
function closeGame() { G.hidden = true; G.innerHTML = ''; document.body.style.overflow = ''; route(); }
function endScreen(sh, key, score, total, again) {
  played(key, score, total);
  sh.prog(1); G.querySelector('.bar i').style.width = '100%';
  const pct = Math.round(100 * score / total);
  sh.body.innerHTML = `<div class="end"><div class="big">${score}/${total}</div><p class="mute">${pct >= 90 ? 'Exam ready on this one.' : pct >= 60 ? 'Close. Play it again tomorrow to lock it in.' : 'Worth another go. Mistakes are saved for Redo.'}</p>
  <p>+${score * 10} points · ${S.streak} day streak</p><div style="display:flex;gap:10px;justify-content:center;margin-top:20px"><button class="btn" id="ag">Play again</button><button class="btn ghost" id="dn">Done</button></div></div>`;
  $('#ag').onclick = again; $('#dn').onclick = closeGame;
}

// ---------- question generators ----------
const big = (min = 3e6) => [...ONMAP].filter(i => (C[i].v.pop || 0) >= min);
const numLayers = u => u.layers.filter(l => !LAYERS[l].cat);
function qName() {
  const iso = pick(big(5e6)), c = C[iso];
  const same = shuffle(big(1e6).filter(i => i !== iso && C[i].reg === c.reg)).slice(0, 3);
  const others = same.length < 3 ? shuffle(big().filter(i => i !== iso)).slice(0, 3 - same.length) : [];
  return { hl: iso, q: 'Which country is circled?', opts: [c.n, ...[...same, ...others].map(i => C[i].n)], a: 0, why: `${c.n} is in ${c.reg} and is classed as ${c.inc.toLowerCase()}.` };
}
function qRegion() {
  const iso = pick(big()), c = C[iso];
  const regs = shuffle(Object.keys(REGIONS).filter(r => r !== c.reg)).slice(0, 3);
  return { hl: iso, q: `Which World Bank region is ${c.n} in?`, opts: [c.reg, ...regs], a: 0, why: `${c.n}: ${c.reg}.` };
}
function qIncome() {
  const iso = pick(big()), c = C[iso];
  return { hl: iso, q: `Which income group is ${c.n} in?`, opts: Object.keys(INCOMES), a: Object.keys(INCOMES).indexOf(c.inc), keep: 1, why: `${c.n} is ${c.inc.toLowerCase()}${c.v.gdp ? ` (GDP per person about US$${fmt(c.v.gdp)})` : ''}.` };
}
function qHL(u) {
  for (let t = 0; t < 50; t++) {
    const l = pick(numLayers(u)), L = LAYERS[l];
    const [a, b] = shuffle(big().filter(i => C[i].v[l] != null)).slice(0, 2);
    const va = C[a].v[l], vb = C[b].v[l];
    if (!a || !b || va === vb || Math.abs(va - vb) / Math.max(Math.abs(va), Math.abs(vb)) < 0.15) continue;
    return { q: `Which has the higher ${lc(L.name)}?`, opts: [va > vb ? C[a].n : C[b].n, va > vb ? C[b].n : C[a].n], a: 0, why: `${C[a].n}: ${fmt(va)} ${L.u}. ${C[b].n}: ${fmt(vb)}. (${L.src}, ${Y[l]})` };
  }
}
function qPattern(u) {
  const l = pick(numLayers(u)), others = shuffle(Object.keys(LAYERS).filter(k => k !== l && !LAYERS[k].cat)).slice(0, 3);
  return { map: l, q: 'This map has no title. What does it show? (Darker = higher)', opts: [LAYERS[l].name, ...others.map(k => LAYERS[k].name)], a: 0, why: LAYERS[l].note };
}
function niceUnit(L) { return L.u; }
function barChart(l, isos, hiIdx) {
  const L = LAYERS[l], vals = isos.map(i => C[i].v[l]), mx = Math.max(...vals) * 1.1;
  const step = niceStep(mx / 5), top = Math.ceil(mx / step) * step;
  const W = 360, H = 230, x0 = 46, y0 = 24, h = 150, bw = (W - x0 - 10) / isos.length;
  let g = '';
  for (let v = 0; v <= top + 1e-9; v += step) { const y = y0 + h - h * v / top; g += `<line class="g" x1="${x0}" x2="${W - 6}" y1="${y}" y2="${y}"/><text x="${x0 - 6}" y="${y + 4}" text-anchor="end">${fmt(v)}</text>`; }
  isos.forEach((iso, k) => { const v = vals[k], bh = h * v / top, x = x0 + k * bw + bw * 0.18; g += `<rect class="b" x="${x}" y="${y0 + h - bh}" width="${bw * 0.64}" height="${bh}"/><text x="${x + bw * 0.32}" y="${y0 + h + 14}" text-anchor="middle" class="t" style="font-size:10.5px">${esc(short(C[iso].n))}</text>`; });
  g += `<text x="${x0}" y="14" class="t">${esc(L.name)} (${esc(L.u)})</text><text x="${W - 6}" y="${H - 6}" text-anchor="end">Source: ${esc(L.src)}, ${Y[l]}</text>`;
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg>`;
}
const short = n => n.length > 9 ? n.split(/[ ,]/)[0].slice(0, 9) : n;
function niceStep(x) { const p = 10 ** Math.floor(Math.log10(x)), m = x / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; }
function sixFor(l) { for (let t = 0; t < 30; t++) { const s = shuffle(big(5e6).filter(i => C[i].v[l] != null && C[i].v[l] > 0 && C[i].n.length <= 9)).slice(0, 6); const v = s.map(i => C[i].v[l]); if (new Set(v).size === 6 && Math.max(...v) / Math.min(...v) < 40) return s; } }
function qIdentify(u) {
  const l = pick(numLayers(u)), s = sixFor(l); if (!s) return qIdentify(u);
  const lowQ = Math.random() < 0.4, sorted = s.slice().sort((a, b) => C[b].v[l] - C[a].v[l]), ans = lowQ ? sorted[5] : sorted[0];
  return { chart: barChart(l, s), q: `Identify the country with the ${lowQ ? 'lowest' : 'highest'} ${lc(LAYERS[l].name)}.`, opts: [C[ans].n, ...shuffle(s.filter(i => i !== ans)).slice(0, 3).map(i => C[i].n)], a: 0, why: `${C[ans].n} (${fmt(C[ans].v[l])} ${LAYERS[l].u}). Copy the name exactly as it appears on the resource.` };
}
function qEstimate(u) {
  const l = pick(numLayers(u)), s = sixFor(l); if (!s) return qEstimate(u);
  const iso = pick(s), v = C[iso].v[l], L = LAYERS[l];
  const r = x => { const st = niceStep(Math.abs(v) / 8 || 0.1); return fmt(Math.round(x / st) * st); };
  const right = `About ${r(v)} ${L.u}`;
  return { chart: barChart(l, s), q: `Using the graph, estimate the value for ${C[iso].n}.`, opts: [right, `About ${r(v)}`, `About ${r(v * 0.55)} ${L.u}`, `About ${r(v * 1.6)} ${L.u}`], a: 0, why: `The value is ${fmt(v)} ${L.u}. An estimate needs one figure with its unit. "About ${r(v)}" with no unit would lose the mark.` };
}
function scatter(xl, yl) {
  const pts = big(1e6).filter(i => C[i].v[xl] > 0 && C[i].v[yl] != null);
  const logx = ['gdp', 'energy', 'dens', 'co2'].includes(xl);
  const xs = pts.map(i => logx ? Math.log10(C[i].v[xl]) : C[i].v[xl]), ys = pts.map(i => C[i].v[yl]);
  const [x1, x2] = [Math.min(...xs), Math.max(...xs)], [y1, y2] = [Math.min(0, ...ys), Math.max(...ys)];
  const W = 360, H = 240, L = 44, T = 22, w = W - L - 10, h = H - T - 44;
  let g = `<line class="g" x1="${L}" y1="${T + h}" x2="${L + w}" y2="${T + h}"/><line class="g" x1="${L}" y1="${T}" x2="${L}" y2="${T + h}"/>`;
  g += `<text x="${L - 6}" y="${T + h + 4}" text-anchor="end">${fmt(y1)}</text><text x="${L - 6}" y="${T + 8}" text-anchor="end">${fmt(y2)}</text>`;
  g += pts.map((p, k) => `<circle class="dot" r="3" cx="${L + w * (xs[k] - x1) / (x2 - x1)}" cy="${T + h - h * (ys[k] - y1) / (y2 - y1)}"/>`).join('');
  g += `<text x="${L + w / 2}" y="${H - 18}" text-anchor="middle" class="t">${esc(LAYERS[xl].name)}${logx ? ' (log scale)' : ''}</text><text x="12" y="${T - 8}" class="t">${esc(LAYERS[yl].name)}</text><text x="${W - 6}" y="${H - 4}" text-anchor="end">${pts.length} countries. ${esc(LAYERS[xl].src)}</text>`;
  const rank = a => { const o = a.map((v, i) => [v, i]).sort((p, q) => p[0] - q[0]), r = []; o.forEach((p, k) => r[p[1]] = k); return r; };
  const rx = rank(xs), ry = rank(ys), n = xs.length, mx = (n - 1) / 2;
  let sxy = 0, sxx = 0, syy = 0; for (let k = 0; k < n; k++) { sxy += (rx[k] - mx) * (ry[k] - mx); sxx += (rx[k] - mx) ** 2; syy += (ry[k] - mx) ** 2; }
  return { svg: `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg>`, rho: sxy / Math.sqrt(sxx * syy) };
}
function qRelation(u) {
  const [xl, yl, phrase, reasons] = pick([...u.pairs, ...(u.pairs2 || [])]);
  const { svg, rho } = scatter(xl, yl);
  const yn = lc(LAYERS[yl].name);
  const dirs = [`Negative: as ${phrase}, ${yn} falls`, `Positive: as ${phrase}, ${yn} rises`, 'No clear relationship'];
  const a = Math.abs(rho) < 0.3 ? 2 : rho < 0 ? 0 : 1;
  const one = { chart: svg, q: 'Describe the direction of the relationship (1 mark).', opts: dirs, keep: 1, a, why: `Spearman's rank correlation is ${rho.toFixed(2)} across these countries. Name exceptions too: a few points always break the trend.` };
  const two = { chart: svg, q: 'Which reason earns the "because" mark (1 mark)?', opts: reasons, a: 0, why: 'A reason must explain the process that links the two variables, not describe the data.' };
  return [one, two];
}
function qFlaw(u, i) {
  const f = FLAWS[i ?? pick(u.flaws)];
  return { q: f.s + ' Which is the strongest evaluation point?', opts: f.o, a: 0, why: f.why };
}

// ---------- MCQ engine ----------
function runQuiz(key, title, make, n = 10) {
  const sh = shell(title, n);
  let i = 0, score = 0, queue = [];
  const next = () => {
    if (i >= n) return endScreen(sh, key, score, n, () => runQuiz(key, title, make, n));
    if (!queue.length) { const q = make(i); queue = Array.isArray(q) ? q : [q]; }
    const q = queue.shift(); sh.prog(i);
    const order = q.keep ? q.opts.map((_, k) => k) : shuffle(q.opts.map((_, k) => k));
    let vis = '';
    if (q.hl) vis = `<div class="mapwrap">${worldSVG(null, { hl: q.hl, plain: 1 })}</div>`;
    if (q.map) vis = `<div class="mapwrap">${worldSVG(q.map)}</div>`;
    if (q.chart) vis = q.chart;
    sh.body.innerHTML = `<div class="q">${esc(q.q)}</div>${vis}<div class="opts">${order.map(k => `<button class="opt" data-k="${k}">${esc(q.opts[k])}</button>`).join('')}</div><div id="fb"></div>`;
    sh.body.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (sh.body.querySelector('.opt.good')) return;
      const k = +b.dataset.k, ok = k === q.a;
      sh.body.querySelectorAll('.opt').forEach(o => { if (+o.dataset.k === q.a) o.classList.add('good'); });
      if (!ok) { b.classList.add('bad'); S.miss = [{ u: S.unit, q: q.q, opts: q.opts, a: q.a, why: q.why, hl: q.hl, map: q.map, chart: q.chart, keep: q.keep }, ...S.miss.filter(m => m.q !== q.q)].slice(0, 40); save(); }
      else { score++; sh.score(score); if (key === 'redo') { S.miss = S.miss.filter(m => m.q !== q.q); save(); } }
      $('#fb').innerHTML = `<div class="why"><b class="${ok ? '' : 'no'}">${ok ? 'Correct.' : 'Not quite.'}</b> ${esc(q.why)}</div><button class="btn wide next">${i + 1 < n ? 'Next' : 'See score'}</button>`;
      $('#fb .next').onclick = () => { i++; next(); };
      $('#fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };
  next();
}

// ---------- tap the map ----------
function tapTasks(u) {
  const t = [];
  for (const r of Object.keys(REGIONS)) t.push({ q: `Tap 5 countries in ${r}`, f: i => C[i].reg === r, why: i => C[i].reg });
  for (const n of Object.keys(INCOMES)) t.push({ q: `Tap 5 ${n.toLowerCase()} countries`, f: i => C[i].inc === n, why: i => C[i].inc });
  for (const l of numLayers(u)) {
    const L = LAYERS[l], b = L.bins, hi = b[b.length - 1], lo = b[0];
    t.push({ q: `Tap 5 countries where ${lc(L.name)} is ${fmt(hi)} or more`, f: i => C[i].v[l] >= hi, why: i => `${fmt(C[i].v[l])} ${L.u}`, l });
    t.push({ q: `Tap 5 countries where ${lc(L.name)} is below ${fmt(lo)}`, f: i => C[i].v[l] != null && C[i].v[l] < lo, why: i => `${fmt(C[i].v[l])} ${L.u}`, l });
  }
  return shuffle(t.filter(x => [...ONMAP].filter(x.f).length >= 7));
}
function tapGame() {
  const tasks = tapTasks(unit()).slice(0, 5), N = 5;
  const sh = shell('Tap the map', tasks.length);
  let ti = 0, right = 0, wrong = 0;
  const round = () => {
    if (ti >= tasks.length) { const sc = Math.round(10 * right / Math.max(1, right + wrong)); return endScreen(sh, 'tap', sc, 10, tapGame); }
    const t = tasks[ti]; let got = 0; sh.prog(ti);
    sh.body.innerHTML = `<div class="task">${esc(t.q)}</div><div class="toast" id="tt">${got}/${N} found. Zoom in for small countries.</div><div class="mapwrap" id="tw">${worldSVG(null, { plain: 1 })}</div><button class="btn ghost wide" id="skip" style="margin-top:12px">Show me and move on</button>`;
    const done = new Set();
    zoomTo($('#tw svg'), [...ONMAP].filter(t.f));
    interact($('#tw'), (iso) => {
      if (done.has(iso) || got >= N) return;
      const els = sh.body.querySelectorAll(`#tw [data-iso="${iso}"]`), ok = t.f(iso);
      if (ok) { done.add(iso); got++; right++; els.forEach(e => e.classList.add('good')); $('#tt').className = 'toast good'; $('#tt').textContent = `${C[iso].n}: ${t.why(iso)}. ${got}/${N}`; }
      else { wrong++; els.forEach(e => e.classList.add('bad')); setTimeout(() => els.forEach(e => e.classList.remove('bad')), 900); $('#tt').className = 'toast bad'; $('#tt').textContent = `${C[iso].n}: ${t.why(iso)}`; }
      sh.score(right);
      if (got >= N) setTimeout(() => { ti++; round(); }, 900);
    });
    $('#skip').onclick = () => { sh.body.querySelectorAll('#tw path.c').forEach(p => { if (p.dataset.iso && t.f(p.dataset.iso)) p.classList.add('good'); }); wrong += N - got; $('#skip').textContent = 'Next'; $('#skip').onclick = () => { ti++; round(); }; };
  };
  round();
}

function zoomTo(svg, isos) {
  const cs = WORLD.f.filter(f => isos.includes(BYNUM[f.id])).map(f => f.c);
  if (!cs.length) return;
  let [x1, x2, y1, y2] = [Math.min(...cs.map(c => c[0])), Math.max(...cs.map(c => c[0])), Math.min(...cs.map(c => c[1])), Math.max(...cs.map(c => c[1]))];
  let w = Math.max(x2 - x1 + 120, 240), h = Math.max(y2 - y1 + 80, w * WORLD.h / WORLD.w);
  w = Math.min(WORLD.w, Math.max(w, h * WORLD.w / WORLD.h)); h = w * WORLD.h / WORLD.w;
  svg.setAttribute('viewBox', `${(x1 + x2) / 2 - w / 2} ${(y1 + y2) / 2 - h / 2} ${w} ${h}`);
}

// ---------- chains ----------
function chainGame(ci) {
  const c = unit().chains[ci];
  const sh = shell(c.t, c.s.length);
  let k = 0, errs = 0;
  const cards = shuffle(c.s.map((s, i) => i));
  const draw = () => {
    sh.prog(k);
    const placed = c.s.slice(0, k).map(s => `<div class="link">${esc(s)}</div>`).join('<div class="arrow"></div>');
    sh.body.innerHTML = `<div class="q">${esc(c.t)}</div><p class="mute small">Tap the cards in cause-and-effect order, starting with the first cause.</p>
    <div class="chain">${placed}${k < c.s.length ? (k ? '<div class="arrow"></div>' : '') + '<div class="link empty">Next step?</div>' : ''}</div>
    <div class="pool">${cards.filter(i => i >= k).map(i => `<button class="card" data-i="${i}">${esc(c.s[i])}</button>`).join('')}</div>`;
    sh.body.querySelectorAll('.card').forEach(b => b.onclick = () => {
      if (+b.dataset.i === k) { k++; if (k === c.s.length) { draw(); const sc = Math.max(0, c.s.length - errs); setTimeout(() => endScreen(sh, 'chain' + ci, sc, c.s.length, () => chainGame(ci)), 1400); return; } draw(); }
      else { errs++; sh.score('✕' + errs); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }
    });
  };
  draw();
}

// ---------- sort ----------
function sortGame(si) {
  const s = unit().sorts[si], items = shuffle(s.items);
  const sh = shell(s.t, items.length);
  let i = 0, score = 0;
  const show = () => {
    if (i >= items.length) return endScreen(sh, 'sort' + si, score, items.length, () => sortGame(si));
    sh.prog(i);
    sh.body.innerHTML = `<div class="q">${esc(s.t)}</div><div class="sortcard" id="sc">${esc(items[i][0])}</div><div class="toast" id="st"></div><div class="bins"><button data-b="0">← ${esc(s.a)}</button><button data-b="1">${esc(s.b)} →</button></div>`;
    const answer = b => {
      if (sh.body.dataset.lock) return; sh.body.dataset.lock = 1;
      const ok = b === items[i][1]; if (ok) { score++; sh.score(score); }
      const card = $('#sc'); card.style.transform = `translateX(${b ? 60 : -60}px)`; card.style.borderColor = ok ? 'var(--ok)' : 'var(--bad)';
      $('#st').className = 'toast ' + (ok ? 'good' : 'bad'); $('#st').textContent = ok ? 'Correct' : `It's ${items[i][1] ? s.b : s.a}`;
      setTimeout(() => { delete sh.body.dataset.lock; i++; show(); }, ok ? 600 : 1400);
    };
    sh.body.querySelectorAll('.bins button').forEach(b => b.onclick = () => answer(+b.dataset.b));
    let x0 = null; const sc = $('#sc');
    sc.addEventListener('pointerdown', e => x0 = e.clientX);
    sc.addEventListener('pointermove', e => { if (x0 != null) sc.style.transform = `translateX(${e.clientX - x0}px)`; });
    sc.addEventListener('pointerup', e => { const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 70) answer(dx > 0 ? 1 : 0); else sc.style.transform = ''; });
  };
  show();
}

// ---------- label the diagram ----------
function labelGame(id) {
  const D = DIAGRAMS[id], { svg, slots } = drawDiagram(id), n = slots.length;
  const sh = shell(D.t, n);
  const put = new Array(n).fill(null); let sel = null, act = null, checked = false;
  const chips = shuffle(D.labels.map((l, i) => i));
  const draw = () => {
    sh.body.innerHTML = `<div class="q">${esc(D.t)}</div><p class="mute small">Tap a label, then tap the number it belongs to.</p>${svg}
    <div class="slots">${slots.map((s, k) => `<button data-k="${k}" class="${checked ? (put[k] === s[2] ? 'ok' : 'no') : act === k ? 'act' : ''}"><i>${k + 1}</i><span>${put[k] == null ? '<span class="mute">empty</span>' : esc(D.labels[put[k]])}${checked && put[k] !== s[2] ? ` <span class="mute small">→ ${esc(D.labels[s[2]])}</span>` : ''}</span></button>`).join('')}</div>
    ${checked ? '' : `<div class="labels">${chips.map(i => `<button data-i="${i}" class="${sel === i ? 'on' : ''}" ${put.includes(i) ? 'disabled' : ''}>${esc(D.labels[i])}</button>`).join('')}</div>`}
    <div style="margin-top:14px">${checked ? '' : `<button class="btn wide" id="chk" ${put.includes(null) ? 'disabled style="opacity:.4"' : ''}>Check</button>`}</div>`;
    sh.body.querySelectorAll('.slot').forEach(g => { const k = +g.dataset.k; if (checked) g.classList.add(put[k] === slots[k][2] ? 'ok' : 'no'); g.onclick = () => place(k); });
    sh.body.querySelectorAll('.slots button').forEach(b => b.onclick = () => place(+b.dataset.k));
    sh.body.querySelectorAll('.labels button').forEach(b => b.onclick = () => { sel = +b.dataset.i; if (act != null) { put[act] = sel; sel = act = null; } draw(); });
    const chk = $('#chk'); if (chk) chk.onclick = () => { checked = true; const sc = slots.filter((s, k) => put[k] === s[2]).length; sh.score(sc); draw(); sh.body.insertAdjacentHTML('beforeend', '<button class="btn wide" id="fin" style="margin-top:12px">Finish</button>'); $('#fin').onclick = () => endScreen(sh, 'dia_' + id, sc, n, () => labelGame(id)); };
    sh.prog(put.filter(p => p != null).length);
  };
  const place = k => { if (checked) return; if (sel != null) { put[k] = sel; sel = null; act = null; } else { if (put[k] != null) put[k] = null; act = act === k ? null : k; } draw(); };
  draw();
}

// ---------- start ----------
function startGame(g) {
  const u = unit();
  if (g === 'tap') return tapGame();
  if (g === 'chains') return chainGame(Math.random() * u.chains.length | 0);
  if (g.startsWith('chain')) return chainGame(+g.slice(5));
  if (g.startsWith('sort')) return sortGame(+g.slice(4));
  if (g.startsWith('dia_')) return labelGame(g.slice(4));
  if (g === 'name') return runQuiz('name', 'Where is this?', i => [qName, qRegion, qIncome][i % 3]());
  if (g === 'hl') return runQuiz('hl', 'Higher or lower', () => qHL(u));
  if (g === 'pattern') return runQuiz('pattern', 'Pattern spotter', () => qPattern(u), 6);
  if (g === 'identify') return runQuiz('identify', 'Identify', () => qIdentify(u), 8);
  if (g === 'estimate') return runQuiz('estimate', 'Estimate', () => qEstimate(u), 8);
  if (g === 'relation') return runQuiz('relation', 'Explain the relationship', () => qRelation(u), 6);
  if (g === 'flaw') { const order = shuffle(FLAWS.map((_, i) => i)); return runQuiz('flaw', 'Spot the flaw', i => qFlaw(u, order[i]), 6); }
  if (g === 'mix') { const gens = [qName, qRegion, qIncome, () => qHL(u), () => qPattern(u), () => qIdentify(u), () => qEstimate(u), () => qFlaw(u)]; return runQuiz('mix', 'Quick 10', () => pick(gens)(u)); }
  if (g === 'redo') { const list = shuffle(S.miss.filter(m => m.u === S.unit)).slice(0, 10); return runQuiz('redo', 'Redo mistakes', i => list[i], list.length); }
}

// ---------- countries memory tab ----------
const AREAS = ['World', 'Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania', 'US states'];
const MODES = [['find', 'Find on map'], ['name', 'Pick the name'], ['flag', 'Pick the flag'], ['type', 'Type the name']];
const CM = CTY.meta;
const STATES = Object.fromEntries(CTY.us.f.map(s => [s.id, { n: s.n, k: 'US states', a: [] }]));
const ALIAS = { USA: ['America', 'US', 'USA', 'United States of America'], GBR: ['UK', 'Britain', 'Great Britain'], COD: ['DRC', 'DR Congo', 'Congo Kinshasa', 'Democratic Republic of Congo'], COG: ['Congo', 'Republic of Congo', 'Congo Brazzaville'], CIV: ['Ivory Coast'], CZE: ['Czech Republic'], MMR: ['Burma'], TLS: ['East Timor'], SWZ: ['Swaziland'], MKD: ['Macedonia'], CPV: ['Cape Verde'], VAT: ['Vatican City', 'Vatican'], KOR: ['South Korea', 'Korea'], PRK: ['North Korea'], TUR: ['Turkey'], PSE: ['Palestine'], LAO: ['Laos'], RUS: ['Russia'], SYR: ['Syria'], IRN: ['Iran'], TZA: ['Tanzania'], VNM: ['Vietnam'], BRN: ['Brunei'], ARE: ['UAE', 'Emirates'], CAF: ['CAR'], BIH: ['Bosnia'], TTO: ['Trinidad'], ATG: ['Antigua'], KNA: ['St Kitts'], VCT: ['St Vincent'], STP: ['Sao Tome'], GNB: ['Guinea Bissau'], NLD: ['Holland'], UNK: ['Kosovo'], TWN: ['Taiwan'], FSM: ['Micronesia'] };
const cinfo = id => CM[id] || STATES[id];
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'and').replace(/\bsaint\b/g, 'st').replace(/^the /, '').replace(/[^a-z]/g, '');
function lev(a, b) {
  const m = a.length, n = b.length; if (Math.abs(m - n) > 3) return 9;
  let p = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const q = [i]; for (let j = 1; j <= n; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; }
  return p[n];
}
const NAMES = {};
function namesFor(id) {
  if (NAMES[id]) return NAMES[id];
  const c = cinfo(id), all = [c.n, ...(c.a || []), ...(ALIAS[id] || [])];
  return NAMES[id] = [...new Set(all.map(norm).filter(Boolean))];
}
// Returns 'exact', 'close' or false. Close only when no other place in the pool is as close.
function check(typed, id, pool) {
  const t = norm(typed); if (!t) return false;
  if (namesFor(id).includes(t)) return 'exact';
  for (const o of pool) if (o !== id && namesFor(o).includes(t)) return false;
  const dist = o => Math.min(...namesFor(o).filter(n => n.length > 3).map(n => lev(t, n)), 9);
  const d = dist(id), allow = t.length <= 5 ? 1 : t.length <= 10 ? 2 : 3;
  if (d > allow) return false;
  for (const o of pool) if (o !== id && dist(o) < d) return false;
  return 'close';
}
function poolFor(area) {
  if (area === 'US states') return Object.keys(STATES);
  return Object.keys(CM).filter(id => area === 'World' || CM[id].k === area);
}
function geoFor(area) { if (area === 'Oceania') return { w: CTY.oc.w, h: CTY.oc.h, f: CTY.oc.f, sphere: '' }; return area === 'US states' ? { w: CTY.us.w, h: CTY.us.h, f: CTY.us.f, sphere: '' } : { w: CTY.w, h: CTY.h, f: CTY.f, sphere: CTY.sphere }; }
function areaBox(area, ids) {
  const G = geoFor(area);
  if (['World', 'US states', 'Oceania'].includes(area)) return [0, 0, G.w, G.h];
  const cs = G.f.filter(f => ids.includes(f.id) && !(area === 'Europe' && f.id === 'RUS')).map(f => f.c);
  const xs = cs.map(c => c[0]), ys = cs.map(c => c[1]);
  let [x1, x2, y1, y2] = [Math.min(...xs) - 60, Math.max(...xs) + 60, Math.min(...ys) - 60, Math.max(...ys) + 60];
  let w = x2 - x1, h = y2 - y1;
  if (w / h > 2) { const nh = w / 2; y1 -= (nh - h) / 2; h = nh; } else if (w / h < 1) { const nw = h; x1 -= (nw - w) / 2; w = nw; }
  return [x1, y1, w, h].map(Math.round);
}
function ctySVG(area, o = {}) {
  const G = geoFor(area), box = areaBox(area, poolFor(area)), inPool = new Set(poolFor(area));
  const r = box[2] / 110;
  const paths = G.f.map(f => {
    const cls = 'c' + (inPool.has(f.id) ? '' : ' out') + (o.hl === f.id ? ' sel' : '');
    return (f.d ? `<path class="${cls}" data-iso="${inPool.has(f.id) ? f.id : ''}" d="${f.d}"/>` : '') + (f.s && inPool.has(f.id) ? `<circle class="${cls} dot" data-iso="${f.id}" cx="${f.c[0]}" cy="${f.c[1]}" r="${r}"/>` : '');
  }).join('');
  let ring = '';
  if (o.hl) { const f = G.f.find(f => f.id === o.hl); if (f) ring = `<circle class="ring" cx="${f.c[0]}" cy="${f.c[1]}" r="${r * 4}"/>`; }
  return `<svg class="world cty" viewBox="${box.join(' ')}" data-full="0 0 ${G.w} ${G.h}">${G.sphere ? `<path class="sph" d="${G.sphere}"/>` : ''}${paths}${ring}</svg>`;
}
function ctyView() {
  const P = S.cset || (S.cset = { area: 'World', mode: 'find', n: 10, weak: false });
  if (P.area === 'US states' && P.mode === 'flag') P.mode = 'find';
  const st = S.cty || (S.cty = {});
  const pool = poolFor(P.area), known = pool.filter(id => st[id] && st[id].last).length;
  const chips = (list, key) => list.map(([v, l]) => `<button data-${key}="${v}" class="${P[key] === v ? 'on' : ''}" ${key === 'mode' && v === 'flag' && P.area === 'US states' ? 'disabled style="opacity:.35"' : ''}>${l}</button>`).join('');
  view.innerHTML = `<h1>Learn the map</h1>
  <p class="mute">${known} of ${pool.length} ${P.area === 'US states' ? 'states' : 'countries'} right on your last try.</p>
  <div class="bar" style="height:8px;background:var(--panel);border-radius:4px;overflow:hidden;margin-bottom:14px"><i style="display:block;height:100%;width:${100 * known / pool.length}%;background:var(--ok)"></i></div>
  <div class="mapwrap">${ctySVG(P.area)}</div>
  <h2>Where</h2><div class="chips wrap">${chips(AREAS.map(a => [a, a]), 'area')}</div>
  <h2>How</h2><div class="chips wrap">${chips(MODES, 'mode')}</div>
  <h2>How many</h2><div class="chips wrap">${chips([[10, '10'], [25, '25'], [0, 'All ' + pool.length]], 'n')}<button data-weak="1" class="${P.weak ? 'on' : ''}">Only ones I miss</button></div>
  <button class="btn wide" id="cgo" style="margin-top:18px">Start</button>`;
  view.querySelectorAll('[data-area]').forEach(b => b.onclick = () => { P.area = b.dataset.area; save(); ctyView(); });
  view.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { P.mode = b.dataset.mode; save(); ctyView(); });
  view.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { P.n = +b.dataset.n; save(); ctyView(); });
  view.querySelector('[data-weak]').onclick = () => { P.weak = !P.weak; save(); ctyView(); };
  const hm = view.querySelector('.mapwrap'); hm.insertAdjacentHTML('afterend', '<div class="toast" id="hn">Tap a country to see its name.</div>');
  interact(hm, iso => { hm.querySelectorAll('.sel').forEach(e => e.classList.remove('sel')); hm.querySelectorAll(`[data-iso="${iso}"]`).forEach(e => e.classList.add('sel')); const r = st[iso]; $('#hn').textContent = cinfo(iso).n + (cinfo(iso).f ? ' ' + cinfo(iso).f : '') + (r ? ` · right ${r.r}, wrong ${r.w}` : ''); });
  $('#cgo').onclick = () => ctyGame();
}
function ctyGame() {
  const P = S.cset, st = S.cty, pool = poolFor(P.area);
  let list = pool;
  if (P.weak) { const w = pool.filter(id => !st[id] || !st[id].last); if (w.length) list = w; }
  list = shuffle(list); if (P.n) list = list.slice(0, P.n);
  const N = list.length, sh = shell('Countries', N);
  let i = 0, score = 0;
  const mark = (id, ok) => { const r = st[id] || (st[id] = { r: 0, w: 0, last: false }); ok ? r.r++ : r.w++; r.last = ok; save(); };
  const label = id => cinfo(id).n;
  const four = id => { const same = shuffle(pool.filter(o => o !== id)).slice(0, 3); return shuffle([id, ...same]); };
  const next = () => {
    if (i >= N) return endScreen(sh, 'cty-' + P.area + '-' + P.mode, score, N, ctyGame);
    sh.prog(i); const id = list[i]; let tries = 0;
    const done = ok => { if (ok) { score++; sh.score(score); } mark(id, ok); };
    const nextBtn = () => `<button class="btn wide next" id="cn">${i + 1 < N ? 'Next' : 'See score'}</button>`;
    const bindNext = () => { $('#cn').onclick = () => { i++; next(); }; $('#cn').scrollIntoView({ block: 'nearest' }); };
    if (P.mode === 'find') {
      sh.body.innerHTML = `<div class="task">Tap ${esc(label(id))}</div><div class="toast" id="ct">Zoom in for small ones. 3 tries.</div><div class="mapwrap" id="cw">${ctySVG(P.area)}</div><div id="cf"></div>`;
      interact($('#cw'), (iso) => {
        if ($('#cn')) return;
        const els = sh.body.querySelectorAll(`#cw [data-iso="${iso}"]`);
        if (iso === id) { els.forEach(e => e.classList.add('good')); done(tries === 0); $('#ct').className = 'toast good'; $('#ct').textContent = tries ? 'Found it' : 'First try'; $('#cf').innerHTML = nextBtn(); bindNext(); return; }
        tries++; els.forEach(e => e.classList.add('bad')); setTimeout(() => els.forEach(e => e.classList.remove('bad')), 900);
        $('#ct').className = 'toast bad'; $('#ct').textContent = `That's ${label(iso)}`;
        if (tries >= 3) { sh.body.querySelectorAll(`#cw [data-iso="${id}"]`).forEach(e => e.classList.add('good')); done(false); $('#ct').textContent += `. ${label(id)} is shown in green.`; $('#cf').innerHTML = nextBtn(); bindNext(); }
      });
      return;
    }
    const map = `<div class="mapwrap" id="cw">${ctySVG(P.area, { hl: id })}</div>`;
    if (P.mode === 'type') {
      sh.body.innerHTML = `<div class="task">Name the highlighted ${P.area === 'US states' ? 'state' : 'country'}</div>${map}
      <form id="tf" style="display:flex;gap:8px;margin-top:12px"><input id="ti" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" style="flex:1;font:inherit;font-size:17px;padding:12px;border:2px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink)" placeholder="Type the name"><button class="btn">Check</button></form>
      <button class="btn ghost wide" id="gu" style="margin-top:8px">I don't know</button><div id="cf"></div>`;
      interact($('#cw'));
      const fin = (ok, msg) => { $('#tf').remove(); $('#gu').remove(); done(ok); $('#cf').innerHTML = `<div class="why"><b class="${ok ? '' : 'no'}">${ok ? 'Correct.' : 'Not quite.'}</b> ${msg}</div>${nextBtn()}`; bindNext(); };
      $('#tf').onsubmit = e => { e.preventDefault(); const v = $('#ti').value, r = check(v, id, pool); if (!v.trim()) return; fin(!!r, r === 'close' ? `Accepted. Spelling: ${esc(label(id))}.` : r ? esc(label(id)) + '.' : `It's ${esc(label(id))}. You wrote "${esc(v)}".`); };
      $('#gu').onclick = () => fin(false, `It's ${esc(label(id))}.`);
      setTimeout(() => $('#ti') && $('#ti').focus({ preventScroll: true }), 50);
      return;
    }
    const opts = four(id), flag = P.mode === 'flag';
    sh.body.innerHTML = flag ? `<div class="task">Which is the flag of ${esc(label(id))}?</div>${map}<div class="flags">${opts.map(o => `<button class="opt flagb" data-o="${o}" aria-label="${esc(label(o))}">${cinfo(o).f}</button>`).join('')}</div><div id="cf"></div>`
      : `<div class="task">Which ${P.area === 'US states' ? 'state' : 'country'} is highlighted?</div>${map}<div class="opts">${opts.map(o => `<button class="opt" data-o="${o}">${esc(label(o))}</button>`).join('')}</div><div id="cf"></div>`;
    interact($('#cw'));
    sh.body.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
      if ($('#cn')) return;
      const ok = b.dataset.o === id;
      sh.body.querySelectorAll('[data-o]').forEach(x => { if (x.dataset.o === id) x.classList.add('good'); });
      if (!ok) b.classList.add('bad');
      done(ok);
      $('#cf').innerHTML = `<div class="why"><b class="${ok ? '' : 'no'}">${ok ? 'Correct.' : 'Not quite.'}</b> ${flag && !ok ? `You picked ${esc(label(b.dataset.o))}'s flag.` : esc(label(id)) + ' is in ' + esc(cinfo(id).k) + '.'}</div>${nextBtn()}`; bindNext();
    });
  };
  next();
}

route();
if ('serviceWorker' in navigator && isSecureContext) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) location.reload(); });
  navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {});
}
}
