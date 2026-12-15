/* Perturb-spatial map.
   A simulated lung section where every cell runs the same small causal gene network.
   Knocking a gene out in a spot changes it in those cells; the change then spreads
   (1) inside cells along regulatory links and (2) between cells, because secreted
   genes feed a ligand field that diffuses over neighbouring cells and decays.
   Everything is generated in the browser from a fixed seed and hand-written rules. */
(() => {
  const root = document.getElementById('stx');
  if (!root || !window.d3 || !d3.Delaunay) return;

  /* ---------- seeded random numbers and noise ---------- */
  let seed = 20261216;
  const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gauss = () => { let u = 0; while (!u) u = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd()); };
  const hash = (i, j, s) => { let h = (i * 374761393 + j * 668265263 + s * 982451653) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const sm = t => t * t * (3 - 2 * t);
  const noise = (x, y, sc, s) => { x /= sc; y /= sc; const i = Math.floor(x), j = Math.floor(y), fx = sm(x - i), fy = sm(y - j);
    const a = hash(i, j, s), b = hash(i + 1, j, s), c = hash(i, j + 1, s), d = hash(i + 1, j + 1, s);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy; };
  const fbm = (x, y, sc, s) => .6 * noise(x, y, sc, s) + .3 * noise(x, y, sc / 2, s + 7) + .1 * noise(x, y, sc / 4, s + 13);

  /* ---------- genes, cell types and the causal network ---------- */
  const GENES = [
    { id: 'IFNG',   what: 'secreted by T cells',      secreted: true },
    { id: 'STAT1',  what: 'interferon signalling' },
    { id: 'CXCL9',  what: 'interferon-induced chemokine' },
    { id: 'SPP1',   what: 'secreted by macrophages',  secreted: true },
    { id: 'TGFB1',  what: 'secreted growth factor',   secreted: true },
    { id: 'COL1A1', what: 'collagen, fibroblasts' },
    { id: 'ACTA2',  what: 'myofibroblast marker' },
    { id: 'NAPSA',  what: 'alveolar type II marker' },
    { id: 'MARCO',  what: 'macrophage marker, no links' }
  ];
  const G = GENES.length, gi = Object.fromEntries(GENES.map((g, k) => [g.id, k]));
  // baseline log2 expression, GENES order
  const TYPES = [
    { name: 'Alveolar type II',    col: '#9B6BDB', base: [0, .6, 0, 0, 0, 0, 0, 4, 0] },
    { name: 'Fibroblast',          col: '#E3963A', base: [0, .6, 0, 0, .5, 4, 2, 0, 0] },
    { name: 'Alveolar macrophage', col: '#D8C93A', base: [0, .8, .3, .4, .3, 0, 0, 0, 4] },
    { name: 'SPP1⁺ macrophage',    col: '#E0505A', base: [0, .6, .2, 4, 2, 0, 0, 0, 1] },
    { name: 'CXCL9⁺ macrophage',   col: '#4A6CF0', base: [0, 2.5, 3, .8, .5, 0, 0, 0, 1] },
    { name: 'T cell',              col: '#3FBF8F', base: [3, 1.5, 0, 0, .3, 0, 0, 0, 0] }
  ];
  // how strongly each type can change each gene (0 = that cell cannot respond)
  const CAP = [
    /* AT2 */ [0, 1, 0, 0, 0, 0, 0, 1, 0],
    /* Fib */ [0, 1, 0, 0, .3, 1, 1, 0, 0],
    /* AM  */ [0, 1, .6, .5, .5, 0, 0, 0, 0],
    /* SPP */ [0, 1, .6, 1, 1, 0, 0, 0, 0],
    /* CX9 */ [0, 1, 1, .6, .5, 0, 0, 0, 0],
    /* T   */ [0, 1, 0, 0, .3, 0, 0, 0, 0]
  ];
  // edges: from, to, weight, between cells (through the diffused ligand field) or inside a cell
  const EDGES = [
    ['IFNG', 'STAT1', .9, true],
    ['STAT1', 'CXCL9', 1.0, false],
    ['STAT1', 'SPP1', -.6, false],
    ['SPP1', 'TGFB1', .5, false],
    ['SPP1', 'COL1A1', .35, true],
    ['TGFB1', 'COL1A1', .55, true],
    ['TGFB1', 'ACTA2', .7, true],
    ['TGFB1', 'NAPSA', -.5, true]
  ].map(([a, b, w, x]) => ({ a: gi[a], b: gi[b], w, x }));
  const SECR = GENES.map((g, k) => g.secreted ? k : -1).filter(k => k >= 0);

  /* ---------- build the tissue ---------- */
  const W = 600, H = 340, MIN = 9.5, RMAX = 10.5;
  const pts = [];
  { const cs = MIN / Math.SQRT2, gw = Math.ceil(W / cs), gh = Math.ceil(H / cs), grid = new Int32Array(gw * gh).fill(-1);
    for (let k = 0; k < 40000; k++) {
      const x = rnd() * W, y = rnd() * H, gx = x / cs | 0, gy = y / cs | 0; let ok = true;
      for (let j = Math.max(0, gy - 2); j <= Math.min(gh - 1, gy + 2) && ok; j++)
        for (let i = Math.max(0, gx - 2); i <= Math.min(gw - 1, gx + 2); i++) {
          const q = grid[j * gw + i]; if (q >= 0) { const dx = pts[q][0] - x, dy = pts[q][1] - y; if (dx * dx + dy * dy < MIN * MIN) { ok = false; break; } } }
      if (ok) { grid[gy * gw + gx] = pts.length; pts.push([x, y]); }
    } }
  const bandY = x => .30 * H + 18 * Math.sin(x / 55) + 20 * (noise(x, 0, 90, 5) - .5);
  const keep = ([x, y]) => {
    if (Math.min(x, W - x, y, H - y) < 4 + 22 * noise(x, y, 45, 3)) return false;
    return fbm(x, y, 85, 1) < (Math.abs(y - bandY(x)) < 26 ? .78 : .69);
  };
  const P = pts.filter(keep), N = P.length;
  const pick = w => { let r = rnd(), a = 0; for (let t = 0; t < w.length; t++) { a += w[t]; if (r < a) return t; } return 0; };
  const type = new Int8Array(N), x0 = new Float32Array(N * G);
  for (let i = 0; i < N; i++) {
    const [x, y] = P[i];
    const band = Math.abs(y - bandY(x)) < 30 + 10 * noise(x, y, 40, 9);
    const px = x - .13 * W, py = y - .68 * H, pocket = Math.sqrt(px * px + py * py) < 50 + 14 * noise(x, y, 30, 11);
    const left = x < .33 * W + 40 * (noise(0, y, 80, 6) - .5);
    // AT2, Fib, AM, SPP1 mac, CXCL9 mac, T
    const w = pocket ? [.14, .05, .12, 0, .3, .39] : band ? [.06, .36, .07, .46, .05, 0] : left ? [.4, .15, .35, .05, .05, 0] : [.6, .17, .15, .04, .04, 0];
    const t = pick(w); type[i] = t;
    for (let g = 0; g < G; g++) { const b = TYPES[t].base[g]; x0[i * G + g] = b > 0 ? Math.max(.05, b + .25 * gauss()) : 0; }
  }
  const del = d3.Delaunay.from(P), vor = del.voronoi([0, 0, W, H]);
  // neighbour weights for the ligand field: cells within 30 µm, closer ones count more
  const NB = [], NW = [];
  { const cs = 30, gw = Math.ceil(W / cs), gh = Math.ceil(H / cs), cell = Array.from({ length: gw * gh }, () => []);
    P.forEach(([x, y], i) => cell[Math.min(gh - 1, y / cs | 0) * gw + Math.min(gw - 1, x / cs | 0)].push(i));
    for (let i = 0; i < N; i++) {
      const [x, y] = P[i], gx = x / cs | 0, gy = y / cs | 0, nb = [i], ww = [1];
      for (let j = Math.max(0, gy - 1); j <= Math.min(gh - 1, gy + 1); j++) for (let k = Math.max(0, gx - 1); k <= Math.min(gw - 1, gx + 1); k++)
        for (const q of cell[j * gw + k]) { if (q === i) continue; const d = Math.hypot(P[q][0] - x, P[q][1] - y); if (d < 30) { nb.push(q); ww.push(Math.exp(-d / 11)); } }
      const s = ww.reduce((a, b) => a + b, 0); NB.push(Int32Array.from(nb)); NW.push(Float32Array.from(ww.map(v => v / s)));
    } }
  const paths = [];
  for (let i = 0; i < N; i++) {
    const poly = vor.cellPolygon(i), [cx, cy] = P[i], R = RMAX * (.9 + .2 * hash(i, 1, 2)), p = new Path2D();
    if (poly) { let first = true;
      for (let k = 0; k < poly.length - 1; k++) { const [ax, ay] = poly[k], [bx, by] = poly[k + 1];
        for (let q = 0; q < 8; q++) { const x = ax + (bx - ax) * q / 8, y = ay + (by - ay) * q / 8, dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy), f = d > R ? R / d : 1;
          first ? p.moveTo(cx + dx * f, cy + dy * f) : p.lineTo(cx + dx * f, cy + dy * f); first = false; } } }
    p.closePath(); paths.push(p);
  }
  const canChange = (i, g) => CAP[type[i]][g] > 0 || x0[i * G + g] > 0;

  /* ---------- the simulation ---------- */
  const STEPS = 16, GAMMA = .15, ZONE = 60; // ZONE: radius (µm) used for the averages in the network and the gene list
  let ko = gi.SPP1, read = gi.COL1A1, rad = 40, spot = [W * .55, bandY(W * .55)], frames = [], koCells = [], tNow = STEPS;
  function simulate() {
    koCells = [];
    for (let i = 0; i < N; i++) if (Math.hypot(P[i][0] - spot[0], P[i][1] - spot[1]) <= rad && x0[i * G + ko] > 0) koCells.push(i);
    let D = new Float32Array(N * G);
    const L = SECR.map(() => new Float32Array(N));
    const clampKO = A => { for (const i of koCells) A[i * G + ko] = -x0[i * G + ko]; };
    clampKO(D); frames = [D.slice()];
    for (let t = 1; t <= STEPS; t++) {
      // ligand fields: spread over neighbours, decay, then add what the producers changed
      // (two smoothing passes per step, so the signal can travel a few cell widths)
      SECR.forEach((g, s) => { let cur = L[s];
        for (let pass = 0; pass < 2; pass++) { const nw = new Float32Array(N);
          for (let i = 0; i < N; i++) { let v = 0; const nb = NB[i], w = NW[i]; for (let k = 0; k < nb.length; k++) v += w[k] * cur[nb[k]]; nw[i] = v; }
          cur = nw; }
        for (let i = 0; i < N; i++) cur[i] = (1 - GAMMA) * cur[i] + D[i * G + g];
        L[s] = cur; });
      const next = new Float32Array(N * G);
      for (let i = 0; i < N; i++) {
        const c = CAP[type[i]];
        for (const e of EDGES) {
          if (!c[e.b]) continue;
          const src = e.x ? L[SECR.indexOf(e.a)][i] * .3 : D[i * G + e.a];
          next[i * G + e.b] += c[e.b] * e.w * src;
        }
        for (let g = 0; g < G; g++) { const k = i * G + g; next[k] = Math.max(-x0[k], Math.min(4, next[k])); }
      }
      clampKO(next); D = next; frames.push(D.slice());
    }
  }

  /* ---------- colours ---------- */
  const mix = (c1, c2, t) => `rgb(${c1.map((v, k) => Math.round(v + (c2[k] - v) * t)).join(',')})`;
  const MAXD = 1;
  const tt = d => Math.min(1, Math.abs(d) / MAXD) ** .8;
  const dcol = d => mix([74, 80, 90], d < 0 ? [72, 136, 230] : [240, 150, 60], tt(d));
  const dcss = d => mix([238, 242, 247], d < 0 ? [42, 92, 170] : [214, 120, 40], tt(d));
  const sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(2);

  /* ---------- DOM ---------- */
  const $ = id => document.getElementById(id);
  const main = $('stMain'), mctx = main.getContext('2d'), dist = $('stDist'), dctx = dist.getContext('2d'), svg = $('stGraph'), cellBox = $('stCell');
  const time = $('stTime'), timeV = $('stTimeV');
  time.max = STEPS;
  const READS = [{ id: -1, label: 'Cell type' }, ...GENES.map((g, k) => ({ id: k, label: g.id }))];
  $('stKO').innerHTML = GENES.map((g, k) => `<button type="button" class="st-chip" data-k="${k}" title="${g.id}: ${g.what}">${g.id}</button>`).join('');
  $('stRead').innerHTML = READS.map(r => `<button type="button" class="st-chip" data-r="${r.id}">${r.label}</button>`).join('');
  const koBtns = [...root.querySelectorAll('#stKO .st-chip')], rdBtns = [...root.querySelectorAll('#stRead .st-chip')];

  /* ---------- map ---------- */
  const dpr = Math.min(2, window.devicePixelRatio || 1), PAD = { l: 46, r: 10, t: 10, b: 34 };
  let s = 1, hover = -1;
  function drawMap() {
    const w = main.parentElement.clientWidth; if (!w) return;
    s = (w - PAD.l - PAD.r) / W; const h = Math.round(H * s + PAD.t + PAD.b);
    if (main.width !== Math.round(w * dpr) || main.height !== Math.round(h * dpr)) { main.style.height = h + 'px'; main.width = Math.round(w * dpr); main.height = Math.round(h * dpr); }
    const c = mctx, D = frames[tNow];
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = '#0B0F17'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#AEB8C4'; c.font = '11px "IBM Plex Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'top';
    for (let x = 0; x <= W; x += 100) c.fillText(x, PAD.l + x * s, PAD.t + H * s + 8);
    c.fillText('x (µm)', PAD.l + W * s / 2, PAD.t + H * s + 21);
    c.textAlign = 'right'; c.textBaseline = 'middle';
    for (let y = 0; y <= H; y += 100) c.fillText(y, PAD.l - 8, PAD.t + y * s);
    c.save(); c.translate(12, PAD.t + H * s / 2); c.rotate(-Math.PI / 2); c.textAlign = 'center'; c.fillText('y (µm)', 0, 0); c.restore();
    c.strokeStyle = '#E8EDF3'; c.lineWidth = 1.2; c.strokeRect(PAD.l - .5, PAD.t - .5, W * s + 1, H * s + 1);
    c.setTransform(dpr * s, 0, 0, dpr * s, dpr * PAD.l, dpr * PAD.t);
    c.lineWidth = .6 / s; c.strokeStyle = 'rgba(200,210,222,.5)';
    for (let i = 0; i < N; i++) {
      c.fillStyle = read < 0 ? TYPES[type[i]].col : canChange(i, read) ? dcol(D[i * G + read]) : '#181C22';
      c.fill(paths[i]); c.stroke(paths[i]);
    }
    c.lineWidth = 1.4 / s; c.strokeStyle = '#FFFFFF';
    for (const i of koCells) c.stroke(paths[i]);
    if (hover >= 0) { c.lineWidth = 2.4 / s; c.strokeStyle = '#7FB0FF'; c.stroke(paths[hover]); }
    c.setLineDash([4 / s, 3 / s]); c.lineWidth = 1.3 / s; c.strokeStyle = '#FFFFFF';
    c.beginPath(); c.arc(spot[0], spot[1], rad, 0, Math.PI * 2); c.stroke(); c.setLineDash([]);
    c.font = `600 ${12 / s}px "IBM Plex Mono", monospace`; c.textAlign = 'center'; c.textBaseline = 'bottom';
    const ly = spot[1] - rad - 4 / s < 14 / s ? spot[1] + rad + 16 / s : spot[1] - rad - 4 / s, label = `${GENES[ko].id} KO`;
    c.lineWidth = 3 / s; c.strokeStyle = '#0B0F17'; c.strokeText(label, spot[0], ly); c.fillStyle = '#FFFFFF'; c.fillText(label, spot[0], ly);
  }
  function drawScale() {
    $('stScale').innerHTML = read < 0
      ? TYPES.map(t => `<span><i style="background:${t.col}"></i>${t.name}</span>`).join('')
      : `<span class="st-grad"><em>−${MAXD}</em><i></i><em>+${MAXD}</em></span><span class="st-stxt">change in <b>${GENES[read].id}</b> (log2). Darkest grey: cells that do not express it.</span>`;
  }

  /* ---------- network ---------- */
  const NODE = { IFNG: [42, 44], STAT1: [135, 44], CXCL9: [228, 44], SPP1: [135, 136], TGFB1: [135, 228], COL1A1: [228, 150], ACTA2: [228, 236], NAPSA: [42, 236], MARCO: [42, 140] };
  function zoneMeans(D, r) {
    const sum = new Float32Array(G), n = new Float32Array(G);
    for (let i = 0; i < N; i++) { if (Math.hypot(P[i][0] - spot[0], P[i][1] - spot[1]) > r) continue;
      for (let g = 0; g < G; g++) if (canChange(i, g)) { sum[g] += D[i * G + g]; n[g]++; } }
    return Array.from(sum, (v, g) => n[g] ? v / n[g] : 0);
  }
  function drawGraph(means) {
    let h = `<defs><marker id="arP" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#8F9BAA"/></marker>
<marker id="arN" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M8,0V10" stroke="#8F9BAA" stroke-width="2.6"/></marker></defs>`;
    for (const e of EDGES) {
      const [ax, ay] = NODE[GENES[e.a].id], [bx, by] = NODE[GENES[e.b].id], d = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / d, uy = (by - ay) / d, r = 23;
      h += `<line x1="${ax + ux * r}" y1="${ay + uy * r}" x2="${bx - ux * (r + 3)}" y2="${by - uy * (r + 3)}" stroke="#8F9BAA" stroke-width="1.6"${e.x ? ' stroke-dasharray="5 4"' : ''} marker-end="url(#${e.w > 0 ? 'arP' : 'arN'})"/>`;
    }
    GENES.forEach((g, k) => { const [x, y] = NODE[g.id], m = k === ko ? -1.5 : means[k], dark = Math.abs(m) > .75;
      h += `<g class="st-node${k === read ? ' on' : ''}" data-k="${k}" tabindex="0" role="button" aria-label="Colour the map by ${g.id}"><title>${g.id}: ${g.what}</title><circle cx="${x}" cy="${y}" r="21" fill="${k === ko ? '#0F1E33' : dcss(m)}" stroke="${k === read ? '#2A5C9A' : '#9AA8B8'}" stroke-width="${k === read ? 3 : 1.2}"/>
<text x="${x}" y="${y - 1}" class="st-nid" fill="${k === ko || dark ? '#fff' : '#0F1E33'}">${g.id}</text><text x="${x}" y="${y + 10}" class="st-nval" fill="${k === ko || dark ? '#fff' : '#3B4A5E'}">${k === ko ? 'KO' : sgn(means[k])}</text></g>`; });
    svg.innerHTML = h;
  }

  /* ---------- distance chart and gene list ---------- */
  function drawDist(D) {
    const w = dist.clientWidth, h = 150; if (!w) return;
    dist.width = Math.round(w * dpr); dist.height = Math.round(h * dpr); dist.style.height = h + 'px';
    const c = dctx; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
    const g = read < 0 ? gi.COL1A1 : read, BIN = 20, NBIN = 12, sum = new Float32Array(NBIN), n = new Float32Array(NBIN);
    for (let i = 0; i < N; i++) { if (!canChange(i, g)) continue;
      const b = Math.floor(Math.hypot(P[i][0] - spot[0], P[i][1] - spot[1]) / BIN); if (b < NBIN) { sum[b] += D[i * G + g]; n[b]++; } }
    const v = Array.from(sum, (x, b) => n[b] ? x / n[b] : null);
    const lim = Math.max(.25, ...v.filter(x => x !== null).map(Math.abs)) * 1.15;
    const L = 38, R = 8, Tp = 8, B = 22, PW = w - L - R, X = b => L + (b + .5) / NBIN * PW, Y = y => Tp + (1 - (y + lim) / (2 * lim)) * (h - Tp - B);
    c.fillStyle = 'rgba(42,92,154,.08)'; c.fillRect(L, Tp, Math.min(1, rad / (BIN * NBIN)) * PW, h - Tp - B);
    c.strokeStyle = '#C9D5E3'; c.lineWidth = 1; c.beginPath(); c.moveTo(L, Y(0)); c.lineTo(w - R, Y(0)); c.stroke();
    c.fillStyle = '#55657A'; c.font = '10.5px "IBM Plex Mono", monospace'; c.textAlign = 'right'; c.textBaseline = 'middle';
    [lim, 0, -lim].forEach(y => c.fillText((y > 0 ? '+' : y < 0 ? '−' : '') + Math.abs(y).toFixed(1), L - 6, Y(y)));
    c.textAlign = 'center'; c.textBaseline = 'top';
    for (let b = 0; b < NBIN; b += 3) c.fillText(b * BIN, L + b / NBIN * PW, h - B + 6);
    c.textAlign = 'right'; c.fillText('µm', w - R, h - B + 6);
    c.strokeStyle = '#2A5C9A'; c.lineWidth = 2; c.beginPath(); let st = false;
    v.forEach((y, b) => { if (y === null) { st = false; return; } st ? c.lineTo(X(b), Y(y)) : c.moveTo(X(b), Y(y)); st = true; }); c.stroke();
    v.forEach((y, b) => { if (y === null) return; c.fillStyle = dcss(y); c.strokeStyle = '#2A5C9A'; c.lineWidth = 1.2; c.beginPath(); c.arc(X(b), Y(y), 3.6, 0, Math.PI * 2); c.fill(); c.stroke(); });
    c.fillStyle = '#2A5C9A'; c.font = '600 11px "IBM Plex Mono", monospace'; c.textAlign = 'right'; c.textBaseline = 'top'; c.fillText(GENES[g].id, w - R, Tp + 2);
  }
  function drawTop(D) {
    const m = zoneMeans(D, ZONE), order = [...Array(G).keys()].sort((a, b) => (b === ko) - (a === ko) || Math.abs(m[b]) - Math.abs(m[a]));
    const top = Math.max(.3, ...m.map((v, g) => g === ko ? 0 : Math.abs(v)));
    $('stTop').innerHTML = order.map(g => { const v = m[g], pct = Math.min(50, Math.abs(v) / top * 50);
      return `<li class="${g === ko ? 'ko' : ''}"><button type="button" data-r="${g}" aria-pressed="${g === read}"><b>${GENES[g].id}</b><span class="st-track"><i style="${v < 0 ? `right:50%;width:${pct}%;background:#3E7BD6` : `left:50%;width:${pct}%;background:#D8822F`}"></i></span><em>${g === ko ? 'KO' : sgn(v)}</em></button></li>`; }).join('');
  }

  /* ---------- hovered cell ---------- */
  function showCell() {
    if (hover < 0) { cellBox.innerHTML = '<p class="st-empty">Point at a cell to see its genes before and after the knockout.</p>'; return; }
    const i = hover, D = frames[tNow], d = Math.hypot(P[i][0] - spot[0], P[i][1] - spot[1]);
    const rows = GENES.map((g, k) => ({ g, k, b: x0[i * G + k], d: D[i * G + k] })).filter(o => o.b > 0 || Math.abs(o.d) > .02);
    cellBox.innerHTML = `<p class="st-cid">Cell ${i + 1} · ${Math.round(d)} µm from the spot</p>
<p class="st-call"><i style="background:${TYPES[type[i]].col}"></i>${TYPES[type[i]].name}</p>
<table class="st-tab"><thead><tr><th></th><td>before</td><td></td><td>after</td><td></td></tr></thead><tbody>${rows.map(o => `<tr><th>${o.g.id}</th><td>${o.b.toFixed(1)}</td><td>→</td><td>${(o.b + o.d).toFixed(1)}</td><td class="${o.d < -.02 ? 'dn' : o.d > .02 ? 'up' : ''}">${Math.abs(o.d) > .02 ? sgn(o.d) : ''}</td></tr>`).join('')}</tbody></table>`;
  }

  /* ---------- update ---------- */
  function render() {
    const D = frames[tNow];
    drawMap(); drawGraph(zoneMeans(D, ZONE)); drawDist(D); drawTop(D); showCell();
    time.value = tNow; timeV.textContent = `step ${tNow}`;
  }
  function recompute(play) {
    simulate();
    $('stKOn').textContent = `${koCells.length} cell${koCells.length === 1 ? '' : 's'} knocked out`;
    koBtns.forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === ko));
    if (play) animate(); else { tNow = STEPS; render(); }
  }
  let anim = 0;
  function animate() {
    cancelAnimationFrame(anim);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { tNow = STEPS; render(); return; }
    let t0 = null;
    const step = ts => { if (t0 === null) t0 = ts; const t = Math.min(STEPS, Math.floor((ts - t0) / 110));
      if (t !== tNow) { tNow = t; render(); } if (t < STEPS) anim = requestAnimationFrame(step); };
    tNow = 0; render(); anim = requestAnimationFrame(step);
  }
  function setRead(r) { read = r; rdBtns.forEach(b => b.setAttribute('aria-pressed', +b.dataset.r === read)); drawScale(); render(); }

  /* ---------- interaction ---------- */
  koBtns.forEach(b => b.addEventListener('click', () => { ko = +b.dataset.k; recompute(true); }));
  rdBtns.forEach(b => b.addEventListener('click', () => setRead(+b.dataset.r)));
  $('stTop').addEventListener('click', ev => { const b = ev.target.closest('button[data-r]'); if (b) setRead(+b.dataset.r); });
  svg.addEventListener('click', ev => { const n = ev.target.closest('.st-node'); if (n) setRead(+n.dataset.k); });
  svg.addEventListener('keydown', ev => { const n = ev.target.closest('.st-node'); if (n && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); setRead(+n.dataset.k); } });
  const rIn = $('stRad');
  rIn.addEventListener('input', () => { rad = +rIn.value; $('stRadV').textContent = `${rad} µm`; recompute(false); });
  time.addEventListener('input', () => { cancelAnimationFrame(anim); tNow = +time.value; render(); });
  $('stPlay').addEventListener('click', animate);
  const toTissue = ev => { const r = main.getBoundingClientRect(); return [(ev.clientX - r.left - PAD.l) / s, (ev.clientY - r.top - PAD.t) / s]; };
  const cellAt = ([x, y]) => { if (x < 0 || y < 0 || x > W || y > H) return -1; const i = del.find(x, y); return Math.hypot(P[i][0] - x, P[i][1] - y) < RMAX + 1 ? i : -1; };
  let raf = 0, last = null;
  main.addEventListener('pointermove', ev => { if (ev.pointerType === 'touch') return; last = toTissue(ev);
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; const h = cellAt(last); if (h >= 0 && h !== hover) { hover = h; drawMap(); showCell(); } }); });
  main.addEventListener('click', ev => { const [x, y] = toTissue(ev); if (x < 0 || y < 0 || x > W || y > H) return;
    spot = [x, y]; const h = cellAt([x, y]); if (h >= 0) hover = h; recompute(true); });
  let rt = 0; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(render, 80); }).observe(main.parentElement);

  // start: SPP1 knocked out in the macrophage-rich band, map coloured by COL1A1
  { const i = cellAt(spot); hover = i >= 0 ? i : del.find(spot[0], spot[1]); }
  simulate(); $('stKOn').textContent = `${koCells.length} cells knocked out`;
  koBtns.forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === ko));
  setRead(read);
  // play once when the section first comes into view
  new IntersectionObserver((en, ob) => { if (en.some(e => e.isIntersecting)) { ob.disconnect(); animate(); } }, { threshold: .35 }).observe(main);
})();
