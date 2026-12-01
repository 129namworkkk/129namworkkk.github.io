/* Interactive "virtual cell": a toy simulation of an EGFR-driven lung cancer cell.
   EGF binds EGFR on the membrane -> kinase signal (RAS > RAF > MEK > ERK) walks to the nucleus ->
   transcription -> mRNA leaves through a pore -> translated into protein.
   Osimertinib blocks wild-type EGFR; under long exposure some receptors mutate and escape the drug.
   Illustrative only: rules of thumb, not a trained model. */
(() => {
  const host = document.getElementById('vcell');
  if (!host) return;
  const canvas = host.querySelector('canvas'), ctx = canvas.getContext('2d');
  const tip = host.querySelector('.vc-tip');
  const $ = s => host.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TAU = Math.PI * 2, rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);

  const C = { membrane: '#6F8FB3', cytoIn: '#F8FBFE', cytoOut: '#E3EDF8', er: '#C3D5EA', mito: '#DCE6F2', mitoLine: '#8DA4BF',
    nucleus: '#D3E1F1', nucLine: '#6F8FB3', chromatin: '#9DB4CF', nucleolus: '#AFC3DC', ligand: '#2A5C9A', drug: '#D9822B',
    sig: ['#A9C9EE', '#7FA9E0', '#4F82C7', '#1F4F8F'], mrna: '#2F8C8C', protein: '#3D6E9E', ink: '#0F1E33' };

  let W = 0, H = 0, dpr = 1, cell, nuc, t = 0, running = false, visible = false, paused = reduce;
  let egfrLevel = 1, drugOn = false, frame = 0, hits = [];
  let cyto = [], mitos = [], chroma = [], receptors = [], ligands = [], drugs = [], signals = [], mrnas = [], proteins = [], pulse = 0;
  let resistantCount = 0;

  /* ---------- geometry ---------- */
  const cellR = a => cell.r * (1 + .022 * Math.sin(3 * a + t * .6) + .016 * Math.sin(5 * a - t * .9) + .01 * Math.sin(7 * a + t * 1.3));
  const nucR = a => nuc.r * (1 + .03 * Math.sin(2 * a - t * .5) + .015 * Math.sin(4 * a + t * .7));
  const polar = (o, x, y) => [Math.atan2(y - o.y, x - o.x), Math.hypot(x - o.x, y - o.y)];
  const inCell = (x, y, m = 0) => { const [a, d] = polar(cell, x, y); return d < cellR(a) - m; };
  const inNuc = (x, y, m = 0) => { const [a, d] = polar(nuc, x, y); return d < nucR(a) + m; };

  function size() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cell = { x: W / 2, y: H / 2, r: Math.min(W, H) * .37 };
    nuc = { x: cell.x - cell.r * .1, y: cell.y + cell.r * .04, r: cell.r * .34 };
    build();
  }

  function build() {
    cyto = []; for (let i = 0; i < 230; i++) { const p = spot(.06); cyto.push({ x: p[0], y: p[1] }); }
    mitos = []; for (let i = 0; i < 7; i++) { const p = spot(.16); mitos.push({ x: p[0], y: p[1], a: rnd(TAU), l: cell.r * rnd(.13, .2), ph: rnd(TAU) }); }
    chroma = []; for (let i = 0; i < 8; i++) { const pts = []; let a = rnd(TAU), d = rnd(.1, .7), x = Math.cos(a) * d, y = Math.sin(a) * d;
      for (let k = 0; k < 9; k++) { x += rnd(-.18, .18); y += rnd(-.18, .18); const m = Math.hypot(x, y); if (m > .78) { x *= .78 / m; y *= .78 / m; } pts.push([x, y]); } chroma.push(pts); }
    makeReceptors();
  }
  function spot(margin) { for (let k = 0; k < 400; k++) { const a = rnd(TAU), d = rnd(cell.r); const x = cell.x + Math.cos(a) * d, y = cell.y + Math.sin(a) * d;
      if (inCell(x, y, cell.r * margin) && !inNuc(x, y, cell.r * (margin + .04))) return [x, y]; } return [cell.x + cell.r * .6, cell.y]; }
  function makeReceptors() {
    const n = Math.round(10 + 24 * egfrLevel), keepMut = Math.min(resistantCount, n);
    receptors = []; for (let i = 0; i < n; i++) receptors.push({ a: (i + rnd(-.3, .3)) / n * TAU, state: 'idle', timer: 0, mutant: i < keepMut, emit: 0 });
    receptors.sort(() => Math.random() - .5);
  }
  const recPos = (r, out = 0) => { const R = cellR(r.a) + out; return [cell.x + Math.cos(r.a) * R, cell.y + Math.sin(r.a) * R]; };

  /* ---------- spawning ---------- */
  function edgePoint() { const a = rnd(TAU), R = cell.r * rnd(1.25, 1.6); return [cell.x + Math.cos(a) * R, cell.y + Math.sin(a) * R]; }
  function addEGF(n = 22, x, y) { for (let i = 0; i < n; i++) { const p = x === undefined ? edgePoint() : [x + rnd(-14, 14), y + rnd(-14, 14)]; ligands.push({ x: p[0], y: p[1], vx: 0, vy: 0 }); } }
  function addDrug(n) { for (let i = 0; i < n; i++) { const p = edgePoint(); drugs.push({ x: p[0], y: p[1], vx: 0, vy: 0, rot: rnd(TAU) }); } }

  /* ---------- simulation step ---------- */
  function brown(p, k, pull) {
    p.vx = (p.vx + rnd(-k, k) + (cell.x - p.x) * pull) * .94; p.vy = (p.vy + rnd(-k, k) + (cell.y - p.y) * pull) * .94;
    p.x += p.vx; p.y += p.vy;
  }
  function keepOut(p) { const [a, d] = polar(cell, p.x, p.y), R = cellR(a) + 3; if (d < R) { p.x = cell.x + Math.cos(a) * R; p.y = cell.y + Math.sin(a) * R; p.vx *= -.1; p.vy *= -.1; } }
  function keepIn(p, m) { const [a, d] = polar(cell, p.x, p.y), R = cellR(a) - m; if (d > R) { p.x = cell.x + Math.cos(a) * R; p.y = cell.y + Math.sin(a) * R; p.vx *= -.4; p.vy *= -.4; } }

  function step() {
    t += 1 / 60; frame++;
    if (frame % 80 === 0 && ligands.length < 60) addEGF(1);              // a little growth factor always in the medium
    if (drugOn && frame % 22 === 0 && drugs.length < 70) addDrug(1);      // drug kept in the medium while on

    for (const p of cyto) { p.x += rnd(-.45, .45); p.y += rnd(-.45, .45); if (!inCell(p.x, p.y, 6) || inNuc(p.x, p.y, 4)) { const s = spot(.06); p.x = s[0]; p.y = s[1]; } }

    for (let i = ligands.length - 1; i >= 0; i--) { const L = ligands[i]; brown(L, .35, .0006); keepOut(L);
      for (const r of receptors) { if (r.state !== 'idle' && !(r.state === 'blocked' && r.mutant)) continue; const [rx, ry] = recPos(r, 9);
        if (Math.hypot(rx - L.x, ry - L.y) < 17) { r.state = 'active'; r.timer = 150; ligands.splice(i, 1); break; } } }

    for (let i = drugs.length - 1; i >= 0; i--) { const D = drugs[i]; brown(D, .32, .0004); keepOut(D); D.rot += .02;
      for (const r of receptors) { if (r.mutant || r.state === 'blocked') continue; const [rx, ry] = recPos(r, 9);
        if (Math.hypot(rx - D.x, ry - D.y) < 17) { r.state = 'blocked'; r.timer = 700; drugs.splice(i, 1); break; } } }

    for (const r of receptors) {
      if (r.state === 'active') { if (--r.emit <= 0) { const [x, y] = recPos(r, -10); signals.push({ x, y, vx: 0, vy: 0, stage: 0, age: 0 }); r.emit = 26; } if (--r.timer <= 0) r.state = 'idle'; }
      else if (r.state === 'blocked') { if (drugOn && Math.random() < .0005) { r.mutant = true; r.state = 'idle'; resistantCount++; } else if (--r.timer <= 0) r.state = 'idle'; }
    }

    for (let i = signals.length - 1; i >= 0; i--) { const s = signals[i]; s.age++;
      if (s.age % 45 === 0 && s.stage < 3) s.stage++;
      const dx = nuc.x - s.x, dy = nuc.y - s.y, d = Math.hypot(dx, dy) || 1;
      s.vx = (s.vx + dx / d * .09 + rnd(-.55, .55)) * .9; s.vy = (s.vy + dy / d * .09 + rnd(-.55, .55)) * .9; s.x += s.vx; s.y += s.vy; keepIn(s, 6);
      if (inNuc(s.x, s.y, 2)) { signals.splice(i, 1); if (s.stage >= 2) { hits.push(t); pulse = 1; if (Math.random() < .55) spawnMRNA(); } }
      else if (s.age > 900) signals.splice(i, 1); }

    for (let i = mrnas.length - 1; i >= 0; i--) { const m = mrnas[i]; m.age++;
      const dx = m.x - nuc.x, dy = m.y - nuc.y, d = Math.hypot(dx, dy) || 1;
      m.vx = (m.vx + dx / d * .03 + rnd(-.35, .35)) * .93; m.vy = (m.vy + dy / d * .03 + rnd(-.35, .35)) * .93; m.x += m.vx; m.y += m.vy; keepIn(m, 10);
      m.trail.unshift([m.x, m.y]); m.trail.length = 7;
      if (m.age > 220) { proteins.push({ x: m.x, y: m.y, vx: 0, vy: 0, age: 0, rot: rnd(TAU) }); mrnas.splice(i, 1); } }

    for (let i = proteins.length - 1; i >= 0; i--) { const p = proteins[i]; p.age++; p.rot += .01;
      p.vx = (p.vx + rnd(-.25, .25)) * .95; p.vy = (p.vy + rnd(-.25, .25)) * .95; p.x += p.vx; p.y += p.vy; keepIn(p, 8);
      if (inNuc(p.x, p.y, 4)) { p.vx *= -1; p.vy *= -1; p.x += p.vx * 3; p.y += p.vy * 3; }
      if (p.age > 520) proteins.splice(i, 1); }

    pulse *= .95; hits = hits.filter(h => t - h < 4);
  }
  function spawnMRNA() { const a = rnd(TAU), R = nucR(a) + 3; const x = nuc.x + Math.cos(a) * R, y = nuc.y + Math.sin(a) * R;
    mrnas.push({ x, y, vx: Math.cos(a), vy: Math.sin(a), age: 0, trail: [[x, y]] }); }

  /* ---------- drawing ---------- */
  function blob(o, rf, n = 72) { ctx.beginPath(); for (let i = 0; i <= n; i++) { const a = i / n * TAU, R = rf(a); const x = o.x + Math.cos(a) * R, y = o.y + Math.sin(a) * R; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    // medium: growth factor and drug outside the cell
    for (const L of ligands) { ctx.fillStyle = C.ligand; ctx.beginPath(); ctx.arc(L.x, L.y, 2.6, 0, TAU); ctx.fill(); }
    for (const D of drugs) hex(D.x, D.y, 4.2, D.rot, C.drug);

    // cytoplasm
    blob(cell, a => cellR(a));
    const g = ctx.createRadialGradient(nuc.x, nuc.y, nuc.r * .5, cell.x, cell.y, cell.r * 1.05); g.addColorStop(0, C.cytoIn); g.addColorStop(1, C.cytoOut);
    ctx.fillStyle = g; ctx.fill();

    // endoplasmic reticulum around the nucleus, with ribosomes
    ctx.strokeStyle = C.er; ctx.lineWidth = 2;
    for (let k = 1; k <= 3; k++) { ctx.beginPath(); for (let i = 0; i <= 40; i++) { const a = -1.2 + i / 40 * 3.2, R = nucR(a) + 9 * k + 3 * Math.sin(i * 1.3 + t + k);
        const x = nuc.x + Math.cos(a) * R, y = nuc.y + Math.sin(a) * R; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        if (i % 4 === 0) { ctx.fillStyle = '#9DB4CF'; ctx.fillRect(x - 1, y - 1, 2, 2); } } ctx.stroke(); }
    // Golgi stack on the far side
    const ga = 2.7, gx = nuc.x + Math.cos(ga) * (nuc.r + cell.r * .2), gy = nuc.y + Math.sin(ga) * (nuc.r + cell.r * .2);
    ctx.strokeStyle = '#B7C9DF'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(gx + k * 5, gy, cell.r * (.1 + k * .02), ga - .7, ga + .7); ctx.stroke(); }

    // mitochondria
    for (const m of mitos) { const a = m.a + .15 * Math.sin(t * .4 + m.ph), x = m.x + 3 * Math.sin(t * .3 + m.ph), y = m.y + 3 * Math.cos(t * .35 + m.ph);
      ctx.save(); ctx.translate(x, y); ctx.rotate(a); const l = m.l, w = l * .42;
      ctx.beginPath(); ctx.roundRect(-l / 2, -w / 2, l, w, w / 2); ctx.fillStyle = C.mito; ctx.fill(); ctx.strokeStyle = C.mitoLine; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.beginPath(); for (let k = -2; k <= 2; k++) { ctx.moveTo(k * l * .16, -w * .32); ctx.quadraticCurveTo(k * l * .16 + 4, 0, k * l * .16, w * .32); } ctx.lineWidth = .9; ctx.stroke(); ctx.restore(); }

    // cytosol particles
    ctx.fillStyle = '#B9CCE3'; for (const p of cyto) ctx.fillRect(p.x, p.y, 1.6, 1.6);

    // nucleus: double envelope with pores, chromatin, nucleolus
    blob(nuc, a => nucR(a)); ctx.fillStyle = C.nucleus; ctx.fill();
    if (pulse > .02) { ctx.save(); blob(nuc, a => nucR(a) + 6 * pulse); ctx.strokeStyle = `rgba(42,92,154,${.35 * pulse})`; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
    ctx.strokeStyle = C.nucLine; ctx.lineWidth = 1.4; blob(nuc, a => nucR(a)); ctx.stroke(); blob(nuc, a => nucR(a) - 4); ctx.lineWidth = .8; ctx.stroke();
    ctx.fillStyle = C.nucleus; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + .1, R = nucR(a) - 2; ctx.beginPath(); ctx.arc(nuc.x + Math.cos(a) * R, nuc.y + Math.sin(a) * R, 2.2, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = C.chromatin; ctx.lineWidth = 1.6;
    for (const c of chroma) { ctx.beginPath(); c.forEach(([x, y], k) => { const X = nuc.x + (x + .02 * Math.sin(t + k)) * nuc.r, Y = nuc.y + (y + .02 * Math.cos(t + k)) * nuc.r; k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); }
    ctx.fillStyle = C.nucleolus; ctx.beginPath(); ctx.arc(nuc.x + nuc.r * .22, nuc.y - nuc.r * .18, nuc.r * .2, 0, TAU); ctx.fill();

    // signalling, mRNA, protein
    for (const s of signals) { ctx.fillStyle = C.sig[s.stage]; ctx.beginPath(); ctx.arc(s.x, s.y, 2.8 + s.stage * .4, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = C.mrna; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
    for (const m of mrnas) { ctx.beginPath(); m.trail.forEach(([x, y], k) => { const o = Math.sin(k * 1.6 + t * 6) * 2; k ? ctx.lineTo(x + o, y - o) : ctx.moveTo(x, y); }); ctx.stroke(); }
    for (const p of proteins) { const a = Math.max(0, 1 - p.age / 520); ctx.globalAlpha = .4 + .6 * a; ctx.strokeStyle = C.protein; ctx.lineWidth = 1.5;
      ctx.beginPath(); for (let k = 0; k <= 10; k++) { const ang = p.rot + k * .9, r = 2 + (k % 3); const x = p.x + Math.cos(ang) * r, y = p.y + Math.sin(ang) * r; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.globalAlpha = 1; }

    // plasma membrane: lipid bilayer
    ctx.strokeStyle = C.membrane; ctx.lineWidth = 1.6; blob(cell, a => cellR(a) + 2); ctx.stroke(); ctx.lineWidth = 1; blob(cell, a => cellR(a) - 2.5); ctx.stroke();

    // EGFR receptors spanning the membrane
    for (const r of receptors) {
      const [x0, y0] = recPos(r, -5), [x1, y1] = recPos(r, 7), [x2, y2] = recPos(r, 10);
      const col = r.state === 'active' ? '#1F4F8F' : r.state === 'blocked' ? '#A8B6C6' : '#5F7FA6';
      ctx.strokeStyle = col; ctx.lineWidth = r.state === 'active' ? 2.6 : 2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      const px = -Math.sin(r.a) * 4, py = Math.cos(r.a) * 4;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 + px, y2 + py); ctx.moveTo(x1, y1); ctx.lineTo(x2 - px, y2 - py); ctx.stroke();
      if (r.state === 'active') { ctx.fillStyle = 'rgba(42,92,154,.18)'; ctx.beginPath(); ctx.arc(x1, y1, 9, 0, TAU); ctx.fill(); ctx.fillStyle = C.ligand; ctx.beginPath(); ctx.arc(x2, y2, 2.6, 0, TAU); ctx.fill(); }
      if (r.state === 'blocked') hex(x2, y2, 3.6, 0, C.drug);
      if (r.mutant) { ctx.strokeStyle = C.drug; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(x0, y0, 3.2, 0, TAU); ctx.stroke(); }
    }
  }
  function hex(x, y, r, rot, col) { ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = rot + k * TAU / 6; k ? ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r) : ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } ctx.closePath(); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke(); }

  /* ---------- readouts ---------- */
  function readouts() {
    const n = receptors.length, active = receptors.filter(r => r.state === 'active').length, mut = receptors.filter(r => r.mutant).length;
    const erk = Math.min(1, hits.length / 10), mutFrac = mut / n;
    let state, note;
    if (!drugOn) { state = erk > .3 ? 'Proliferating' : 'Quiet'; note = erk > .3 ? 'ERK signal reaches the nucleus and switches on growth genes.' : 'Little growth signal. Click around the cell to add EGF.'; }
    else if (mutFrac > .3 && erk > .35) { state = 'Resistant'; note = 'Mutant receptors ignore the drug, so signalling has come back.'; }
    else if (erk < .25) { state = 'Drug-tolerant'; note = 'Osimertinib blocks most receptors. Signal is low, but the cell is still there.'; }
    else { state = 'Responding'; note = 'The drug is binding receptors and the signal is falling.'; }
    $('#vcState').textContent = state; $('#vcNote').textContent = note;
    $('#vcActive').textContent = `${active} / ${n}`; $('#vcMut').textContent = `${Math.round(mutFrac * 100)}%`;
    $('#vcErk').style.width = `${Math.round(erk * 100)}%`; $('#vcErkVal').textContent = `${Math.round(erk * 100)}%`;
  }

  /* ---------- loop ---------- */
  function loop() {
    if (!visible || paused) { running = false; return; }
    step(); draw(); if (frame % 12 === 0) readouts();
    requestAnimationFrame(loop);
  }
  function kick() { if (!running && visible && !paused) { running = true; requestAnimationFrame(loop); } }

  /* ---------- interaction ---------- */
  canvas.addEventListener('click', e => { const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (!inCell(x, y)) addEGF(10, x, y); if (paused) { step(); draw(); readouts(); } });
  canvas.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let label = '';
    const near = (arr, d) => arr.find(p => Math.hypot(p.x - x, p.y - y) < d);
    const rec = receptors.find(q => { const [a, b] = recPos(q, 4); return Math.hypot(a - x, b - y) < 10; });
    if (rec) label = rec.mutant ? 'EGFR with a resistance mutation: osimertinib no longer binds' : rec.state === 'active' ? 'EGFR bound to EGF: switched on, sending signals inward' : rec.state === 'blocked' ? 'EGFR blocked by osimertinib' : 'EGFR receptor, waiting for EGF';
    else if (near(ligands, 7)) label = 'EGF (growth factor)';
    else if (near(drugs, 8)) label = 'Osimertinib (EGFR inhibitor)';
    else if (near(signals, 7)) label = 'Kinase signal on its way to the nucleus (RAS → RAF → MEK → ERK)';
    else if (mrnas.find(m => Math.hypot(m.x - x, m.y - y) < 9)) label = 'mRNA leaving the nucleus to be translated';
    else if (near(proteins, 7)) label = 'Newly made protein';
    else if (inNuc(x, y)) label = 'Nucleus: ERK arrives here and turns on growth genes';
    else if (mitos.find(m => Math.hypot(m.x - x, m.y - y) < m.l * .55)) label = 'Mitochondrion';
    else if (inCell(x, y)) label = 'Cytoplasm';
    else label = 'Click to release EGF here';
    tip.textContent = label; tip.hidden = false; tip.style.left = `${Math.min(x + 14, W - 230)}px`; tip.style.top = `${y + 14}px`;
  });
  canvas.addEventListener('pointerleave', () => { tip.hidden = true; });

  $('#vcEGF').addEventListener('click', () => { addEGF(26); kick(); });
  const drugBtn = $('#vcDrug');
  drugBtn.addEventListener('click', () => { drugOn = !drugOn; if (drugOn) addDrug(40); else drugs = [];
    drugBtn.textContent = drugOn ? 'Wash out osimertinib' : 'Add osimertinib'; drugBtn.setAttribute('aria-pressed', drugOn); readouts(); kick(); });
  const playBtn = $('#vcPlay');
  const setPlay = () => { playBtn.textContent = paused ? 'Play' : 'Pause'; playBtn.setAttribute('aria-pressed', !paused); };
  playBtn.addEventListener('click', () => { paused = !paused; setPlay(); kick(); });
  $('#vcReset').addEventListener('click', () => { ligands = []; drugs = []; signals = []; mrnas = []; proteins = []; hits = []; resistantCount = 0; drugOn = false;
    drugBtn.textContent = 'Add osimertinib'; drugBtn.setAttribute('aria-pressed', false); makeReceptors(); addEGF(12); draw(); readouts(); kick(); });
  const slider = $('#vcLevel');
  slider.addEventListener('input', () => { egfrLevel = slider.value / 100; $('#vcLevelVal').textContent = `${slider.value}%`;
    resistantCount = receptors.filter(r => r.mutant).length; makeReceptors(); draw(); readouts(); });

  new ResizeObserver(() => { size(); draw(); }).observe(canvas);
  new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; kick(); }), { threshold: .15 }).observe(canvas);
  size(); addEGF(14); setPlay(); draw(); readouts();
})();
