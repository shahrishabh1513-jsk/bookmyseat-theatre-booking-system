'use strict';
/* BookMySeat — vanilla JS. All data is local/demo (no backend). */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};

/* ---------- DATA (ratings, durations & languages are sample values — edit freely) ---------- */
const MOVIES=[
 {id:1,t:'Ramayana: Rise of a Legend',g:['Fantasy','Adventure'],l:'Hindi',d:'2h 52m',r:8.6,c:['#b4541a','#2a0f3a'],desc:'An epic retelling of the journey of Rama, with grand battles and timeless devotion.'},
 {id:2,t:'Gunmaaster G9',g:['Action'],l:'Hindi',d:'2h 18m',r:7.8,c:['#c4161c','#10131f'],tag:'New release',desc:'A retired agent returns for one last mission where every bullet counts.'},
 {id:3,t:'Udta Teer',g:['Spy','Comedy'],l:'Hindi',d:'2h 05m',r:7.4,c:['#1b8fb0','#16213a'],desc:'A clumsy spy with a legendary reputation stumbles into a global conspiracy.'},
 {id:4,t:'Kaali Kheti',g:['Horror','Thriller'],l:'Hindi',d:'2h 01m',r:7.7,c:['#243b20','#050805'],desc:'A village farm yields a harvest nobody should ever reap.'},
 {id:5,t:'Hexed',g:['Horror'],l:'English',d:'1h 49m',r:6.9,c:['#5a1f6b','#0a0310'],desc:'A cursed heirloom turns a family reunion into a fight for survival.'},
 {id:6,t:'Yeh Prem Mol Liya',g:['Romance','Drama'],l:'Hindi',d:'2h 24m',r:7.5,c:['#d1527a','#3b1a4a'],tag:'New release',desc:'Two strangers learn that love is the one thing money cannot buy.'},
 {id:7,t:'The Hunger Games: Sunrise on the Reaping',g:['Action','Thriller'],l:'English',d:'2h 36m',r:8.2,c:['#d99a1b','#1a1208'],desc:'Return to Panem on the morning of the Reaping that changed everything.'},
 {id:8,t:'Paper Tiger',g:['Crime','Drama','Thriller'],l:'English',d:'2h 12m',r:7.9,c:['#2e6f6a','#0c1a1f'],desc:'A detective chases a forger whose every note hides a secret.'},
 {id:9,t:'You Can See Everything',g:['Psychological','Thriller'],l:'English',d:'1h 58m',r:7.6,c:['#4a4fa0','#0b0b1f'],desc:'When a man starts seeing everyone\'s secrets, he cannot look away.'},
 {id:10,t:'King of Salangpur',g:['Devotional','Drama'],l:'Hindi',d:'2h 20m',r:8.0,c:['#e0a32e','#6b1b1b'],tag:'New release',desc:'A humble devotee\'s faith changes the fate of an entire town.'},
 {id:11,t:'Ruff and Tuff Kanya',g:['Comedy','Family','Drama'],l:'Hindi',d:'2h 10m',r:7.3,c:['#e0662c','#312a63'],tag:'New release',desc:'A fearless girl and her scruffy dog take on the neighbourhood bullies.'}];
const SOON=[
 {id:101,t:'Fauzi',date:'2026-12-03',g:['Action','Drama'],l:'Hindi',c:['#3b6b3a','#0c140c'],desc:'A soldier\'s duty tests the limits of loyalty and sacrifice.'},
 {id:102,t:'Chamunda',date:'2026-12-04',g:['Comedy','Horror'],l:'Hindi',c:['#9b1c2e','#14060a'],desc:'A spooky goddess legend meets a very unlucky ghost-hunting crew.'},
 {id:103,t:'Dune: Part Three',date:'2026-12-16',g:['Sci-fi','Adventure'],l:'English',c:['#c98a3a','#2a1a0a'],desc:'The saga of Arrakis reaches its explosive final chapter.'},
 {id:104,t:'Avengers: Doomsday',date:'2026-12-17',g:['Action','Sci-fi'],l:'English',c:['#2a6fd1','#10102a'],desc:'Earth\'s mightiest heroes face their darkest day.'},
 {id:105,t:'King',date:'2026-12-24',g:['Action','Thriller'],l:'Hindi',c:['#6d6d78','#101014'],desc:'A ruthless rise to power with no room for mercy.'},
 {id:106,t:'Jumanji: Open World',date:'2026-12-25',g:['Adventure','Comedy'],l:'English',c:['#2f9a4a','#0e2a22'],desc:'The game is bigger than ever and so are the stakes.'}];
/* Poster paths. Edit here to change any file name/extension. */
const IMG={1:'image/m1.jpg',2:'image/m2.jpg',3:'image/m3.jpg',4:'image/m4.webp',5:'image/m5.jpg',6:'image/m6.jpg',7:'image/m7.jpg',8:'image/m8.jpg',9:'image/m9.jpg',10:'image/m10.jpg',11:'image/m11.jpg',
 101:'image/cm1.jpg',102:'image/cm2.jpg',103:'image/cm3.jpg',104:'image/cm4.jpg',105:'image/cm5.webp',106:'image/cm6.avif'};
const ALL=[...MOVIES,...SOON], byId=id=>ALL.find(m=>m.id==id);
const THEATRES=[
 {n:'Aurum Grand',s:'Screen 1',am:'Dolby Atmos · Recliner lounge · Food to seat',t:['10:00','13:15','16:30','19:45','22:30']},
 {n:'Velvet Screens',s:'Screen 3',am:'4K laser · Premium seating · Parking',t:['09:30','12:45','16:00','19:15','22:15']},
 {n:'Marquee Royale',s:'Screen 2',am:'Dolby 7.1 · Wheelchair access · Café',t:['11:00','14:15','17:30','20:45']}];
const CITIES=['Bharuch','Ahmedabad','Surat','Vadodara'];
const ROWS=[...'ABCD'].map(r=>({r,k:'std',n:14})).concat([...'EFGH'].map(r=>({r,k:'prem',n:14})),[...'IJ'].map(r=>({r,k:'rec',n:10})));
const CAT={std:{n:'Standard',p:150},prem:{n:'Premium',p:220},rec:{n:'Recliner',p:350}};
const MAXSEATS=8, FEE=25, FEE_GOLD=10;
const OFFERS=[
 {code:'WELCOME50',t:'Welcome offer',d:'50% off your first booking.',terms:'Max discount ₹100 · Min order ₹200 · New users only (no previous bookings on this device).',min:200,pct:50,max:100,ok:c=>c.prior?'WELCOME50 is for first bookings only.':null},
 {code:'MOVIE20',t:'Movie special',d:'20% off on selected movies.',terms:'Max discount ₹80 · Valid for Ramayana, Udta Teer, The Hunger Games and Paper Tiger.',min:0,pct:20,max:80,ok:c=>[1,3,7,8].includes(c.movie)?null:'MOVIE20 is not valid for this movie.'},
 {code:'WEEKEND100',t:'Weekend bonus',d:'₹100 off eligible weekend bookings.',terms:'Min order ₹400 · Shows on Saturday or Sunday only.',min:400,flat:100,ok:c=>c.weekend?null:'WEEKEND100 is valid for Saturday/Sunday shows only.'},
 {code:'GOLD15',t:'Gold Club exclusive',d:'15% off for Gold Club members.',terms:'Max discount ₹120 · Gold Club members only.',min:0,pct:15,max:120,ok:c=>c.gold?null:'GOLD15 is for Gold Club members. Join the club first.'}];
OFFERS.forEach(o=>o.exp='2026-12-31');

/* ---------- STATE ---------- */
let B=store.get('bms_draft',null)||{}, F={g:'All',l:'All',s:'pop'}, tick=null, cdTimer=null, busy=false, uid=0;
const bookings=()=>store.get('bms_bookings',[]), isGold=()=>store.get('bms_gold',false), city=()=>store.get('bms_city','Bharuch');
const saveB=()=>store.set('bms_draft',B);

/* ---------- UTIL ---------- */
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const pd=s=>{const[a,b,c]=s.split('-');return new Date(a,b-1,c)};
const fmtD=(s,o={weekday:'short',day:'numeric',month:'short'})=>pd(s).toLocaleDateString('en-IN',o);
const fmtT=t=>{const[h,m]=t.split(':').map(Number);return `${h%12||12}:${String(m).padStart(2,'0')} ${h<12?'AM':'PM'}`};
const stars=r=>`<span class="star">★ ${r.toFixed(1)}</span>`;
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2600)};
const modal=h=>{$('#mbody').innerHTML=h;$('#modal').hidden=false;$('#mx').focus()};
const closeModal=()=>$('#modal').hidden=true;
function poster(m,extra=''){
  const id='g'+(++uid),[a,b]=m.c,w=m.t.split(' '),lines=[];let cur='';
  w.forEach(x=>{if((cur+' '+x).trim().length>11&&cur){lines.push(cur);cur=x}else cur=(cur+' '+x).trim()});lines.push(cur);
  const y0=300-(lines.length-1)*17;
  const tx=lines.slice(0,5).map((l,i)=>`<text x="150" y="${y0+i*34}" text-anchor="middle" font-family="Playfair Display,serif" font-weight="800" font-size="${l.length>10?27:31}" fill="#F8F5EF">${esc(l.toUpperCase())}</text>`).join('');
  const src=IMG[(ALL.find(x=>x.t===m.t)||{}).id];
  return `<div class="poster">${extra}<svg viewBox="0 0 300 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><radialGradient id="${id}r"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="300" height="450" fill="url(#${id})"/><circle cx="${60+hash(m.t)%180}" cy="120" r="120" fill="url(#${id}r)"/><path d="M0 250 L90 170 L160 230 L230 150 L300 235 V450 H0Z" fill="#000" opacity=".28"/>${tx}<text x="150" y="410" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" letter-spacing="3" fill="#E9D8B4">${esc(m.g.join(' • ').toUpperCase())}</text></svg>${src?`<img src="${src}" alt="${esc(m.t)} poster" loading="lazy" onerror="this.remove()">`:''}</div>`;
}

/* ---------- ROUTER ---------- */
function route(){
  clearInterval(cdTimer);cdTimer=null;busy=false;
  const [, v='home', a, b]=(location.hash.replace(/^#\/?/,'')?('/'+location.hash.replace(/^#\/?/,'')):'/home').split('/');
  const view=['movie','book','pay','ticket','bookings','info'].includes(v)?v:'home';
  $$('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+view));
  $('#links').classList.remove('open');
  $$('#links a').forEach(x=>x.classList.toggle('act',view==='bookings'?x.getAttribute('href')==='#/bookings':view==='home'&&x.dataset.go==='top'));
  if(view!=='home')window.scrollTo(0,0);
  ({home:()=>{},movie:()=>renderMovie(a),book:()=>renderBook(a),pay:renderPay,ticket:()=>renderTicket(a,b),bookings:renderBookings,info:()=>renderInfo(a)})[view]();
}
function goSec(id){
  const run=()=>id==='top'?window.scrollTo({top:0,behavior:'smooth'}):$('#'+id)?.scrollIntoView({behavior:'smooth'});
  if(location.hash&&location.hash!=='#/'&&location.hash!=='#'){location.hash='#/';setTimeout(run,800)}else run();
  $('#links').classList.remove('open');
}

/* ---------- HOME ---------- */
function renderHome(){
  $('#floaters').innerHTML=MOVIES.slice(0,7).map((m,i)=>`<div style="position:absolute;left:${40+i*8}%;top:${(i%3)*28+4}%;width:130px;--r2:${i%2?6:-6}deg;animation:fl ${12+i}s ease-in-out ${i*-2}s infinite;transform:rotate(${i%2?-8:7}deg)">${poster(m)}</div>`).join('');
  const m=MOVIES[0];
  $('#feat').innerHTML=`${poster(m)}<div><span class="pill">Featured</span><h3>${esc(m.t)}</h3><div class="meta"><span>${m.g.join(' · ')}</span><span>${m.l}</span><span>${m.d}</span><span>2026</span></div>${stars(m.r)}<p class="muted" style="margin:8px 0">${esc(m.desc)}</p><button class="btn" data-book="${m.id}">Book Now</button></div>`;
  const gs=['All','Action','Comedy','Drama','Thriller','Romance','Horror','Animation'];
  $('#chips').innerHTML=gs.map(g=>`<button class="chip${F.g===g?' on':''}" data-g="${g}" aria-pressed="${F.g===g}">${g}</button>`).join('');
  $('#lang').innerHTML=['All',...new Set(MOVIES.map(x=>x.l))].map(l=>`<option ${F.l===l?'selected':''} value="${l}">${l==='All'?'All languages':l}</option>`).join('');
  let L=MOVIES.filter(x=>(F.g==='All'||x.g.includes(F.g))&&(F.l==='All'||x.l===F.l));
  if(F.s==='rate')L=[...L].sort((a,b)=>b.r-a.r);else if(F.s==='new')L=[...L].sort((a,b)=>(b.tag?1:0)-(a.tag?1:0)||a.id-b.id);
  $('#grid').innerHTML=L.length?L.map(x=>`<article class="mc">${poster(x,(x.tag?`<span class="badge">${x.tag}</span>`:'')+`<span class="rate">★ ${x.r.toFixed(1)}</span>`)}<h3>${esc(x.t)}</h3><div class="meta"><span>${x.g.join(' · ')}</span><span>${x.l}</span><span>${x.d}</span></div><div class="row"><button class="btn line" data-view="${x.id}">View Details</button><button class="btn" data-book="${x.id}">Book Tickets</button></div></article>`).join(''):`<p class="empty">No movies match these filters. Try “All” genres or languages.</p>`;
  const n=store.get('bms_notify',[]);
  const f=SOON[0];
  $('#banner').innerHTML=`${poster(f)}<div><span class="pill">Next up</span><h3>${esc(f.t)}</h3><div class="meta"><span>${fmtD(f.date,{day:'numeric',month:'long',year:'numeric'})}</span><span>${f.g.join(' · ')}</span><span>${f.l}</span></div><div class="count" id="cd"></div><p class="muted">${esc(f.desc)}</p></div>`;
  const rc=SOON.map(x=>`<article class="rc">${poster(x,`<span class="date">${fmtD(x.date,{day:'numeric',month:'short'})}</span>`)}<h3>${esc(x.t)}</h3><p>${x.g.join(' · ')} · ${x.l}<br>${esc(x.desc)}</p><div class="row"><a class="btn line" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(x.t+' official trailer')}">Trailer</a><button class="btn${n.includes(x.id)?' on':''}" data-notify="${x.id}">${n.includes(x.id)?'Reminder set ✓':'Notify Me'}</button></div></article>`).join('');
  $('#rail').innerHTML=`<div class="track">${rc}${rc.replaceAll('<article class="rc">','<article class="rc" inert aria-hidden="true">')}</div>`;
  $('#offerList').innerHTML=OFFERS.map(o=>`<div class="of"><span class="code">${o.code}</span><b>${o.t}</b><p>${o.d}</p><span class="fine">Valid till 31 Dec 2026</span><div class="row"><button class="btn sm line" data-copy="${o.code}">Copy</button><button class="btn sm" data-apply="${o.code}">Apply Offer</button><button class="btn sm line" data-offer="${o.code}">View Details</button></div></div>`).join('');
  renderClub();
}
function renderClub(){
  const g=isGold();
  $('#club').innerHTML=`<div id="clubL"><span class="pill">Membership</span><h3>BookMySeat Gold Club</h3><div class="price">₹499<small style="font-size:1rem;color:var(--mut)"> / year</small></div><p class="muted">Valid for 12 months from the date you join.</p><div class="row"><button class="btn" data-join ${g?'disabled':''}>${g?'You\'re a Gold member ✓':'Join Gold Club'}</button><button class="btn ghost" data-clubinfo>View Details</button></div></div><ul><li>Convenience fee reduced from ₹25 to ₹10 per ticket</li><li>Member-only coupon GOLD15 (15% off, max ₹120)</li><li>Exclusive member-only offers</li><li class="muted">Birthday rewards, priority seat selection and early access need a backend and are not active in this demo.</li></ul>`;
}
function tickDown(){
  const el=$('#cd');if(!el)return;const s=Math.max(0,Math.floor((pd(SOON[0].date)-new Date())/1000));
  el.innerHTML=[['Days',s/86400],['Hrs',s%86400/3600],['Min',s%3600/60],['Sec',s%60]].map(([l,v])=>`<div><b>${String(Math.floor(v)).padStart(2,'0')}</b><span>${l}</span></div>`).join('');
}

/* ---------- MOVIE DETAILS ---------- */
function renderMovie(id){
  const m=byId(id);if(!m){$('#v-movie').innerHTML=`<div class="wrap"><p class="empty">Movie not found. <a href="#/" style="color:var(--gold)">Back to home</a></p></div>`;return}
  const up=!!m.date;
  $('#v-movie').innerHTML=`<div class="wrap"><button class="back" onclick="history.length>1?history.back():location.hash='#/'">← Back</button><div class="md"><div class="bd" style="background:linear-gradient(120deg,${m.c[0]},${m.c[1]})"></div>${poster(m)}<div><h1>${esc(m.t)}</h1><p>${m.g.map(g=>`<span class="pill">${g}</span>`).join('')}<span class="pill">${m.l}</span>${m.d?`<span class="pill">${m.d}</span>`:''}</p>${m.r?stars(m.r):''}<p style="margin:12px 0;max-width:560px">${esc(m.desc)}</p><p class="muted">${up?'Releases '+fmtD(m.date,{day:'numeric',month:'long',year:'numeric'}):'Now showing in theatres'}. Cast and crew details are not available yet.</p><div class="row" style="margin-top:16px">${up?`<button class="btn" data-notify="${m.id}">Notify Me</button>`:`<button class="btn" data-book="${m.id}">Book Tickets</button>`}<a class="btn ghost" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(m.t+' official trailer')}">Watch Trailer</a></div></div></div>
  ${up?'':`<div class="panel" style="margin-top:22px"><h3>Theatres in ${city()}</h3>${THEATRES.map(t=>`<div class="th"><b>${t.n} · ${t.s}</b><div class="am">${t.am}</div><div class="times">${t.t.map(x=>`<span class="pill">${fmtT(x)}</span>`).join('')}</div></div>`).join('')}</div>`}</div>`;
}

/* ---------- PRICING ---------- */
const seatKey=()=>[B.movieId,B.th,B.date,B.time].join('|');
function occupied(key){
  const h=hash(key),out=new Set(),p=.2+(h%45)/100;
  ROWS.forEach(r=>{for(let i=1;i<=r.n;i++){if((hash(key+r.r+i)%1000)/1000<p)out.add(r.r+i)}});
  bookings().filter(b=>b.key===key).forEach(b=>b.seats.forEach(s=>out.add(s)));
  return out;
}
const totalSeats=ROWS.reduce((a,r)=>a+r.n,0);
const occ=key=>occupied(key).size/totalSeats;
function factors(){
  const d=pd(B.date),wk=[0,6].includes(d.getDay()),hr=+B.time.split(':')[0],o=occ(seatKey()),f=[];
  if(wk)f.push(['Weekend show',.15]);
  if(hr<12)f.push(['Morning matinee',-.10]);else if(hr>=18)f.push(['Evening prime time',.10]);
  if(o>=.85)f.push(['Very high demand (85%+ filled)',.20]);else if(o>=.70)f.push(['High demand (70%+ filled)',.10]);
  return {f,mult:1+f.reduce((a,x)=>a+x[1],0),wk};
}
function calc(){
  const {f,mult,wk}=factors(),seats=(B.seats||[]).map(id=>{const r=ROWS.find(x=>x.r===id[0]);return {id,k:r.k,base:CAT[r.k].p,price:Math.round(CAT[r.k].p*mult)}});
  const sub=seats.reduce((a,s)=>a+s.price,0),gold=isGold();
  let disc=0,err='',off=B.coupon&&OFFERS.find(o=>o.code===B.coupon);
  if(off&&seats.length){
    if(new Date()>new Date(off.exp+'T23:59:59'))err=`${off.code} has expired.`;
    else if(sub<off.min)err=`${off.code} needs a minimum order of ${inr(off.min)}.`;
    else err=off.ok({prior:bookings().length>0,movie:+B.movieId,weekend:wk,gold})||'';
    if(!err)disc=Math.min(off.flat||Math.round(sub*off.pct/100),off.max||1e9,sub);
  }
  const fee=seats.length*(gold?FEE_GOLD:FEE),gstT=Math.round((sub-disc)*.12),gstF=Math.round(fee*.18);
  return {seats,f,mult,sub,disc,err,off,fee,tax:gstT+gstF,total:sub-disc+fee+gstT+gstF};
}
const priceLines=c=>`${c.seats.length?Object.entries(c.seats.reduce((a,s)=>(a[s.k]=(a[s.k]||0)+1,a),{})).map(([k,n])=>`<div class="ln"><span>${CAT[k].n} × ${n} <small class="muted">(base ${inr(CAT[k].p)})</small></span><span>${inr(c.seats.filter(s=>s.k===k).reduce((a,s)=>a+s.price,0))}</span></div>`).join(''):''}
 ${c.seats.length?`<div class="ln"><span>Ticket subtotal</span><span>${inr(c.sub)}</span></div>${c.disc?`<div class="ln neg"><span>Coupon ${c.off.code}</span><span>− ${inr(c.disc)}</span></div>`:''}<div class="ln"><span>Convenience fee${isGold()?' (Gold rate)':''}</span><span>${inr(c.fee)}</span></div><div class="ln"><span>GST (12% tickets, 18% fee)</span><span>${inr(c.tax)}</span></div><div class="ln tot"><span>Total payable</span><span>${inr(c.total)}</span></div>`:'<p class="muted">Select seats to see your price.</p>'}`;

/* ---------- BOOKING ---------- */
function renderBook(id){
  const m=byId(id);if(!m||m.date){location.hash='#/';return}
  if(B.movieId!=id){B={movieId:+id,th:0,date:iso(new Date()),time:'',seats:[],coupon:B.coupon}}
  const t=THEATRES[B.th];
  if(!B.time||!t.t.includes(B.time))B.time='';
  saveB();drawBook();
}
function drawBook(){
  const m=byId(B.movieId),days=[...Array(6)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()+i);return iso(d)}),now=new Date();
  const picked=!!B.time;
  $('#v-book').innerHTML=`<div class="wrap"><button class="back" onclick="location.hash='#/movie/${m.id}'">← ${esc(m.t)}</button><div class="steps"><span class="on">1 · Show &amp; seats</span><span>2 · Payment</span><span>3 · Ticket</span></div>
  <div class="book"><div>
   <div class="panel"><h3>Movie</h3><select id="bm" aria-label="Change movie" style="width:100%">${MOVIES.map(x=>`<option value="${x.id}" ${x.id===m.id?'selected':''}>${esc(x.t)}</option>`).join('')}</select></div>
   <div class="panel"><h3>Date &amp; theatre · ${city()}</h3><div class="dates">${days.map(d=>`<button class="dt${d===B.date?' on':''}" data-date="${d}"><small>${fmtD(d,{weekday:'short'})}</small><b>${pd(d).getDate()}</b><small>${fmtD(d,{month:'short'})}</small></button>`).join('')}</div>
   ${THEATRES.map((t,i)=>`<div class="th"><b>${t.n} · ${t.s}</b><div class="am">${city()} · ${t.am}</div><div class="times">${t.t.map(x=>{const past=B.date===iso(now)&&new Date(`${B.date}T${x}`)<now,o=Math.round(occ([m.id,i,B.date,x].join('|'))*100);return `<button class="tm${B.th===i&&B.time===x?' on':''}" data-th="${i}" data-time="${x}" ${past?'disabled':''}>${fmtT(x)}<small class="${o>=70?'hi':''}">${past?'Ended':(100-o)+'% free'}</small></button>`}).join('')}</div></div>`).join('')}</div>
   <div class="panel" id="hallP">${picked?hallHTML():'<p class="muted">Choose a showtime above to open the seat map.</p>'}</div>
  </div><aside class="panel sum" id="sumBox"></aside></div></div>`;
  updateSummary();
}
function hallHTML(){
  const oc=occupied(seatKey()),sel=new Set(B.seats);let last='';
  const rows=ROWS.map(r=>{let z='';if(r.k!==last){last=r.k;z=`<div class="zone">${CAT[r.k].n.toUpperCase()} · ${inr(CAT[r.k].p)} base</div>`}
   let s='';for(let i=1;i<=r.n;i++){const id=r.r+i,o=oc.has(id);s+=(i===r.n/2+1?'<span class="gap"></span>':'')+`<button class="seat ${r.k==='rec'?'rec ':''}${o?'occ':sel.has(id)?'sel':''}" data-seat="${id}" ${o?'disabled':''} aria-label="Seat ${id}, ${CAT[r.k].n}, ${o?'occupied':sel.has(id)?'selected':'available'}" aria-pressed="${sel.has(id)}">${i}</button>`}
   return `${z}<div class="srow"><span class="rl">${r.r}</span>${s}<span class="rl">${r.r}</span></div>`}).join('');
  return `<div class="hall"><div class="curtains"></div><div class="screen"></div><div class="rays"></div><p class="eyes">ALL EYES THIS WAY</p>${rows}</div><div class="legend"><span><i style="background:var(--ok)"></i>Available</span><span><i style="background:var(--gold)"></i>Selected</span><span><i style="background:var(--occ)"></i>Occupied</span></div><p class="small" style="text-align:center;margin-top:10px">Demo reservation: seats are held in this browser only; there is no live sync between users. Max ${MAXSEATS} seats.</p>`;
}
function updateSummary(){
  const m=byId(B.movieId),c=calc(),t=THEATRES[B.th];
  $('#sumBox').innerHTML=`<h3>Booking summary</h3><dl><dt>Movie</dt><dd>${esc(m.t)}</dd><dt>Theatre</dt><dd>${t.n}, ${t.s}</dd><dt>Date</dt><dd>${fmtD(B.date)}</dd><dt>Showtime</dt><dd>${B.time?fmtT(B.time):'—'}</dd><dt>Seats</dt><dd>${B.seats.length?B.seats.join(', '):'—'}</dd><dt>Category</dt><dd>${[...new Set(c.seats.map(s=>CAT[s.k].n))].join(', ')||'—'}</dd></dl>
  ${B.time?`<p class="why"><b>Why this price:</b> ${c.f.length?c.f.map(x=>`${x[0]} ${x[1]>0?'+':''}${Math.round(x[1]*100)}%`).join(', '):'Standard pricing, no adjustments.'}</p>`:''}
  <div class="cp"><input id="cpIn" placeholder="Coupon code" aria-label="Coupon code" value="${esc(B.coupon||'')}"><button class="btn sm line" id="cpBtn">Apply</button></div><div class="err">${esc(c.err)}</div>${B.coupon?`<button class="btn sm line" id="cpClr" style="margin-bottom:8px">Remove coupon</button>`:''}
  ${priceLines(c)}<button class="btn" style="width:100%;margin-top:14px" id="goPay">Continue to Payment</button><div class="err" id="payErr"></div>`;
}
function seatClick(id){
  if(occupied(seatKey()).has(id))return;
  const i=B.seats.indexOf(id);
  if(i>=0)B.seats.splice(i,1);else{if(B.seats.length>=MAXSEATS){toast(`You can book up to ${MAXSEATS} seats at once.`);return}B.seats.push(id)}
  B.seats.sort((a,b)=>a[0].localeCompare(b[0])||parseInt(a.slice(1))-parseInt(b.slice(1)));
  saveB();$(`[data-seat="${id}"]`).classList.toggle('sel');$(`[data-seat="${id}"]`).setAttribute('aria-pressed',B.seats.includes(id));updateSummary();
}
function tryPay(){
  if(!B.time){$('#payErr').textContent='Choose a showtime first.';return}
  if(!B.seats.length){$('#payErr').textContent='Select at least one seat to continue.';return}
  const oc=occupied(seatKey());if(B.seats.some(s=>oc.has(s))){B.seats=B.seats.filter(s=>!oc.has(s));saveB();drawBook();toast('Some seats were just taken. Please pick again.');return}
  if(calc().err){$('#payErr').textContent='Fix or remove the coupon to continue.';return}
  location.hash='#/pay';
}

/* ---------- CHECKOUT (simulated) ---------- */
let payTab='upi',bank='';
function renderPay(){
  if(!B.movieId||!B.seats?.length||!B.time){location.hash='#/';toast('Pick a movie and seats first.');return}
  const m=byId(B.movieId),c=calc(),t=THEATRES[B.th];
  $('#v-pay').innerHTML=`<div class="wrap"><button class="back" onclick="location.hash='#/book/${m.id}'">← Edit seats</button><div class="steps"><span>1 · Show &amp; seats</span><span class="on">2 · Payment</span><span>3 · Ticket</span></div><div class="book"><div class="panel" id="payL">${payForm()}</div>
  <aside class="panel sum"><div style="display:grid;grid-template-columns:70px 1fr;gap:12px;margin-bottom:12px">${poster(m)}<div><b>${esc(m.t)}</b><p class="small">${t.n}, ${t.s}<br>${fmtD(B.date)} · ${fmtT(B.time)}<br>Seats: ${B.seats.join(', ')}</p></div></div>${priceLines(c)}</aside></div></div>`;
}
function payForm(msg=''){
  const c=calc();
  return `<h3>Choose payment method</h3><div class="notice"><b>Demo checkout.</b> No real payment is made and no card details are stored or sent anywhere.</div>${msg}
  <div class="tabs" role="tablist">${[['upi','UPI','upi'],['credit','Credit Card','visa'],['debit','Debit Card','rupay'],['nb','Net Banking','netbanking']].map(([k,n,i])=>`<button class="tab tabp${payTab===k?' on':''}" data-tab="${k}" role="tab"><img src="image/pay/${i}.svg" alt="">${n}</button>`).join('')}</div>
  <div class="lock">🔒 Secure-style checkout (simulation)</div>
  ${payTab==='upi'?`<div class="f"><label for="upi">UPI ID</label><input id="upi" placeholder="name@bank" autocomplete="off"></div><div class="apps">${['GPay','PhonePe','Paytm','BHIM'].map(a=>`<button class="tab" data-upiapp="${a}">${a}</button>`).join('')}</div><div class="err" id="pErr"></div>`
  :payTab==='nb'?`<div class="banks">${['HDFC Bank','ICICI Bank','State Bank of India','Axis Bank','Kotak Bank','Bank of Baroda'].map(b=>`<button class="tab${bank===b?' on':''}" data-bank="${b}">${b}</button>`).join('')}</div><div class="err" id="pErr"></div>`
  :`<div class="f"><label for="cn">Card number</label><input id="cn" inputmode="numeric" maxlength="19" placeholder="1234 5678 9012 3456" autocomplete="off"></div><div class="f"><label for="cname">Cardholder name</label><input id="cname" autocomplete="off"></div><div class="f2"><div class="f"><label for="cex">Expiry (MM/YY)</label><input id="cex" inputmode="numeric" maxlength="5" placeholder="MM/YY" autocomplete="off"></div><div class="f"><label for="cv">CVV</label><input id="cv" type="password" inputmode="numeric" maxlength="4" autocomplete="off"></div></div><div class="err" id="pErr"></div>`}
  <button class="btn" style="width:100%" id="payNow">Pay ${inr(c.total)} (demo)</button><p class="small" style="margin-top:10px">Test the failure state: use a card ending in 0000, or a UPI ID starting with “fail@”.</p>`;
}
const luhn=n=>{let s=0,d=false;for(let i=n.length-1;i>=0;i--){let x=+n[i];if(d){x*=2;if(x>9)x-=9}s+=x;d=!d}return s%10===0};
function startPay(){
  let err='',fail=false;
  if(payTab==='upi'){const v=$('#upi').value.trim();if(!/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(v))err='Enter a valid UPI ID like name@bank.';fail=/^fail@/i.test(v)}
  else if(payTab==='nb'){if(!bank)err='Select your bank.'}
  else{const n=$('#cn').value.replace(/\s/g,''),e=$('#cex').value,cv=$('#cv').value,nm=$('#cname').value.trim(),[mm,yy]=e.split('/').map(Number);
    if(!/^\d{13,19}$/.test(n)||!luhn(n))err='Enter a valid card number.';else if(nm.length<2)err='Enter the cardholder name.';
    else if(!/^\d\d\/\d\d$/.test(e)||mm<1||mm>12||new Date(2000+yy,mm)<new Date())err='Enter a valid, unexpired date (MM/YY).';else if(!/^\d{3,4}$/.test(cv))err='Enter a valid CVV.';fail=n.endsWith('0000')}
  if(err){$('#pErr').textContent=err;return}
  $('#payL').innerHTML=`<div class="proc"><div class="ring"></div><h3>Processing demo payment…</h3><p class="muted">Please don't close this page.</p><div class="pbar"><i id="pb"></i></div></div>`;
  setTimeout(()=>$('#pb')&&($('#pb').style.width='100%'),50);
  setTimeout(()=>{if(!$('#pb'))return;fail?$('#payL').innerHTML=`<div class="proc"><h3>Payment failed</h3><p class="muted" style="margin:8px 0 18px">The simulated payment was declined. You have not been charged.</p><button class="btn" id="retry">Retry payment</button></div>`:confirmBooking()},2400);
}
function confirmBooking(){
  const key=seatKey(),oc=occupied(key);
  if(B.seats.some(s=>oc.has(s))){location.hash='#/book/'+B.movieId;toast('Seats were taken before payment finished. Pick again.');return}
  const c=calc(),m=byId(B.movieId),t=THEATRES[B.th],rnd=crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase().padStart(6,'0').slice(0,6);
  const id='BMS'+rnd,bk={id,key,movieId:m.id,movie:m.t,theatre:t.n,screen:t.s,city:city(),date:B.date,time:B.time,seats:[...B.seats],cats:[...new Set(c.seats.map(s=>CAT[s.k].n))],total:c.total,disc:c.disc,coupon:c.disc?c.off.code:'',status:'Paid (demo)',at:Date.now()};
  store.set('bms_bookings',[bk,...bookings()]);B={coupon:null};saveB();location.hash=`#/ticket/${id}/new`;
}

/* ---------- TICKET ---------- */
const chk=id=>(hash('bms-'+id)%10000).toString(36).toUpperCase();
function renderTicket(id,isNew){
  const b=bookings().find(x=>x.id===id),v=$('#v-ticket');
  if(!b){v.innerHTML=`<div class="wrap"><p class="empty">Booking not found on this device. <a href="#/bookings" style="color:var(--gold)">My Bookings</a></p></div>`;return}
  const m=byId(b.movieId)||{t:b.movie,c:['#555','#111'],g:[]};
  v.innerHTML=`<div class="wrap">${isNew?`<div class="ok"><svg class="tick" viewBox="0 0 90 90"><circle cx="45" cy="45" r="41"/><path d="M26 47l13 13 26-28"/></svg><h1>BOOKING CONFIRMED!</h1><p class="muted">Your movie experience is just around the corner.</p></div>`:`<button class="back" onclick="history.back()">← Back</button>`}
  <article class="ticket" id="ticketCard"><div class="tmain"><img src="image/logo.png" alt="BookMySeat"><div>${poster(m)}</div><div><h2>${esc(b.movie)}</h2><p class="small">${m.g.join(' · ')}</p><div class="tgrid"><div><small>Booking ID</small><b>${b.id}</b></div><div><small>Payment</small><b class="paid">${b.status}</b></div><div><small>Theatre</small>${esc(b.theatre)}, ${esc(b.city)}</div><div><small>Screen</small>${esc(b.screen)}</div><div><small>Date</small>${fmtD(b.date,{weekday:'short',day:'numeric',month:'long',year:'numeric'})}</div><div><small>Showtime</small>${fmtT(b.time)}</div><div><small>Seats (${b.seats.length})</small><b>${b.seats.join(', ')}</b></div><div><small>Category</small>${b.cats.join(', ')}</div><div><small>Total paid</small><b>${inr(b.total)}</b></div></div></div></div>
  <div class="tstub"><div class="qr" id="qr"></div><b style="font-size:.72rem;letter-spacing:.14em">SCAN AT CINEMA ENTRY</b><span class="small">${b.id}</span></div></article>
  <div class="row ticket-actions" style="margin-top:22px"><button class="btn" id="dl">Download Ticket</button><button class="btn ghost" id="pr">Print Ticket</button><a class="btn line" href="#/bookings">My Bookings</a><a class="btn line" href="#/">Back to Home</a></div>
  ${isNew?`<div class="cd"><p>Returning to the homepage in <b id="cdT">03:00</b></p><div class="cdbar"><i id="cdB" style="width:100%"></i></div><p class="small">Demo ticket · confirmed booking stays in My Bookings.</p></div>`:''}</div>`;
  if(window.QRCode)new QRCode($('#qr'),{text:`BMS:${b.id}:${chk(b.id)}`,width:150,height:150,correctLevel:QRCode.CorrectLevel.M});else $('#qr').textContent=b.id;
  if(isNew){confetti();let s=180;cdTimer=setInterval(()=>{if(busy)return;s--;$('#cdT').textContent=`0${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;$('#cdB').style.width=(s/180*100)+'%';if(s<=0){clearInterval(cdTimer);cdTimer=null;location.hash='#/'}},1000)}
}
function dlTicket(id){
  const b=bookings().find(x=>x.id===id),q=$('#qr canvas'),img=q?q.toDataURL():'';
  let logo=new URL('image/logo.png',location.href).href;try{const i=$('.tmain>img'),c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);logo=c.toDataURL('image/png')}catch{}
  const html=`<!doctype html><meta charset=utf-8><title>BookMySeat ticket ${b.id}</title><style>*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font:15px Arial,sans-serif;background:#141419;display:grid;place-items:center;min-height:100vh;margin:0;padding:16px;box-sizing:border-box}.t{position:relative;overflow:hidden;width:540px;max-width:100%;color:#F8F5EF;border:2px solid #D4AF65;border-radius:20px;padding:30px 26px 26px;background:linear-gradient(135deg,#1c1c24,#2a1b20 60%,#3a2a12)}.t::before{content:"";position:absolute;inset:0;background:url(${logo}) center/70% no-repeat;opacity:.09}.t::after{content:"";position:absolute;top:0;left:0;right:0;height:8px;background:linear-gradient(90deg,#c4161c,#D4AF65,#35B978)}.t>*{position:relative}h2{margin:0;color:#D4AF65}h1{margin:10px 0;color:#E9D8B4}b{color:#D4AF65}.chip{display:inline-block;background:#762D3A;border:1px solid #D4AF65;border-radius:20px;padding:2px 12px;margin:2px}</style><body><div class="t"><img src="${logo}" height=36 alt="BookMySeat"><h2>Your Seat. Your Story.</h2><h1>${esc(b.movie)}</h1><p>${esc(b.theatre)}, ${esc(b.city)} · ${esc(b.screen)}<br>${fmtD(b.date,{weekday:'long',day:'numeric',month:'long',year:'numeric'})} · <b>${fmtT(b.time)}</b></p><p>Seats: ${b.seats.map(x=>`<span class=chip>${x}</span>`).join('')}<br>${b.cats.join(', ')}</p><p>Booking ID: <b>${b.id}</b><br>Paid: <b>${inr(b.total)}</b> — <span style="color:#35B978">${b.status}</span></p>${img?`<div style="background:#fff;display:inline-block;padding:8px;border-radius:10px"><img src="${img}" width=150 height=150></div><p style="font-size:12px;letter-spacing:2px;color:#E9D8B4">SCAN AT CINEMA ENTRY</p>`:''}</div>`;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download=`BookMySeat-${b.id}.html`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}

/* ---------- MY BOOKINGS / INFO ---------- */
function renderBookings(){
  const L=bookings(),now=new Date(),up=L.filter(b=>new Date(`${b.date}T${b.time}`)>=now),past=L.filter(b=>!up.includes(b));
  const card=b=>{const m=byId(b.movieId)||{t:b.movie,c:['#555','#111'],g:[]};return `<div class="panel bk">${poster(m)}<div><b>${esc(b.movie)}</b><p class="small">${esc(b.theatre)}, ${esc(b.city)} · ${fmtD(b.date)} · ${fmtT(b.time)}<br>Seats ${b.seats.join(', ')} · ${inr(b.total)} · <span style="color:var(--ok)">${b.status}</span><br>ID ${b.id}</p></div><div class="row"><a class="btn sm" href="#/ticket/${b.id}">View ticket &amp; QR</a></div></div>`};
  $('#v-bookings').innerHTML=`<div class="wrap"><h1 style="margin-bottom:22px">My Bookings</h1>${L.length?`<h3 style="margin-bottom:12px">Upcoming</h3>${up.map(card).join('')||'<p class="muted" style="margin-bottom:20px">No upcoming bookings.</p>'}<h3 style="margin:20px 0 12px">Past</h3>${past.map(card).join('')||'<p class="muted">No past bookings.</p>'}`:`<p class="empty" style="padding:60px 0">You have no bookings yet.<br><br><a class="btn" href="#/" data-go="now">Browse movies</a></p>`}<p class="small">Bookings are stored in this browser only (demo, no account sync).</p></div>`;
}
const INFO={theatres:['Theatres',THEATRES.map(t=>`${t.n} · ${t.s} — ${t.am}`).join('<br>')+'<br><br>Demo venues shown for the project; replace with real theatre data.'],contact:['Contact Us','BookMySeat is a student project by RT1504. Reach the developer via the GitHub profile linked in the footer.'],help:['Help Centre','Pick a movie, choose date, theatre and showtime, select seats, apply a coupon, pay with the demo checkout and receive a ticket with a QR code under My Bookings.'],faq:['FAQs','<b>Is the payment real?</b> No, it is a clearly labelled simulation.<br><b>Are seats synced between users?</b> No, availability is simulated and stored per browser.<br><b>Where are bookings saved?</b> In your browser’s local storage.'],policy:['Booking Policy','Demo project: bookings are not real reservations and cannot be cancelled or refunded because no money is charged.'],privacy:['Privacy Policy','This demo stores your bookings, city, name and preferences only in your browser. Card details are validated on the page and are never stored or transmitted.'],terms:['Terms and Conditions','This is a demonstration website. Offers expire on 31 Dec 2026. Gold Club is a simulated membership with no real charge.']};
function renderInfo(k){const [t,b]=INFO[k]||INFO.help;$('#v-info').innerHTML=`<div class="wrap info"><h1>${t}</h1><p>${b}</p></div>`}

/* ---------- EXTRAS ---------- */
function confetti(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const c=$('#confetti'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
  const P=[...Array(110)].map(()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.5,s:4+Math.random()*6,v:2+Math.random()*3,w:Math.random()*2-1,c:['#D4AF65','#E9D8B4','#762D3A','#F8F5EF'][Math.floor(Math.random()*4)]}));
  let f=0;(function d(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.y+=p.v;p.x+=p.w;x.fillStyle=p.c;x.fillRect(p.x,p.y,p.s,p.s*.6)});if(++f<220)requestAnimationFrame(d);else x.clearRect(0,0,c.width,c.height)})();
}
function offerModal(code){const o=OFFERS.find(x=>x.code===code);modal(`<h3>${o.code} — ${o.t}</h3><p>${o.d}</p><p>${o.terms}</p><p>Valid till 31 Dec 2026. One coupon per booking; coupons cannot be combined.</p>`)}
function applyOffer(code){B.coupon=code;saveB();if(B.movieId&&location.hash.startsWith('#/book')){drawBook()}else if(B.movieId){location.hash='#/book/'+B.movieId}else{toast(`${code} saved. Pick a movie and seats — it is checked at booking.`);goSec('now')}}
function signModal(){const u=store.get('bms_user',null);modal(u?`<h3>Hi, ${esc(u.name)}</h3><p>${esc(u.email)}</p><button class="btn" id="signOut">Sign out</button>`:`<h3>Sign in</h3><p>Demo profile: your name and email are saved only in this browser.</p><div class="f"><label for="sn">Name</label><input id="sn"></div><div class="f"><label for="se">Email</label><input id="se" type="email"></div><div class="err" id="sErr"></div><button class="btn" id="signIn">Save &amp; continue</button>`)}

/* ---------- EVENTS ---------- */
document.addEventListener('click',e=>{
  const t=e.target.closest('button,a,[data-go]');if(!t)return;const d=t.dataset;
  if(d.go){e.preventDefault();goSec(d.go)}
  if(d.book)location.hash='#/book/'+d.book;
  if(d.view)location.hash='#/movie/'+d.view;
  if(d.g){F.g=d.g;renderHome()}
  if(d.copy)navigator.clipboard?.writeText(d.copy).then(()=>toast(`${d.copy} copied`),()=>toast('Copy failed — select the code manually.'));
  if(d.apply)applyOffer(d.apply);
  if(d.offer)offerModal(d.offer);
  if(d.notify){const n=store.get('bms_notify',[]),i=n.indexOf(+d.notify);i<0?n.push(+d.notify):n.splice(i,1);store.set('bms_notify',n);toast(i<0?'Reminder saved on this device.':'Reminder removed.');renderHome();if(location.hash.startsWith('#/movie'))renderMovie(d.notify)}
  if(d.join!==undefined)modal(`<h3>Join BookMySeat Gold Club</h3><p>₹499 / year · valid 12 months from joining.</p><ul><li>Convenience fee ₹10 per ticket instead of ₹25</li><li>GOLD15 member coupon</li></ul><p>Demo only: no money is charged and membership is saved in this browser.</p><button class="btn" id="joinOk">Join (free demo)</button>`);
  if(d.clubinfo!==undefined)modal(`<h3>Gold Club terms</h3><ul><li>₹499/year, valid 12 months.</li><li>Reduced convenience fee and GOLD15 coupon are active.</li><li>Birthday rewards, priority seats and early access are planned and need a backend.</li><li>Non-transferable; terms may change.</li></ul>`);
  if(d.date){B.date=d.date;B.time='';B.seats=[];saveB();drawBook()}
  if(d.time){B.th=+d.th;B.time=d.time;B.seats=[];saveB();drawBook()}
  if(d.seat)seatClick(d.seat);
  if(d.tab){payTab=d.tab;$('#payL').innerHTML=payForm()}
  if(d.bank){bank=d.bank;$$('[data-bank]').forEach(x=>x.classList.toggle('on',x===t))}
  if(d.upiapp){const i=$('#upi');if(i){i.value='';i.placeholder=`yourname@${d.upiapp.toLowerCase()}`;i.focus()}}
  switch(t.id){
    case'goPay':tryPay();break;case'payNow':startPay();break;case'retry':$('#payL').innerHTML=payForm();break;
    case'cpBtn':{const v=$('#cpIn').value.trim().toUpperCase();if(!OFFERS.find(o=>o.code===v)){$('#sumBox .err').textContent='Invalid coupon code.';break}B.coupon=v;saveB();updateSummary();break}
    case'cpClr':B.coupon=null;saveB();updateSummary();break;
    case'dl':dlTicket(location.hash.split('/')[2]);break;
    case'pr':busy=true;window.print();setTimeout(()=>busy=false,500);break;
    case'joinOk':store.set('bms_gold',true);closeModal();renderClub();toast('Welcome to the Gold Club!');break;
    case'signIn':{const n=$('#sn').value.trim(),m=$('#se').value.trim();if(n.length<2||!/^\S+@\S+\.\S+$/.test(m)){$('#sErr').textContent='Enter your name and a valid email.';break}store.set('bms_user',{name:n,email:m});closeModal();initNav();toast('Signed in');break}
    case'signOut':store.set('bms_user',null);closeModal();initNav();break;
    case'searchBtn':modal(`<h3>Search movies</h3><input id="q" style="width:100%" placeholder="Title, genre or language" aria-label="Search"><div class="hits" id="hits"></div>`);$('#q').focus();break;
    case'signBtn':signModal();break;case'burger':$('#links').classList.toggle('open');break;
    case'toTop':window.scrollTo({top:0,behavior:'smooth'});break;case'mx':closeModal();break;
    case'heroBook':location.hash='#/book/'+(B.movieId||MOVIES[0].id);break;
  }
  if(t.matches('.hit')){closeModal();location.hash='#/'+(+t.dataset.id>100?'movie/':'movie/')+t.dataset.id}
  if(t.closest('.grid,.rail,.feat,.club,.offers,#links,.foot')&&t.tagName==='A'&&t.getAttribute('href')?.startsWith('#/info'))window.scrollTo(0,0);
});
document.addEventListener('input',e=>{
  if(e.target.id==='q'){const q=e.target.value.toLowerCase().trim(),L=q?ALL.filter(m=>(m.t+m.g.join()+m.l).toLowerCase().includes(q)):[];$('#hits').innerHTML=L.length?L.map(m=>`<button class="hit" data-id="${m.id}">${poster(m)}<span><b>${esc(m.t)}</b><br><small class="muted">${m.g.join(' · ')} · ${m.l}${m.date?' · Coming soon':''}</small></span></button>`).join(''):(q?'<p class="muted">No matches found.</p>':'')}
  if(e.target.id==='cn'){e.target.value=e.target.value.replace(/\D/g,'').slice(0,19).replace(/(.{4})/g,'$1 ').trim()}
  if(e.target.id==='cex'){let v=e.target.value.replace(/\D/g,'').slice(0,4);e.target.value=v.length>2?v.slice(0,2)+'/'+v.slice(2):v}
  if(e.target.id==='cv')e.target.value=e.target.value.replace(/\D/g,'');
});
document.addEventListener('change',e=>{
  if(e.target.id==='lang'){F.l=e.target.value;renderHome()}
  if(e.target.id==='sort'){F.s=e.target.value;renderHome()}
  if(e.target.id==='bm'){B={movieId:+e.target.value,th:0,date:B.date,time:'',seats:[],coupon:B.coupon};saveB();drawBook()}
  if(e.target.id==='city'){store.set('bms_city',e.target.value);route()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();if(e.key==='Enter'&&e.target.id==='cpIn')$('#cpBtn').click()});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
function go(){const pl=$('#pageLoad');clearInterval(cdTimer);cdTimer=null;pl.classList.add('on');clearTimeout(pl._t);pl._t=setTimeout(()=>{route();pl.classList.remove('on')},500)}
addEventListener('hashchange',go);
addEventListener('scroll',()=>{$('#toTop').classList.toggle('show',scrollY>600);
  if($('#v-home').classList.contains('on')){const ids=['top','now','soon','offers'];let cur='top';ids.forEach(i=>{const el=$('#'+i);if(el&&el.getBoundingClientRect().top<160)cur=i});
   $$('#links a[data-go]').forEach(a=>a.classList.toggle('act',a.dataset.go===(cur==='offers'&&scrollY+innerHeight>document.body.scrollHeight-900?'club':cur)||(cur==='now'&&a.dataset.go==='now')))}},{passive:true});
function initNav(){
  $('#city').innerHTML=CITIES.map(c=>`<option ${c===city()?'selected':''}>${c}</option>`).join('');
  const u=store.get('bms_user',null);$('#signBtn').textContent=u?u.name.split(' ')[0]:'Sign In';
}
/* ---------- INIT ---------- */
initNav();renderHome();tickDown();setInterval(tickDown,1000);route();
addEventListener('load',()=>setTimeout(()=>$('#loader').classList.add('off'),700));
