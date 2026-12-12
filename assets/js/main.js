/* Portfolio of Phan Hoang Nam. Text comes from content.js; this file draws the page and its effects. */
{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* small SVG illustrations for projects */
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
function art(kind){
  const r=rng(kind.length*97+13);let g='';
  if(kind==='cells'){const C=[[70,60,'#5B8FD6'],[170,70,'#A9C9EE'],[120,135,'#8DA4BF'],[230,140,'#7FA9E0']];
    C.forEach(([x,y,c])=>{for(let i=0;i<26;i++)g+=`<circle cx="${(x+(r()-.5)*60).toFixed(1)}" cy="${(y+(r()-.5)*44).toFixed(1)}" r="3.2" fill="${c}" opacity=".85"/>`})}
  if(kind==='spatial'){for(let i=0;i<15;i++)for(let j=0;j<10;j++){const d=Math.hypot(i-10,j-5);g+=`<rect x="${12+i*18.5}" y="${8+j*18.5}" width="15" height="15" rx="3" fill="${d<3?'#5B8FD6':d<5?'#BFD6F0':'#E4EEF9'}"/>`}
    g+='<path d="M20 170 C90 120 140 160 290 40" stroke="#8DA4BF" stroke-width="3" fill="none"/>'}
  if(kind==='bars'){[['Tumour',[.45,.2,.2,.15]],['Normal',[.15,.25,.35,.25]]].forEach(([n,p],k)=>{let x=40;p.forEach((v,i)=>{const w=v*230;g+=`<rect x="${x}" y="${50+k*60}" width="${w-2}" height="40" fill="${['#5B8FD6','#8DA4BF','#A9C9EE','#C9D3E0'][i]}"/>`;x+=w});g+=`<text x="40" y="${44+k*60}" fill="#5A6B82" font-size="11" font-family="sans-serif">${n}</text>`})}
  if(kind==='grid'){for(let i=0;i<8;i++)for(let j=0;j<5;j++){const on=r()>.35;g+=`<rect x="${24+i*33}" y="${18+j*34}" width="26" height="26" rx="5" fill="${on?'#5B8FD6':'#E4EEF9'}" opacity="${on?.4+r()*.6:1}"/>`}}
  if(kind==='video'){g+='<rect x="30" y="20" width="240" height="120" rx="8" fill="#DCE8F6"/><path d="M135 60l40 20-40 20z" fill="#A9C9EE"/>';
    let x=30;[50,30,70,40,50].forEach((w,i)=>{g+=`<rect x="${x}" y="156" width="${w-3}" height="14" rx="3" fill="${['#5B8FD6','#8DA4BF','#A9C9EE','#5B8FD6','#7FA9E0'][i]}"/>`;x+=w})}
  if(kind==='genome'){const cx0=150,cy0=100;g+=`<circle cx="${cx0}" cy="${cy0}" r="70" fill="none" stroke="#DCE8F6" stroke-width="16"/>`;
    for(let i=0;i<34;i++){const a0=i/34*6.283,a1=a0+.12,c=r()>.8?'#8DA4BF':r()>.5?'#5B8FD6':'#A9C9EE';g+=`<path d="M${cx0+70*Math.cos(a0)} ${cy0+70*Math.sin(a0)} A70 70 0 0 1 ${cx0+70*Math.cos(a1)} ${cy0+70*Math.sin(a1)}" stroke="${c}" stroke-width="16" fill="none"/>`}
    g+=`<circle cx="${cx0}" cy="${cy0}" r="40" fill="none" stroke="#9DB7D6" stroke-width="2" stroke-dasharray="4 5"/>`}
  if(kind==='protein'){let d='M30 100';for(let i=0;i<12;i++)d+=` q 10 ${i%2?-60:60} 20 0`;g+=`<path d="${d}" stroke="#5B8FD6" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="180" cy="60" r="10" fill="#8DA4BF"/><circle cx="196" cy="70" r="7" fill="#8DA4BF"/><circle cx="170" cy="74" r="6" fill="#8DA4BF"/>`}
  return `<svg viewBox="0 0 300 200" role="img" aria-label="Illustration">${g}</svg>`;
}

/* ---------- fill the page from content.js ---------- */
const S = window.SITE || {};
const $ = id => document.getElementById(id);
const set = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };
const two = t => `${t[0]}<br><span>${t[1] || ''}</span>`;
const bold = txt => S.highlightName ? txt.split(S.highlightName).join(`<b style="color:var(--ink)">${S.highlightName}</b>`) : txt;
const silhouette = `<svg viewBox="0 0 400 500" role="img" aria-label="Placeholder for a portrait">
<path d="M200 90c50 0 84 38 84 92s-34 104-84 104-84-50-84-104 34-92 84-92z" fill="#DCE8F6"/><path d="M168 278h64v40h-64z" fill="#DCE8F6"/>
<path d="M30 500c8-112 78-172 170-172s162 60 170 172z" fill="#DCE8F6"/>
<path d="M200 90c50 0 84 38 84 92s-34 104-84 104-84-50-84-104 34-92 84-92zM30 500c8-112 78-172 170-172s162 60 170 172" fill="none" stroke="#9DB7D6" stroke-width="2" stroke-dasharray="7 7"/>
<text x="200" y="440" text-anchor="middle" fill="#5A6B82" font-size="15" font-family="Be Vietnam Pro, sans-serif">Add your photo in content.js</text></svg>`;

set('greeting', S.greeting || '');
set('name1', (S.name || [])[0] || '');
set('name2', (S.name || [])[1] || '');
set('role', S.role || '');
set('lead', S.lead || '');
set('bigword', (S.bigWord || []).join('<br>'));
set('portrait', S.photo ? `<img src="${S.photo}" alt="Portrait of ${(S.name || []).join(' ')}">` : silhouette);
const cvBtn = $('cvbtn'); if (S.cv) cvBtn.href = S.cv; else cvBtn.classList.add('hidden');
set('facts', (S.quickFacts || []).map(f => `<li><b>${f.label}</b><span>${f.text}</span></li>`).join(''));
const half = (S.marquee || []).map(w => `<span>${w}</span><i>/</i>`).join('');
set('track', half + half);

const A = S.about || {};
set('aboutTitle', two(A.title || ['', '']));
set('aboutText', (A.paragraphs || []).map(p => `<p>${p}</p>`).join(''));
set('steps', (A.steps || []).map(x => `<div><h3>${x.title}</h3><p>${x.text}</p></div>`).join(''));

const fig = w => w.image ? `<img class="pfig" src="${w.image}" alt="${w.imageAlt || ''}" loading="lazy">` : art(w.art || 'cells');
const work = S.projects || [];
set('counter', String(work.length).padStart(2, '0'));
set('worklist', work.map((w, i) => `<div class="item" data-i="${i}">
<button aria-expanded="false" aria-controls="d${i}"><h3>${w.title}</h3><span style="display:flex;align-items:center;gap:18px"><span class="meta">${w.meta || ''}</span><span class="plus" aria-hidden="true">+</span></span></button>
<div class="detail" id="d${i}"><div><div class="dgrid">${fig(w)}<div><p>${w.text || ''}</p><div class="tags">${(w.tags || []).map(x => `<span>${x}</span>`).join('')}</div>${w.link ? `<p style="margin-top:14px"><a href="${w.link}">Open project</a></p>` : ''}</div></div></div></div></div>`).join(''));

const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmt = d => { if (!d) return 'Present'; const [y, m] = d.split('-'); return m ? `${MON[+m - 1]} ${y}` : y; };
const months = d => { const [y, m] = d.split('-').map(Number); return y * 12 + (m ? m - 1 : 0); };
const dur = (a, b) => { const now = new Date(); const end = b ? months(b) + (b.includes('-') ? 1 : 12) : now.getFullYear() * 12 + now.getMonth() + 1;
  const n = Math.max(1, end - months(a)); const y = Math.floor(n / 12), m = n % 12;
  return [y ? `${y} yr${y > 1 ? 's' : ''}` : '', m ? `${m} mo${m > 1 ? 's' : ''}` : ''].filter(Boolean).join(' '); };
const logo = l => l && /\.(png|jpe?g|svg|webp)$/i.test(l) ? `<img src="${l}" alt="">` : (l || '');
const span = (a, b) => `${fmt(a)} – ${fmt(b)} · ${dur(a, b)}`;
set('vcTitle', two((S.virtualCell || {}).title || ['Virtual', 'cell.']));
set('vcIntro', (S.virtualCell || {}).intro || '');
set('vcNoteSmall', (S.virtualCell || {}).note || '');
const VM = (S.virtualCell || {}).model;
if (VM) set('vcModel', `<div class="vm-head"><small>The model behind it</small><h3>${VM.name}</h3><p>${VM.status}</p></div>
<ol class="vm-mods">${(VM.modules || []).map(m => `<li><b>${m.name}</b><span>${m.text}</span></li>`).join('')}</ol>
<div class="vm-q"><small>Questions it is designed to answer</small><ul>${(VM.questions || []).map(q => `<li>${q}</li>`).join('')}</ul></div>`);
set('experience', (S.experience || []).map(e => `<div class="li-entry"><div class="li-logo" aria-hidden="true">${logo(e.logo)}</div><div class="li-body">
<p class="li-role">${e.role}</p><p class="li-org">${e.org}${e.type ? ` · ${e.type}` : ''}</p><p class="li-meta">${span(e.start, e.end)}</p>${e.location ? `<p class="li-meta">${e.location}</p>` : ''}
${(e.points || []).length ? `<ul class="li-points">${e.points.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${(e.skills || []).length ? `<p class="li-skills"><b>Skills:</b> ${e.skills.join(' · ')}</p>` : ''}</div></div>`).join(''));
set('education', (S.education || []).map(e => `<div class="li-entry"><div class="li-logo" aria-hidden="true">${logo(e.logo)}</div><div class="li-body">
<p class="li-role">${e.school}</p><p class="li-org">${e.degree}</p><p class="li-meta">${fmt(e.start)} – ${fmt(e.end)}</p>${e.note ? `<p class="li-meta">${e.note}</p>` : ''}</div></div>`).join(''));
set('volunteering', (S.volunteering || []).map(e => `<div class="li-entry"><div class="li-logo" aria-hidden="true">${logo(e.logo)}</div><div class="li-body">
<p class="li-role">${e.role}</p><p class="li-org">${e.org}</p><p class="li-meta">${fmt(e.start)} – ${fmt(e.end)}</p></div></div>`).join(''));
set('dataTypes', (S.dataTypes || []).map(x => `<span>${x}</span>`).join(''));
set('tools', (S.tools || []).map(x => `<span>${x}</span>`).join(''));

const pubRow = p => `<div class="pub"><span class="yr">${p.year}</span><div><h3>${p.title}</h3><p>${bold(p.authors || '')} · ${p.venue || ''}${p.doi ? ` · <a href="https://doi.org/${p.doi}">DOI</a>` : ''}</p></div></div>`;
set('pubList', (S.publications || []).map(pubRow).join(''));
set('confList', (S.conference || []).map(pubRow).join(''));
set('awardList', (S.awards || []).map(a => `<article class="award rv">
<figure class="award-fig">${a.image ? `<a href="${a.image}" target="_blank" rel="noopener"><img src="${a.image}" alt="${a.alt || a.title}" loading="lazy" width="960" height="600"></a>` : ''}<span class="award-rank">${a.rank || ''}</span></figure>
<div class="award-body"><p class="award-when">${a.when || ''}</p><h3>${a.title}</h3><p class="award-org">${a.org || ''}</p>${a.text ? `<p class="award-text">${a.text}</p>` : ''}${a.link ? `<a class="award-link" href="${a.link.url}"${/^https?:/.test(a.link.url) ? ' target="_blank" rel="noopener"' : ''}>${a.link.text} ${/^https?:/.test(a.link.url) ? '↗' : '→'}</a>` : ''}</div>
</article>`).join(''));
set('schList', (S.scholarships || []).map(s => `<div class="pub"><span class="yr">${s.year}</span><div><h3>${s.title}</h3><p>${s.text}</p></div></div>`).join(''));
set('outside', S.outside || '');

const intro = $('notesIntro'); if (S.notesIntro) intro.innerHTML = S.notesIntro; else intro.classList.add('hidden');
/* paper notes: posts live in Google Docs and are synced into notes/index.json */
let reading = [], topic = 'All';
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const drawReading = () => {
  const topics = ['All', ...new Set(reading.flatMap(r => r.tags || []))];
  set('rfilter', topics.map(tp => `<button type="button" aria-pressed="${tp === topic}" data-t="${esc(tp)}">${esc(tp)}${tp === 'All' ? ` (${reading.length})` : ''}</button>`).join(''));
  set('rlist', reading.filter(r => topic === 'All' || (r.tags || []).includes(topic)).map(r => `<article class="rcard">
<div class="rtags">${(r.tags || []).map(x => `<span>${esc(x)}</span>`).join('')}</div>
<h3><a href="note.html?p=${encodeURIComponent(r.slug)}">${esc(r.title)}</a></h3>
<p class="rmeta">${esc(r.authors)} · <em>${esc(r.journal)}</em> ${esc(r.year)}</p>
<p>${esc(r.summary)}</p>
<p class="rmore"><a href="note.html?p=${encodeURIComponent(r.slug)}">Read the note</a></p></article>`).join(''));
};
fetch('notes/index.json', { cache: 'no-cache' }).then(r => r.json()).then(d => { reading = d; drawReading(); })
  .catch(() => set('rlist', '<p class="note">Notes could not be loaded here. Open the site from its web address to see them.</p>'));
$('rfilter').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; topic = b.dataset.t; drawReading(); });

const C = S.contact || {};
set('contactTitle', two(C.title || ['', '']));
set('contactText', C.text || '');
set('clist', [C.email ? `<a href="mailto:${C.email}"><span>Email</span><b>${C.email}</b></a>` : '']
  .concat((C.links || []).map(l => `<a href="${l.url}"><span>${l.label}</span><b>${l.text}</b></a>`))
  .concat(C.location ? [`<div><span>Based in</span><b>${C.location}</b></div>`] : []).join(''));
set('copy', `© ${new Date().getFullYear()} ${(S.name || []).join(' ')}`);

/* ---------- project list: open/close and hover preview ---------- */
const list = $('worklist');
list.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const it = b.parentElement; const o = it.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
const pv = $('preview');
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  list.addEventListener('pointermove', e => { const it = e.target.closest('.item'); if (!it || it.classList.contains('open')) { pv.classList.remove('on'); return; }
    const i = +it.dataset.i; if (pv.dataset.i != i) { pv.innerHTML = fig(work[i]); pv.dataset.i = i; }
    pv.style.left = e.clientX + 150 + 'px'; pv.style.top = e.clientY + 'px'; pv.classList.add('on'); });
  list.addEventListener('pointerleave', () => pv.classList.remove('on'));
}

/* ---------- mobile menu ---------- */
const navEl = document.querySelector('.nav'), menuBtn = $('menu');
menuBtn.addEventListener('click', () => { const o = navEl.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); menuBtn.textContent = o ? 'Close' : 'Menu'; });
$('navlinks').addEventListener('click', e => { if (e.target.closest('a')) { navEl.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); menuBtn.textContent = 'Menu'; } });

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

/* ---------- giant word parallax ---------- */
const big = $('bigword');
if (!reduce) addEventListener('scroll', () => { const y = scrollY; if (y < innerHeight * 1.2) big.style.transform = `translate(-50%,calc(-50% + ${y * .3}px))`; }, { passive: true });

/* cell field: drifting particles that avoid the pointer; in the contact band they act out the central dogma,
   folding from a DNA double helix into a single RNA strand and then into a folded protein, on a loop */
const cv=document.getElementById('field'),cx=cv.getContext('2d');
let W=0,H=0,dpr=1,P=[],mx=-999,my=-999,helix=false,phase=0,t0=0;
const cols=['#2A5C9A','#5B8FD6','#7FA9E0','#A9C9EE','#8DA4BF'];
const STAGES=['DNA','RNA','Protein'],STAGE_MS=4200;
function size(){dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
  const n=W<700?44:84;while(P.length<n)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:1.2+Math.random()*2.2,c:cols[P.length%cols.length]});P.length=n}
size();addEventListener('resize',size);
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
const hio=new IntersectionObserver(es=>es.forEach(e=>{const on=e.isIntersecting&&innerWidth>860;if(on&&!helix)t0=performance.now();helix=on}),{threshold:.35});
hio.observe(document.getElementById('contact'));
function target(i,n,stage,g){
  const t=i/(n-1);
  if(stage===0){const m=Math.ceil(n/2),s=i%2,k=Math.floor(i/2),u=k/(m-1||1),a=u*Math.PI*4+phase+s*Math.PI;return [g.cx+g.R*Math.sin(a),g.top+u*g.span,Math.cos(a)]}
  if(stage===1){const a=t*Math.PI*5+phase;return [g.cx+g.R*.75*Math.sin(a)+g.R*.25*Math.sin(t*Math.PI*13),g.top+t*g.span,Math.cos(a)]}
  const [X,Y,Z]=proteinShape(n)[i],u=g.R*1.15,f=.55*Math.sin(phase*.5);
  return [g.cx+(X*Math.cos(f)+Z*Math.sin(f))*u,g.top+g.span/2+Y*u,-X*Math.sin(f)+Z*Math.cos(f)];
}
/* a small three-helix bundle: coiled alpha helices joined by loops, like a ribbon diagram */
let protCache=null;
function proteinShape(n){
  if(protCache&&protCache.length===n)return protCache;
  const pts=[],h=Math.round(n*.26),l=Math.max(3,Math.round(n*.07));
  const helix=(xc,y0,y1,c)=>{for(let k=0;k<c;k++){const a=k*1.9;pts.push([xc+.24*Math.sin(a),y0+(y1-y0)*k/(c-1),.24*Math.cos(a)])}};
  const loop=(x0,y0,x1,y1,by,c)=>{for(let k=1;k<=c;k++){const t=k/(c+1),cx0=(x0+x1)/2,cy0=by;pts.push([(1-t)**2*x0+2*(1-t)*t*cx0+t*t*x1,(1-t)**2*y0+2*(1-t)*t*cy0+t*t*y1,0])}};
  helix(-.8,-1.3,1,h);loop(-.8,1,0,1,1.7,l);helix(0,1,-1.3,h);loop(0,-1.3,.8,-1.3,-2,l);helix(.8,-1.3,1,h);
  const rest=n-pts.length;for(let k=1;k<=rest;k++){const a=k/rest*Math.PI*1.2;pts.push([.8-.5*Math.sin(a),1+.55*(1-Math.cos(a)),0])}
  protCache=pts.slice(0,n);return protCache;
}
function frame(){
  cx.clearRect(0,0,W,H);phase+=.012;
  const n=P.length,span=Math.min(H*.66,560),g={span,top:(H-span)/2-14,cx:W>860?Math.min(W*.74,W/2+420):W*.86,R:W>860?80:34};
  const stage=helix?Math.floor((performance.now()-t0)/STAGE_MS)%3:-1;
  P.forEach((p,i)=>{
    if(helix){const [tx,ty,z]=target(i,n,stage,g);p.z=z;p.x+=(tx-p.x)*.06;p.y+=(ty-p.y)*.06}
    else{p.z=0;p.x+=p.vx;p.y+=p.vy;if(p.x<-10)p.x=W+10;if(p.x>W+10)p.x=-10;if(p.y<-10)p.y=H+10;if(p.y>H+10)p.y=-10;
      const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<130&&d>0){p.x+=dx/d*1.6;p.y+=dy/d*1.6}}});
  if(helix){
    cx.lineWidth=1.2;
    if(stage===0){for(let i=0;i+1<n;i+=2){const a=P[i],b=P[i+1];cx.strokeStyle=`rgba(42,92,154,${.10+.18*(1-Math.abs(a.z))})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
    else{cx.strokeStyle=stage===1?'rgba(42,92,154,.28)':'rgba(42,92,154,.34)';cx.lineWidth=stage===1?1.4:2;cx.beginPath();cx.moveTo(P[0].x,P[0].y);for(let i=1;i<n-1;i++){const mxp=(P[i].x+P[i+1].x)/2,myp=(P[i].y+P[i+1].y)/2;cx.quadraticCurveTo(P[i].x,P[i].y,mxp,myp)}cx.lineTo(P[n-1].x,P[n-1].y);cx.stroke()}
    // stage label: DNA → RNA → Protein, current step highlighted
    cx.font="500 13px 'IBM Plex Mono', monospace";cx.textBaseline='middle';
    const parts=[];STAGES.forEach((w,k)=>{parts.push([w,k===stage]);if(k<2)parts.push(['→',false])});
    const widths=parts.map(([w])=>cx.measureText(w).width+12),total=widths.reduce((a,b)=>a+b,0);let x=g.cx-total/2;const y=g.top+g.span+40;
    parts.forEach(([w,on],k)=>{cx.fillStyle=on?'#2A5C9A':'#8DA4BF';cx.font=(on?"700":"500")+" 13px 'IBM Plex Mono', monospace";cx.fillText(w,x+6,y);x+=widths[k]});
  }
  P.forEach(p=>{const s=helix?1+.6*(p.z+1)/2:1;cx.globalAlpha=helix?.45+.55*(p.z+1)/2:.75;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r*s,0,6.283);cx.fill()});
  cx.globalAlpha=1;
  if(!reduce&&!document.hidden)requestAnimationFrame(frame);else running=false;
}
let running=true;frame();
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!reduce&&!running){running=true;requestAnimationFrame(frame)}});
}
