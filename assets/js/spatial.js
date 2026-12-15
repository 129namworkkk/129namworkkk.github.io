/* Interactive spatial section.
   A simulated lung section drawn like imaging-based spatial data (cells + transcripts).
   Turning a gene off hides its transcripts and re-calls every cell from the genes
   still on; cell-type counts and the neighbourhood map are recomputed from those calls.
   Everything is generated in the browser from a fixed seed: no real sample is used. */
(() => {
  const root = document.getElementById('stx');
  if (!root || !window.d3 || !d3.Delaunay) return;

  /* ---------- random numbers (seeded, so the section looks the same for everyone) ---------- */
  let seed = 20261216;
  const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gauss = () => { let u = 0; while (!u) u = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd()); };
  const pois = m => { if (m <= 0) return 0; let L = Math.exp(-m), k = 0, p = 1; do { k++; p *= rnd(); } while (p > L); return k - 1; };
  const hash = (i, j, s) => { let h = (i * 374761393 + j * 668265263 + s * 982451653) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const sm = t => t * t * (3 - 2 * t);
  const noise = (x, y, sc, s) => { x /= sc; y /= sc; const i = Math.floor(x), j = Math.floor(y), fx = sm(x - i), fy = sm(y - j);
    const a = hash(i, j, s), b = hash(i + 1, j, s), c = hash(i, j + 1, s), d = hash(i + 1, j + 1, s);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy; };
  const fbm = (x, y, sc, s) => .6 * noise(x, y, sc, s) + .3 * noise(x, y, sc / 2, s + 7) + .1 * noise(x, y, sc / 4, s + 13);

  /* ---------- panel: genes and the cell types they mark ---------- */
  const GENES = [
    { id: 'NAPSA',  col: '#9B4DEB', what: 'alveolar type II cells' },
    { id: 'COL1A1', col: '#F39C12', what: 'fibroblasts' },
    { id: 'MARCO',  col: '#F4E525', what: 'alveolar macrophages' },
    { id: 'C1QC',   col: '#2EDB4A', what: 'tissue macrophages' },
    { id: 'CXCL9',  col: '#3B5BFF', what: 'interferon response' },
    { id: 'SPP1',   col: '#F2202B', what: 'SPP1⁺ macrophages' },
    { id: 'FABP4',  col: '#F8B8CC', what: 'alveolar macrophages' }
  ];
  const G = GENES.length;
  // mean transcripts per cell, in GENES order
  const TYPES = [
    { name: 'Alveolar type II',     short: 'AT2',   col: '#9B4DEB', mu: [10, 0, 0, 0, 0, 0, 0] },
    { name: 'Fibroblast',           short: 'Fib',   col: '#F39C12', mu: [0, 10, 0, 0, 0, 0, 0] },
    { name: 'Alveolar macrophage',  short: 'AM',    col: '#E9D820', mu: [0, 0, 8, 1.5, 0, 0, 5] },
    { name: 'C1QC⁺ macrophage',     short: 'C1QC',  col: '#2EBB46', mu: [0, 0, 2.5, 8, 0, 0, 0] },
    { name: 'SPP1⁺ macrophage',     short: 'SPP1',  col: '#E5323A', mu: [0, 0, 2, 3, 0, 9, .5] },
    { name: 'CXCL9⁺ macrophage',    short: 'CXCL9', col: '#3B5BFF', mu: [0, 0, 1, 4, 6, 0, 0] }
  ];
  const T = TYPES.length, BG = .25, NONE = '#5A6472';
  // a type can only be called while at least one of its own marker genes is on
  const MARK = [[0], [1], [2, 6], [3], [5], [4]];
  const LMU = TYPES.map(t => t.mu.map(m => Math.log(m + BG)));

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
    const edge = Math.min(x, W - x, y, H - y);
    if (edge < 4 + 22 * noise(x, y, 45, 3)) return false;                       // ragged border
    const inBand = Math.abs(y - bandY(x)) < 26;
    return fbm(x, y, 85, 1) < (inBand ? .78 : .69);                              // airspaces
  };
  const P = pts.filter(keep), N = P.length;
  const pick = w => { let r = rnd(), a = 0; for (let t = 0; t < w.length; t++) { a += w[t]; if (r < a) return t; } return 0; };
  const truth = new Int8Array(N), cnt = new Uint8Array(N * G);
  for (let i = 0; i < N; i++) {
    const [x, y] = P[i];
    const band = Math.abs(y - bandY(x)) < 30 + 10 * noise(x, y, 40, 9);
    const px = x - .13 * W, py = y - .68 * H, pocket = Math.sqrt(px * px + py * py) < 46 + 14 * noise(x, y, 30, 11);
    const left = x < .33 * W + 40 * (noise(0, y, 80, 6) - .5);
    // weights: AT2, Fib, AM, C1QC, SPP1, CXCL9
    const w = band ? [.04, .3, .06, .1, .5, 0] : pocket ? [.2, .05, .12, .2, 0, .43] : left ? [.37, .12, .38, .13, 0, 0] : [.58, .15, .15, .1, .02, 0];
    const t = pick(w); truth[i] = t;
    const size = Math.min(1.8, Math.max(.55, Math.exp(.28 * gauss())));
    for (let g = 0; g < G; g++) cnt[i * G + g] = Math.min(255, pois(TYPES[t].mu[g] * size + BG));
  }
  const del = d3.Delaunay.from(P), vor = del.voronoi([0, 0, W, H]);
  const nn = new Float32Array(N).fill(RMAX * 2), paths = [], edges = [];
  for (let i = 0; i < N; i++) for (const j of del.neighbors(i)) {
    const dx = P[i][0] - P[j][0], dy = P[i][1] - P[j][1], d = Math.sqrt(dx * dx + dy * dy);
    if (d < nn[i]) nn[i] = d;
    if (j > i && d < 22) edges.push(i, j);
  }
  for (let i = 0; i < N; i++) {
    const poly = vor.cellPolygon(i), [cx, cy] = P[i], R = RMAX * (.9 + .2 * hash(i, 1, 2)), p = new Path2D();
    // walk each Voronoi edge in small steps and pull points back inside a circle: rounded outer cells
    if (poly) { let first = true;
      for (let k = 0; k < poly.length - 1; k++) { const [ax, ay] = poly[k], [bx, by] = poly[k + 1];
        for (let q = 0; q < 8; q++) { const x = ax + (bx - ax) * q / 8, y = ay + (by - ay) * q / 8, dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy), f = d > R ? R / d : 1;
          first ? p.moveTo(cx + dx * f, cy + dy * f) : p.lineTo(cx + dx * f, cy + dy * f); first = false; } } }
    p.closePath(); paths.push(p);
  }
  // transcripts
  const TX = [], TY = [], TG = [], TC = [], gTotal = new Array(G).fill(0);
  for (let i = 0; i < N; i++) {
    const r = Math.min(nn[i] / 2, RMAX) * .82;
    for (let g = 0; g < G; g++) for (let k = 0; k < cnt[i * G + g]; k++) {
      const a = rnd() * Math.PI * 2, rr = r * Math.sqrt(rnd());
      TX.push(P[i][0] + rr * Math.cos(a)); TY.push(P[i][1] + rr * Math.sin(a)); TG.push(g); TC.push(i); gTotal[g]++;
    }
  }
  const NT = TX.length;

  /* ---------- calling cells from the visible genes ---------- */
  const vis = new Array(G).fill(true);
  const callAll = v => {
    const out = new Int8Array(N);
    for (let i = 0; i < N; i++) {
      let tot = 0; for (let g = 0; g < G; g++) if (v[g]) tot += cnt[i * G + g];
      if (tot < 3) { out[i] = -1; continue; }
      let best = -Infinity, second = -Infinity, bi = -1;
      for (let t = 0; t < T; t++) {
        if (!MARK[t].some(g => v[g])) continue;
        let ll = 0; for (let g = 0; g < G; g++) if (v[g]) ll += cnt[i * G + g] * LMU[t][g] - (TYPES[t].mu[g] + BG);
        if (ll > best) { second = best; best = ll; bi = t; } else if (ll > second) second = ll;
      }
      out[i] = best - second >= 1 ? bi : -1;
    }
    return out;
  };
  const full = callAll(vis);
  const fullCount = new Array(T + 1).fill(0); full.forEach(c => fullCount[c < 0 ? T : c]++);
  let calls = full;

  /* ---------- DOM ---------- */
  const $ = id => document.getElementById(id);
  const main = $('stMain'), lens = $('stLens'), mctx = main.getContext('2d'), lctx = lens.getContext('2d');
  const fillBox = $('stFill'), cellBox = $('stCell');
  const fmtN = n => n.toLocaleString('en-US');
  $('stGenes').innerHTML = GENES.map((g, k) => `<button type="button" class="st-gene" data-g="${k}" aria-pressed="true" title="Show or hide ${g.id}">
<i style="background:${g.col};color:${g.col}"></i><b>${g.id}</b><span>${g.what}</span><em>${fmtN(gTotal[k])}</em></button>`).join('');
  const geneBtns = [...root.querySelectorAll('.st-gene')];

  /* ---------- drawing ---------- */
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const PAD = { l: 46, r: 10, t: 10, b: 34 };
  let s = 1, base = document.createElement('canvas'), lensC = [W * .56, bandY(W * .56)], hover = -1;

  const hexA = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
  function drawBase() {
    const w = main.parentElement.clientWidth; if (!w) return;
    s = (w - PAD.l - PAD.r) / W; const h = Math.round(H * s + PAD.t + PAD.b);
    main.style.height = h + 'px'; main.width = base.width = Math.round(w * dpr); main.height = base.height = Math.round(h * dpr);
    const c = base.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = '#0B0F17'; c.fillRect(0, 0, w, h);
    // axes
    c.fillStyle = '#AEB8C4'; c.font = '11px "IBM Plex Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'top';
    for (let x = 0; x <= W; x += 100) c.fillText(x, PAD.l + x * s, PAD.t + H * s + 8);
    c.fillText('x (µm)', PAD.l + W * s / 2, PAD.t + H * s + 21);
    c.textAlign = 'right'; c.textBaseline = 'middle';
    for (let y = 0; y <= H; y += 100) c.fillText(y, PAD.l - 8, PAD.t + y * s);
    c.save(); c.translate(12, PAD.t + H * s / 2); c.rotate(-Math.PI / 2); c.textAlign = 'center'; c.fillText('y (µm)', 0, 0); c.restore();
    c.strokeStyle = '#E8EDF3'; c.lineWidth = 1.2; c.strokeRect(PAD.l - .5, PAD.t - .5, W * s + 1, H * s + 1);
    // cells
    c.setTransform(dpr * s, 0, 0, dpr * s, dpr * PAD.l, dpr * PAD.t);
    c.lineWidth = .7 / s; c.strokeStyle = '#B9C2CC';
    const tint = fillBox.checked;
    for (let i = 0; i < N; i++) {
      c.fillStyle = tint ? (calls[i] < 0 ? '#3A4049' : hexA(TYPES[calls[i]].col, .55)) : '#454B54';
      c.fill(paths[i]); c.stroke(paths[i]);
    }
    // transcripts
    const r = Math.max(.75, .6 / s);
    for (let g = 0; g < G; g++) {
      if (!vis[g]) continue; c.fillStyle = GENES[g].col;
      for (let k = 0; k < NT; k++) if (TG[k] === g) c.fillRect(TX[k] - r, TY[k] - r, 2 * r, 2 * r);
    }
    compose();
  }
  const LENS = 48; // µm across
  function compose() {
    mctx.setTransform(1, 0, 0, 1, 0, 0); mctx.drawImage(base, 0, 0);
    mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const x = PAD.l + (lensC[0] - LENS / 2) * s, y = PAD.t + (lensC[1] - LENS / 2) * s;
    mctx.strokeStyle = '#FFFFFF'; mctx.lineWidth = 1.5; mctx.strokeRect(x, y, LENS * s, LENS * s);
    if (hover >= 0) { mctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * PAD.l, dpr * PAD.t); mctx.lineWidth = 1.6 / s; mctx.strokeStyle = '#FFFFFF'; mctx.stroke(paths[hover]); }
    drawLens();
  }
  // bucket transcripts and cells for the lens
  const BK = 20, bw = Math.ceil(W / BK), bh = Math.ceil(H / BK), tb = Array.from({ length: bw * bh }, () => []), cb = Array.from({ length: bw * bh }, () => []);
  for (let k = 0; k < NT; k++) tb[Math.min(bh - 1, TY[k] / BK | 0) * bw + Math.min(bw - 1, TX[k] / BK | 0)].push(k);
  for (let i = 0; i < N; i++) cb[Math.min(bh - 1, P[i][1] / BK | 0) * bw + Math.min(bw - 1, P[i][0] / BK | 0)].push(i);
  function drawLens() {
    const w = lens.parentElement.clientWidth; if (!w) return;
    if (lens.width !== Math.round(w * dpr)) { lens.width = lens.height = Math.round(w * dpr); }
    const z = w / LENS, x0 = lensC[0] - LENS / 2, y0 = lensC[1] - LENS / 2;
    lctx.setTransform(dpr, 0, 0, dpr, 0, 0); lctx.fillStyle = '#0B0F17'; lctx.fillRect(0, 0, w, w);
    lctx.setTransform(dpr * z, 0, 0, dpr * z, -dpr * z * x0, -dpr * z * y0);
    const i0 = Math.max(0, (x0 - RMAX) / BK | 0), i1 = Math.min(bw - 1, (x0 + LENS + RMAX) / BK | 0), j0 = Math.max(0, (y0 - RMAX) / BK | 0), j1 = Math.min(bh - 1, (y0 + LENS + RMAX) / BK | 0);
    const tint = fillBox.checked;
    lctx.lineWidth = 1.2 / z; lctx.strokeStyle = '#E6ECF2';
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) for (const c of cb[j * bw + i]) {
      lctx.fillStyle = tint ? (calls[c] < 0 ? '#3A4049' : hexA(TYPES[calls[c]].col, .45)) : '#3A4049';
      lctx.fill(paths[c]); lctx.stroke(paths[c]);
    }
    const r = .95;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) for (const k of tb[j * bw + i]) {
      if (!vis[TG[k]]) continue; lctx.fillStyle = GENES[TG[k]].col;
      lctx.beginPath(); lctx.arc(TX[k], TY[k], r, 0, Math.PI * 2); lctx.fill();
    }
    if (hover >= 0) { lctx.lineWidth = 2.4 / z; lctx.strokeStyle = '#FFFFFF'; lctx.stroke(paths[hover]); }
  }

  /* ---------- read-outs ---------- */
  const typeChip = t => `<i style="background:${t < 0 ? NONE : TYPES[t].col}"></i>`;
  const typeName = t => t < 0 ? 'Not called' : TYPES[t].name;
  function showCell() {
    if (hover < 0) { cellBox.innerHTML = '<p class="st-empty">Point at a cell to read its counts.</p>'; return; }
    const i = hover, list = GENES.map((g, k) => ({ g, k, n: cnt[i * G + k] })).filter(o => o.n > 0);
    cellBox.innerHTML = `<p class="st-cid">Cell ${i + 1}</p>
<p class="st-call">${typeChip(calls[i])}${typeName(calls[i])}</p>
<p class="st-was">${calls[i] === full[i] ? 'Same call with all seven genes' : `With all seven genes: ${typeName(full[i])}`}</p>
<ul class="st-counts">${list.map(o => `<li class="${vis[o.k] ? '' : 'off'}"><i style="background:${o.g.col}"></i>${o.g.id}<b>${o.n}</b></li>`).join('') || '<li>No transcripts</li>'}</ul>`;
  }
  function stats() {
    let tx = 0; for (let g = 0; g < G; g++) if (vis[g]) tx += gTotal[g];
    const count = new Array(T + 1).fill(0); let same = 0;
    for (let i = 0; i < N; i++) { count[calls[i] < 0 ? T : calls[i]]++; if (calls[i] === full[i]) same++; }
    $('stTx').textContent = fmtN(tx);
    $('stCalled').textContent = fmtN(N - count[T]); $('stOf').textContent = fmtN(N);
    $('stAgree').textContent = Math.round(100 * same / N) + '%';
    const order = [...Array(T).keys(), T];
    $('stBar').innerHTML = order.map(t => `<span style="flex-grow:${count[t]};background:${t === T ? '#C5CFDB' : TYPES[t].col}"></span>`).join('');
    $('stComp').innerHTML = order.map(t => { const d = count[t] - fullCount[t];
      return `<li>${t === T ? `<i style="background:#C5CFDB"></i>Not called` : `${typeChip(t)}${TYPES[t].name}`}<b>${fmtN(count[t])}</b><em class="${d > 0 ? 'up' : d < 0 ? 'down' : ''}">${d ? (d > 0 ? '+' : '−') + fmtN(Math.abs(d)) : ''}</em></li>`; }).join('');
    // neighbourhood enrichment: observed / expected touching pairs, log2
    const obs = Array.from({ length: T }, () => new Array(T).fill(0)), deg = new Array(T).fill(0); let E = 0;
    for (let e = 0; e < edges.length; e += 2) { const a = calls[edges[e]], b = calls[edges[e + 1]]; if (a < 0 || b < 0) continue; E++; deg[a]++; deg[b]++; obs[a][b]++; if (a !== b) obs[b][a]++; }
    const f = deg.map(d => E ? d / (2 * E) : 0);
    let html = '<span></span>' + TYPES.map(t => `<span class="lab">${t.short}</span>`).join('');
    for (let a = 0; a < T; a++) {
      html += `<span class="lab row">${TYPES[a].short}</span>`;
      for (let b = 0; b < T; b++) {
        if (!f[a] || !f[b]) { html += '<span class="na" title="No cells of this type called">–</span>'; continue; }
        const exp = a === b ? E * f[a] * f[a] : 2 * E * f[a] * f[b];
        const v = Math.max(-2, Math.min(2, Math.log2((obs[a][b] + .5) / (exp + .5))));
        const k = Math.abs(v) / 2, bg = v >= 0 ? `rgba(31,79,143,${.08 + .82 * k})` : `rgba(192,128,48,${.08 + .72 * k})`;
        const lbl = Math.abs(v) < .05 ? '0.0' : (v > 0 ? '+' : '−') + Math.abs(v).toFixed(1);
        html += `<span style="background:${bg};color:${k > .5 ? '#fff' : 'var(--ink)'}" title="${TYPES[a].name} next to ${TYPES[b].name}: ${obs[a][b]} contacts, ${exp.toFixed(0)} expected by chance">${lbl}</span>`;
      }
    }
    $('stNb').innerHTML = html;
  }
  function update() {
    calls = vis.every(Boolean) ? full : callAll(vis);
    geneBtns.forEach((b, k) => b.setAttribute('aria-pressed', vis[k]));
    drawBase(); stats(); showCell();
  }

  /* ---------- interaction ---------- */
  geneBtns.forEach((b, k) => b.addEventListener('click', () => { vis[k] = !vis[k]; update(); }));
  $('stAll').addEventListener('click', () => { vis.fill(true); update(); });
  $('stNone').addEventListener('click', () => { vis.fill(false); update(); });
  fillBox.addEventListener('change', () => { drawBase(); });
  const toTissue = ev => { const r = main.getBoundingClientRect(); return [(ev.clientX - r.left - PAD.l) / s, (ev.clientY - r.top - PAD.t) / s]; };
  const pointAt = ([x, y]) => {
    if (x < -5 || y < -5 || x > W + 5 || y > H + 5) return;
    lensC = [Math.max(LENS / 2, Math.min(W - LENS / 2, x)), Math.max(LENS / 2, Math.min(H - LENS / 2, y))];
    const i = del.find(x, y); hover = Math.hypot(P[i][0] - x, P[i][1] - y) < RMAX + 1 ? i : -1;
    compose(); showCell();
  };
  let raf = 0, last = null;
  main.addEventListener('pointermove', ev => { if (ev.pointerType === 'touch') return; last = toTissue(ev); if (!raf) raf = requestAnimationFrame(() => { raf = 0; pointAt(last); }); });
  main.addEventListener('pointerdown', ev => pointAt(toTissue(ev)));
  let rt = 0; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(drawBase, 80); }).observe(main.parentElement);

  // start on a cell in the macrophage-rich band
  { const x = W * .56, y = bandY(W * .56), i = del.find(x, y); hover = i; lensC = [P[i][0], P[i][1]]; }
  update();
})();
