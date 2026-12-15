/* ===== Other names of a club (a.k.a.) =====
   The user, 15 December 2026: "yes add it, and make me able to to add more teams with similar names so that live update does
   not transfer players due to their team name difference. for Process and review tasks that asks for transfer many of one
   team players to one other team, this is usually a name change, give me a button to store this information and dismiss the
   transfers. if both team names exist, the command must merge those teams into one. keep the other name as a.k.a. in a
   small (!) tag besides the team name everywhere."

   A club has one name in the project and may have others: team.aka = [names]. A source that calls it by one of them is read
   as that club everywhere a source's club is looked for (clubVerdict, efNameOk, efTeamFor, efClubByCode, dpSystemClub,
   matchTeam, batchFromData), and its name is never changed to the other one. An other name is the project's own note: it is
   never written to a team file or an export.
   AKA_EF: eFootball has no licence for some clubs and lists them under a made-up name. Each row was read against the
   squad eFootball lists at that ID (15 December 2026: the players listed are the real club's); it works for every project without being stored on the team. */
const AKA_EF=[
  {ef:4276,name:'Vasco Gipuzkoa AB II',real:['Real Sociedad B','Real Sociedad II']},
  {ef:4249,name:'Vigo AB II',real:['Celta Fortuna','Celta de Vigo B','Celta Vigo B','RC Celta B']},
  {ef:2523,name:'Sabadell AB',real:['CE Sabadell','CE Sabadell FC']},
  {ef:5644,name:'Andorra la Vella AAR',real:['FC Andorra']},
  {ef:5895,name:'Ceuta BR',real:['AD Ceuta FC','AD Ceuta']}];
try{LABEL.aka='Other names'}catch(e){}// the change history follows team.aka (histDiff, app-team-files.js), so undo brings a name back
let _AKX=null;const akaIdx=()=>_AKX||(_AKX=new Map(AKA_EF.flatMap(e=>[e.name,...e.real].map(r=>[norm(r),e]))));
const akaOwn=t=>((t&&t.aka)||[]).filter(Boolean);
// the built-in row of a team: by its name, one of its other names, or its eFootball link
const _AKN=new Map();
function akaInfo(t){const key=t.name+'\u0001'+akaOwn(t).join('\u0001')+'\u0001'+(t.efId||'');const c=_AKN.get(t.id);if(c&&c.key===key)return c;
  const X=akaIdx(),n0=norm(t.name),own=akaOwn(t);
  const b=isNationalTeam(t)?null:(X.get(n0)||own.map(a=>X.get(norm(a))).find(Boolean)||(+t.efId&&AKA_EF.find(e=>e.ef===+t.efId))||null);
  const seen=new Set([n0]),list=[];[...own,...(b?[b.name,...b.real]:[])].forEach(a=>{const n=norm(a);if(n&&!seen.has(n)){seen.add(n);list.push(a)}});
  const r={key,b,list,set:new Set(list.map(norm))};_AKN.set(t.id,r);return r}
const akaBuilt=t=>t?akaInfo(t).b:null;
const akaNames=t=>t?akaInfo(t).list:[];// every other name, the built-in ones included
const akaHit=(t,name)=>{if(!t||!name)return false;const I=akaInfo(t);return I.set.size>0&&I.set.has(norm(name))};
// lists worked out from names are read again
function akaChanged(){try{IMP_TCACHE=new Map()}catch(e){}try{_SLT.k=''}catch(e){}Store.rev++}

/* ----- The tag: a small (!) beside the team's name, wherever the name is a line of a page (never inside a tooltip, a list
   option or a message). It opens the team's other names. ----- */
const akaTag=t=>{const L=t&&S.teams[t.id]?akaNames(t):[];return L.length?` <button class="aka" data-act="akaOpen" data-id="${t.id}" title="Also known as: ${esc(L.join(', '))}. Click for its other names." aria-label="${esc(t.name)} is also known as ${esc(L.join(', '))}">!</button>`:''};

/* ----- Other names of a team: see them, add one, remove one ----- */
ACT.akaOpen=el=>{const t=S.teams[el.dataset.id];if(!t)return;const own=akaOwn(t),b=akaBuilt(t),built=akaNames(t).filter(n=>!own.some(o=>norm(o)===norm(n)));
  modal(`<div class="mhead"><h2>Other names of ${esc(t.name)}</h2></div>
    <p class="small">A source that calls this club by one of these names is read as <b>${esc(t.name)}</b>: a Live update does not add a second team for it and does not transfer its players. The names stay in your project; nothing of them goes to the game.</p>
    ${own.length||built.length?`<div class="grid" style="gap:6px;margin:8px 0">${own.map((n,i)=>`<div class="row"><span>${esc(n)}</span><span class="spacer"></span><button class="sm ghost" data-act="akaDel" data-id="${t.id}" data-i="${i}" aria-label="Remove the name ${esc(n)}">Remove</button></div>`).join('')}${built.map(n=>`<div class="row"><span>${esc(n)}</span><span class="spacer"></span><span class="small muted">${b&&norm(n)===norm(b.name)?'the name eFootball uses for it':'known name of this club'} · built in</span></div>`).join('')}</div>`:'<p class="small muted">No other names yet.</p>'}
    <label class="f">Add a name<input id="aka-new" type="text" maxlength="60" placeholder="The name a source uses for this club"></label>
    <p class="small muted" style="margin:6px 0 0">If another team of your project has that name, the two are one club: you are asked to merge them into one team.</p>
    <div class="row end" style="margin-top:12px"><button data-act="close">Close</button><button class="primary" data-act="akaAdd" data-id="${t.id}">Add the name</button></div>`)};
ACT.akaAdd=async el=>{const t=S.teams[el.dataset.id],inp=$('#aka-new');if(!t||!inp)return;const name=String(inp.value||'').replace(/\s+/g,' ').trim().slice(0,60),n=norm(name);
  if(!n){toast('Type the other name first','err');return}
  if(n===norm(t.name)||akaHit(t,name)){toast(t.name+' already has that name','');return}
  const twin=teamsArr().find(x=>x.id!==t.id&&!x.sameAs&&isNationalTeam(x)===isNationalTeam(t)&&norm(x.name)===n);
  // the name is another team's: only the user knows whether the two are one club (ARSENAL FC and Argentina's ARSENAL are not)
  if(twin){closeModal();const tc=compName(twin.compId)||'no competition',mc=compName(t.compId)||'no competition';
    if(!await ask('Is it the same club?',`Your project has a team named <b>${esc(twin.name)}</b> (${esc(tc)}${+twin.gameId&&!twin.noCode?', code '+esc(twin.gameId):''}). Is it the same club as <b>${esc(t.name)}</b> (${esc(mc)}${+t.gameId&&!t.noCode?', code '+esc(t.gameId):''})?<br><br>If it is, the two are merged into one team; you see what happens to each before anything changes.`,'Yes, the same club')){
      toast(`"${name}" was not added: it is the name of another team of your project, so a source that says ${name} is read as that team.`,'');return}
    await akaMergeAsk(twin,t);return}
  const other=teamsArr().find(x=>x.id!==t.id&&!x.sameAs&&akaHit(x,name));
  if(other){toast(`"${name}" is already another name of ${other.name}. Remove it there first, or merge the two teams by adding the name "${other.name}" here.`,'err');return}
  histLabel('Other name for '+t.name,'Other names',()=>{t.aka=[...akaOwn(t),name];saveTeam(t)});akaChanged();
  toast(`"${name}" is now another name of ${t.name}`,'ok');rerender();ACT.akaOpen({dataset:{id:t.id}})};
ACT.akaDel=el=>{const t=S.teams[el.dataset.id];if(!t)return;const own=akaOwn(t),n=own[+el.dataset.i];if(n==null)return;
  histLabel('Other name for '+t.name,'Other names',()=>{t.aka=own.filter((x,i)=>i!==+el.dataset.i);saveTeam(t)});akaChanged();
  toast(`"${n}" is no longer another name of ${t.name}`,'ok');rerender();ACT.akaOpen({dataset:{id:t.id}})};

/* ----- Two teams that are one club: merge them -----
   The team that stays is the one the game has: a team the game keeps at its code, else the one whose game ID has a place in
   the game, else the one with its own team file, else the second of the two (the one the transfers go to). Two teams the
   game both keeps can't be merged. The other team is deleted and its name becomes another name of the one that stays.
   A player on both sides stays once: the record with the game ID. The others move over while there is room (40); those
   with no place are named and deleted with their team. Cup places and cup copies go to the team that stays; waiting changes
   for the deleted team are read as the other's; its game ID becomes a free code. */
const akaPid=p=>+(p&&p.ted&&p.ted.pid)||(p&&validGameId(p.gameId)?+p.gameId:0);
function akaSurvivor(a,b){const fa=teamFixed(a),fb=teamFixed(b);if(fa&&fb)return null;
  const sc=t=>(teamFixed(t)?8:0)+(codePlaced('team',t)?4:0)+(S.teds[t.id]?1:0);return sc(a)>sc(b)?[a,b]:[b,a]}
const akaKeepWhy=(keep,lose)=>teamFixed(keep)?'the game always has this team at code '+keep.gameId:codePlaced('team',keep)&&!codePlaced('team',lose)?'it holds game ID '+keep.gameId+', and the other has none':S.teds[keep.id]&&!S.teds[lose.id]?'it has its own team file':'the source lists the club under this one';
function akaMergePlan(keep,lose){const same=[],take=[],over=[],used=new Set();let room=SQUAD_MAX-(keep.players||[]).length;
  (lose.players||[]).forEach(p=>{const q=(keep.players||[]).find(x=>!used.has(x.id)&&(norm(x.name)===norm(p.name)||samePlayer(x.name,p.name)));
    if(q){used.add(q.id);same.push({p,q,swap:!akaPid(q)&&!!akaPid(p)});return}
    if(room>0){room--;take.push(p)}else over.push(p)});return{same,take,over}}
function akaMergeWhy(a,b){if(!a||!b||a.id===b.id)return 'Choose two different teams';if(a.sameAs||b.sameAs)return 'A cup copy is merged with its league club, not on its own';
  if(isNationalTeam(a)!==isNationalTeam(b))return 'A national team and a club are never one team';
  if(!akaSurvivor(a,b))return `${a.name} and ${b.name} are both teams the game keeps at their codes under its own names, so neither can be deleted. They stay two teams.`;return ''}
async function akaMergeAsk(a,b){await fixedReady();const why=akaMergeWhy(a,b);if(why){toast(why,'err');return}
  const [keep,lose]=akaSurvivor(a,b),P=akaMergePlan(keep,lose),nl=typeof teamRuleLock==='function'?teamRuleLock(keep,'tnames'):'',swap=P.same.filter(x=>x.swap).length,code=nlKeepsId(lose);
  const names=L=>L.slice(0,6).map(p=>esc(p.name)).join(', ')+(L.length>6?' and '+(L.length-6)+' more':'');
  modal(`<div class="mhead"><h2>Merge ${esc(lose.name)} into ${esc(keep.name)}</h2></div>
    <p class="small">The two are one club under two names. <b>${esc(keep.name)}</b> stays (${esc(akaKeepWhy(keep,lose))}), in ${esc(compName(keep.compId)||'no competition')}. <b>${esc(lose.name)}</b> is deleted, and the name that is not used becomes another name of the team, shown as <span class="aka" style="cursor:default">!</span> beside it.</p>
    <ul class="small" style="margin:6px 0 6px 18px">
      <li>${P.same.length} of ${esc(lose.name)}'s ${(lose.players||[]).length} players are in both: each stays once${swap?', '+swap+' with the game ID '+(swap===1?'his':'their')+' record at '+esc(lose.name)+' has':''}.</li>
      <li>${P.take.length?P.take.length+' move over: '+names(P.take):'None has to move over'}.</li>
      ${P.over.length?`<li><b>${P.over.length} ${P.over.length===1?'has':'have'} no place</b> (a team has at most ${SQUAD_MAX} players) and ${P.over.length===1?'is':'are'} deleted with ${esc(lose.name)}: ${names(P.over)}.</li>`:''}
      <li>${code?'Game ID '+esc(lose.gameId)+' of '+esc(lose.name)+' becomes a free code (Game codes → Free codes).':esc(lose.name)+' holds no game ID, so no code is freed.'}</li>
      <li>Its cup places go to ${esc(keep.name)}, and changes waiting in Process and Review for it are read as ${esc(keep.name)}'s.</li></ul>
    <p class="small muted">A snapshot is taken first. Undoing the merge in the change history brings both teams, their players, the team file and the game ID back; cup places and dismissed waiting changes come back only with the snapshot.</p>
    <div class="row end" style="margin-top:12px"><button data-act="close">Cancel</button>${nl?'':`<button data-act="akaMergeGo" data-keep="${keep.id}" data-lose="${lose.id}" data-name="lose" title="The team that stays is renamed ${esc(lose.name)}; ${esc(keep.name)} becomes its other name">Merge, named ${esc(lose.name)}</button>`}<button class="primary" data-act="akaMergeGo" data-keep="${keep.id}" data-lose="${lose.id}" data-name="keep">Merge, named ${esc(keep.name)}</button></div>`)}
ACT.akaMergeGo=async el=>{const keep=S.teams[el.dataset.keep],lose=S.teams[el.dataset.lose];closeModal();
  if(!keep||!lose){toast('These two teams are already one','');rerender();return}
  await fixedReady();const why=akaMergeWhy(keep,lose);if(why){toast(why,'err');return}
  const r=await akaMergeRun(keep,lose,el.dataset.name==='lose');
  toast(`${r.lost} is now part of ${keep.name}: ${r.same} player${r.same===1?'':'s'} in both, ${r.take} moved over${r.over?', '+r.over+' with no place deleted':''}${r.code?'; code '+r.code+' is a free code now':''}${r.drop?'; '+r.drop+' waiting change'+(r.drop===1?'':'s')+' dismissed':''}. "${r.aka}" is kept as its other name.`,'ok');rerender()};
async function akaMergeRun(keep,lose,loseName){const lost=lose.name,P=akaMergePlan(keep,lose),code=nlKeepsId(lose)?+lose.gameId:0;
  await takeSnapshot('Before merging '+lose.name+' into '+keep.name,true);let drop=0,aka='';
  await histLabelAsync('Merge '+lose.name+' into '+keep.name,'Other names',async()=>{
    // players: one record for a player on both sides (the one with the game ID), the others move over while there is room
    keep.players=keep.players||[];P.same.forEach(({p,q,swap})=>{if(swap){const i=keep.players.indexOf(q);if(i>=0)keep.players[i]=clone(p)}});P.take.forEach(p=>keep.players.push(clone(p)));
    // names: the one not used, and every other name of both, stay as other names
    const old=keep.name;if(loseName)keep.name=lose.name;aka=loseName?old:lost;
    const seen=new Set([norm(keep.name)]);keep.aka=[aka,...akaOwn(keep),...akaOwn(lose)].filter(n=>{const k=norm(n);if(!k||seen.has(k))return false;seen.add(k);return true});
    ['efId','tmId','wpTitle'].forEach(k=>{if(!keep[k]&&lose[k])keep[k]=lose[k]});
    // links to the deleted team: cup copies, cup lists, the code it frees, look-up answers, the sources' lists, waiting changes
    const cups=compsArr().filter(c=>(c.teams||[]).includes(lose.id)),mine=nlCopies(keep);
    nlCopies(lose).forEach(x=>{if(mine.some(y=>y.compId===x.compId))dropTeam(x);else{x.sameAsId=keep.id;x.sameAs=keep.name;saveTeam(x)}});
    if(code)codeRecord('team',lose,true);
    dropTeam(lose);saveTeam(keep);
    cups.forEach(c=>{if(!(c.teams||[]).includes(keep.id)){c.teams=[...(c.teams||[]),keep.id];saveComp(c)}});
    Object.values(codeBook('team')).forEach(e=>{if(e&&e.fromId===lose.id&&!e.deleted)e.fromId=keep.id});
    try{const st=nlStore();if(st[lose.id]){delete st[lose.id];nlSave()}}catch(e){}
    compsArr().forEach(c=>{const L=c.srcList;if(L&&(L.teams||[]).some(e=>e.id===lose.id)){L.teams.forEach(e=>{if(e.id===lose.id)e.id=keep.id});saveComp(c)}});
    drop=akaRepoint(lose.id,keep)});
  if(S.ui.teamId===lose.id)S.ui.teamId=keep.id;akaChanged();
  return{lost,same:P.same.length,take:P.take.length,over:P.over.length,code,drop,aka}}
// waiting changes of a team that was merged into another: read as the other's; those that no longer mean anything are dismissed
function akaRepoint(from,keep){const to=keep.id;let n=0;Object.values(S.pending).forEach(b=>{let ch=false;const out=[];
    const had=(b.items||[]).some(it=>it.teamId===from||it.fromTeam===from||it.toTeam===from);
    (b.items||[]).forEach(it=>{
    // a batch that had the deleted team in it lists the club after all, under its other name: the ID is not taken off
    if(had&&it.kind==='team'&&it.op==='codeoff'&&it.teamId===to){ch=true;n++;return}
    if(it.teamId!==from&&it.fromTeam!==from&&it.toTeam!==from){out.push(it);return}
    ch=true;
    if(it.kind==='team'){if(it.teamId===from){n++;return}it.toTeam=to;it.toName=keep.name;out.push(it);return}
    if(it.teamId===from)it.teamId=to;if(it.fromTeam===from)it.fromTeam=to;
    if(it.op==='move'&&it.fromTeam===it.teamId){n++;return}
    if(it.op==='add'){if(it.obj&&(keep.players||[]).some(p=>norm(p.name)===norm(it.obj.name)||samePlayer(p.name,it.obj.name))){n++;return}}
    else if(it.playerId&&!findPlayer(it.playerId)){n++;return}
    out.push(it)});
    if(ch){b.items=out;if(out.length)saveBatch(b);else{delete S.pending[b.id];Store.del('pending',b.id)}}});
  if(typeof navBadges==='function')navBadges();return n}

/* ----- Process and Review: a batch that moves most of one squad to one other team is usually a name change -----
   Three shapes, each with one button above the batch's rows:
   1. many players of team A transferred to team B, both in the project: merge the two (akaMergeAsk);
   2. a new team whose players are those of a team of the project: it is that team under another name. The name is stored,
      the new team is not added, and the team's ID is not taken off;
   3. many players of a team leaving for one club the project doesn't have: that club is the team under another name. The
      name is stored and the players stay.
   "Many" is 5 or more and at least half of the squad. Nothing is changed until the button is pressed and answered. */
const akaMany=(n,of)=>n>=5&&n*2>=of;
let _AKP={rev:-1,m:null};
function akaPlayerIdx(){if(_AKP.rev===Store.rev&&_AKP.T===S.teams)return _AKP.m;const m=new Map();
  Object.values(S.teams).forEach(t=>{if(t.sameAs||isNationalTeam(t))return;(t.players||[]).forEach(p=>{const n=norm(p.name);m.set(n,m.has(n)?null:t)})});_AKP={rev:Store.rev,T:S.teams,m};return m}
function akaRevFinds(b){const out=[],I=b.items||[];
  const G=new Map();I.forEach(i=>{if(i.kind==='player'&&i.op==='move'&&i.fromTeam&&i.teamId&&i.fromTeam!==i.teamId){const k=i.fromTeam+'|'+i.teamId;G.set(k,(G.get(k)||0)+1)}});
  G.forEach((n,k)=>{const [f,t]=k.split('|'),A=S.teams[f],B=S.teams[t];if(!A||!B||A.sameAs||B.sameAs||isNationalTeam(A)||isNationalTeam(B))return;
    if(akaMany(n,(A.players||[]).length))out.push({k:'merge',a:A,b:B,n})});
  I.forEach(i=>{if(i.kind!=='team'||i.op!=='add'||!i.obj)return;const P=i.obj.players||[];if(P.length<5||isNationalTeam(i.obj))return;
    const idx=akaPlayerIdx(),cnt=new Map();P.forEach(p=>{const h=idx.get(norm(p.name));if(h)cnt.set(h,(cnt.get(h)||0)+1)});
    let best=null,bn=0;cnt.forEach((n,t)=>{if(n>bn){bn=n;best=t}});
    if(best&&S.teams[best.id]&&akaMany(bn,Math.min(P.length,(best.players||[]).length)))out.push({k:'new',item:i,b:best,n:bn})});
  const L=new Map();I.forEach(i=>{if(i.kind==='player'&&i.op==='remove'&&i.to&&i.to.club&&!i.to.teamId){const k=i.teamId+'|'+norm(i.to.club),g=L.get(k)||{n:0,club:i.to.club,t:S.teams[i.teamId]};g.n++;L.set(k,g)}});
  L.forEach(g=>{if(g.t&&!isNationalTeam(g.t)&&!akaHit(g.t,g.club)&&akaMany(g.n,(g.t.players||[]).length))out.push({k:'left',a:g.t,club:g.club,n:g.n})});
  return out}
function akaRevHTML(b){let F=[];try{F=akaRevFinds(b)}catch(e){F=[]}
  const box=(msg,btn)=>`<div class="warnbox small" style="margin-top:10px"><div class="row"><div>${msg} When most of a squad goes to one team, it is usually one club under two names, not transfers.</div><span class="spacer"></span>${btn}</div></div>`;
  return F.map(f=>f.k==='merge'?box(`<b>${f.n} of ${esc(f.a.name)}'s ${(f.a.players||[]).length} players are transferred to ${esc(f.b.name)}.</b>`,`<button class="sm primary" data-act="akaRevSame" data-b="${b.id}" data-a="${f.a.id}" data-t="${f.b.id}" title="Merges the two teams into one, keeps the other name as its other name and dismisses these transfers. Asks first.">Same club: merge them…</button>`)
    :f.k==='new'?box(`<b>The new team ${esc(f.item.name)} has ${f.n} of ${esc(f.b.name)}'s players.</b>`,`<button class="sm primary" data-act="akaRevNew" data-b="${b.id}" data-i="${f.item.id}" data-t="${f.b.id}" title="Stores ${esc(f.item.name)} as another name of ${esc(f.b.name)} and does not add the new team. Asks first.">Same club: don't add it…</button>`)
    :box(`<b>${f.n} of ${esc(f.a.name)}'s ${(f.a.players||[]).length} players left for ${esc(f.club)}, a club your project doesn't have.</b>`,`<button class="sm primary" data-act="akaRevLeft" data-b="${b.id}" data-a="${f.a.id}" data-club="${esc(f.club)}" title="Stores ${esc(f.club)} as another name of ${esc(f.a.name)} and keeps these players. Asks first.">Same club: keep them…</button>`)).join('')}
ACT.akaRevSame=async el=>{const a=S.teams[el.dataset.a],t=S.teams[el.dataset.t];if(!a||!t){toast('These two teams are already one','');rerender();return}await akaMergeAsk(a,t)};
ACT.akaRevNew=async el=>{const b=S.pending[el.dataset.b],t=S.teams[el.dataset.t],it=b&&b.items.find(i=>i.id===el.dataset.i);if(!b||!t||!it){toast('That change is no longer waiting','');rerender();return}
  const name=it.name,off=b.items.filter(i=>i.kind==='team'&&i.op==='codeoff'&&i.teamId===t.id).length;
  if(!await ask('Same club under another name',`<b>${esc(name)}</b> is stored as another name of <b>${esc(t.name)}</b>, and the new team is not added${off?'. The change that takes '+esc(t.name)+"'s game ID off is dismissed too":''}. Nothing else of the batch changes.<br><br>From now on a source that lists ${esc(name)} is read as ${esc(t.name)}: run the Live update again to get its squad under the right team.`,'Store the name'))return;
  histLabel('Other name for '+t.name,'Process and Review',()=>{if(norm(name)!==norm(t.name)&&!akaHit(t,name)){t.aka=[...akaOwn(t),name];saveTeam(t)}});akaChanged();
  const nid=it.obj&&it.obj.id;b.items=b.items.filter(i=>i!==it&&!(i.kind==='team'&&i.op==='codeoff'&&i.teamId===t.id)&&!(nid&&(i.teamId===nid||i.fromTeam===nid)));
  b.items.forEach(i=>{if(nid&&i.toTeam===nid){delete i.toTeam;delete i.toName}});
  if(b.items.length)saveBatch(b);else{delete S.pending[b.id];Store.del('pending',b.id)}
  toast(`"${name}" is now another name of ${t.name}. The new team is not added.`,'ok');rerender()};
ACT.akaRevLeft=async el=>{const b=S.pending[el.dataset.b],t=S.teams[el.dataset.a],club=el.dataset.club;if(!b||!t||!club){toast('That change is no longer waiting','');rerender();return}
  const mine=i=>i.kind==='player'&&i.op==='remove'&&i.teamId===t.id&&i.to&&!i.to.teamId&&norm(i.to.club)===norm(club),n=b.items.filter(mine).length;
  if(!n){toast('Those players are no longer waiting to leave','');rerender();return}
  if(!await ask('Same club under another name',`<b>${esc(club)}</b> is stored as another name of <b>${esc(t.name)}</b>, and the ${n} player${n===1?'':'s'} listed as leaving for it stay${n===1?'s':''} at ${esc(t.name)}. Nothing else of the batch changes.`,'Store the name'))return;
  histLabel('Other name for '+t.name,'Process and Review',()=>{if(norm(club)!==norm(t.name)&&!akaHit(t,club)){t.aka=[...akaOwn(t),club];saveTeam(t)}});akaChanged();
  b.items=b.items.filter(i=>!mine(i));if(b.items.length)saveBatch(b);else{delete S.pending[b.id];Store.del('pending',b.id)}
  toast(`"${club}" is now another name of ${t.name}. ${n} player${n===1?' stays':'s stay'}.`,'ok');rerender()};
