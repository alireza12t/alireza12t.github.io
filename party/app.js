{
const $=q=>document.querySelector(q), esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}}};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, wait=ms=>new Promise(r=>setTimeout(r,ms));
const COL={w:'#e08a00',t:'#d93d86',d:'#2f7df6',g:'#7a4bea',c:'#e0363f',l:'#158a55',s:'#d95a1b',r:'#0b8696'};
const sv=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const TCOL=['#ffe14d','#ff9bb0','#8fe0c2','#cdb6ff'];
const ICON={w:sv('<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M12 8v5M12 16.5v.1"/>'),t:sv('<path d="M4 5h16v11h-9l-4 4v-4H4z"/>'),d:sv('<path d="M13 2 5 14h6l-1 8 9-13h-7z"/>'),g:sv('<circle cx="8" cy="8" r="3.4"/><circle cx="17" cy="9" r="2.6"/><path d="M2 20c0-4 2.500-6 6-6s6 2 6 6M17 15c3 0 5 1.600 5 5"/>'),c:sv('<path d="M12 12c0-2 3-2 3 .5S11.500 17 9 15s-2-8 3-8 8 4 7 8-5 6-9 5"/>'),l:sv('<path d="m12 3 2.700 5.800 6.300.7-4.700 4.300 1.300 6.200L12 16.900 6.400 20l1.300-6.200L3 9.500l6.300-.7z"/>'),s:sv('<rect x="9" y="2.500" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3.500"/>'),r:sv('<path d="M12 3s7 7 7 11.500a7 7 0 0 1-14 0C5 10 12 3 12 3z"/>')};

/* ---- drink characters: 8 shapes, 2 colourways ---- */
const K='#2b0f1f', S=`stroke="${K}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"`;
const SHAPES=[
 a=>`<path d="M42 24h8a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-8" fill="none" ${S}/><path d="M12 18h31v34a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z" fill="${a}" ${S}/><path d="M10 21a6 6 0 0 1 5-10 8 8 0 0 1 14-3 8 8 0 0 1 13 5 5 5 0 0 1 2 9c-4 3-6 0-9 1s-3 5-6 4-3-4-7-4-9 2-12-2z" fill="#fff" ${S}/>`,
 a=>`<path d="M30 40v14M19 56h22" fill="none" ${S}/><path d="M5 14h50L30 43z" fill="${a}" ${S}/><path d="M40 20 52 5" fill="none" ${S}/><circle cx="50" cy="8" r="5" fill="#8cc152" ${S}/>`,
 a=>`<path d="M30 9c3-5 8-6 12-5-1 5-5 7-10 7" fill="#8cc152" ${S}/><path d="M30 10c14 0 23 9 23 23S42 56 30 56 7 47 7 33s9-23 23-23z" fill="${a}" ${S}/><path d="M14 27c2-6 6-9 11-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
 a=>`<path d="M9 19 32 8l20 10v26L30 56 9 45z" fill="${a}" ${S}/><path d="M9 19l22 9 21-10" fill="none" stroke="#fff" stroke-width="3"/><path d="M9 19 32 8l20 10v26L30 56 9 45z" fill="none" ${S}/>`,
 a=>`<path d="M18 32C20 18 28 9 42 5c-3 10-2 18 2 27" fill="none" ${S}/><path d="M42 5c6-2 11 0 13 4-5 4-10 3-13-4z" fill="#8cc152" ${S}/><circle cx="45" cy="42" r="12" fill="${a}" ${S}/><circle cx="21" cy="40" r="16" fill="${a}" ${S}/>`,
 a=>`<path d="M24 4h12v13c0 5 8 7 8 15v20a5 5 0 0 1-5 5H21a5 5 0 0 1-5-5V32c0-8 8-10 8-15z" fill="${a}" ${S}/><path d="M23 4h14v6H23z" fill="#fff" ${S}/>`,
 a=>`<path d="M34 18 41 2" fill="none" ${S}/><path d="M12 20h36l-5 33a4 4 0 0 1-4 4H21a4 4 0 0 1-4-4z" fill="${a}" ${S}/><path d="M10 20a20 13 0 0 1 40 0z" fill="#fff" ${S}/><g fill="${K}"><circle cx="23" cy="51" r="2.600"/><circle cx="30" cy="52" r="2.600"/><circle cx="37" cy="51" r="2.600"/></g>`,
 a=>`<path d="M44 20 50 4" fill="none" ${S}/><path d="M7 24c0 18 9 32 23 32s23-14 23-32z" fill="${a}" ${S}/><ellipse cx="30" cy="24" rx="23" ry="8" fill="#fff" ${S}/><path d="M12 14c5-9 15-9 20-1l-10 3z" fill="#e4344e" ${S}/><path d="m22 15 4 9" fill="none" ${S}/>`];
const FACE=[[27,36],[30,22],[30,35],[29,38],[21,39],[30,37],[30,34],[30,40]];
const PAL=['#ffc22e','#7fd8be','#ffe14d','#a5dcff','#f0455a','#69c26b','#d9a6ff','#c98a5b','#ff9a4d','#ff8fc0','#b9e04a','#c9b8ff','#b04bd8','#4f9bf5','#ffb0c4','#e8b48a'];
const chr=(i,star)=>{const n=i&7,[x,y]=FACE[n];return `<svg class="c" viewBox="0 0 60 60" aria-hidden="true">${SHAPES[n](PAL[i&15])}<g fill="${K}"><ellipse class="eye" cx="${x-6}" cy="${y}" rx="2.400" ry="3.200"/><ellipse class="eye" cx="${x+6}" cy="${y}" rx="2.400" ry="3.200"/></g><path d="M${x-4} ${y+5}q4 ${i>7?6:4} 8 0" fill="${i>7?'#e4344e':'none'}" ${S}/>${star?`<path d="m17-2 6 6 7-9 7 9 6-6-3 14H20z" fill="#ffd23e" ${S}/>`:''}</svg>`};

/* ---- state and transport ----
   SHARED=false: everyone gathers round one screen, no accounts, saved in this browser.
   SHARED=true: one phone each. On the web that goes through sync.js, inside Claude through the artifact's db. */
const WEB=!!window.dmSync, SHARED=WEB||!!window.DM_SHARED;
let me=store.get('dm-me'); if(!me){me='p'+Math.random().toString(36).slice(2,10);store.set('dm-me',me)}
let db=null,mode='wait',game=null,players={},votes={},live={g:false,p:false},S0=null,busy=false,anim=false,shownMove=null,shownLast=null,shownSaid=null,shownTurn=null,sound=store.get('dm-snd')!=='0',queue=Promise.resolve();
let draft={name:'',ch:Math.floor(Math.random()*16)}, peek=null, timer=null, blocked=false;
let room=null,adminKey=null,adminHash=null,wantMax=G.MAX; // room = the key in the guest link; adminKey only ever appears in the admin link
const local=()=>mode==='local';
function compose(){return G.tidy(Object.assign({},G.fresh(),game||{},local()?{}:{players,votes}))}
// the admin can play one turn for someone whose phone died (s.cover)
const mineNow=s=>local()||s.order[s.cur]===me||s.cover===s.turn&&boss(s);
// a player counts as disconnected after 22 seconds without a sign of life; players on an old copy of the page never do
const OFF=22, GRACE={roll:40,again:8,card:90}, here=p=>local()||!db||!db.age||p===me||!players[p]||players[p].v!==2||db.age(p)<OFF;
// people looking at "this table is full" say so in their heartbeat, so the admin can let them in with one tap
const isFull=s=>G.ids(s).length>=G.seats(s), waiting=s=>local()||!db||!db.heard||!isFull(s)?0:db.heard().filter(k=>k.startsWith('wait-')&&!s.players[k.slice(5)]&&db.age(k)<OFF).length;
const letIn=s=>{ const n=isAdmin()?waiting(s):0,to=Math.min(G.LIMIT,G.seats(s)+n); return n?`<section class="card stack"><h2>${n===1?'Someone is':n+' people are'} waiting to join</h2>${to>G.seats(s)?B('max',to-G.seats(s)===1?'Add a seat':`Add ${to-G.seats(s)} seats`,`data-n="${to}"`):`<p>${G.LIMIT} players is the most this game can take.</p>`}</section>`:'' };
const myBeat=()=>{ const s=S0; return players[me]?me:(s&&!isAdmin()&&isFull(s)?'wait-':'watch-')+me };
const isAdmin=()=>!!adminHash&&(!game||game.ah===adminHash), boss=s=>local()||(s.ah?isAdmin():G.host(s)===me);
const base=()=>location.origin+location.pathname, guestLink=()=>base()+'#'+room, adminLink=()=>base()+'#'+room+'-'+adminKey;
const strip=s=>{const g={...s};delete g.players;delete g.votes;return g};
const fail=e=>{ if(e&&e.code==='invalid_argument'){blocked=true;render()} toast(e&&e.code==='invalid_argument'?'This link lets you watch, not play. Ask the host to invite you as an Editor.':'That did not go through. Try again.')};
function send(a){
  if(busy) return; if(isAdmin()) a.admin=true; const s=compose();
  if(WEB&&!local()&&!db.up()){ toast('Reconnecting… try again in a moment.'); return; }
  const n=G.apply(s,a,local()?(a.as||me):me,Math.random,Date.now());
  if(!n){ if(a.type==='join') toast(G.ids(s).length>=G.seats(s)?'The table is full.':'Type a name first.'); return; }
  if(local()){ game=n; store.set('dm-local',JSON.stringify(n)); update(); return; }
  if(!live.g||!live.p){ toast('Still connecting…'); return; }
  let w;
  if(a.type==='join'){ players={...players,[me]:n.players[me]}; w=()=>db.doc('players/'+me).set(n.players[me]); }
  else if(a.type==='vote'){ votes={...votes,[me]:n.votes[me]}; w=()=>db.doc('votes/'+me).set(n.votes[me]); }
  else { game=strip(n); w=async()=>{ await db.doc('game/state').set(strip(n)); if(a.type==='remove') await db.doc('players/'+a.pid).delete(); }; }
  queue=queue.then(w).catch(fail); update();
}
let created=null; const rnd=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(x=>'abcdefghjkmnpqrstuvwxyz23456789'[x%31]).join('');
function makeRoom(){ room=rnd(); adminKey=rnd(); history.replaceState(null,'','#'+room+'-'+adminKey); $('#app').innerHTML='<h2>Setting up your room…</h2>'; $('#app')._h=null; created() }
async function boot(){
  if(!SHARED){ openLocal(); return; }
  if(WEB){
    addEventListener('hashchange',()=>location.reload());
    const m=location.hash.match(/^#([a-z0-9]{12,40})(?:-([a-z0-9]{12,40}))?$/);
    if(m){ room=m[1]; adminKey=m[2]||store.get('dm-admin-'+room) } else await new Promise(go=>{ mode='new'; created=go; render() });
    const k=room; mode='wait'; if(adminKey){ store.set('dm-admin-'+k,adminKey); adminHash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('admin '+adminKey)))].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,24) }
    if(store.get('dm-room')!==k){ store.set('dm-room',k); store.set('dm-mode',null) }
    db=dmSync(k,window.DM_RELAYS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt']);
    db.beat(myBeat);
    let off; db.onLink(()=>{ clearTimeout(off); if(db.up()) $('#net').hidden=true; else off=setTimeout(()=>{ $('#net').hidden=mode!=='db' },2500) });
  }
  const saved=store.get('dm-local');
  if(!WEB) try{ db=window.claude&&claude.use?await Promise.race([claude.use('db'),wait(12000).then(()=>null)]):null }catch{ db=null }
  if(mode==='local') return;
  if(!db){ mode='none'; if(saved&&store.get('dm-mode')==='local') openLocal(); else render(); return; }
  if(store.get('dm-mode')==='local'&&saved){ openLocal(); return; }
  mode='db'; const late=setTimeout(()=>{ if(!live.p) put($('#app'),`<div class="join"><div>${parade()}<h1>Drinking Monopoly</h1></div><div class="card stack"><h2>Can't reach the table yet</h2><p>Still trying. If you're on the bar's Wi-Fi, switch to mobile data.</p><button class="go" data-a="local">Play on one phone instead</button></div></div>`) },9000);
  const dead=()=>{clearTimeout(late);toast('Connection lost. Reload the page to get back in.')};
  const all=q=>Object.fromEntries(q.docs.map(d=>[d.id,d.data()]));
  db.doc('game/state').onSnapshot(d=>{ if(mode!=='db')return; if(!d.metadata.fromCache){live.g=true;clearTimeout(late)} game=d.exists?d.data():null; if(!game&&live.g&&adminHash){ game={...strip(G.fresh()),ah:adminHash,max:wantMax}; queue=queue.then(()=>db.doc('game/state').set(game)).catch(fail) } update() },dead);
  db.collection('players').onSnapshot(q=>{ if(mode!=='db')return; if(!q.metadata.fromCache)live.p=true; players=all(q); if(live.p&&players[me]&&players[me].v!==2){ players={...players,[me]:{...players[me],v:2}}; const d=players[me]; queue=queue.then(()=>db.doc('players/'+me).set(d)).catch(fail) } update() },dead);
  db.collection('votes').onSnapshot(q=>{ if(mode!=='db')return; votes=all(q); update() },dead);
}
function openLocal(){ mode='local'; store.set('dm-mode','local'); let g=null; try{g=JSON.parse(store.get('dm-local'))}catch{} game=g||Object.assign(G.fresh(),{local:true}); update(); }

/* ---- feedback ---- */
let ac; function beep(f,d=.08,type='triangle',v=.12,at=0){ if(!sound||!ac)return; const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d) }
addEventListener('pointerdown',()=>{ try{ac=ac||new AudioContext();ac.resume()}catch{} });
const tune=a=>a.forEach((f,i)=>beep(f,.16,'triangle',.12,i*.09));
function burst(n=60){ if(calm)return; const f=$('#fx'),c=['#ffd23e','#fff','#7a4bea','#2f7df6','#e4344e','#69c26b']; for(let i=0;i<n;i++){const s=document.createElement('s'),z=6+Math.random()*16;s.style.cssText=`left:${Math.random()*100}%;top:${60+Math.random()*50}%;width:${z}px;height:${z}px;background:${c[i%6]};--x:${Math.random()*160-80}px;--y:-${70+Math.random()*60}vh;--t:${1+Math.random()*1.4}s`;f.append(s);setTimeout(()=>s.remove(),2600)} }
let tt; function toast(x){const t=$('#toast');t.textContent=x;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,3600)}
function sipNow(pid){ const p=S0.players[pid],b=document.createElement('button');b.className='sip';b.innerHTML=`<i>${chr(p.ch)}</i>Sip!<small>Any drink counts. Tap to close.</small>`;const x=()=>b.remove();b.onclick=x;$('#over').append(b);setTimeout(x,2600);tune([392,330,262]);try{navigator.vibrate&&navigator.vibrate(200)}catch{} }

/* ---- board ---- */
const pt=i=>{const s=i/10|0,k=i%10,d=k?1+k:.75; return (s===0?[.75,12-d]:s===1?[d,.75]:s===2?[11.25,d]:[12-d,11.25]).map(v=>v/12*100)};
const ROT={1:[0,0],2:[0,-90],3:[-90,0],4:[90,0],5:[0,90],6:[0,180]}, PIP={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};
const FACES=[[1,''],[6,'rotateY(180deg)'],[2,'rotateY(90deg)'],[5,'rotateY(-90deg)'],[3,'rotateX(90deg)'],[4,'rotateX(-90deg)']];
const die=()=>`<div class="die">${FACES.map(([n,t])=>`<div style="transform:${t} translateZ(calc(var(--d)/2))">${PIP[n].map(p=>`<u style="grid-area:${Math.ceil(p/3)}/${(p-1)%3+1}"></u>`).join('')}</div>`).join('')}</div>`;
let spin=0; function setDice(d,roll){ if(roll) spin+=2; document.querySelectorAll('.die').forEach((e,i)=>{const r=ROT[d[i]];e.style.transform=`rotateX(${r[0]+360*spin}deg) rotateY(${r[1]+360*spin*(i?1:-1)}deg)`}) }
function boardHTML(){ return `<div class="board" id="board">${G.H.map((h,i)=>{const [x,y]=pt(i),big=i%10===0;return `<button type="button" class="cell" data-peek="${i}" aria-label="${esc(h[0])}" style="left:${x}%;top:${y}%;width:${big?11.4:7.5}%;height:${big?11.4:7.5}%;background:${COL[h[1]]}">${ICON[h[1]]}</button>`}).join('')}<div class="mid"><div class="dice">${die()}${die()}</div><div class="who" id="who"></div><p id="turn"></p></div></div>` }
const shown={}; // where each token is drawn right now
function place(now){
  const b=$('#board'); if(!b) return; const g={}; G.ids(S0).forEach(p=>{ if(!(p in S0.pos)) return; if(!(p in shown)||!anim) shown[p]=S0.pos[p]; (g[shown[p]]=g[shown[p]]||[]).push(p) });
  b.querySelectorAll('.tok').forEach(t=>{ if(!S0.players[t.dataset.p]) t.remove() });
  for(const c in g) g[c].forEach((p,i)=>{ let t=b.querySelector(`[data-p="${CSS.escape(p)}"]`); if(!t){ t=document.createElement('i'); t.className='tok'; t.dataset.p=p; b.append(t) }
    const pl=S0.players[p],k=pl.ch+'|'+(S0.star===p); if(t.dataset.k!==k){t.dataset.k=k;t.innerHTML=chr(pl.ch,S0.star===p)}
    const [x,y]=pt(+c),n=g[c].length,a=i/n*6.283,r=n>1?(+c%10?2.1:3.2):0; t.style.left=x+Math.cos(a)*r+'%'; t.style.top=y+Math.sin(a)*r+'%'; t.classList.toggle('now',p===now); t.classList.toggle('off',!here(p)) });
  b.querySelectorAll('.cell').forEach((e,i)=>e.classList.toggle('on',!!S0.card&&!anim&&S0.card.house===i));
}
async function playMove(m){
  anim=true; const fast=calm||document.hidden;
  try{ shown[m.pid]=m.from; render(); setDice(m.dice,true); for(let i=0;i<7;i++) beep(180+Math.random()*200,.04,'square',.04,i*.1);
    await wait(fast?100:1050);
    for(let i=1;i<=m.n&&!fast&&!document.hidden;i++){ shown[m.pid]=(m.from+i)%40; place(m.pid); const t=document.querySelector(`[data-p="${CSS.escape(m.pid)}"]`); if(t){t.classList.remove('hop');void t.offsetWidth;t.classList.add('hop')} beep(330+i*28,.06); await wait(185); }
  }catch(e){ console.error(e) } finally{ anim=false }
  if(m.lap&&S0.players[m.pid]) toast(S0.players[m.pid].name+' finished a lap. 3 points!'); tune([523,659]); update();
}

/* ---- screens ---- */
function put(el,html){ if(el._h===html) return; const f=document.activeElement,id=f&&el.contains(f)&&f.id, v={}; el.querySelectorAll('input').forEach(i=>v[i.id]=i.value); const open=[...el.querySelectorAll('details[open]')].map(d=>d.id); el.innerHTML=html; el._h=html; for(const k in v){const i=document.getElementById(k); if(i)i.value=v[k]} open.forEach(k=>{const d=document.getElementById(k);if(d)d.open=true}); if(id&&document.getElementById(id)) document.getElementById(id).focus({preventScroll:true}); }
const who=(s,p,on,act)=>`<button type="button" data-a="${act}" data-pid="${esc(p)}" aria-pressed="${!!on}"><i>${chr(s.players[p].ch,s.star===p)}</i>${esc(s.players[p].name)}</button>`;
function form(s){
  const used=new Set(G.ids(s).filter(p=>p!==me||local()).map(p=>s.players[p].ch));
  return `<form id="jf" class="card" autocomplete="off"><label for="nm"><h2>${local()?'Add a player':'What do we call you?'}</h2></label><input id="nm" maxlength="14" placeholder="Your name" value="">
  <div class="chars" role="group" aria-label="Pick your drink">${PAL.map((_,i)=>`<button type="button" data-ch="${i}" class="${used.has(i)?'used':''}" aria-label="Drink ${i+1}${used.has(i)?', taken':''}" aria-pressed="${draft.ch===i}">${chr(i)}</button>`).join('')}</div>
  <button class="go" id="jb">${local()?'Add to the table':'Take a seat'}</button></form>`;
}
const parade=()=>`<div class="parade">${[0,9,2,3,12,6,7,13].slice(0,innerWidth<760?5:8).map((c,i)=>`<i style="animation-delay:${-i*.23}s">${chr(c)}</i>`).join('')}</div>`;
const back=s=>`<details class="card" id="back"><summary>Already playing? Get your seat back</summary><div class="pick">${G.ids(s).map(p=>who(s,p,false,'claimseat')).join('')}</div></details>`;
function joinScreen(s){
  const n=G.ids(s);
  if(mode==='none'||blocked) return `<div class="join"><div>${parade()}<h1>Drinking Monopoly</h1></div><div class="card stack"><h2>${blocked?'You can watch, not play':'Shared play is not open for you yet'}</h2><p>${blocked?'Ask the host to invite you as an Editor, then reload.':'To play on your own phone, sign in to Claude and open the invitation from the host. Or gather round one phone and pass it along.'}</p><button class="go" data-a="local">Play on one phone</button></div></div>`;
  return `<div class="join"><div>${parade()}<h1>Drinking Monopoly</h1><p>40 houses, ${G.CARDS} cards, up to ${G.seats(s)} friends. Any drink counts, water too.</p></div><div class="stack">${s.order&&s.phase!=='over'&&n.length<G.seats(s)&&!s.players[me]?`<div class="card"><h2>The game is on, jump in!</h2><p>You start on the first square with 0 points, and your turn comes round with everyone else's.</p></div>`:''}${n.length<G.seats(s)||editing&&s.players[me]?form(s):`<div class="card"><h2>This table is full</h2><p>All ${G.seats(s)} seats are taken. ${G.seats(s)<G.LIMIT?'The admin can add one with a tap. Keep this page open and it lets you in.':`${G.LIMIT} is the most this game can take.`}</p></div>`}${n.length?back(s):''}</div></div>`;
}
const step=(n,min)=>`<div class="step" role="group" aria-label="Number of players"><button type="button" class="alt" data-a="max" data-n="${n-1}" aria-label="One fewer" ${n<=min?'disabled':''}>−</button><b>${n}</b><button type="button" class="alt" data-a="max" data-n="${n+1}" aria-label="One more" ${n>=G.LIMIT?'disabled':''}>+</button></div>`;
const newRoom=()=>`<div class="join"><div>${parade()}<h1>Drinking Monopoly</h1><p>40 houses, ${G.CARDS} cards, one phone each. Any drink counts, water too.</p></div><div class="stack"><section class="card stack"><h2>How many players?</h2>${step(wantMax,2)}<button class="go" data-a="create">Create the room</button><p class="dim">You'll be the admin, and get one link for your friends and one just for you.</p></section><button type="button" data-a="local">Play on one phone instead</button></div></div>`;
const adminCard=s=>WEB&&isAdmin()?`<section class="card stack"><h2>Your room</h2><p>Players allowed</p>${step(G.seats(s),Math.max(2,G.ids(s).length))}<button type="button" class="go" data-a="copy" data-u="guest">Copy the link for friends</button><button type="button" class="alt" data-a="invite">Show the QR code</button><button type="button" class="alt" data-a="copy" data-u="admin">Copy my admin link</button><p class="dim small">Keep the admin link to yourself. It opens your controls on any phone or laptop.</p></section>`:'';
function lobby(s){
  const n=G.ids(s),h=boss(s),sit=local()||!s.players[me],at={};
  const g=n.map((p,z)=>{const q=s.players[p],k=z%4,i=at[k]=(at[k]||0)+1,c=Math.ceil((n.length-k)/4),f=c>1?18+64*(i-1)/(c-1):50;const xy=[[10,f],[f,10],[90,f],[f,90]][k];return `<div class="guest" style="left:${xy[0]}%;top:${xy[1]}%"><i style="animation-delay:${-i*.3}s">${chr(q.ch,s.star===p)}</i><em>${esc(q.name)}</em></div>`}).join('');
  return `<div class="lobby">${local()&&!n.length?`<div>${parade()}<h1>Drinking Monopoly</h1><p>40 houses, ${G.CARDS} cards, up to ${G.MAX} friends. Add everyone here, then pass this screen around. Any drink counts, water too.</p></div>`:!n.length?`<div>${parade()}<h1>Your room is ready</h1><p>Send the link to your friends, then take your own seat.</p></div>`:`<div class="table"><div class="top"><b>${n.length}</b>of ${G.seats(s)} seated</div>${g}</div>`}<div class="stack">
  ${letIn(s)}${adminCard(s)}${sit&&n.length<G.seats(s)?form(s):''}${sit&&!local()&&n.length?back(s):''}${h&&(n.length>1||n.length&&local())?`<div class="card stack"><button class="go" data-a="start" ${n.length<2?'disabled':''}>${n.length<2?'Waiting for one more':'Start the game'}</button><p>How long do you want to play?</p><div class="pick">${[[30,'30 min'],[60,'1 hour'],[90,'1.5 hours'],[0,'No limit']].map(([m,t])=>`<button type="button" data-a="mins" data-m="${m}" style="padding-left:12px" aria-pressed="${s.mins===m}">${t}</button>`).join('')}</div>${n.length?`<p>Is it someone's birthday? Tap to crown them.</p><div class="pick">${n.map(p=>who(s,p,s.star===p,'star')).join('')}</div>`:''}</div>`:local()||h&&sit?'':h?`<p>You're in. The start button shows up when the first friend joins.</p>`:`<div class="card"><h2>You're in!</h2><p>${s.ah?'The admin':esc(s.players[G.host(s)]?.name)} starts the game when everyone is seated.</p></div>`}
  ${sit?'':`<button type="button" class="alt" data-a="edit">Change my name, drink or seat</button>${WEB&&!isAdmin()?'<button type="button" class="alt" data-a="invite">Show the QR code to join</button>':''}`}</div></div>`;
}
function ranks(s){ const r=G.ranked(s),m=Math.max(1,...r.map(p=>s.pts[p]||0)); return `<ol class="rank">${r.map(p=>`<li><i>${chr(s.players[p].ch,s.star===p)}</i><span style="--w:${(s.pts[p]||0)/m*100}%">${esc(s.players[p].name)}${here(p)?'':' <small>(disconnected)</small>'}</span><b>${s.pts[p]||0}</b></li>`).join('')}</ol>` }
const B=(a,t,x='',c='go')=>`<button type="button" class="${c}" data-a="${a}" ${x}>${t}</button>`;
function cardHTML(s){
  const c=s.card,cur=s.order[s.cur],mine=mineNow(s),N=esc(s.players[cur]?.name),others=G.ids(s).filter(p=>p!==cur); let u='';
  const v=Object.entries(s.votes).filter(([p,x])=>x.turn===s.turn&&s.players[p]),my=s.votes[me]&&s.votes[me].turn===s.turn?s.votes[me].v:null;
  const L={ab:[c.a,c.b],never:['I have','Never'],guess:['7 or more','6 or less']}[c.kind];
  if(c.kind==='most') u=local()?`<p>Point on three. Who got the most?</p><div class="pick">${G.ids(s).map(p=>who(s,p,false,'pick')).join('')}</div>`:s.players[me]?`<div class="pick">${G.ids(s).map(p=>who(s,p,my===p,'vote')).join('')}</div>`:'';
  else if(L) u=local()?`<div class="card alt">${L.map(esc).join(' or ')}</div>`:!s.players[me]?`<p>${L.map(esc).join(' or ')}</p>`:`<div class="row">${L.map((t,i)=>`<button type="button" class="${my==='ab'[i]?'go':'go alt'}" data-a="vote" data-pid="${'ab'[i]}">${esc(t)}</button>`).join('')}</div>`;
  if(L||c.kind==='most'&&!local()) u+=mine?B('reveal',local()?(c.kind==='guess'?'Roll for it':'Done'):`Reveal (${v.length} of ${G.ids(s).length} voted)`,!local()&&!v.length?'disabled':''):`<p class="dim">${my?'Locked in. ':''}${v.length} of ${G.ids(s).length} voted.</p>`;
  else if(mine){
    if(c.kind==='do') u=B('done','I did it');
    if(c.kind==='fx'||c.kind==='auto') u=B('done','Got it');
    if(c.kind==='mission') u=`<details id="mis"><summary>Tap to see your mission. Hide your screen.</summary><p>${esc(s.missions[cur])}</p></details>`+B('done','Keep it secret');
    if(c.kind==='duel') u=c.opp&&s.players[c.opp]?`<p>Who won?</p><div class="pick">${who(s,cur,false,'win')}${who(s,c.opp,false,'win')}</div><button type="button" class="small" data-a="opp">Pick someone else</button>`:`<div class="pick">${others.map(p=>who(s,p,false,'opp')).join('')}</div>`;
    if(c.kind==='pick'||c.kind==='swap') u=`<div class="pick">${others.map(p=>who(s,p,false,'pick')).join('')}</div>`;
    if(c.kind==='side') u='<p>Tap the winning team.</p>';
    if(c.kind==='rule') u=`<input id="rl" maxlength="80" aria-label="${c.x==='word'?'Forbidden word':'Your rule'}" placeholder="${c.x==='word'?'The forbidden word':'Only answer in questions'}">`+B('rule','Make it law');
  } else u=`<p class="dim">${c.kind==='duel'&&c.opp?N+' against '+esc(s.players[c.opp]?.name):c.kind==='mission'?'What could it be?':N+' has the buttons for this one.'}</p>`;
  if(c.kind==='side') u+=`<div class="teams">${[0,1,2,3].map(k=>[k,G.ids(s).filter(p=>s.team[p]===k)]).filter(x=>x[1].length).map(([k,l])=>`<${mine?'button type="button" data-a="side" data-side="'+k+'"':'div'} style="--c:${TCOL[k]}"><b>${G.TEAMS[k]}</b>${l.map(p=>p===me&&!local()?'you':esc(s.players[p].name)).join(', ')}</${mine?'button':'div'}>`).join('')}</div>`;
  const t=c.secs?`<div class="time" id="time" hidden><i></i></div>${mine&&!c.timer?B('timer',`Start ${c.secs} seconds`,'','alt'):''}`:'';
  const sk=mine&&!['fx','auto'].includes(c.kind)?`<div class="row small"><button type="button" class="alt" data-a="skip" data-how="sip">Didn't do it, 1 sip</button>${s.shield[cur]?'<button type="button" data-a="skip" data-how="shield">Use shield</button>':''}</div>`:'';
  return `<section class="card play" style="--k:${COL[c.cat]}"><div class="tag"><i>${ICON[c.cat]}</i>${esc(c.title)}</div><p class="t">${esc(c.text)}</p>${t}${u}${sk}</section>`;
}
function gameScreen(s){
  const app=$('#app'); if(!$('#board')){ app._h=null; app.innerHTML=`<div class="game">${boardHTML()}<div class="panel" id="panel"></div></div>`; setDice(s.move?s.move.dice:[6,6]); }
  const cur=s.order[s.cur],p=s.players[cur],mine=mineNow(s); if(!p) return;
  put($('#who'),chr(p.ch,s.star===cur)); $('#turn').textContent=peek!=null?G.H[peek][0]:!local()&&cur===me?'Your turn!':p.name; place(cur);
  const l=s.last,next=s.order[G.upNext(s).i];
  let h='';
  if(anim) h=`<section class="card"><h2>${esc(p.name)} rolled ${s.move.dice[0]+s.move.dice[1]}</h2></section>`;
  else if(s.phase==='card') h=cardHTML(s);
  else h=(l?`<section class="card said">${l.lines.map(x=>`<p>${esc(x)}</p>`).join('')}</section>`:'')+(mine?B('roll',local()?`Roll for ${esc(p.name)}`:'Roll the dice'):`<section class="card"><h2>${esc(p.name)} is up</h2><p class="dim">${next===me?'You are next.':`Then ${esc(s.players[next]?.name)}.`}</p></section>`)+(mine&&s.missions[cur]?`<details class="card" id="cl"><summary>${local()?esc(p.name)+"'s":'Your'} secret mission</summary><p>${esc(s.missions[cur])}</p>${B('claim','I pulled it off, 3 points','','go alt')}</details>`:'');
  const gone=!mine&&!here(cur)&&s.cover!==s.turn;
  if(gone) h=`<section class="card"><h2>${esc(p.name)} is disconnected</h2><p id="cd">Their turn will be skipped, with no penalty.</p></section>`+(s.phase==='card'?h:'');
  if((waited===s.turn||gone)&&!mine) h+=(boss(s)?B('cover',`Play this turn for ${esc(p.name)}`):'')+B('pass',`Skip ${esc(p.name)} now, no penalty`,'','go alt');
  h=letIn(s)+h;
  if(s.rules.length) h+=`<section class="card"><ul class="rules">${s.rules.map(r=>`<li>${esc(r.text)} <span class="dim small">${esc(s.players[r.by]?.name||'')}</span></li>`).join('')}</ul></section>`;
  if(!local()&&s.team[me]!=null) h+=`<p class="mine" style="--c:${TCOL[s.team[me]]}">You're on team ${G.TEAMS[s.team[me]]}</p>`;
  h+=`<details class="card" id="sc" ${innerWidth>859?'open':''}><summary>Scores${s.ends?`, last roll at ${new Date(s.ends).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}`:''}</summary>${ranks(s)}</details>`;
  put($('#panel'),h);
  const c=s.card,k=c&&c.timer?s.turn+'/'+c.timer:null;
  if(k&&(!timer||timer.k!==k)){ timer={k,t:Date.now(),s:c.secs}; } if(!k) timer=null;
}
function overScreen(s){ const r=G.ranked(s),t=[r[1],r[0],r[2]].filter(Boolean); return `<div class="lobby"><div><h1>${esc(s.players[r[0]]?.name)} wins!</h1><div class="podium">${t.map(p=>`<div>${esc(s.players[p].name)}<i>${chr(s.players[p].ch,p===r[0])}</i><p style="padding-bottom:${p===r[0]?70:p===r[1]?40:16}px">${s.pts[p]||0}</p></div>`).join('')}</div></div><div class="stack"><div class="card">${ranks(s)}</div>${boss(s)?B('lobby','Play again'):''}</div></div>` }
let editing=false, waited=0;
function render(){
  $('#inv').hidden=!WEB||!room||local();
  const s=S0=compose(); if(mode==='new'){ put($('#app'),newRoom()); return; } if(mode==='wait'||mode==='db'&&!game&&!live.g||mode==='db'&&!live.p&&!G.ids(s).length) return;
  const seated=local()||s.players[me]||isAdmin(), app=$('#app');
  if(mode==='none'||blocked||!seated||editing){ if($('#board')) app._h=null; put(app,joinScreen(s)); return; }
  if(s.phase==='lobby'){ put(app,lobby(s)); return; }
  if(s.phase==='over'){ put(app,overScreen(s)); return; }
  gameScreen(s);
}
let crowd=null; // who was playing at the last look
function update(){
  const s=S0=compose(), play=s.order&&(local()||s.players[me]||isAdmin());
  if(!play||s.phase==='lobby'){ shownMove=shownLast=crowd=null; render(); return; }
  const here_=G.ids(s); if(crowd&&s.phase!=='over') here_.filter(p=>!crowd.includes(p)&&p!==me).forEach(p=>toast(s.players[p].name+' joined the game!')); crowd=here_;
  if(anim) return;
  const m=s.move; if(shownMove===null) shownMove=m?m.id:0; // first look: no replay
  if(shownLast===null) shownLast=s.last?s.last.id:0; if(shownSaid===null) shownSaid=s.said?s.said.id:0;
  if(m&&m.id!==shownMove){ shownMove=m.id; if(s.players[m.pid]&&s.phase==='card'){ playMove(m); return; } }
  render();
  if(s.last&&s.last.id!==shownLast){ shownLast=s.last.id; if(s.last.cat==='r'||s.last.sip.length) burst(s.last.cat==='r'?70:24); if(!local()&&s.last.sip.includes(me)) sipNow(me); }
  if(s.said&&s.said.id!==shownSaid){ shownSaid=s.said.id; toast(s.said.text); burst(40); }
  if(s.phase==='over'&&shownTurn!=='over'){ shownTurn='over'; burst(140); tune([523,659,784,1047]); }
  else if(s.phase==='roll'&&shownTurn!==s.turn){ shownTurn=s.turn; if(!local()&&s.order[s.cur]===me){ tune([659,784]); try{navigator.vibrate&&navigator.vibrate([80,60,80])}catch{} } }
  // once everyone has voted, the player whose turn it is reveals
  if(!local()&&s.phase==='card'&&s.card&&['most','ab','never','guess'].includes(s.card.kind)&&s.order[s.cur]===me&&G.ids(s).filter(here).every(p=>s.votes[p]&&s.votes[p].turn===s.turn)){ const t=s.turn; setTimeout(()=>{ if(S0.turn===t&&S0.phase==='card') send({type:'reveal'}) },700); }
}
// a phone that dropped out must not hold up the table: after 40 seconds anyone can skip that turn
let since={}; setInterval(()=>{ if(local()||!S0||!['roll','card'].includes(S0.phase)||anim) return; const k=JSON.stringify([S0.turn,S0.phase,S0.card&&[S0.card.opp,S0.card.timer]]),lim=S0.phase==='roll'?4e4:12e4; if(since.k!==k){ since={k,t:Date.now()}; waited=0 } else if(Date.now()-since.t>lim&&waited!==S0.turn){ waited=S0.turn; render() } },1000);
// disconnected players are skipped without anyone tapping. A short wait first, so a locked phone or a weak signal doesn't cost a turn.
let known='',t0=Date.now(),seenTurn={}; setInterval(()=>{
  if(local()||mode!=='db'||!S0||!db.age||anim) return;
  const on=G.ids(S0).filter(here); const now_=on.join()+'/'+waiting(S0); if(now_!==known){ known=now_; render() }
  if(!S0.order||!['roll','card'].includes(S0.phase)) return;
  const k=S0.turn+S0.phase, now=Date.now(); if(seenTurn.k!==k) seenTurn={k,t:now};
  const cur=S0.order[S0.cur]; if(here(cur)||S0.cover===S0.turn) return;
  const g=S0.phase==='card'?GRACE.card:S0.away&&S0.away[cur]&&db.age(cur)>180?GRACE.again:GRACE.roll, from=Math.max(seenTurn.t,now-db.age(cur)*1000,t0), left=Math.ceil(g-(now-from)/1000), e=$('#cd');
  if(e) e.textContent=left>0?`Their turn is skipped in ${left} seconds, with no penalty.`:'Skipping…';
  // only a phone that is surely online itself may do it, and they take turns so it happens once
  if(db.up()&&db.age(myBeat())<15&&left<=-1.5*Math.max(0,on.indexOf(me))) send({type:'pass',turn:S0.turn,auto:true});
},1000);
// pick up a newer version of the game by itself, so nobody has to be told to reload. Seats and points are kept.
const mySrc=(document.querySelector('script[src*="app.js?v="]')||{}).src; let looked=Date.now();
async function newer(){
  if(!mySrc||local()||document.hidden||Date.now()-looked<45e3) return; looked=Date.now();
  try{ const m=(await (await fetch(location.pathname,{cache:'no-store'})).text()).match(/app\.js\?v=\w+/);
    if(m&&!mySrc.endsWith(m[0])&&!anim&&mode==='db'&&!$('#dlg').open&&!/INPUT/.test(document.activeElement.tagName)&&!(S0&&S0.phase==='card'&&mineNow(S0))) location.reload() }catch{}
}
setInterval(newer,6e4); document.addEventListener('visibilitychange',newer);
// keep the screen on while playing, where the browser allows it
let lock; const awake=async()=>{ try{ if(!document.hidden&&(!lock||lock.released)) lock=await navigator.wakeLock?.request('screen') }catch{} }; addEventListener('click',awake); document.addEventListener('visibilitychange',()=>lock&&awake());
setInterval(()=>{ const e=$('#time'); if(!e||!timer) return; const f=Math.max(0,1-(Date.now()-timer.t)/timer.s/1000); e.hidden=false; e.firstChild.style.width=f*100+'%'; if(!f&&!timer.done){timer.done=1;tune([784,392]);toast("Time's up!")} },100);

/* ---- input ---- */
document.addEventListener('input',e=>{ if(e.target.id==='nm') draft.name=e.target.value });
document.addEventListener('submit',e=>{ e.preventDefault(); const as='p'+Math.random().toString(36).slice(2,10); if(!draft.name.trim()){ toast('Type a name first.'); $('#nm').focus(); return; }
  const v={type:'join',...draft,as}; draft.name=''; $('#nm').value=''; editing=false;
  if(local()){ const u=new Set(G.ids(compose()).map(p=>game.players[p].ch)); u.add(v.ch); draft.ch=[...Array(16).keys()].find(i=>!u.has(i))??0; }
  send(v); tune([523,659,784]); if(local()) $('#nm')?.focus({preventScroll:true}); });
const ask=(t,go)=>{ const d=$('#dlg'); d.innerHTML=`<div class="stack"><h2>${t}</h2><button class="go" id="y">Yes</button><button class="alt" id="n">Cancel</button></div>`; $('#y').onclick=()=>{d.close();go()}; $('#n').onclick=()=>d.close(); if(!d.open)d.showModal(); };
document.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return; const d=b.dataset;
  if(d.ch){ draft.ch=+d.ch; render(); return } 
  if(d.peek){ peek=+d.peek; render(); clearTimeout(document._p); document._p=setTimeout(()=>{peek=null;render()},2200); return }
  if(!d.a||anim) return;
  if(d.a==='max'&&mode==='new'){ wantMax=+d.n; render(); return } if(d.a==='create'){ makeRoom(); return }
  if(d.a==='copy'){ const u=d.u==='admin'?adminLink():guestLink(); navigator.clipboard.writeText(u).then(()=>toast(d.u==='admin'?'Admin link copied. Keep it private.':'Link copied. Send it to your friends.'),()=>toast(u)); return }
  if(d.a==='invite'){ invite(); return } if(d.a==='local'){ openLocal(); return } if(d.a==='edit'){ editing=true; const p=S0.players[me]; draft={name:p.name,ch:p.ch}; render(); $('#nm').value=p.name; return }
  if(d.a==='claimseat'){ ask('Are you '+esc(S0.players[d.pid].name)+'?',()=>{ me=d.pid; store.set('dm-me',me); editing=false; update() }); return }
  const a={type:d.a}; if(d.a==='vote') a.v=d.pid; else if(d.pid) a.pid=d.pid; if(d.side) a.side=+d.side; if(d.m) a.mins=+d.m; if(d.n) a.n=+d.n; if(d.how) a.how=d.how;
  if(d.a==='pass') a.turn=S0.turn;
  if(d.a==='rule'){ a.text=$('#rl').value; if(!a.text.trim()){ $('#rl').focus(); return } }
  beep(500,.05); send(a); if(d.a==='max'&&$('#dlg').open){ $('#dlg').querySelector('.card').outerHTML=adminCard(compose()) }
});
$('#menu').onclick=()=>{ const s=compose(),d=$('#dlg'),h=boss(s),on=s.phase==='roll'||s.phase==='card',in_=local()||s.players[me],cur=s.order&&s.players[s.order[s.cur]];
  const it=[]; if(on&&(in_||h)&&cur) it.push([`Skip ${esc(cur.name)}, they are away`,()=>send({type:'pass',turn:s.turn})]); if(on&&h&&!local()&&cur&&!mineNow(s)) it.push([`Play this turn for ${esc(cur.name)}`,()=>send({type:'cover'})]); if(in_&&!h&&!s.ah) it.push(['Make me the host',()=>send({type:'host'})]);
  it.push([sound?'Turn sound off':'Turn sound on',()=>{ sound=!sound; store.set('dm-snd',sound?'1':'0') }]);
  if(WEB&&isAdmin()){ it.push(['Room, player count and links',()=>{ d.innerHTML=adminCard(compose())+'<button class="go" id="n" style="margin-top:12px">Close</button>'; $('#n').onclick=()=>d.close(); d.showModal() }]); if(!s.players[me]) it.push(['Take a seat myself',()=>{editing=true;render()}]); }
  if(h&&on) it.push(['End the game now',()=>ask('End the game and show the winner?',()=>send({type:'end'}))]); if(h&&s.phase!=='lobby') it.push(['Back to the table, reset scores',()=>ask('Reset everything?',()=>send({type:'lobby'}))]);
  if(h&&G.ids(s).length) it.push(['Remove a player',()=>{ d.innerHTML=`<div class="stack"><h2>Who is leaving?</h2><div class="pick">${G.ids(s).map(p=>`<button type="button" data-out="${esc(p)}"><i>${chr(s.players[p].ch)}</i>${esc(s.players[p].name)}</button>`).join('')}</div><button class="alt" id="n">Cancel</button></div>`; d.showModal(); $('#n').onclick=()=>d.close(); d.querySelectorAll('[data-out]').forEach(b=>b.onclick=()=>{d.close();send({type:'remove',pid:b.dataset.out})}) }]);
  if(local()&&SHARED) it.push(['Leave one-phone mode',()=>{ store.set('dm-mode',null); location.reload() }]);
  d.innerHTML=`<div class="stack"><h2>How it works</h2><p>Roll, land, do what the card says. Do it for points, or skip it and take 1 sip. Any drink counts, and nobody has to do a card they don't like. If you lose your connection, you stay on the board and your turn is skipped with no penalty. A lap is worth 3 points.</p>${it.map((x,i)=>`<button type="button" class="alt" data-i="${i}">${x[0]}</button>`).join('')}<button class="go" id="n">Close</button></div>`;
  $('#n').onclick=()=>d.close(); d.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{d.close();it[b.dataset.i][1]()}); d.showModal(); };
function invite(){ const d=$('#dlg'),u=guestLink(),q=qrcode(0,'M'); q.addData(u); q.make(); const n=q.getModuleCount(); let p=''; for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))p+=`M${x} ${y}h1v1h-1z`;
  d.innerHTML=`<div class="stack"><h2>Scan to join</h2><svg viewBox="-3 -3 ${n+6} ${n+6}" shape-rendering="crispEdges" style="background:#fff;border-radius:16px" role="img" aria-label="QR code for this table"><path d="${p}" fill="#2b0f1f"/></svg><button class="go" id="y">Copy the link</button><button class="alt" id="n">Close</button></div>`;
  $('#n').onclick=()=>d.close(); $('#y').onclick=async e=>{ try{await navigator.clipboard.writeText(u);e.target.textContent='Copied'}catch{e.target.textContent=u} }; if(!d.open)d.showModal(); }
if(WEB) $('#inv').onclick=()=>room&&invite();
const start=d=>{ if(d&&d.draft) draft=d.draft; boot().then(()=>{ if(d&&d.draft&&$('#nm')) $('#nm').value=draft.name }) }, hot=window.claude?.hot;
hot?.snapshot?.(()=>({draft})); hot?.ready?hot.ready(start):start(hot?.data);
}
