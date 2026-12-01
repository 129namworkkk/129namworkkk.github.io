/* Portfolio of Phan Hoang Nam. Text comes from content.js; this file draws the page and its effects. */
{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* small SVG illustrations for projects */
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
function art(kind){
  const r=rng(kind.length*97+13);let g='';
  if(kind==='cells'){const C=[[70,60,'#2f6bff'],[170,70,'#86a8ff'],[120,135,'#ff7a90'],[230,140,'#5b8cff']];
    C.forEach(([x,y,c])=>{for(let i=0;i<26;i++)g+=`<circle cx="${(x+(r()-.5)*60).toFixed(1)}" cy="${(y+(r()-.5)*44).toFixed(1)}" r="3.2" fill="${c}" opacity=".85"/>`})}
  if(kind==='spatial'){for(let i=0;i<15;i++)for(let j=0;j<10;j++){const d=Math.hypot(i-10,j-5);g+=`<rect x="${12+i*18.5}" y="${8+j*18.5}" width="15" height="15" rx="3" fill="${d<3?'#2f6bff':d<5?'#2a3a66':'#182033'}"/>`}
    g+='<path d="M20 170 C90 120 140 160 290 40" stroke="#ff7a90" stroke-width="3" fill="none"/>'}
  if(kind==='bars'){[['Tumour',[.45,.2,.2,.15]],['Normal',[.15,.25,.35,.25]]].forEach(([n,p],k)=>{let x=40;p.forEach((v,i)=>{const w=v*230;g+=`<rect x="${x}" y="${50+k*60}" width="${w-2}" height="40" fill="${['#2f6bff','#ff7a90','#86a8ff','#3d4a6b'][i]}"/>`;x+=w});g+=`<text x="40" y="${44+k*60}" fill="#9aa3b5" font-size="11" font-family="sans-serif">${n}</text>`})}
  if(kind==='grid'){for(let i=0;i<8;i++)for(let j=0;j<5;j++){const on=r()>.35;g+=`<rect x="${24+i*33}" y="${18+j*34}" width="26" height="26" rx="5" fill="${on?'#2f6bff':'#1c2436'}" opacity="${on?.4+r()*.6:1}"/>`}}
  if(kind==='video'){g+='<rect x="30" y="20" width="240" height="120" rx="8" fill="#141b2b"/><path d="M135 60l40 20-40 20z" fill="#86a8ff"/>';
    let x=30;[50,30,70,40,50].forEach((w,i)=>{g+=`<rect x="${x}" y="156" width="${w-3}" height="14" rx="3" fill="${['#2f6bff','#ff7a90','#86a8ff','#2f6bff','#5b8cff'][i]}"/>`;x+=w})}
  if(kind==='genome'){const cx0=150,cy0=100;g+=`<circle cx="${cx0}" cy="${cy0}" r="70" fill="none" stroke="#1d2741" stroke-width="16"/>`;
    for(let i=0;i<34;i++){const a0=i/34*6.283,a1=a0+.12,c=r()>.8?'#ff7a90':r()>.5?'#2f6bff':'#86a8ff';g+=`<path d="M${cx0+70*Math.cos(a0)} ${cy0+70*Math.sin(a0)} A70 70 0 0 1 ${cx0+70*Math.cos(a1)} ${cy0+70*Math.sin(a1)}" stroke="${c}" stroke-width="16" fill="none"/>`}
    g+=`<circle cx="${cx0}" cy="${cy0}" r="40" fill="none" stroke="#2a3550" stroke-width="2" stroke-dasharray="4 5"/>`}
  if(kind==='protein'){let d='M30 100';for(let i=0;i<12;i++)d+=` q 10 ${i%2?-60:60} 20 0`;g+=`<path d="${d}" stroke="#2f6bff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="180" cy="60" r="10" fill="#ff7a90"/><circle cx="196" cy="70" r="7" fill="#ff7a90"/><circle cx="170" cy="74" r="6" fill="#ff7a90"/>`}
  return `<svg viewBox="0 0 300 200" role="img" aria-label="Illustration">${g}</svg>`;
}

/* ---------- fill the page from content.js ---------- */
const S = window.SITE || {};
const $ = id => document.getElementById(id);
const set = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };
const two = t => `${t[0]}<br><span>${t[1] || ''}</span>`;
const bold = txt => S.highlightName ? txt.split(S.highlightName).join(`<b style="color:var(--ink)">${S.highlightName}</b>`) : txt;
const silhouette = `<svg viewBox="0 0 400 500" role="img" aria-label="Placeholder for a portrait">
<path d="M200 90c50 0 84 38 84 92s-34 104-84 104-84-50-84-104 34-92 84-92z" fill="#141a26"/><path d="M168 278h64v40h-64z" fill="#141a26"/>
<path d="M30 500c8-112 78-172 170-172s162 60 170 172z" fill="#141a26"/>
<path d="M200 90c50 0 84 38 84 92s-34 104-84 104-84-50-84-104 34-92 84-92zM30 500c8-112 78-172 170-172s162 60 170 172" fill="none" stroke="#34405a" stroke-width="2" stroke-dasharray="7 7"/>
<text x="200" y="440" text-anchor="middle" fill="#8f99ad" font-size="15" font-family="Be Vietnam Pro, sans-serif">Add your photo in content.js</text></svg>`;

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

const work = S.projects || [];
set('counter', String(work.length).padStart(2, '0'));
set('worklist', work.map((w, i) => `<div class="item" data-i="${i}">
<button aria-expanded="false" aria-controls="d${i}"><h3>${w.title}</h3><span style="display:flex;align-items:center;gap:18px"><span class="meta">${w.meta || ''}</span><span class="plus" aria-hidden="true">+</span></span></button>
<div class="detail" id="d${i}"><div><div class="dgrid">${art(w.art || 'cells')}<div><p>${w.text || ''}</p><div class="tags">${(w.tags || []).map(x => `<span>${x}</span>`).join('')}</div>${w.link ? `<p style="margin-top:14px"><a href="${w.link}">Open project</a></p>` : ''}</div></div></div></div></div>`).join(''));

set('timeline', (S.timeline || []).map(t => `<div><small>${t.when}</small><h3>${t.title}</h3><p>${t.text}</p></div>`).join(''));
set('dataTypes', (S.dataTypes || []).map(x => `<span>${x}</span>`).join(''));
set('tools', (S.tools || []).map(x => `<span>${x}</span>`).join(''));

const pubRow = p => `<div class="pub"><span class="yr">${p.year}</span><div><h3>${p.title}</h3><p>${bold(p.authors || '')} · ${p.venue || ''}${p.doi ? ` · <a href="https://doi.org/${p.doi}">DOI</a>` : ''}</p></div></div>`;
set('pubList', (S.publications || []).map(pubRow).join(''));
set('confList', (S.conference || []).map(pubRow).join(''));
set('schList', (S.scholarships || []).map(s => `<div class="pub"><span class="yr">${s.year}</span><div><h3>${s.title}</h3><p>${s.text}</p></div></div>`).join(''));
set('outside', S.outside || '');

set('notesIntro', S.notesIntro || '');
set('cards', (S.notes || []).map(n => `<a class="card" href="${n.link || '#notes'}"><small>${n.topic}</small><h3>${n.title}</h3><p>${[n.meta, n.link ? 'Read' : 'Coming soon'].filter(Boolean).join(' · ')}</p></a>`).join(''));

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
    const i = +it.dataset.i; if (pv.dataset.i != i) { pv.innerHTML = art(work[i].art || 'cells'); pv.dataset.i = i; }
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

/* cell field: drifting particles that avoid the pointer and form a DNA helix in the contact band */
const cv=document.getElementById('field'),cx=cv.getContext('2d');
let W=0,H=0,dpr=1,P=[],mx=-999,my=-999,helix=false,phase=0;
const cols=['#2f6bff','#2f6bff','#86a8ff','#f2f4f8','#ff7a90'];
function size(){dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
  const n=W<700?44:84;while(P.length<n)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:1.2+Math.random()*2.2,c:cols[P.length%cols.length]});P.length=n}
size();addEventListener('resize',size);
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
const hio=new IntersectionObserver(es=>es.forEach(e=>helix=e.isIntersecting&&innerWidth>860),{threshold:.35});
hio.observe(document.getElementById('contact'));
function frame(){
  cx.clearRect(0,0,W,H);phase+=.012;
  const n=P.length,m=Math.ceil(n/2),span=Math.min(H*.72,600),top=(H-span)/2,cxp=W>860?Math.min(W*.74,W/2+420):W*.86,R=W>860?80:34;
  const pos=[];
  P.forEach((p,i)=>{
    if(helix){const s=i%2,k=Math.floor(i/2),t=k/(m-1||1),a=t*Math.PI*4+phase+s*Math.PI;
      p.tx=cxp+R*Math.sin(a);p.ty=top+t*span;p.z=Math.cos(a);p.x+=(p.tx-p.x)*.06;p.y+=(p.ty-p.y)*.06}
    else{p.z=0;p.x+=p.vx;p.y+=p.vy;if(p.x<-10)p.x=W+10;if(p.x>W+10)p.x=-10;if(p.y<-10)p.y=H+10;if(p.y>H+10)p.y=-10;
      const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<130&&d>0){p.x+=dx/d*1.6;p.y+=dy/d*1.6}}
    pos[i]=p});
  if(helix){cx.lineWidth=1.2;for(let i=0;i+1<n;i+=2){const a=P[i],b=P[i+1];cx.strokeStyle=`rgba(134,168,255,${.12+.18*(1-Math.abs(a.z))})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
  P.forEach(p=>{const s=helix?1+.6*(p.z+1)/2:1;cx.globalAlpha=helix?.45+.55*(p.z+1)/2:.75;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r*s,0,6.283);cx.fill()});
  cx.globalAlpha=1;
  if(!reduce&&!document.hidden)requestAnimationFrame(frame);else running=false;
}
let running=true;frame();
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!reduce&&!running){running=true;requestAnimationFrame(frame)}});
}
