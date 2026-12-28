// Rules and cards. Pure: apply(state, action, playerId, rand, now) returns a new state, or null if the move is not allowed.
(function (root) {
// Card and house kinds:
// do = do it or skip | duel = pick a rival, then the winner | side = pick the winning team
// most = everyone votes for a player | ab = everyone votes A or B | never = have you, or never | guess = guess the dice
// rule = write a rule | pick = pick a buddy | swap = swap places | mission = private mission | fx = instant effect | deck = draw a card
const H = [ // name, category, kind, text, seconds, extra
['Welcome to the party','r','fx','Everyone raises a glass. Cheers!',0,'plus1all'],
['Wild card','w','deck','',0,'wild'],
['Make me laugh','d','duel','Pick someone. You have 20 seconds to make them laugh, no touching. If they crack, you win.',20],
['Most likely to','g','deck','',0,'most'],
['Rock paper scissors','d','duel','Pick a rival. Best of three. The winner also jumps 2 spaces.',0,'fwd2'],
['Truth card','t','deck','',0,'truth'],
['Rule maker','c','rule','Make up a silly rule for the whole table. It stays until someone else lands here.',0,'sticky'],
['Impression','s','do','Impersonate someone at the table, kindly. The table has 30 seconds to guess who.',30],
['Lucky roll','l','fx','Lucky you. Roll again!',0,'again'],
['Secret mission','t','mission','A mission just for you. Finish it without getting caught, then claim it on a later turn.',0],
['Five seconds','s','do','The player on your left picks a category. Name three things in it in five seconds.',5],
['Chaos card','c','deck','',0,'chaos'],
['The twins','g','duel','Pick a partner. The table asks three "this or that" questions and you both answer at once. All three match: you win. Otherwise your partner wins.',30],
['Forbidden word','c','rule','Ban a common word until your next turn. Anyone who says it takes a sip.',0,'word'],
['Story time','s','do','Your funniest or most embarrassing story, in 30 seconds.',30],
['Switcheroo','c','swap','Swap places on the board with any player who says yes.',0],
['Duel card','d','deck','',0,'duel'],
['Two truths, one lie','t','do','Say three things about yourself. Everyone who guesses the lie wrong takes a sip.',45],
['The roast','s','duel','Pick a willing friend and trade one harmless joke each. The table picks the funnier one.',45],
['Recovery zone','r','fx','Water for the whole table. Relax for a minute.',0,'plus1'],
['Team battle','g','deck','',0,'group'],
['Staring contest','d','duel','Pick a rival. First to blink or laugh loses.',0],
['Hot seat','t','do','The table fires three quick, light questions at you.',45],
['Alphabet battle','d','duel','Pick a rival and a category. Take turns: A, then B, then C. The first to freeze loses.',60],
['Immunity','l','fx','A shield. Use it to dodge one card later.',0,'shield'],
['Reverse gear','c','fx','Turns now go the other way round.',0,'rev'],
['Group card','g','deck','',0,'group'],
['Compliment roulette','s','do','Give {rnd} one genuine compliment.',30],
['Movie master','s','do','Describe a movie terribly, without naming it. The table guesses.',45],
['Secret mission','t','mission','A mission just for you. Finish it without getting caught, then claim it on a later turn.',0],
['Would you rather','g','deck','',0,'ab'],
['Lightning round','g','do','Pick a category and go round the table fast. Whoever repeats or freezes takes a sip.',60],
['Chaos card','c','deck','',0,'chaos'],
['Silent charades','s','do','Act out a movie, animal or job without leaving your seat.',45],
['Partner in crime','l','pick','Pick a buddy until your next turn. When one of you sips, so does the other.',0],
['The prediction','g','guess','Everyone guesses: will the next two dice add up to 7 or more?',0],
['Truth card','t','deck','',0,'truth'],
['Memory master','t','do','Name three things you learned about other players tonight.',30],
['Mystery reward','l','fx','A present, just for you.',0,'mystery'],
['Final cheers','r','do','Lead the table in a toast. Make it a good one.',30],
];
const D = {
wild: [ // text, seconds
['Toast an object on the table as if it is retiring after 30 years.',30],
['Narrate this table like a nature documentary.',30],
['Sell your drink to the group. If nobody would buy it, you did not pass.',20],
['Tell a joke. If anyone laughs, they sip. If nobody laughs, you did not pass.',30],
['Name 7 cocktails.',15],
['Describe your job without saying what it is until somebody gets it.',30],
['Act out a movie using only your face.',30],
['Order an imaginary drink like a movie villain.',20],
['Say the alphabet backwards from M.',30],
['Give the weather forecast for the mood at this table.',30],
['Commentate on the next sip anyone takes as if it is a cup final.',30],
['Give the most boring thing in your pocket or bag a dramatic trailer voice.',20],
['Invent a cocktail named after the player on your right. List what is in it.',30],
['Leave a one-star review of tonight, out loud.',30],
['Explain how a fridge works, with total confidence.',30],
['Say one sentence in the accent the table picks.',20],
['Give a breakup speech to your phone.',30],
['Name one thing you like about every person on your team.',40],
['Sing any song title as if it is opera.',20],
['Find something in common with the person farthest from you. If you cannot, you both sip.',60],
],
truth: [
['What is the worst purchase you have ever defended?',30],
['What did you believe for far too long as a kid?',30],
['What last made you laugh until you cried?',30],
['Ask any player one question. They answer or sip.',30],
['What useless talent do you have? Prove it if you can.',30],
['Tell your most embarrassing work or school story.',40],
['Give a sincere compliment to someone you met recently.',30],
['What song do you secretly love? Anyone who loves it too sips with you.',20],
['What is the pettiest thing you have ever done?',30],
['What is the longest you have pretended to know what someone was talking about?',30],
['Which app would you be most embarrassed to show your screen time for?',20],
['What was your first online username?',20],
['What food opinion of yours would start a fight here?',30],
['What did you want to be when you were eight?',20],
['What trend did you follow that you now deny?',30],
['What is a hill you will happily die on?',30],
['Who at this table would you call if you were locked out at 3 am, and why?',30],
['What is the best advice you have ever ignored?',30],
],
duel: [
['Thumb-free war: both name animals in turn. First to repeat or freeze loses.',45],
['Both hum a song. The first one the table recognises wins.',30],
['Take turns naming countries. First to freeze loses.',45],
['Straight-face duel. The table may try to make you laugh. First to smile loses.',40],
['Count down from 30 by threes, out loud, at the same time. First correct finish wins.',30],
['Each invent a fake fact about this bar. The table picks the more believable one.',30],
['Say a tongue twister three times. The table picks the winner.',30],
['Take turns with compliments that rise in drama. First to run out loses.',45],
['Coaster flip: one try each, then again until someone wins.',45],
['Both draw a cat on your phone with your eyes closed. The table picks the better cat.',30],
['Questions only: hold a conversation using nothing but questions. First slip loses.',45],
['Guess how many people are in this bar. The table counts. Closest wins.',30],
],
group: [
['side','Categories: you pick the topic. Teams take turns until only one is left.',60],
['side','Charades: act for your own team. If they get it in time they win. If not, the first other team to get it does.',45],
['side','Hum a song. The first team to guess it wins.',45],
['side','Every team invents a slogan. Clap for the best one.',60],
['side','Tallest coaster tower. Go!',60],
['side','Without talking, line up your team\'s phones by owner\'s birthday. Fastest correct team wins.',60],
['side','Rock paper scissors: one champion per team, knockout.',60],
['side','Each team tells a story, one word per person. The team that lasts longest without a pause wins.',45],
['do','Count to {n} as a table, one person per number, in no set order. If two speak at once, both sip and you restart.',60],
['do','On three, everyone raises a hand. The last hand up sips.',0],
['do','Everyone changes the name of their drink. Use the new names for the rest of the round.',30],
['never','Never have I ever sent a text to the person it was about.'],
['never','Never have I ever pretended to be on a call to avoid someone.'],
['never','Never have I ever fallen asleep on public transport and missed my stop.'],
['never','Never have I ever laughed at a joke I did not hear.'],
['never','Never have I ever googled myself.'],
['never','Never have I ever said "on my way" from my bed.'],
['never','Never have I ever re-gifted a present.'],
],
star: [ // only in the pack when a birthday star is chosen
['do','Everyone tells {star} one thing they should do this year. {star} picks a favourite.',60],
['do','Sing one line of happy birthday to {star}, each team in a different style.',45],
['side','Birthday quiz: {star} asks one question about their own life. The first team to get it right wins.',45],
['do','Tell the table your best {star} story, or how you met.',45],
],
most: ['Who is most likely to become famous by accident?','Who is most likely to survive a zombie apocalypse?','Who is most likely to fall asleep at their own party?','Who is most likely to talk their way out of a parking ticket?','Who is most likely to adopt five dogs in one day?','Who is most likely to cry at an advert?','Who is most likely to win a cooking show?','Who is most likely to get lost with the map open?','Who is most likely to reply three weeks later?','Who is most likely to order for the whole table?','Who is most likely to start a cult by mistake?','Who is most likely to bring a spreadsheet on holiday?','Who is most likely to befriend the bartender?','Who is most likely to be the last one to leave tonight?'],
ab: [['Fight one horse-sized duck','Fight a hundred duck-sized horses'],['Always speak in rhyme','Always sing instead of speaking'],['Know every language','Talk to animals'],['Have a rewind button','Have a pause button'],['Never use a phone again','Never eat cheese again'],['Always be 20 minutes late','Always be two hours early'],['Have spaghetti for hair','Sweat maple syrup'],['Give a speech to 10,000 people','Sit in silence with one person for 5 hours'],['Only whisper','Only shout'],['Live in a treehouse','Live on a boat'],['Know how it all ends','Never know'],['Have theme music everywhere','Have a narrator everywhere']],
chaos: [ // kind, text, seconds, extra
['fx','The leader slips back 3 spaces.',0,'leaderback'],
['fx','Whoever has the fewest points gets 3 more.',0,'lastup'],
['fx','Turns now go the other way round.',0,'rev'],
['fx','The turn order has been shuffled. Good luck.',0,'shuffle'],
['fx','You and {rnd} have swapped places on the board.',0,'swaprnd'],
['fx','Everyone on your team gets a point.',0,'sideup'],
['fx','Whoever has the fewest points gets a shield.',0,'lastshield'],
['auto','You are the question master until your next turn. Anyone who answers your questions sips.'],
['auto','Everyone must speak to you as if you are royalty until your next turn.'],
['auto','No first names until your next turn. Anyone who uses one sips.'],
['auto','Drinks in the other hand until your next turn. Anyone caught with the wrong hand sips.'],
['auto','No pointing until your next turn. Anyone who points sips.'],
],
mission: ['Get three different people to say the word "exactly".','Get someone to explain something you already know.','Start a round of applause.','Get two people to swap seats.','Get someone to show you a photo of a pet.','Copy one person\'s posture for two minutes without them noticing.','Make someone say "wait, what?".','Get someone to sing at least four words.','Use the word "pineapple" three times in normal conversation.','Get someone to tell you their middle name.','Convince the player opposite that you have met someone famous.','Get three people to look at the ceiling.','Get someone to teach you a word in another language.','Get a high score on nothing: make someone say "well done" to you.','Start a toast that at least five people join.','Get someone to finish your sentence.'],
};
const CARDS = D.wild.length+D.truth.length+D.duel.length+D.group.length+D.star.length+D.most.length+D.ab.length+D.chaos.length+D.mission.length;
const TEAMS = ['Lemon','Cherry','Mint','Berry']; // the game deals people into teams
const MAX = 16, LIMIT = 20; // seats by default, and the most an admin can set
const seats = s => s.max||MAX;
const clone = o => JSON.parse(JSON.stringify(o));
const fresh = () => ({phase:'lobby',mins:60,star:null,host:null,players:{},votes:{}});
const ids = s => Object.keys(s.players).sort((a,b)=>s.players[a].at-s.players[b].at||(a<b?-1:1));
const host = s => s.host&&s.players[s.host]?s.host:ids(s)[0];
const nm = (s,p) => s.players[p]?s.players[p].name:'Someone';
const ranked = s => ids(s).sort((a,b)=>(s.pts[b]||0)-(s.pts[a]||0));

function sync(s){ // take in late arrivals, drop people who left
  for(const p of ids(s)) if(!(p in s.pos)){ const n=[0,0,0,0]; for(const q in s.team) if(s.players[q]) n[s.team[q]]++; s.team[p]=n.indexOf(Math.min(...n)); s.pos[p]=s.team[p]*10; s.trav[p]=0; s.pts[p]=0; s.order.push(p); }
  s.rules=s.rules.filter(r=>s.players[r.by]);
  if(s.card&&s.card.opp&&!s.players[s.card.opp]) s.card.opp=null;
  if(s.order.some(p=>!s.players[p])){
    const cur=s.order[s.cur]; let i=s.cur;
    while(i<s.order.length&&!s.players[s.order[i]]) i++;
    const keep=s.order[i]; s.order=s.order.filter(p=>s.players[p]);
    s.cur=keep?s.order.indexOf(keep):0;
    if(cur&&!s.players[cur]&&s.phase==='card'){ s.phase='roll'; s.card=null; }
  }
}
// What every phone shows: the stored game with leavers taken out and late arrivals put in, the same way everywhere.
function tidy(s0){ if(!s0.order) return s0; const s=clone(s0); sync(s); if(!s.order.length&&s.phase!=='over') s.phase='lobby'; return s; }
function draw(s,deck,n,rand){
  s.seen=s.seen||{}; let u=s.seen[deck]||[];
  if(u.length>=n) u=[];
  const free=[...Array(n).keys()].filter(i=>!u.includes(i)), i=free[Math.floor(rand()*free.length)];
  s.seen[deck]=[...u,i]; return i;
}
function other(s,p,rand){ const o=ids(s).filter(x=>x!==p); return o.length?o[Math.floor(rand()*o.length)]:p; }
function open(s,p,rand){
  const i=s.pos[p], h=H[i]; let c={house:i,title:h[0],cat:h[1],kind:h[2],text:h[3],secs:h[4]||0,x:h[5]||null};
  if(c.kind==='deck'){
    let k=c.x; c.x=null; if(k==='wild'&&rand()<.4) k='group'; // more whole-table cards, so 15 people are not left waiting
    if(k==='most'){ c.kind='most'; c.text=D.most[draw(s,k,D.most.length,rand)]; }
    else if(k==='ab'){ const q=D.ab[draw(s,k,D.ab.length,rand)]; c.kind='ab'; c.a=q[0]; c.b=q[1]; c.text='Would you rather…'; }
    else if(k==='group'){ const all=s.star&&s.players[s.star]?D.group.concat(D.star):D.group; const q=all[draw(s,k,all.length,rand)]; c.kind=q[0]; c.text=q[1]; c.secs=q[2]||0; c.cat='g'; c.title=q[0]==='side'?'Team battle':'Whole table'; }
    else if(k==='chaos'){ const q=D.chaos[draw(s,k,D.chaos.length,rand)]; c.kind=q[0]; c.text=q[1]; c.x=q[3]||null; }
    else { const q=D[k][draw(s,k,D[k].length,rand)]; c.kind=k==='duel'?'duel':'do'; c.text=q[0]; c.secs=q[1]; }
  }
  if(c.x==='mystery'){
    const q=[['shield','A shield. Use it to dodge one card later.'],['plus3','3 points, just like that.'],['again','Roll again!'],['give','Hand out 2 sips to anyone you like.'],['fwd3','Jump 3 spaces.']][Math.floor(rand()*5)];
    c.x=q[0]; c.text=q[1];
  }
  const r=other(s,p,rand); c.rnd=r;
  c.text=c.text.replace(/\{rnd\}/g,nm(s,r)).replace(/\{n\}/g,ids(s).length).replace(/\{star\}/g,nm(s,s.star));
  if(c.kind==='mission') s.missions[p]=D.mission[draw(s,'mission',D.mission.length,rand)];
  s.card=c; s.phase='card';
}
function go(s,p,n){
  const a=s.trav[p]; s.trav[p]+=n; s.pos[p]=((s.pos[p]+n)%40+40)%40;
  if(n>0&&Math.floor(s.trav[p]/40)>Math.floor(a/40)){ s.pts[p]+=3; return true; }
}
function finish(s,p,lines,sip,now,again){
  s.done=(s.done||0)+1;
  if(s.done%12===0) lines.push('Water round! Everyone has some water.');
  s.last={id:s.turn,by:p,title:s.card?s.card.title:'',cat:s.card?s.card.cat:'r',lines,sip:[...new Set(sip)].filter(x=>s.players[x])};
  s.card=null; s.phase='roll'; s.turn++; s.votes={};
  if(!again) s.cur=((s.cur+s.dir)%s.order.length+s.order.length)%s.order.length;
  const q=s.order[s.cur]; s.rules=s.rules.filter(r=>r.sticky||r.by!==q||again);
  if(s.ends&&now>=s.ends) s.phase='over';
}
const list = (s,a) => { const n=a.map(p=>nm(s,p)); return n.length<2?n.join(''):n.slice(0,-1).join(', ')+' and '+n[n.length-1]; };

function apply(s0,a,me,rand,now){
  const s=clone(s0), t=a.type, isHost=!!s.local||(s.ah?a.admin===true:me===host(s)), cur=s.order&&s.order[s.cur], mine=me===cur||!!s.local||!!(a.cover&&isHost), c=s.card;
  if(t==='join'){
    const name=String(a.name||'').trim().slice(0,14); if(!name) return null;
    if(!s.players[me]&&ids(s).length>=seats(s)) return null;
    s.players[me]={name,ch:(a.ch|0)&15,at:s.players[me]?s.players[me].at:now}; return s;
  }
  if(t==='vote'){ if(!c||!s.players[me]) return null; s.votes[me]={turn:s.turn,v:a.v}; return s; }
  if(t==='max'){ const n=a.n|0; if(!isHost||n<2||n>LIMIT||n<ids(s).length) return null; s.max=n; return s; }
  if(t==='host'){ if(s.ah||!s.players[me]) return null; s.host=me; return s; }
  if(t==='remove'){ if(!isHost) return null; delete s.players[a.pid]; if(s.star===a.pid) s.star=null; if(s.order) sync(s); if(s.order&&!s.order.length) return Object.assign(fresh(),{local:s.local,ah:s.ah,max:s.max}); return s; }
  if(t==='star'){ if(!isHost) return null; s.star=s.star===a.pid?null:a.pid; return s; }
  if(t==='mins'){ if(!isHost) return null; s.mins=a.mins|0; return s; }
  if(t==='lobby'){ if(!isHost) return null; const f=fresh(); return Object.assign(f,{players:s.players,mins:s.mins,star:s.star,host:s.host,local:s.local,ah:s.ah,max:s.max}); }
  if(t==='start'){
    if(!isHost||ids(s).length<2||s.phase==='roll'||s.phase==='card') return null;
    Object.assign(s,{phase:'roll',team:{},pos:{},trav:{},pts:{},order:[],cur:0,dir:1,turn:now,done:0,rules:[],missions:{},shield:{},seen:{},card:null,last:null,move:null,votes:{},ends:s.mins?now+s.mins*6e4:0});
    sync(s); // people join the teams in turn, so the turn order already alternates between teams
    return s;
  }
  if(!s.order) return null;
  sync(s);
  if(t==='end'){ if(!isHost) return null; s.phase='over'; s.card=null; return s; }
  if(t==='pass'){ if(a.turn!=null&&a.turn!==s.turn) return null; if(s.phase==='over'||!s.players[me]&&!isHost) return null; finish(s,cur,[nm(s,cur)+' is away, so we move on.'],[],now); return s; }
  if(!mine||s.phase==='over') return null;
  if(t==='claim'){ if(!s.missions[cur]) return null; s.pts[cur]+=3; delete s.missions[cur]; s.said={id:(s.said?s.said.id:0)+1,text:nm(s,cur)+' finished a secret mission. 3 points!'}; return s; }
  if(t==='roll'){
    if(s.phase!=='roll') return null;
    const d=[1+Math.floor(rand()*6),1+Math.floor(rand()*6)], from=s.pos[cur], lap=go(s,cur,d[0]+d[1]);
    s.move={id:s.turn,pid:cur,from,n:d[0]+d[1],dice:d,lap:!!lap}; s.votes={}; open(s,cur,rand); return s;
  }
  if(s.phase!=='card') return null;
  const me2=cur, N=nm(s,cur);
  if(t==='timer'){ c.timer=(c.timer||0)+1; return s; }
  if(t==='skip'){
    if(c.kind==='fx'||c.kind==='auto') return null;
    if(a.how==='shield'){ if(!s.shield[cur]) return null; s.shield[cur]--; finish(s,cur,[N+' used a shield.'],[],now); }
    else if(a.how==='back'){ go(s,cur,-2); finish(s,cur,[N+' passed and moved back 2.'],[],now); }
    else finish(s,cur,[N+' passed. 2 sips.'],[cur],now);
    return s;
  }
  if(t==='opp'){ if(c.kind!=='duel') return null; if(!a.pid){ c.opp=null; return s; } if(!s.players[a.pid]||a.pid===cur) return null; c.opp=a.pid; return s; }
  if(t==='win'){
    if(c.kind!=='duel'||!c.opp||(a.pid!==cur&&a.pid!==c.opp)) return null;
    const lose=a.pid===cur?c.opp:cur; s.pts[a.pid]+=2; if(c.x==='fwd2') go(s,a.pid,2);
    finish(s,cur,[nm(s,a.pid)+' wins! 2 points.',nm(s,lose)+' sips.'],[lose],now); return s;
  }
  if(t==='side'){
    if(c.kind!=='side') return null; const win=ids(s).filter(p=>s.team[p]===a.side); if(!win.length) return null;
    win.forEach(p=>s.pts[p]++); finish(s,cur,['Team '+TEAMS[a.side]+' wins! A point each.','Everyone else sips.'],ids(s).filter(p=>s.team[p]!==a.side),now); return s;
  }
  if(t==='rule'){
    const x=String(a.text||'').trim().slice(0,80); if(c.kind!=='rule'||!x) return null;
    const st=c.x==='sticky'; if(st) s.rules=s.rules.filter(r=>!r.sticky);
    const text=st?x:'Nobody says "'+x+'"'; s.rules.push({by:cur,text,sticky:st}); s.pts[cur]++; finish(s,cur,['New rule: '+text],[],now); return s;
  }
  if(t==='pick'){
    if(!s.players[a.pid]) return null;
    if(c.kind==='most'&&s.local){ finish(s,cur,[nm(s,a.pid)+' it is. Sip!'],[a.pid],now); return s; }
    if(a.pid===cur) return null;
    if(c.kind==='pick'){ const text=N+' and '+nm(s,a.pid)+' sip together'; s.rules.push({by:cur,text}); s.pts[cur]++; s.pts[a.pid]++; finish(s,cur,[text+'.','A point each.'],[],now); return s; }
    if(c.kind==='swap'){ const p=s.pos[cur]; s.pos[cur]=s.pos[a.pid]; s.pos[a.pid]=p; finish(s,cur,[N+' and '+nm(s,a.pid)+' swapped places.'],[],now); return s; }
    return null;
  }
  if(t==='reveal'){
    const v=Object.entries(s.votes).filter(([p,x])=>x.turn===s.turn&&s.players[p]);
    if(c.kind==='most'){
      const n={}; v.forEach(([,x])=>{ if(s.players[x.v]) n[x.v]=(n[x.v]||0)+1; }); const top=Math.max(0,...Object.values(n));
      if(!top) return null; const w=Object.keys(n).filter(p=>n[p]===top);
      finish(s,cur,[list(s,w)+(w.length>1?' tie with ':' wins with ')+top+(top>1?' votes':' vote')+'. Sip!'],w,now); return s;
    }
    if(c.kind==='ab'){
      const A=v.filter(([,x])=>x.v==='a').map(x=>x[0]),B=v.filter(([,x])=>x.v==='b').map(x=>x[0]);
      if(s.local){ finish(s,cur,['The minority sips.'],[],now); return s; }
      if(!v.length) return null;
      const L=A.length===B.length?[]:A.length<B.length?A:B;
      finish(s,cur,[c.a+': '+A.length,c.b+': '+B.length,L.length?'The minority sips: '+list(s,L)+'.':A.length===B.length?'A perfect tie. Nobody sips.':'All agreed. Nobody sips.'],L,now); return s;
    }
    if(c.kind==='never'){
      const Y=v.filter(([,x])=>x.v==='a').map(x=>x[0]); if(!s.local&&!v.length) return null;
      finish(s,cur,[s.local?'Everyone who has, sips.':Y.length?list(s,Y)+(Y.length>1?' have.':' has.')+' Sip!':'Nobody has. Very suspicious.'],Y,now); return s;
    }
    if(c.kind==='guess'){
      const d=[1+Math.floor(rand()*6),1+Math.floor(rand()*6)],hi=d[0]+d[1]>=7,ok=v.filter(([,x])=>(x.v==='a')===hi).map(x=>x[0]),no=v.filter(([,x])=>(x.v==='a')!==hi).map(x=>x[0]);
      if(!s.local&&!v.length) return null; ok.forEach(p=>s.pts[p]++);
      finish(s,cur,['The dice say '+(d[0]+d[1])+'.',s.local?'Wrong guesses sip.':(ok.length?list(s,ok)+' got it, a point each.':'Nobody got it.')],no,now); return s;
    }
    return null;
  }
  if(t==='done'){
    if(c.kind==='do'){ s.pts[cur]+=2; finish(s,cur,[N+' did it! 2 points.'],[],now); return s; }
    if(c.kind==='mission'){ finish(s,cur,[N+' has a secret mission. Watch out.'],[],now); return s; }
    if(c.kind==='auto'){ s.rules.push({by:cur,text:c.text.replace(/^You are/,N+' is').replace(/to you as if you are/,'to '+N+' as').replace(/your questions/,'their questions').replace(/ until your next turn/,'').replace(/\.$/,'')}); finish(s,cur,[c.text.replace(/\byour next turn\b/,N+"'s next turn").replace(/^You are/,N+' is').replace(/to you as if you are/,'to '+N+' as').replace(/your questions/,'their questions')],[],now); return s; }
    if(c.kind==='fx'){
      const r=ranked(s),x=c.x,L=[]; let again=false,sip=[];
      const low=r[r.length-1];
      if(x==='plus1all'){ ids(s).forEach(p=>s.pts[p]++); L.push('Cheers! A point for everyone.'); }
      if(x==='plus1'){ s.pts[cur]++; L.push('Water for everyone, a point for '+N+'.'); }
      if(x==='plus3'){ s.pts[cur]+=3; L.push(N+' gets 3 points.'); }
      if(x==='shield'){ s.shield[cur]=(s.shield[cur]||0)+1; L.push(N+' has a shield.'); }
      if(x==='again'){ again=true; L.push(N+' rolls again.'); }
      if(x==='give') L.push(N+' hands out 2 sips.');
      if(x==='fwd3'){ go(s,cur,3); L.push(N+' jumps 3 spaces.'); }
      if(x==='rev'){ s.dir*=-1; L.push('Turns now go the other way.'); }
      if(x==='leaderback'){ go(s,r[0],-3); L.push(nm(s,r[0])+' slips back 3 spaces.'); }
      if(x==='lastup'){ s.pts[low]+=3; L.push(nm(s,low)+' gets 3 points.'); }
      if(x==='lastshield'){ s.shield[low]=(s.shield[low]||0)+1; L.push(nm(s,low)+' gets a shield.'); }
      if(x==='shuffle'){ const o=s.order.filter(p=>p!==cur); for(let i=o.length-1;i>0;i--){ const j=Math.floor(rand()*(i+1)); [o[i],o[j]]=[o[j],o[i]]; } s.order=[cur,...o]; s.cur=0; L.push('New turn order!'); }
      if(x==='swaprnd'&&s.players[c.rnd]){ const p=s.pos[cur]; s.pos[cur]=s.pos[c.rnd]; s.pos[c.rnd]=p; L.push(N+' and '+nm(s,c.rnd)+' swapped places.'); }
      if(x==='sideup'){ ids(s).filter(p=>s.team[p]===s.team[cur]).forEach(p=>s.pts[p]++); L.push('A point for everyone on team '+TEAMS[s.team[cur]]+'.'); }
      finish(s,cur,L,sip,now,again); return s;
    }
  }
  return null;
}
const api={H,D,CARDS,TEAMS,MAX,LIMIT,seats,fresh,ids,host,ranked,tidy,apply,clone};
if(typeof module!=='undefined') module.exports=api; else root.G=api;
})(typeof window!=='undefined'?window:globalThis);
