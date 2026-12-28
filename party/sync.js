// Keeps every phone on the same game with no server of our own and no accounts.
// Each document is a retained message on two free public MQTT relays at once, so one may fail.
// Messages are encrypted with a key that exists only in the invite link (the part after #).
window.dmSync=function(key,relays){
  const te=new TextEncoder(),td=new TextDecoder(),docs={},subs=[],hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
  const w=Math.random().toString(36).slice(2,8); let aes,base,ready=false,onLink=()=>{};
  const setup=(async()=>{
    base='dmpb/'+hex(await crypto.subtle.digest('SHA-256',te.encode('room '+key))).slice(0,24)+'/';
    aes=await crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',te.encode('key '+key)),'AES-GCM',false,['encrypt','decrypt']);
  })();
  const newer=(a,b)=>!b||a.r>b.r||a.r===b.r&&a.w>b.w; // same winner on every phone, even when two people tap at once
  const tell=()=>{ if(ready) subs.forEach(f=>f()) };
  // a copy on the phone, so the game survives even if both relays forget it
  const box='dm-docs-'+key; try{ Object.assign(docs,JSON.parse(localStorage.getItem(box)||'{}')) }catch{}
  let kt; const keep=()=>{ clearTimeout(kt); kt=setTimeout(()=>{ try{ localStorage.setItem(box,JSON.stringify(docs)) }catch{} },200) };
  let due; const soon=()=>{ clearTimeout(due); due=setTimeout(tell,15) };
  async function pack(path){ const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode(path)},aes,te.encode(JSON.stringify(docs[path])))),o=new Uint8Array(12+c.length); o.set(iv); o.set(c,12); return o }
  const links=relays.map(url=>{
    const l={up:false,seen:{}};
    setup.then(()=>{
      const c=l.c=mqtt.connect(url,{clientId:'dm'+Math.random().toString(36).slice(2,14),clean:true,keepalive:25,reconnectPeriod:1000,connectTimeout:8000,queueQoSZero:false});
      c.on('connect',()=>{ l.seen={}; c.subscribe(base+'#',{qos:1},e=>{ if(e) return; setTimeout(async()=>{ if(!c.connected) return; l.up=true; if(!ready){ready=true;tell()} onLink(); hello();
        // hand this relay whatever it missed while it, or we, were away
        for(const p in docs) if(newer(docs[p],l.seen[p])) c.publish(base+p,await pack(p),{qos:1,retain:true}); },1200) }) });
      c.on('close',()=>{ l.up=false; onLink() }); c.on('error',()=>{});
      c.on('message',async(t,m)=>{ const p=t.slice(base.length); if(p==='on'){ heard(m); return } try{
        const d=JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:m.slice(0,12),additionalData:te.encode(p)},aes,m.slice(12))));
        l.seen[p]=d; if(newer(d,docs[p])){ docs[p]=d; soon(); keep() }
        // A phone may reach only one relay, and a phone coming back can resend something old.
        // So whoever knows something newer than what a relay last sent out passes it on.
        setTimeout(async()=>{ for(const o of links) if(o.up&&o.c.connected&&docs[p]&&newer(docs[p],o.seen[p])) o.c.publish(base+p,await pack(p),{qos:1,retain:true}) },400+Math.random()*1200); }catch{} });
    });
    return l;
  });
  async function write(path,data){
    docs[path]={r:(docs[path]?docs[path].r:0)+1,w,d:data}; tell(); keep(); await setup; const m=await pack(path);
    const up=links.filter(l=>l.c&&l.c.connected); if(!up.length) return; // sent on reconnect
    await Promise.any(up.map(l=>new Promise((ok,no)=>l.c.publish(base+path,m,{qos:1,retain:true},e=>e?no(e):ok())))).catch(()=>{});
  }
  // Who is online: every phone says hello every 8 seconds and passes on whom it heard lately,
  // so phones on different relays still know about each other. Ages, not clock times: phone clocks differ.
  const last={}, born=Date.now(); let who=null;
  async function heard(m){ try{ const d=JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:m.slice(0,12),additionalData:te.encode('on')},aes,m.slice(12)))),n=Date.now();
    last[d.p]=n; for(const k in d.see) last[k]=Math.max(last[k]||0,n-d.see[k]*1000) }catch{} }
  async function hello(){ if(!who||!aes) return; const n=Date.now(),p=who(),see={}; for(const k in last) if(k!==p&&n-last[k]<120000) see[k]=Math.round((n-last[k])/1000)+1;
    const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode('on')},aes,te.encode(JSON.stringify({p,see})))),o=new Uint8Array(12+c.length); o.set(iv); o.set(c,12);
    for(const l of links) if(l.up&&l.c.connected) l.c.publish(base+'on',o,{qos:0}) }
  const beat=f=>{ who=f; setInterval(hello,8000) };
  const M={fromCache:false,hasPendingWrites:false}, snap=p=>({id:p.split('/').pop(),exists:!!(docs[p]&&docs[p].d),data:()=>docs[p]&&docs[p].d||undefined,metadata:M});
  const on=f=>{ subs.push(f); if(ready) setTimeout(f) };
  // after a locked screen or a network change the old connection may be dead without saying so: start a new one
  let hid=0; const fresh=()=>links.forEach(l=>{ if(!l.c) return; l.up=false; if(l.c.connected&&l.c.stream) l.c.stream.destroy(); else l.c.reconnect() });
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) hid=Date.now(); else if(Date.now()-hid>8000) fresh() });
  addEventListener('online',fresh);
  return { doc:p=>({set:d=>write(p,d),delete:()=>write(p,null),onSnapshot:f=>on(()=>f(snap(p)))}),
    collection:c=>({onSnapshot:f=>on(()=>f({docs:Object.keys(docs).filter(p=>p.startsWith(c+'/')&&docs[p].d).map(snap),metadata:M}))}),
    beat, heard:()=>Object.keys(last), age:p=>(Date.now()-(last[p]||born))/1000,
    up:()=>links.some(l=>l.up), onLink:f=>{onLink=f}, links };
};
