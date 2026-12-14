// PES 2021 Option Studio, part 13 of 14: EA SPORTS FC and FIFA, shared look-up helpers, the fixes the health check queues.
// The parts are one program in one global scope, loaded in order by index.html; a later part may wrap what an earlier one defined.
"use strict";
/* ================= Sources: EA SPORTS FC ratings and FIFA ================= */
// EA SPORTS FC (the game once called FIFA): about 16,000 current players from EA's public ratings, read by the server
// (fcratings.py). A player is matched by name, then age, nationality and club. It fills missing height, weight, age, nationality
// and foot, and rates unrated players: EA's stats converted to the PES 2021 scale (40-99) ability by ability.
// FIFA: the newest World Cup's official squads (fifa.py). A national team in that World Cup can take its squad from FIFA:
// names, shirt numbers, lines, height, weight and age; a player already in a club brings his club record, a new one is rated
// from EA SPORTS FC. Like every look-up, both send their results to Process and Review.
const fcAvailable=()=>efAvailable();
const fcApi=(p,s)=>srcApi('fc/'+p,s,'EA SPORTS FC');const fifaApi=(p,s)=>srcApi('fifa/'+p,s,'FIFA');
const FC_POS={GK:'GK',CB:'CB',LB:'LB',LWB:'LB',RB:'RB',RWB:'RB',CDM:'DMF',CM:'CMF',LM:'LMF',RM:'RMF',CAM:'AMF',LW:'LWF',RW:'RWF',CF:'SS',ST:'CF'};
// EA's 1-99 stats on the PES 2021 scale: one for one, with PES's floor of 40 (tested on 50 players: the PES overall lands within
// a point of EA's, on average 0.2 below)
const fcScale=v=>v==null||isNaN(+v)?null:Math.max(40,Math.min(99,Math.round(+v)));
function fcAttrs(st){const g=k=>st[k],avg=(...k)=>{const v=k.map(g).filter(x=>x!=null);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
  const m={offAw:g('positioning'),ballCtl:g('ballControl'),drib:g('dribbling'),tight:avg('agility','ballControl'),lowPass:g('shortPassing'),loftPass:g('longPassing'),
    finish:g('finishing'),heading:g('headingAccuracy'),placeKick:g('freeKickAccuracy'),curl:g('curve'),speed:g('sprintSpeed'),accel:g('acceleration'),kickPow:g('shotPower'),
    jump:g('jumping'),contact:g('strength'),balance:g('balance'),stamina:g('stamina'),defAw:g('defensiveAwareness'),ballWin:avg('standingTackle','slidingTackle','interceptions'),
    aggr:g('aggression'),gkAw:g('gkPositioning'),gkCatch:g('gkHandling'),gkClear:avg('gkDiving','gkKicking'),gkReflex:g('gkReflexes'),gkReach:g('gkDiving')};
  const out={};Object.entries(m).forEach(([k,v])=>{const x=fcScale(v);if(x!=null)out[k]=x});return out}
// the EA player this studio player is: same age (a year either way), then the same nationality, then the same club
function fcPick(p,team,cands){let c=(cands||[]).slice();const age=+p.age;
  if(age)c=c.filter(x=>{const a=tmAge(x.born);return !a||Math.abs(a-age)<=1});
  if(c.length>1&&p.nat){const n=c.filter(x=>norm(x.nat)===norm(p.nat));if(n.length)c=n}
  if(c.length>1&&team){const n=c.filter(x=>x.team&&(strictName(x.team,team.name)>=0.85||nameScore(x.team,team.name)>=0.9));if(n.length)c=n}
  if(c.length>1&&p.pos){const n=c.filter(x=>FC_POS[x.pos]===p.pos);if(n.length===1)c=n}
  return c.length===1?c[0]:null}
// what an EA record gives a player: details he lacks, and ratings when he is unrated (or always, with rate)
function fcApply(p,r,{rate=false}={}){const q=clone(p);
  if(!q.height&&r.height)q.height=+r.height;if(!q.weight&&r.weight)q.weight=+r.weight;if(!q.age&&r.born)q.age=tmAge(r.born)||q.age;
  if(!q.nat&&!+q.countryId&&!(q.ted&&+q.ted.pid)&&r.nat)q.nat=r.nat;
  if(rate||unrated(q)){Object.assign(q.attrs,fcAttrs(r.stats||{}));q.foot=r.foot||q.foot;
    if(r.weakFoot){const w=Math.max(1,Math.min(4,+r.weakFoot-1));q.wfAcc=w;q.wfUsage=w}
    const pl=Object.assign({},q.playables||{});(r.alt||[]).forEach(a=>{const P=FC_POS[a];if(P&&P!==q.pos)pl[P]='A'});q.playables=pl;q.src=q.src||'easfc'}
  return normPlayer(q)}
// look players up by name, 60 a request; returns the EA record of each player matched
async function fcLookup(list,signal){const out=new Map();const names=[...new Set(list.map(x=>x.p.name))];
  for(let i=0;i<names.length;i+=60){if(signal&&signal.aborted)break;aiLog('EA SPORTS FC: players '+(i+1)+'–'+Math.min(names.length,i+60)+' of '+names.length+'…');
    const r=(await fcApi('players?names='+encodeURIComponent(names.slice(i,i+60).join('|')),signal)).players||{};
    list.forEach(x=>{if(!out.has(x.p.id)&&r[x.p.name]){const m=fcPick(x.p,x.t,r[x.p.name]);if(m)out.set(x.p.id,m)}});progStep()}
  return out}
// fill and rate players from EA SPORTS FC; the changes go to Process and Review. Returns the EA record of each player it found (by player id).
async function runFcPlayers(ids,signal,{rate=false}={}){const found=ids.map(findPlayer).filter(Boolean);if(!found.length)return new Set();
  progSetTotal(Math.ceil(new Set(found.map(x=>x.p.name)).size/60)||1);const hit=await fcLookup(found,signal);const inc={};let n=0;
  found.forEach(({p,t})=>{const r=hit.get(p.id);if(!r)return;const T=inc[t.id]||(inc[t.id]=clone(t));const k=T.players.findIndex(x=>x.id===p.id);if(k>=0){T.players[k]=fcApply(T.players[k],r,{rate});n++}});
  aiLog('  EA SPORTS FC: '+n+' of '+found.length+' players found');
  if(n)finishBatch(batchFromData({teams:inc,comps:{}},{title:'EA SPORTS FC: '+n+' player'+(n===1?'':'s'),source:'EA SPORTS FC',removeMissing:false,teamScope:Object.keys(inc)}));
  return hit}
// FIFA: the studio's national team in the newest World Cup
const FIFA_ALIAS={'south korea':'korea republic','korea':'korea republic','north korea':'korea dpr','iran':'ir iran','ivory coast':'cote d ivoire','united states':'usa','united states of america':'usa',
  'turkey':'turkiye','czech republic':'czechia','cape verde':'cabo verde','dr congo':'congo dr','democratic republic of the congo':'congo dr','china':'china pr','curacao':'curacao'};
let FIFA_WC=null;async function fifaWorldCup(signal){if(!FIFA_WC)FIFA_WC=await fifaApi('worldcup',signal);return FIFA_WC}
async function fifaTeamFor(t,signal){const wc=await fifaWorldCup(signal);const n=norm(String(t.name).replace(/\s+(national (football )?team|nt)$/i,''));const want=FIFA_ALIAS[n]||n;
  return (wc.teams||[]).find(x=>norm(x.name)===want||norm(x.name)===n)||(wc.teams||[]).find(x=>strictName(x.name,t.name)>=0.85)||null}
const fifaName=s=>String(s||'').split(' ').map(w=>w===w.toUpperCase()&&w.length>1?w.charAt(0)+w.slice(1).toLowerCase():w).join(' ').replace(/(^|[\s-])([a-zà-ÿ])/g,(m,a,b)=>a+b.toUpperCase());
const FIFA_LINE={GK:'GK',DF:'CB',MF:'CMF',FW:'CF'};
async function fifaDraftTeam(t,signal){const ft=await fifaTeamFor(t,signal);if(!ft)throw new Error(t.name+' is not in '+((FIFA_WC&&FIFA_WC.name)||'the World Cup')+' on FIFA');
  aiLog('FIFA: '+ft.name+' team…');const sq=await fifaApi('squad?team='+ft.id,signal);progStep();
  const inc=clone(t);const old=(inc.players||[]).slice();const used=new Set();const clubs=teamsArr().filter(x=>!isNationalTeam(x)&&x.id!==t.id);const fresh=[];
  const same=(a,b)=>samePlayer(a,b)||norm(a)===norm(b);
  inc.players=(sq.players||[]).map(r=>{const name=fifaName(r.name),age=r.born?tmAge(r.born):'';
    // the same player under another name ("Nico González" for Nicolás, "José Manuel López" for Flaco): one last name, one age
    const lastW=s=>norm(s).split(' ').pop();let p=old.find(x=>!used.has(x.id)&&same(x.name,name));const isNew=!p;
    if(!p){const c=old.filter(x=>!used.has(x.id)&&lastW(x.name)===lastW(name)&&(!age||!x.age||Math.abs(+x.age-age)<=1));if(c.length===1)p=c[0]}
    if(!p){let club=null;for(const c of clubs){club=(c.players||[]).find(x=>same(x.name,name)&&(!age||!x.age||Math.abs(+x.age-age)<=1));if(club)break}
      p=club?Object.assign(clone(club),{id:uid()}):newPlayer({name,pos:FIFA_LINE[r.line]||'CMF'});if(!club)fresh.push(p)}
    else p=clone(p);used.add(p.id);
    Object.assign(p,{name:isNew&&!old.includes(p)?name:p.name,shirtName:p.shirtName||fifaName(r.short||'').toUpperCase(),number:r.number||p.number,nat:p.nat||sq.name||t.name,height:+r.height||p.height,weight:+r.weight||p.weight,age:age||p.age});
    if(!p.pos||(FIFA_LINE[r.line]&&POS_GROUP(p.pos)!==POS_GROUP(FIFA_LINE[r.line])))p.pos=FIFA_LINE[r.line]||p.pos;return normPlayer(p)});
  // players new to the studio: rated from EA SPORTS FC, which also gives their exact position
  if(fresh.length){try{const hit=await fcLookup(fresh.map(p=>({p,t:inc})),signal);inc.players=inc.players.map(p=>{const r=hit.get(p.id);if(!r)return p;const q=fcApply(p,r,{rate:true});if(FC_POS[r.pos])q.pos=FC_POS[r.pos];return q});
    aiLog('  '+hit.size+' of '+fresh.length+' new players rated from EA SPORTS FC'+(fresh.length>hit.size?'; the others stay unrated (Health check rates them)':''))}catch(e){if(e.name==='AbortError')throw e;aiLog('  EA SPORTS FC: '+e.message)}}
  inc._src='FIFA';inc._what=(sq.competition||'World Cup')+' team';return inc}
JOB_KIND.fcPlayers='Free sources';JOB_KIND.fifaTeam='Free sources';
ACT.fifaAll=async()=>{if(!fcAvailable()){toast('The free sources are reached through the site\'s server: open the studio from start.bat or the website.','err');return}
  let wc;try{wc=await miniBusy('Reading the World Cup teams from FIFA…',()=>fifaWorldCup())}catch(e){toast(e.message,'err');return}
  const ts=[];for(const t of nationalTeams()){if(await fifaTeamFor(t))ts.push(t)}
  if(!ts.length){toast('None of your national teams is in '+wc.name,'');return}
  queueAdd(ts.map(t=>({type:'live',teamId:t.id,needs:LIVE_TEAM.slice(),label:'Live update: '+t.name})));toast('Live update queued for '+ts.length+' of '+wc.teams.length+' '+wc.name+' teams. Results go to Process and Review.','ok')};
// the health check offers the one free-source pull for ratings too (eFootball, then EA SPORTS FC); FIFA is part of the squad pull
{const _hi=healthIssues;healthIssues=()=>{const iss=_hi();if(!fcAvailable())return iss;
  iss.forEach(i=>{const acts=i.acts||(i.act?[i.act]:[]);const a0=acts[0];if(!a0)return;const t=S.teams[String(a0.id||'').split('|')[0]];if(!t)return;
    if(i.cat==='Ratings'&&!acts.some(a=>a.a==='efFill')){i.acts=[{a:'efFill',id:t.id,label:'Live update'},...acts]}});return iss}}
/* ================= Health check: fixes it queues ================= */
// Rule: a fix that is a queued look-up or Claude update (eFootball, Transfermarkt, Claude, flags, crests) only suggests: its
// results wait in Process and Review like any other, to be checked and applied there. Only coded fixes the studio works out itself
// (shirt numbers, duplicates, game IDs) are applied on the spot. These jobs are marked autoApply so the health check can follow
// them and list what the free sources didn't have on Process and Review (Claude only when asked there); the name is kept so jobs saved earlier still run.
let HC_AUTO=false,CUR_JOB=null;
{const _q=queueAdd;queueAdd=(list,o)=>_q(HC_AUTO?list.map(j=>Object.assign({autoApply:true},j)):list,o)}
// While fixes run, the health check is redrawn at most every few seconds (longer on big projects: never more than a tenth of
// the time), not after every job: one redraw of a 600-team project takes over half a second, and with a fix finishing every
// second the page would never answer. It is redrawn at once when the queue stops.
let HC_RR_T=0,HC_RR_AT=0,HC_RR_MS=0;
function hcLive(){if(S.ui.view!=='health'||HC_RR_T)return;const wait=Math.max(0,HC_RR_AT+Math.max(3000,HC_RR_MS*10)-Date.now());
  HC_RR_T=setTimeout(()=>{HC_RR_T=0;if(S.ui.view!=='health')return;const f=document.activeElement;
    if(f&&f.closest&&f.closest('#main')&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)&&f.type!=='checkbox'){f.addEventListener('blur',hcLive,{once:true});return}
    const t0=performance.now();rerender();HC_RR_MS=performance.now()-t0;HC_RR_AT=Date.now()},wait)}
{const _e=endAI;endAI=function(...x){const r=_e(...x);if(S.ui.view==='health'){clearTimeout(HC_RR_T);HC_RR_T=0;rerender()}return r}}
const HC_LAST=(()=>{try{return JSON.parse(localStorage.getItem('pes21.hcLast')||'{}')}catch(e){return{}}})();
const hcLastSave=()=>{try{localStorage.setItem('pes21.hcLast',JSON.stringify(HC_LAST))}catch(e){}};
const hcJobTeams=j=>[...new Set([j.teamId,...(j.teamIds||[]),...(j.ids||[]).map(id=>{const f=findPlayer(id);return f&&f.t.id})].filter(Boolean))];
{const _l=aiLog;aiLog=msg=>{const j=CUR_JOB;if(j&&j.autoApply&&/not in|Failed|Claude|refreshed|applied|Review|limit|error|could not/i.test(msg))(j._notes=j._notes||[]).push(String(msg).trim());return _l(msg)}}
// CUR_JOB is "the job running now" only while exactly one job runs; with one in each lane it is null (app-jobs.js, two lanes)
{const _r=runJob;runJob=async(j,signal)=>{RUN_JOBS.add(j);CUR_JOB=RUN_JOBS.size===1?j:null;if(j.autoApply)j._notes=[];
  const record=err=>{if(!j.autoApply)return;const notes=(j._notes||[]).filter(n=>!/^eFootball: players|asking Claude|^Asking Claude|players refreshed$/i.test(n)).map(n=>n.replace(/^→\s*/,''));const miss=notes.filter(n=>/: not in .*eFootball (?:squad|team)$/.test(n)).length;
    const keep=notes.filter(n=>!/: not in .*eFootball (?:squad|team)$/.test(n));if(miss)keep.unshift(miss+' player'+(miss===1?' is':'s are')+' not in eFootball');if(err)keep.push('Failed: '+err);
    hcJobTeams(j).forEach(id=>{HC_LAST[id]={at:Date.now(),text:keep.slice(-4).join(' · ')}});hcLastSave()};
  try{
    return await _r(j,signal)}
  catch(e){if(e.name!=='AbortError'&&!signal.aborted){record(e.message);j._rec=true}throw e}
  finally{if(j.autoApply&&!signal.aborted&&!(j._rec))record('');RUN_JOBS.delete(j);CUR_JOB=RUN_JOBS.size===1?[...RUN_JOBS][0]:null;hcLive()}}}
{const _f=finishBatch;finishBatch=b=>{const j=CUR_JOB;if(!j||!j.autoApply||!b||!b.items||!b.items.length)return _f(b);
  b.title='Health check: '+b.title;const r=_f(b);const n=b.items.length;
  aiLog('  → '+n+' change'+(n===1?'':'s')+' waiting in Process and Review');hcLive();return r}}
{const _b=extBoot;extBoot=async()=>{await _b();const n=jobsArr().filter(j=>j.autoApply&&j.status==='queued').length;
  if(n&&!S._loadFailed)setTimeout(()=>{if(!S.ui.ai.running){toast('Continuing '+hcPl(n,'health check fix','health check fixes'),'ok');queueRun()}},2500)}}
['efTeam','claudeTeam','efFill','claudeFill','efIds','efImg','flagOne','rateTeam','efHealthFill','hcBulk'].forEach(n=>{const o=ACT[n];if(!o)return;
  ACT[n]=async el=>{const hc=S.ui.view==='health',prev=HC_AUTO;if(hc)HC_AUTO=true;try{return await o(el)}finally{HC_AUTO=prev}}});// back to what it was: Apply all runs these inside its own loop
/* ================= One-time repair: game IDs the health check wrongly cleared ================= */
// Until 17 Nov 2026 the health check took IDs above 2,147,483,647 for special eFootball cards and cleared them ("Fix game IDs",
// "Remove duplicates", health check bulk fixes). They are real 4-byte IDs from the option file. Put back every one the change
// history shows was cleared, where the player now has no ID or an ID the studio handed out since. Runs once per project.
{const _b=extBoot;extBoot=async()=>{await _b();if(S._loadFailed||S.settings.idRepair1)return;let n=0;const touched=new Set();
  const ents=Object.values(S.history||{}).sort((a,b)=>a.at-b.at).flatMap(h=>/Fix game IDs|Remove duplicates|Health check/.test(h.label||'')?(h.entries||[]):[]);
  histLabel('Restore game IDs the health check cleared','Health',()=>{ents.forEach(e=>{if(e.k!=='pf'||e.f!=='gameId'||e.to!==''||!(+e.from>2**31-1&&+e.from<=0xFFFFFFFF))return;
    const t=S.teams[e.tid];const p=t&&(t.players||[]).find(x=>x.id===e.pid);if(!p||+p.gameId===+e.from)return;
    if(+p.gameId&&!(+p.gameId>=EDIT_LO&&+p.gameId<=EDIT_HI))return;if((t.players||[]).some(x=>x!==p&&+x.gameId===+e.from))return;
    p.gameId=+e.from;touched.add(t);n++});touched.forEach(t=>saveTeam(t))});
  S.settings.idRepair1=true;saveSettings();if(n)toast(n+' game ID'+(n===1?'':'s')+' the health check had cleared by mistake '+(n===1?'is':'are')+' back','ok')}}
/* ================= Health check: two players with the same name ================= */
// Two entries with one name and different game IDs are usually two people (Lautaro and Lisandro Martínez); sometimes one person
// twice (a studio-made copy beside his Konami record). Each pair gets one suggestion: the same position and ages a year apart or
// less mean the same player (keep his most complete entry, Konami's ID first), anything else means two players (mark them as
// checked, kept on the team as namesOk). Both buttons are always there.
function dupSamePerson(ps){const pos=new Set(ps.map(p=>p.pos));const ages=ps.map(p=>+p.age).filter(Boolean);return pos.size===1&&(!ages.length||Math.max(...ages)-Math.min(...ages)<=1)}
{const _hi=healthIssues;healthIssues=()=>{const iss=_hi().filter(i=>!(i.cat==='Duplicate players'&&/two players named/.test(i.msg)));
  teamsArr().forEach(t=>{if(t.sameAs)return;const ok=new Set(t.namesOk||[]);
    squadDuplicates(t.players||[]).sameName.forEach(n=>{const k=norm(n);if(ok.has(k))return;const ps=(t.players||[]).filter(p=>norm(p.name)===k);const same=dupSamePerson(ps);
      const keep={a:'dupKeepOne',id:t.id+'|'+k,label:'Same player: keep one'},diff={a:'dupDiff',id:t.id+'|'+k,label:'Different players'};
      iss.push({sev:'warn',cat:'Duplicate players',msg:`${t.name}: ${ps.length} players named ${n} with different game IDs (${ps.map(p=>p.pos+(p.age?' '+p.age:'')).join(', ')}); ${same?'looks like one player twice':'look like different players'}`,acts:same?[keep,diff,{a:'openTeam',id:t.id,label:'Open'}]:[diff,keep,{a:'openTeam',id:t.id,label:'Open'}]})})});
  const rank={err:0,warn:1,info:2};return iss.map((x,i)=>[x,i]).sort((a,b)=>rank[a[0].sev]-rank[b[0].sev]||a[1]-b[1]).map(x=>x[0])}}
const dupArg=el=>{const [tid,k]=String(el.dataset.id||'').split('|');return{t:S.teams[tid],k}};
ACT.dupDiff=el=>{const {t,k}=dupArg(el);if(!t)return;t.namesOk=[...new Set([...(t.namesOk||[]),k])];saveTeam(t);toast(t.name+': marked as different players','ok');rerender()};
ACT.dupKeepOne=el=>{const {t,k}=dupArg(el);if(!t)return;const ps=(t.players||[]).filter(p=>norm(p.name)===k);if(ps.length<2)return;
  const best=ps.slice().sort((a,b)=>(isEditId(a.gameId)?1:0)-(isEditId(b.gameId)?1:0)||playerScore(b)-playerScore(a)||ovr(b)-ovr(a))[0];
  histLabel('Keep one '+best.name+' in '+t.name,'Health',()=>{t.players=t.players.filter(p=>p===best||norm(p.name)!==k);saveTeam(t)});toast(t.name+': kept one '+best.name,'ok');rerender()};
HC_BULK.add('dupDiff');HC_BULK.add('dupKeepOne');
/* ================= Health check: leagues with no teams ================= */
// A league no team belongs to exports an empty competition. Cups are left out: they are filled from other leagues' clubs. Each one is suggested a
// club check (Claude lists its clubs for the season; the result waits in Process and Review); it can also be edited or deleted.
// The World Cup is never offered for deletion: it is always kept.
function emptyComps(){const used=new Set(teamsArr().map(t=>t.compId));
  return compsArr().filter(c=>!isCupComp(c)&&!c.noCode&&!used.has(c.id)&&!(c.teams||[]).some(id=>S.teams[id])).sort((a,b)=>String(a.name).localeCompare(String(b.name)))}
function emptyCompsHTML(){const L=emptyComps();if(!L.length)return '<p class="why">Every league has teams.</p>';
  return `<p class="why">These leagues have no teams, so they would be empty in the game. <b>Find its teams</b> ${efAvailable()?'looks the league\'s teams up in the free sources (eFootball, then Transfermarkt); a league they don\'t have is listed under "Not found in the free sources" in Process and Review, where you can ask Claude':'asks Claude for the teams of the season ('+esc(S.settings.season)+')'}. The result waits in Process and Review. A league you no longer want can be deleted; no team is touched.</p>
   <div class="hc-rows">${L.map(c=>hcRow('warn',esc(c.name),esc([c.type||'League',c.country].filter(Boolean).join(' · '))+(c.worldCup?' · Always kept':+c.gameId?' · In-game ID '+esc(c.gameId):''),
     `<button class="sm primary" data-act="ecFind" data-id="${c.id}">Find its teams</button>${compEditLocked(c)?'':`<button class="sm" data-act="editComp" data-id="${c.id}">Edit</button>`}${compDelBtn(c,'delComp','sm')}`,{tip:c.name})).join('')}</div>`}
const ecJob=c=>efAvailable()?{type:'compFree',compId:c.id,season:S.settings.season,label:'Teams: '+c.name}:{type:'compCheck',compId:c.id,season:S.settings.season,label:'Teams: '+c.name};
ACT.ecFind=el=>{const c=S.comps[el.dataset.id];if(!c)return;queueAdd([ecJob(c)]);toast('Queued a team check for '+c.name+'. Results go to Process and Review.','ok')};
ACT.ecFindAll=async()=>{const L=emptyComps();if(!L.length)return;
  if(!await ask('Find the teams?',efAvailable()?`The free sources (eFootball, then Transfermarkt) are asked for the teams of <b>${L.length}</b> league${L.length===1?'':'s'} with no teams. Claude is not asked: what they don't have is listed in Process and Review, where you can ask Claude. The results wait in Process and Review.`:`Claude is asked for the teams of <b>${L.length}</b> league${L.length===1?'':'s'} with no teams, one request each, for season <b>${esc(S.settings.season)}</b>. The results wait in Process and Review.`,'Find teams'))return;
  queueAdd(L.map(ecJob));toast('Queued '+L.length+' team check'+(L.length===1?'':'s')+'. Results go to Process and Review.','ok')};
/* ================= Health check: teams without a league ================= */
// A club whose competition is missing, or is only a cup, plays in no league. National teams play in no league and cup copies use
// their league club, so neither is listed; parked teams are set aside. "Put in league…" moves the club into the league chosen; a cup
// it was in keeps it as a participant (cups never change a club's league). Nothing is deleted on its own: a club is kept even when no league
// has it. Delete is offered (the user, 2026-11-28), per team and for the group: a game ID the team holds is kept as a free code (nlDrop).
const isLeagueComp=c=>!!c&&!isCupComp(c)&&!isNationalComp(c);
function clubNoLeague(t){return !!t&&!t.sameAs&&!t.parked&&!isLeagueComp(S.comps[t.compId])&&!isOtherPool(S.comps[t.compId])&&!isNationalTeam(t)&&!gameNoLeague(t)}
const noLeagueTeams=()=>teamsArr().filter(clubNoLeague).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
function noLeagueHTML(L){if(!L.length)return '<p class="why">Every team is in a league.</p>';
  const lg=compsArr().filter(isLeagueComp).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  const cups=t=>compsArr().filter(c=>isCupComp(c)&&(c.id===t.compId||(c.teams||[]).includes(t.id))).map(c=>c.name);
  const st=nlStore();
  return `<p class="why">These teams are in no league, so no league lists them in the game. <b>Find its league</b> looks the team up, in the free sources first and then with Claude, and suggests the league of the project it plays in; nothing changes until you press <b>Put in …</b>. Or pick the league yourself, or open the team. A team you don't want can be deleted: a game ID it holds is kept as a free code, for another team to take.</p>
   <div class="hc-rows">${L.map(t=>{const cs=cups(t),r=st[t.id],c=nlSug(t);return hcRow('warn',esc(t.name),esc(cs.length?'Only in '+cs.join(', '):S.comps[t.compId]?'Only in '+S.comps[t.compId].name:'No competition')+(r&&r.note?`<br>${esc(r.note)}${r.league&&!c?' (not a league of this project)':''}`:''),
     `<select data-ch="nlMove" data-id="${t.id}" aria-label="Put ${esc(t.name)} in a league"${lg.length?'':' disabled'}>${opts([['',lg.length?'Put in league…':'No leagues yet'],...lg.map(c=>[c.id,compOptLabel(c)])],'')}</select>${c?`<button class="sm primary" data-act="nlPut" data-id="${t.id}">Put in ${esc(c.name)}</button>`:''}<button class="sm${c||r?'':' primary'}" data-act="nlFind" data-id="${t.id}">${r?'Look up again':'Find its league'}</button><button class="sm" data-act="openTeamInfo" data-id="${t.id}">Open</button>${teamDelBtn(t,'nlDel','sm danger','Delete')}`,{tip:t.name})}).join('')}</div>`}
// filing a team under a league does not move it in the game: its code decides. Say so when the code is another league's.
const nlCodeHint=t=>+t.gameId&&!t.noCode&&!codeLeagueOk(t,t.gameId)?'. In the game it is still in '+csLeagueName(slotLeagueOf(t.gameId))+': its code, '+t.gameId+', belongs there. Give it a code of its new league on Game codes':'';
function nlPutIn(t,c){const was=S.comps[t.compId];if(isCupComp(was)&&!(was.teams||[]).includes(t.id)){was.teams=[...(was.teams||[]),t.id];saveComp(was)}t.compId=c.id;saveTeam(t)}
// Putting a team in a league is accepted only where the game has it: the league of its code (just filed), else a move to a free
// code of that league (teamFileUnder, asked first). A league with no free code, or a team that can't move, is refused with why.
const nlCanFile=(t,c)=>!!(t&&c&&c.gameLeague&&teamGameLeague(t)===c.gameLeague);
async function nlPlace(t,c){if(nlCanFile(t,c)){histLabel('Put '+t.name+' in '+c.name,'Health',()=>nlPutIn(t,c));toast(t.name+' is now in '+c.name,'ok');return true}
  const was=S.comps[t.compId];await fixedReady();if(!await teamFileUnder(t,c))return false;
  if(isCupComp(was)&&!(was.teams||[]).includes(t.id)){was.teams=[...(was.teams||[]),t.id];saveComp(was)}return true}
CH.nlMove=async el=>{const t=S.teams[el.dataset.id],c=S.comps[el.value];if(!t||!isLeagueComp(c))return;await nlPlace(t,c);rerender()};
/* ================= The sources' team list of a league (the user, 2026-12-08) =================
   "when updating a competition, the competition card must keep and show a reference for the teams that are allocated for that
   competition as per the sources. this reference should then be used in health check to show teams that do not belong to the
   league as per the update to keep or move to its league (if known) or delete. we must be able to control what goes into the
   pools for teams that has no leagues to go to."
   comp.srcList = {src, season, at, teams:[{name, efId, id}]}: what the source listed, by name (with the source's own ID and the
   project's team when one was matched), written when the update gets the list, whatever is then applied or discarded: it is
   what the source says, not a change to the project. It is not a field of the competition's data (not in COMP_PATHS): it counts
   as no change since the baseline and goes into no export. Each entry is matched to a team of the project when it is read
   (the team it named, then the source's ID, then the name), so teams added, merged or renamed later still match.
   The health check lists the teams filed under a league whose list, for this season, does not name them. Each is yours to
   decide: Keep (remembered for that league and season: team.srcKeep), Move to its league when one is known (another league's
   list names it, or the look-up of Teams without a league found one), Move to… any league or pool, or Delete. A move is a free
   code of that league or pool (the top rule; teamFileUnder), so nothing goes into a pool unless you send it there. */
function srcListPut(c,src,season,rows){if(!c||!S.comps[c.id]||typeof isLeagueComp!=='function'||!isLeagueComp(c)||!rows||!rows.length)return;
  c.srcList={src:String(src||''),season:String(season||''),at:Date.now(),teams:rows.map(r=>({name:String(r.name||''),efId:+r.efId||0,id:r.id||''})).filter(r=>r.name)};
  S.comps[c.id]=c;Store.put('comps',c)}// saved as it is: a reference is not an edit (no history entry, no "changed" date)
const srcListCountry=c=>(c&&(c.country||(c.srcList&&c.srcList.country)||(typeof lgKey==='function'?(lgKey(c)||[])[0]:'')))||'';
let _SLT={k:'',m:new Map()};
function srcListTeams(c){if(!c||!c.srcList)return[];const k=dataKey();if(_SLT.k!==k)_SLT={k,m:new Map()};const ck=c.id+'|'+c.srcList.at;if(_SLT.m.has(ck))return _SLT.m.get(ck);
  // the country the update matched with: the competition's, else the one its name stands for (a Premier League with no country
  // set is England's: without it "Arsenal" is any Arsenal of the project, Argentina's included)
  const co=srcListCountry(c);
  const out=c.srcList.teams.map(e=>{let t=e.id&&S.teams[e.id]&&!S.teams[e.id].sameAs?S.teams[e.id]:null;
    if(!t)try{t=(e.efId&&typeof liveClubFor==='function'?liveClubFor({name:e.name,efId:e.efId},co):findClub(e.name,co))||null}catch(x){t=null}
    return{e,t:t&&!t.sameAs?t:null}});_SLT.m.set(ck,out);return out}
// the list counts for the health check while it is this season's
const srcListCur=c=>!!(c&&c.srcList&&c.srcList.teams&&c.srcList.teams.length&&isLeagueComp(c)&&c.srcList.season===S.settings.season);
const srcKeepKey=c=>c.id+'|'+c.srcList.season;
// the teams filed under the league that its list does not name: [{t, kept}]
function srcListOff(c){if(!c||!c.srcList)return[];const ids=new Set(srcListTeams(c).map(x=>x.t&&x.t.id).filter(Boolean)),k=srcKeepKey(c);
  return compMembers(c).filter(t=>!t.sameAs&&!isNationalTeam(t)&&!ids.has(t.id)).map(t=>({t,kept:t.srcKeep===k}))}
const srcListAll=()=>compsArr().filter(srcListCur).sort((a,b)=>String(a.name).localeCompare(String(b.name))).flatMap(c=>srcListOff(c).filter(x=>!x.kept).map(x=>({c,t:x.t})));
// the league a team belongs to, when it is known: the league whose own list names it, else the league the look-up found
function srcListHome(t,cur){for(const c of compsArr()){if(c===cur||!srcListCur(c)||!c.gameLeague)continue;if(srcListTeams(c).some(x=>x.t&&x.t.id===t.id))return{c,why:c.srcList.src+' lists it there'}}
  const s=typeof nlSug==='function'?nlSug(t):null;return s&&s.gameLeague&&(!cur||s.id!==cur.id)?{c:s,why:'the look-up found it there'}:null}
// the Take ID off rows of batches waiting in Process and Review for a team (a competition update suggests them, ticked)
const srcOffRows=t=>Object.values(S.pending).flatMap(b=>(b.items||[]).filter(i=>i.kind==='team'&&i.op==='codeoff'&&i.teamId===t.id&&i.accept).map(i=>[b,i]));
// the game's three pools, whether or not the project has a competition for them yet: [{key, name, comp}]
const srcPools=()=>[...OTHER_POOL_KEYS].map(key=>{const comp=compsArr().find(c=>c.gameLeague===key)||null;return{key,comp,name:comp?comp.name:((typeof LEAGUE_NAME!=='undefined'&&LEAGUE_NAME[key])||csLeagueName(key))}}).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
// the free codes of every league and pool, counted in one pass over the free team codes (as leagueFreeCodes counts one league:
// a licensed team's code is left out), kept until the project changes
let _SFM={k:'',m:null};
function srcFreeMap(){const k=dataKey();if(_SFM.k===k&&_SFM.m)return _SFM.m;const m=new Map();
  try{codeFreeAll('team').forEach(e=>{const key=slotLeagueOf(e.id);if(key&&nameFixed(e.id)!==2)m.set(key,(m.get(key)||0)+1)})}catch(e){}_SFM={k,m};return m}
const srcFreeKey=key=>(key&&srcFreeMap().get(key))||0;
const srcDate=at=>{try{return new Date(at).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})}catch(e){return''}};
// the pools, with what each holds and has free: what goes into one is always your choice
function srcPoolsHTML(){const P=srcPools();if(!P.length)return'';
  return `<div class="infobox small" style="margin:8px 0"><b>The pools.</b> A team with no league to go to can go into a pool, and only when you send it there (<b>Move to…</b>): it takes a free code of that pool, so the pool it lands in is the one you chose. A pool takes clubs of its own continent only: the game refuses any other. A pool with no free code takes a team only after one of its teams gives its code up (delete it, or move it out).
   <div class="row" style="gap:8px;margin-top:6px;flex-wrap:wrap">${P.map(p=>{const f=srcFreeKey(p.key);return `<span>${esc(p.name)}: ${hcPl(p.comp?compMembers(p.comp).length:0,'team')} · <b>${f}</b> free code${f===1?'':'s'}${p.comp?` <button class="sm" data-act="openCompTeams" data-id="${p.comp.id}">Teams</button>`:''}</span>`}).join('')}</div></div>`}
// the places a team can be moved to, counted once for the whole section (M: srcMoveList()): a league or pool with no free code
// is shown and cannot be chosen, unless the team's code is already there (then it is only filed under it)
function srcMoveList(){const row=(val,name,key)=>({val,name,key,free:srcFreeKey(key)});
  return{lg:compsArr().filter(c=>isLeagueComp(c)&&!isOtherPool(c)&&c.gameLeague&&!c.noCode).sort((a,b)=>String(a.name).localeCompare(String(b.name))).map(c=>row(c.id,c.name,c.gameLeague)),
    pools:srcPools().map(p=>row('k:'+p.key,p.name,p.key))}}
function srcMoveSelect(t,cur,M,sel){M=M||srcMoveList();const mine=typeof teamGameLeague==='function'?teamGameLeague(t):'',ck=cur&&cur.gameLeague;
  const o=x=>{const here=mine&&mine===x.key,far=!here&&poolContWhy(t,x.key);return `<option value="${esc(x.val)}"${(here||x.free)&&!far?'':' disabled'}${sel&&sel===x.val?' selected':''}${far?` title="${esc(far)}"`:''}>${esc(x.name)}${here?' · its code is there':far?' · another continent':' · '+(x.free?x.free+' free':'no free code')}</option>`};
  const lg=M.lg.filter(x=>x.val!==(cur&&cur.id)),P=M.pools.filter(x=>x.key!==ck);
  return `<select data-ch="slMove" data-id="${t.id}" aria-label="Move ${esc(t.name)} to a league or a pool"><option value="">Move to…</option>${lg.length?`<optgroup label="Leagues">${lg.map(o).join('')}</optgroup>`:''}${P.length?`<optgroup label="Pools (no league to go to)">${P.map(o).join('')}</optgroup>`:''}</select>`}
/* ----- Health check → Competition details → Teams that don't belong in their league (the user, 15 December 2026: "Teams not on
   their league's list and Teams that don't belong in their league must be one group under competitions group, combining both
   findings into suggestions. also provide 'find their league' and make it auto select the league they should move to, and
   delete teams that do not exist in the game anymore") -----
   One group, two findings, each row with what the studio suggests first (the primary button):
     a team of the project filed under a league whose list from the sources does not name it (srcListAll)
        its league is known (another league's list names it, or the look-up found it)  → Move to <league>, chosen in the list
        the look-up found a league the project does not have                           → Move to its continent's pool, chosen
        it is not in the game (no game ID)                                             → Delete
        nothing known yet                                                               → Find its league
     a code of a league that no team of the project holds, where the game still shows the option file's team (hcLeftPlaces)
        a team on the league's list has no code                                         → A code for <that team>
        else                                                                            → Game codes
   Nothing changes by itself: a move is asked first, Delete asks and takes a snapshot. */
// where a team that is not on its league's list should go: {val (a competition id, or k:<pool key>), name, why, comp|key} or null
function lgOutTarget(t,c){if(typeof teamMoveWhy==='function'&&teamMoveWhy(t))return null;const home=srcListHome(t,c);if(home)return{val:home.c.id,comp:home.c,name:home.c.name,why:home.why};
  const r=(typeof nlStore==='function'?nlStore():{})[t.id];if(!r||r.err||(!r.league&&!r.pool)||nlSug(t))return null;
  const cont=teamContinent(t).c,key=Object.keys(POOL_CONT).find(k=>POOL_CONT[k]===cont);if(!key||(c&&c.gameLeague===key)||poolContWhy(t,key))return null;
  const p=srcPools().find(x=>x.key===key);return p?{val:'k:'+key,key,name:p.name,why:r.pool?(r.src||'the source')+' has it in no league this season':'its league, '+r.league+', is not in this project'}:null}
const lgOutInGame=t=>!!(+t.gameId&&!t.noCode);
// the teams of a league's list that the project has under it with no code: the ones a code the game still shows another team on can go to
const lgOutNeedCode=c=>srcListCur(c)?srcListTeams(c).map(x=>x.t).filter(t=>t&&t.compId===c.id&&!t.sameAs&&!lgOutInGame(t)):[];
function lgOutBtns(SL){const st=typeof nlStore==='function'?nlStore():{};
  const todo=SL.filter(({c,t})=>!teamMoveWhy(t)&&!lgOutTarget(t,c)&&(!st[t.id]||st[t.id].down)).length,gone=SL.filter(({c,t})=>!lgOutInGame(t)&&!teamFixed(t)&&!lgOutTarget(t,c)).length;
  return (todo?`<button class="sm primary" data-act="slFindAll" title="Looks up the league of every team here that has no answer yet: the free sources first; what they do not have is listed in Process and Review, where Claude can be asked. The league found is then chosen in the team's row. Nothing changes until you move it.">Find their leagues (${todo})</button>`:'')
    +(gone?`<button class="sm danger" data-act="slDelGone" title="Deletes the teams here whose suggestion is Delete: not in the game (no game ID) and with no league to move to. With their players. Asks first and takes a snapshot.">Delete ${gone} not in the game…</button>`:'')}
function lgOutHTML(L,LP){const none=!L.length&&!(LP&&LP.length);
  if(none)return `<p class="why">${LP===null?'Reading the option files…':compsArr().some(srcListCur)?'Every team of a league with a team list from the sources is on that list or kept by you, and every team the game shows in your leagues is in your project.':'No league has a team list from the sources for this season yet (a Live update of a competition keeps one), and every team the game shows in your leagues is in your project.'}</p>`;
  const st=typeof nlStore==='function'?nlStore():{},M=srcMoveList();
  const rowA=({c,t})=>{const why=typeof teamMoveWhy==='function'?teamMoveWhy(t):'',tg=why?null:lgOutTarget(t,c),r=st[t.id],inGame=lgOutInGame(t),off=srcOffRows(t);
    const tx=tg&&[...M.lg,...M.pools].find(x=>x.val===tg.val),full=!!(tx&&!tx.free&&teamGameLeague(t)!==tx.key);// chosen, but no free code there yet
    const msg=`Filed under <b>${esc(c.name)}</b>; ${esc(c.srcList.src)} does not list it there for ${esc(c.srcList.season)}. ${inGame?'In the game on code '+esc(t.gameId)+'.':'Not in the game (no game ID).'}${tg?` Suggested: <b>move to ${esc(tg.name)}</b> (${esc(tg.why)}).${full?' It has no free code yet: a team there has to give its code up first (Game codes, Make room).':''}`:!inGame&&!why?' Suggested: <b>delete</b> it, or find its league.':''}${!(tg&&tg.comp)&&r&&r.note?' '+esc(r.note)+(r.league&&!r.err&&!nlSug(t)?' (not a league of this project)':'')+'.':''}${why?' '+esc(why):''}${off.length?` <b>A batch waiting in Process and Review takes its game ID off</b> (${esc(off[0][0].title||'a batch')}): Keep unticks that.`:''}`;
    const find=`<button class="sm${tg||!inGame?'':' primary'}" data-act="slFind" data-id="${t.id}" title="Looks the team up, in the free sources first and then with Claude. Nothing changes until you move it.">${r?'Look up again':'Find its league'}</button>`;
    const acts=(why?'':(tg?`<button class="sm primary" data-act="slPut" data-id="${t.id}" ${tg.comp?`data-c="${tg.comp.id}"`:`data-k="${tg.key}"`}>Move to ${esc(tg.name)}</button>`:'')+srcMoveSelect(t,c,M,tg&&tg.val)+(tg&&tg.comp?'':find))
      +`<button class="sm" data-act="slKeep" data-id="${t.id}" data-c="${c.id}" title="Stays in ${esc(c.name)} and is not listed here again this season">Keep</button><button class="sm" data-act="openTeamInfo" data-id="${t.id}">Open</button>${why?'':teamDelBtn(t,'nlDel','sm danger'+(!tg&&!inGame?' primary':''),'Delete')}`;
    return hcRow('warn',esc(t.name),msg,acts,{subject:t.id,tip:t.name})};
  const need=new Map();
  const rowB=x=>{if(!need.has(x.c.id))need.set(x.c.id,lgOutNeedCode(x.c));const N=need.get(x.c.id),n=N[0];
    return hcRow('warn',esc(x.name)+' <span class="small muted">in '+esc(x.c.name)+'</span>',esc('Code '+x.code+'. The game still shows it in this league: no team of your project holds this code'+(x.own?'. In your project '+x.own.name+(x.own.parked?' is kept out of the game':' has no code'):'')+'.')+(n?` Suggested: <b>give a code to ${esc(n.name)}</b>, which ${esc(x.c.srcList.src)} lists in this league and has no code${N.length>1?' ('+(N.length-1)+' more like it)':''}.`:' To replace it, give its code to a team of this league.'),
      (n?`<button class="sm primary" data-act="codeGive" data-kind="team" data-x="${n.id}" title="Opens A code for ${esc(n.name)}: the free codes of ${esc(x.c.name)}, ${x.code} among them">A code for ${esc(n.short||n.name)}…</button>`:'')+`<button class="sm" data-act="hcCodes" data-tab="team">Game codes</button>`,{tip:x.name})};
  return `<p class="why">Two findings in one place. <b>A team of your project</b> is filed under a league whose list from the sources (the competition's card → <b>Team list</b>) does not name it this season: relegated, renamed, or never in it. <b>A team the game still shows</b> sits on a code of one of your leagues that no team of your project holds, so the export does not replace it. Each row says what is suggested first: move the team to its league, send it to a pool, delete it when it is not in the game, or give the code to a team of the league that has none. <b>Find their leagues</b> looks the teams up and chooses the league in each row. A move is a free code of the league or pool chosen, asked first. Nothing changes by itself; no file can hide or remove a team from a league.</p>
   ${L.length?srcPoolsHTML():''}
   <div class="hc-rows">${L.slice(0,300).map(rowA).join('')}${L.length>300?hcMoreRow(L.length-300,''):''}${LP===null?'<div class="hc-row hc-issue"><span></span><span class="hc-main"><span class="hc-msg">Reading the option files for the teams the game still shows…</span></span><span class="acts"></span></div>':(LP||[]).slice(0,200).map(rowB).join('')}</div>`}
ACT.slKeep=el=>{const t=S.teams[el.dataset.id],c=S.comps[el.dataset.c];if(!t||!c||!c.srcList)return;const off=srcOffRows(t);off.forEach(([b,i])=>{i.accept=false;saveBatch(b)});
  histLabel('Keep '+t.name+' in '+c.name,'Health',()=>{t.srcKeep=srcKeepKey(c);saveTeam(t)});toast(t.name+' stays in '+c.name+(off.length?'; the waiting batch no longer takes its game ID off':'')+'. To list it again: the competition\'s card → Team list','ok');rerender()};
ACT.slUnkeep=el=>{const t=S.teams[el.dataset.id];if(!t)return;histLabel('Stop keeping '+t.name,'Health',()=>{delete t.srcKeep;saveTeam(t)});const c=S.comps[el.dataset.c];if(c)modal(srcListModal(c),true);else rerender()};
async function srcMove(t,c){if(!t||!c)return false;if(!c.gameLeague){toast(c.name+' is not one of the game\'s leagues, so no team can be moved into it in the game','err');return false}await fixedReady();const why=teamGameLeague(t)===c.gameLeague?'':teamMoveWhy(t);if(why){toast(t.name+': '+why,'err');return false}
  if(isOtherPool(c)){if(!await teamFileUnder(t,c))return false;return true}return nlPlace(t,c)}
// into a pool the project has no competition for yet: the same move, and the pool's competition comes with it (teamMoveTo, slotComp)
async function srcPoolMove(t,key){if(!t||!OTHER_POOL_KEYS.has(key))return false;const comp=compsArr().find(c=>c.gameLeague===key);if(comp)return srcMove(t,comp);
  await fixedReady();const why=teamMoveWhy(t)||poolContWhy(t,key);if(why){toast(t.name+': '+why,'err');return false}const name=(typeof LEAGUE_NAME!=='undefined'&&LEAGUE_NAME[key])||csLeagueName(key);
  const F=leagueFreeCodes(key);if(!F.length){toast(name+' has no free code: a team has to give its code up first (Game codes, Make room)','err');return false}
  const x=F[0];if(!await ask('Move '+t.name+' to '+name+'?',`A team's place in the game is its code, so ${esc(t.name)} takes free code <b>${x.id}</b>${x.from?' (was '+esc(x.from)+')':''} of ${esc(name)}${+t.gameId&&!t.noCode?', and its code '+t.gameId+' is freed':''}.${x.may?' The game may keep the name of the team that was at this code.':''} A snapshot is taken first.`,'Move'))return false;
  return teamMoveTo(t,key,x.id)}
ACT.slFind=el=>{const t=S.teams[el.dataset.id];if(!t)return;if(nlJob()){toast('A search is already queued; follow it in the progress bar','err');return}
  delete nlStore()[t.id];nlSave();queueAdd([{type:'nlFind',ids:[t.id],any:true,season:S.settings.season,label:'Find its league: '+t.name}]);toast('Looking up the league of '+t.name+': the answer appears on its row','ok')};
ACT.slPut=async el=>{const t=S.teams[el.dataset.id],c=S.comps[el.dataset.c],k=el.dataset.k;if(!t||(!c&&!k))return;if(c)await srcMove(t,c);else await srcPoolMove(t,k);rerender()};
// every team of the group with no answer yet, in one look-up: the league found is then chosen in each row
ACT.slFindAll=()=>{if(nlJob()){toast('A search is already queued; follow it in the progress bar','err');return}const st=nlStore();
  const ids=srcListAll().filter(({c,t})=>!teamMoveWhy(t)&&!lgOutTarget(t,c)&&(!st[t.id]||st[t.id].down)).map(x=>x.t.id);if(!ids.length){toast('Every team here already has an answer','ok');return}
  queueAdd([{type:'nlFind',ids,any:true,season:S.settings.season,label:'League of '+hcPl(ids.length,'team')+' not on their league\'s list'}]);toast('Queued: '+hcPl(ids.length,'team')+'. Follow it in the progress bar; the league found is chosen in each row.','ok')};
// the teams of the group that are not in the game: deleted together, asked first (the same delete as nlDel)
ACT.slDelGone=async()=>{await fixedReady();const pick=()=>srcListAll().filter(({c,t})=>!lgOutInGame(t)&&!teamFixed(t)&&!lgOutTarget(t,c)).map(x=>x.t);const L=pick();if(!L.length){toast('No team here is out of the game','');return}
  const pl=L.reduce((n,t)=>n+(t.players||[]).length,0);
  if(!await ask('Delete '+hcPl(L.length,'team')+' not in the game?',`<ul class="small">${L.slice(0,15).map(t=>`<li><b>${esc(t.name)}</b> · ${esc(compName(t.compId)||'no competition')}</li>`).join('')}${L.length>15?`<li>… and ${L.length-15} more</li>`:''}</ul>${L.length===1?'It is':'They are'} not on ${L.length===1?'its league\'s':'their leagues\''} list for ${esc(S.settings.season)} and ${L.length===1?'has':'have'} no game ID, so the game does not have ${L.length===1?'it':'them'}. Deleted with ${hcPl(pl,'player')} and any cup copies; no code is freed. A snapshot is taken first so you can restore them.`,'Delete '+L.length,true))return;
  const ok=new Set(L.map(t=>t.id)),now=pick().filter(t=>ok.has(t.id));if(!now.length)return;await takeSnapshot('Before deleting '+hcPl(now.length,'team')+' not in the game',true);
  histLabel('Health check: '+hcPl(now.length,'team')+' not in the game deleted','Health',()=>nlDrop(now));toast(hcPl(now.length,'team')+' deleted','ok');rerender()};
CH.slMove=async el=>{const t=S.teams[el.dataset.id],v=el.value||'';if(!t||!v){rerender();return}if(v.startsWith('k:'))await srcPoolMove(t,v.slice(2));else if(S.comps[v])await srcMove(t,S.comps[v]);rerender()};
// the competition's card: one line, and the list itself in a window
function srcListLine(c){if(!c||!c.srcList||!c.srcList.teams)return'';const L=c.srcList,off=srcListOff(c).filter(x=>!x.kept).length,old=L.season!==S.settings.season;
  return `<div class="small" style="margin-top:4px">${L.teams.length} team${L.teams.length===1?'':'s'} as per ${esc(L.src||'the sources')} <span class="muted">(${esc(L.season)}${old?', an earlier season':''} · ${esc(srcDate(L.at))})</span>${off?` · <b>${off} here not listed</b>`:''} <button class="sm ghost" data-act="srcListOpen" data-id="${c.id}">Team list</button></div>`}
function srcListModal(c){const L=c.srcList,R=srcListTeams(c),off=srcListOff(c);
  const row=x=>{const t=x.t;const st=!t?'<span class="muted">not in your project</span>':t.compId===c.id?'in this competition'+(+t.gameId&&!t.noCode?'':' <span class="muted">(no game ID)</span>'):'<b>filed under '+esc(compName(t.compId)||'no competition')+'</b>';
    return `<tr><td>${esc(x.e.name)}${t&&norm(t.name)!==norm(x.e.name)?` <span class="muted small">= ${esc(t.name)}</span>`:''}</td><td class="small">${st}</td><td style="text-align:right">${t?`<button class="sm" data-act="openTeamInfo" data-id="${t.id}">Open</button>`:''}</td></tr>`};
  return `<div class="mhead"><h2>${esc(c.name)}: teams as per ${esc(L.src||'the sources')}</h2></div>
   <p class="small">The ${L.teams.length} teams ${esc(L.src||'the source')} listed for <b>${esc(L.season)}</b> at the update of ${esc(srcDate(L.at))}. The next update of this competition replaces the list.${L.season!==S.settings.season?' <b>It is an earlier season\'s list</b> (the project is on '+esc(S.settings.season)+'), so the health check does not use it: update the competition.':''}</p>
   <div style="max-height:46vh;overflow:auto"><table><tbody>${R.map(row).join('')}</tbody></table></div>
   ${off.length?`<h3 style="margin-top:12px">In this competition, not on the list (${off.length})</h3><div style="max-height:24vh;overflow:auto"><table><tbody>${off.map(x=>`<tr><td>${esc(x.t.name)}</td><td class="small">${x.kept?'kept by you':'to decide in the Health check'}</td><td style="text-align:right">${x.kept?`<button class="sm" data-act="slUnkeep" data-id="${x.t.id}" data-c="${c.id}">Stop keeping</button>`:''}<button class="sm" data-act="openTeamInfo" data-id="${x.t.id}">Open</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="small muted" style="margin-top:10px">Every team of this competition is on the list.</p>'}
   <div class="row end" style="margin-top:14px">${off.some(x=>!x.kept)&&srcListCur(c)?'<button data-act="srcListHealth">Decide in the Health check</button>':''}<button class="primary" data-act="close">Close</button></div>`}
ACT.srcListOpen=el=>{const c=S.comps[el.dataset.id];if(!c||!c.srcList)return;modal(srcListModal(c),true)};
ACT.srcListHealth=()=>{closeModal();location.hash='health';toast('Health check → Competition details → Teams that don\'t belong in their league','')};
/* ----- Teams without a league: find its league (same pattern as "Find his current team") -----
   One queued job: the Transfermarkt dataset by team name (it knows each country's top league), then Claude for whoever is left,
   choosing from the project's own leagues. The answer is kept per team and season in this browser and only suggests. */
const nlKey=()=>'pes21.nlFind.'+S.settings.season;
const NL_ANS=answerStore('pes21.nlFind.','nlCache');function nlStore(){return NL_ANS.get()}function nlSave(){NL_ANS.save()}
const nlLeagues=()=>compsArr().filter(c=>isLeagueComp(c)&&!c.noCode);
// the league of the project a stored answer means, as long as it is still a league
const nlSug=t=>{const r=nlStore()[t.id];const c=r&&S.comps[r.compId];return isLeagueComp(c)?c:null};
// a source's league (name and country) among the project's leagues: by name, the country deciding between namesakes; else the
// country's only league
function nlMatch(league,country){const L=nlLeagues(),cn=norm(country||'');const inC=cn?L.filter(c=>norm(c.country||'')===cn):[];let best=null,bs=0;
  (inC.length?inC:L).forEach(c=>{const sc=Math.max(nameScore(league,c.name),nameScore((country||'')+' '+league,c.name));if(sc>bs){bs=sc;best=c}});
  if(best&&bs>=(inC.length?0.5:0.85))return best;return inC.length===1?inC[0]:null}
const nlJob=()=>jobsArr().find(j=>j.type==='nlFind'&&(j.status==='queued'||j.status==='running'));
// Two kinds of team are looked up: one in no league, and one filed under a league whose list from the sources does not name it
// (Health check, Teams that don't belong in their league). The second kind is told from the project as it is now, not from a flag on the job: the
// job that comes back from Ask Claude carries only the ids.
async function runNlFind(j,signal){const offAt=new Map(srcListAll().map(x=>[x.t.id,x.c])),st=nlStore(),teams=(j.ids||[]).map(id=>S.teams[id]).filter(t=>t&&!t.sameAs&&!isNationalTeam(t)&&(j.any||offAt.has(t.id)||clubNoLeague(t)));if(!teams.length){aiLog('  Nothing left to look up');return}
  const got=new Set(),hint=new Map(),down=[];progSetTotal(2+Math.ceil(teams.length/20));
  // 0. eFootball's own team list: the league it has the club in this season, second divisions included (the Transfermarkt
  // dataset has top divisions only). A club it keeps among its "other teams" plays in no league it has: that is an answer too
  // (the row then suggests the pool of the club's continent).
  aiLog('eFootball: '+teams.length+' team'+(teams.length===1?'':'s')+'…');
  try{for(const t of teams){if(signal.aborted)return;const h=await efTeamFor(t,signal);if(!h||/^national-teams/.test(h.league))continue;const k=efLgKey(h.league),nm=h.shown||h.name;
      const c=k&&nlLeagues().find(c=>{const x=lgKey(c);return x&&x[0]===k[0]&&x[1]===k[1]});
      if(c&&offAt.get(t.id)!==c){st[t.id]={league:c.name,compId:c.id,src:'eFootball',note:'eFootball has '+nm+' in '+c.name+' this season',at:Date.now()};got.add(t.id)}
      else if(/^other-teams/.test(h.league)){st[t.id]={league:'',pool:true,compId:'',src:'eFootball',note:'eFootball has '+nm+' in no league this season (among its other teams)',at:Date.now()};got.add(t.id)}
      else if(k&&!c)hint.set(t.id,'eFootball has '+nm+' in '+k[0]+(k[1]===2?', second division':', top division'))}}
  catch(e){if(e.name==='AbortError')throw e;aiLog('  Could not connect to eFootball: '+e.message);down.push(['eFootball',e.message])}
  progStep();nlSave();aiLog('  eFootball answered for '+got.size+' of '+teams.length);const efGot=got.size;
  // 1. Transfermarkt: the team by name; its league there, matched to a league of the project
  aiLog('Transfermarkt: '+(teams.length-got.size)+' team'+(teams.length-got.size===1?'':'s')+'…');
  for(const t of teams){if(signal.aborted)return;if(got.has(t.id))continue;
    try{const r=await tmApi('search?q='+encodeURIComponent(t.name),signal);const hit=(r.clubs||[]).filter(x=>x.score>=0.85&&(!t.country||!x.country||norm(x.country)===norm(t.country)));
      if(hit.length!==1)continue;const x=hit[0],lg=String(x.league||'').replace(/-/g,' '),c=nlMatch(lg,x.country);
      // the dataset has top divisions only: a club that left one stays under it with its last season there. That is not where
      // it plays now, and neither is the league whose own list no longer names it: both are passed on as what is known.
      if(x.current===false||(c&&offAt.get(t.id)===c)){hint.set(t.id,x.current===false?'Transfermarkt last has '+x.name+' in '+x.country+'\'s '+lg+(x.season?' in '+x.season:'')+', not this season':'Transfermarkt has '+x.name+' in '+x.country+'\'s '+lg+(x.season?' ('+x.season+')':'')+', the league whose list does not name it');continue}
      if(c){st[t.id]={league:c.name,compId:c.id,src:'Transfermarkt',note:'Transfermarkt: '+x.name+' plays in '+x.country+'\'s '+lg+(x.season?' ('+x.season+')':''),at:Date.now()};got.add(t.id)}
      else hint.set(t.id,'Transfermarkt: '+x.name+', '+lg+', '+x.country)}
    catch(e){if(e.name==='AbortError')throw e;if(!down.length)aiLog('  Could not connect to Transfermarkt: '+e.message);down.push(['Transfermarkt',e.message]);break}}
  progStep();nlSave();aiLog('  Transfermarkt placed '+(got.size-efGot)+' of '+(teams.length-efGot));
  // 2. Claude, 20 teams a request, choosing from the project's leagues
  const left=teams.filter(t=>!got.has(t.id)),names=nlLeagues().map(c=>c.name+(c.country?' ('+c.country+')':''));
  // Claude only when asked in Process and Review: what the free sources left is listed there
  if(!j.asked&&left.length){askAdd({kind:'lookup',teamId:'nlFind',job:'nlFind',name:'Teams whose league is to be found',what:'The league these teams play in',ids:left.map(t=>t.id)});
    left.forEach(t=>{st[t.id]={err:true,src:'free sources',note:'Not found in the free sources. Claude can be asked in Process and Review'+(hint.get(t.id)?' ('+hint.get(t.id)+')':''),at:Date.now()}});aiLog('  '+left.length+' not placed by the free sources: listed in Process and Review under Ask Claude');left.length=0}
  for(let i=0;i<left.length;i+=20){if(signal.aborted)return;const chunk=left.slice(i,i+20);aiLog('Claude: teams '+(i+1)+'–'+(i+chunk.length)+' of '+left.length+'…');
    const list=chunk.map((t,n)=>({key:'t'+n,name:t.name,country:t.country||undefined,stadium:t.stadium||undefined,manager:(t.manager||{}).name||undefined,nowIn:(S.comps[t.compId]||{}).name||undefined,notListedThere:offAt.has(t.id)?(offAt.get(t.id).srcList.src||'the source')+' does not list it in '+offAt.get(t.id).name+' this season':undefined,known:hint.get(t.id)||undefined}));
    let res={};try{res=await aiJSON(`Football data check for season ${j.season||S.settings.season}. Each team below is a club in an eFootball PES 2021 option file whose league is not known; names may be short forms. "nowIn" is where the file has it; when "notListedThere" is given, that league's own team list for this season does not name it (relegated, promoted or renamed), so check where it plays now.
For each team give the domestic league it plays in this season. "leagues" lists the leagues this project has: when the team's league is one of them, give that entry exactly as written in "inProject"; otherwise give "inProject":"".
leagues: ${JSON.stringify(names)}
Teams: ${JSON.stringify(list)}
Reply with JSON only: {"teams":[{"key":"t0","club":"<the club's full name>","league":"<its real league this season, or unknown>","country":"<country>","inProject":"<an entry of leagues, or empty>","confidence":"high|medium|low"}]}
Do not guess: when you cannot identify a team with confidence, give "league":"unknown".`,signal,{escalate:r=>(r&&Array.isArray(r.teams)?r.teams:[]).some(x=>/^(unknown|)$/i.test(String(x.league||'').trim())||x.confidence==='low')?'did not place every team':(r&&Array.isArray(r.teams)&&r.teams.length?'':'had nothing')})}
    catch(e){if(e.name==='AbortError')throw e;claudeDown(e,down,st,chunk.map(t=>t.id));nlSave();continue}
    const by=new Map((Array.isArray(res.teams)?res.teams:[]).map(r=>[r.key,r]));
    chunk.forEach((t,n)=>{const r=by.get('t'+n)||{},lg=/^(unknown|none|n\/a|)$/i.test(String(r.league||'').trim())?'':String(r.league).trim();
      if(!lg){st[t.id]={err:true,src:'Claude',note:'The free sources and Claude could not tell which league it plays in',at:Date.now()};return}
      const pick=String(r.inProject||'').trim(),named=pick&&nlLeagues().find(c=>c.name+(c.country?' ('+c.country+')':'')===pick||norm(c.name)===norm(pick));let c=named||nlMatch(lg,r.country);
      // "the country's only league" must not turn another division into the league whose list does not name the team
      if(c&&!named&&offAt.get(t.id)===c&&nameScore(lg,c.name)<0.5)c=null;
      const conf=r.confidence&&r.confidence!=='high'?' ('+r.confidence+' confidence)':'';
      st[t.id]={league:lg,country:r.country||'',compId:c?c.id:'',src:'Claude',note:'Claude: '+(r.club&&norm(r.club)!==norm(t.name)?r.club+', ':'')+lg+(r.country?', '+r.country:'')+conf,at:Date.now()}});nlSave();progStep()}
  nlSave();const ok=teams.filter(t=>nlSug(t)).length;
  aiLog('  A league of the project was found for '+ok+' of '+teams.length+' team'+(teams.length===1?'':'s')+': the answer is on each team\'s row in the Health check'+down.map(([n,w])=>'. COULD NOT CONNECT to '+n+': '+w).join(''));
  if(S.ui.view==='health')rerender()}
JOB_KIND.nlFind='League of teams without one';
JOB_RUN.nlFind=async(j,signal)=>{await runNlFind(j,signal)};
function nlQueue(ids){if(!ids.length){toast('Every team already has an answer','ok');return}if(nlJob()){toast('A search is already queued; follow it in the progress bar','err');return}
  queueAdd([{type:'nlFind',ids,season:S.settings.season,label:'League of '+hcPl(ids.length,'team')+' without one'}]);toast('Queued: '+hcPl(ids.length,'team')+'. Follow it in the progress bar.','ok')}
ACT.nlFind=el=>{delete nlStore()[el.dataset.id];nlSave();nlQueue([el.dataset.id])};
ACT.nlFindAll=()=>{const st=nlStore();nlQueue(noLeagueTeams().filter(t=>!t.noCode&&(!st[t.id]||st[t.id].down)).map(t=>t.id))};
ACT.nlPut=async el=>{const t=S.teams[el.dataset.id],c=t&&nlSug(t);if(!c)return;await nlPlace(t,c);rerender()};
// all at once only where it is just filing (the team's code is in that league); a move is one team at a time, asked first
ACT.nlPutAll=async()=>{const A=noLeagueTeams().filter(t=>!t.noCode).map(t=>[t,nlSug(t)]).filter(x=>x[1]);const L=A.filter(([t,c])=>nlCanFile(t,c));if(!L.length){toast(A.length?'Each of these needs a move to a free code of its league: use Put in … on each team':'Nothing to put in a league','err');return}
  if(!await ask('Put '+hcPl(L.length,'team')+' in the league found?',`<ul class="small">${L.slice(0,15).map(([t,c])=>`<li><b>${esc(t.name)}</b> → ${esc(c.name)}</li>`).join('')}${L.length>15?`<li>… and ${L.length-15} more</li>`:''}</ul>A cup a team was in keeps it as a participant. You can undo this from the change history.`,'Put '+L.length))return;
  await takeSnapshot('Before putting '+hcPl(L.length,'team')+' in the league found',true);
  histLabel('Health check: '+hcPl(L.length,'team')+' put in the league found','Health',()=>L.forEach(([t,c])=>nlPutIn(t,c)));toast(hcPl(L.length,'team')+' put in a league','ok');rerender()};
/* ----- Teams without a league: delete (the user, 2026-11-28: "offer to delete those teams, and keep their game ID if they hold one") -----
   The same delete as a team's page (ACT.delTeam): asked first, a snapshot, the team with its players, its cup copies and its links.
   A game ID the team holds is kept: it goes into the code book as a free code (codeRecord) before the team is dropped. A team the
   game always has under its own name is never deleted (teamFixed). */
const nlKeepsId=t=>!!(+t.gameId&&!t.sameAs&&codePlaced('team',t));
const nlCopies=t=>teamsArr().filter(x=>x.sameAs&&leagueCopy(x)===t);
function nlDrop(L){const st=nlStore();L.forEach(t=>{if(nlKeepsId(t))codeRecord('team',t,true);nlCopies(t).forEach(dropTeam);dropTeam(t);delete st[t.id]});nlSave()}
const nlIdLine=(n,one)=>n?(one?'Its game ID is':n===1?'The game ID of 1 of them is':'The game IDs of '+n+' of them are')+' kept as '+(n===1?'a free code':'free codes')+' (Game codes → Free codes), for another team to take. ':'';
ACT.nlDel=async el=>{const t=S.teams[el.dataset.id];if(!t)return;await fixedReady();
  if(teamFixed(t)){toast(t.name+" can't be deleted: the game always has this team under its own name. Change its players instead.",'err');rerender();return}
  const cp=nlCopies(t).length,keep=nlKeepsId(t);
  if(!await ask('Delete '+t.name+'?',`<b>${esc(t.name)}</b> and its ${hcPl((t.players||[]).length,'player')} are deleted${cp?', with '+hcPl(cp,'cup copy','cup copies'):''}. ${keep?'Its game ID, <b>'+esc(t.gameId)+'</b>, is kept as a free code (Game codes → Free codes), for another team to take. ':'It holds no game ID, so no code is freed. '}A snapshot is taken first so you can restore it.`,'Delete',true))return;
  if(!S.teams[t.id])return;await takeSnapshot('Before deleting '+t.name,true);
  histLabel('Health check: '+t.name+' deleted','Health',()=>nlDrop([t]));toast(t.name+' deleted'+(keep?'; its game ID '+t.gameId+' is a free code':''),'ok');rerender()};
ACT.nlDelAll=async()=>{await fixedReady();const all=noLeagueTeams().filter(t=>!t.noCode),L=all.filter(t=>!teamFixed(t)),fx=all.length-L.length;
  if(!L.length){toast(fx?'None of these teams can be deleted: the game always has them under their own names':'No team to delete','err');return}
  const pl=L.reduce((n,t)=>n+(t.players||[]).length,0),ids=L.filter(nlKeepsId).length;
  if(!await ask('Delete '+hcPl(L.length,'team')+' without a league?',`<ul class="small">${L.slice(0,15).map(t=>`<li><b>${esc(t.name)}</b>${nlKeepsId(t)?' · game ID '+esc(t.gameId)+' kept':''}</li>`).join('')}${L.length>15?`<li>… and ${L.length-15} more</li>`:''}</ul>${L.length===1?'It is':'They are'} deleted with ${hcPl(pl,'player')} and any cup copies. ${nlIdLine(ids,L.length===1)}${fx?hcPl(fx,'team')+' the game always has under '+(fx===1?'its own name is':'their own names are')+' kept. ':''}A snapshot is taken first so you can restore them.`,'Delete '+L.length,true))return;
  const now=L.filter(t=>S.teams[t.id]&&clubNoLeague(t));if(!now.length)return;await takeSnapshot('Before deleting '+hcPl(now.length,'team')+' without a league',true);
  const kept=now.filter(nlKeepsId).length;
  histLabel('Health check: '+hcPl(now.length,'team')+' without a league deleted','Health',()=>nlDrop(now));toast(hcPl(now.length,'team')+' deleted'+(kept?'; '+hcPl(kept,'game ID')+' kept as free codes':''),'ok');rerender()};
/* ================= Health check → Images left out of the export ================= */
// RULE (rule book, "Images named by no file"): option-file images that no team or competition file names. "Allocate" gives each
// one to its team or competition when its folder or file name tells (the fallback for loose images: no game file names them), into
// a FREE slot of its kind only; a slot that already has an image is never replaced. With no free slot, no owner found or no kind
// to tell, the row says so and asks: Delete (always left out of the export, even with the option off) or Ignore (kept as the
// option file has it, hidden here). An allocated image is written under the team's own image name at export, so its team file
// names it.
const OR_KIND=[['kit',/(^k_|kit|uniform|jersey)/i],['emblem',/(^e_|emblem|crest|badge|escudo|wappen)/i],['manager',/(^m_|manager|coach|trainer)/i],['stadium',/(^s_|stadium|estadio|stadion)/i],['sponsor',/(^p\d_|sponsor|board|advert)/i]];
const OR_LABEL={kit:'kit',emblem:'crest',manager:'manager photo',stadium:'stadium',sponsor:'sponsor board',logo:'logo'};
const orBase=p=>p.split('/').pop().replace(/\.[a-z0-9]+$/i,'');
const orToks=p=>orBase(p).replace(/^(k|e|m|s|p\d)_/i,'').split(/[_\-.\s]+/).filter(Boolean);
// The kind an image is, from its file name and folder: the option file makers' own conventions first (Kits/ and Sala de Prensa/
// folders; Home/Away/Third/GK kits; …STApesuni stadium, …MANpesuni manager, …LOGpesuni crest, …Press1 board).
// a kind you marked (Health check: select images → "These are manager photos" / "These are stadium images") wins over any guess
const orMarked=path=>{const pk=S.settings.ofPkg;return pk&&(S.settings.ofOrKind||{})[pk.id+'|'+path]||''};
function orKind(path){const mk=orMarked(path);if(mk)return mk;const f=orBase(path).toLowerCase(),dirs=ofDir(path).toLowerCase(),near=dirs.split('/').slice(-3).join('/');
  if(/\/logos?\//.test(dirs))return 'logo';
  if(/(press|prensa|sponsor|board|^sp_|^p\d_)/.test(f)||/(prensa|press)/.test(near))return 'sponsor';
  if(/(sta?pesuni$|stadium|estadio|stadion|^s_)/.test(f))return 'stadium';
  if(/(manpesuni$|manager|coach|trainer|^m_|[a-z ]man$|\bman\b)/.test(f))return 'manager';
  if(/(logpesuni$|logo|crest|badge|escudo|emblem|wappen|^e_)/.test(f))return 'emblem';
  if(/(home|away|third|thitd|thirrd|3th|fourth|4th|gk|goalkeeper|keeper|casa|visita|1st|2nd|3rd|_p\d|kit|uniform|jersey|^k_)/.test(f)||/\/kits?\//.test(dirs))return 'kit';
  return ''}
// the kit slot a file name means: GK 1st / GK 2nd for a goalkeeper kit, else 1st (home), 2nd (away) or 3rd (third)
function orKitSlot(path){const f=orBase(path).toLowerCase();
  if(/(gk|goalkeeper|keeper|portero)/.test(f))return 'GK 1st';// the file has one goalkeeper's strip: the fifth kit place is an outfield strip (7 December 2026)
  if(/(third|thitd|thirrd|3rd|3th|tercer|[ _]3$)/.test(f))return '3rd';
  if(/(away|visit|2nd|second|[ _]2$|_p2)/.test(f))return '2nd';return '1st'}
// a second home or away kit, a fourth kit: a variant the team file has no slot of its own for
const orKitAlt=path=>/(home ?2|away ?2|fourth|4th|v2$|alt)/i.test(orBase(path));
const OR_NOISE=/^(1st|2nd|3rd|gk\d?|kit|home|away|third|crest|emblem|badge|logo|manager|coach|stadium|board|sponsor|goalkeeper|\d+|[a-c])$/i;
// whose image it is: the team whose own images sit in the same folder, else the club a folder above it is named after (within the
// same league folder first), else the game ID or name in the file name; a logo in a Logos folder belongs to a competition
const OR_GENERIC=/^(images?|imagenes|imágenes|kits?|teds?|logos?|sala de prensa|press|prensa|escudos|emblemas|estadios|sponsor|\d+|wepes)$/i;
function orOwner(path,kind){const pkg=(S.settings.ofPkg||{}).id,dir=ofDir(path),T=teamsArr().filter(t=>!t.sameAs);const toks=orToks(path);
  const name=toks.filter(x=>!OR_NOISE.test(x)).join(' ');
  const byName=(L,n)=>n?L.find(x=>nameScore(x.name,n)===1||(x.short&&x.short.toLowerCase()===n.toLowerCase())||(x.gameSlot&&nameScore(x.gameSlot,n)===1))||L.find(x=>nameScore(x.name,n)>=0.85):null;
  if(kind==='logo'&&/\/logos?\//i.test(path)){const c=byName(compsArr(),name);return c?{type:'comp',x:c}:null}
  const ofDirs=t=>{const P=(t.of&&t.of.paths)||{};return [P.emblem,P.manager,P.stadium,...(P.sponsors||[]),...(P.kits||[])].filter(Boolean).map(ofDir).concat(t.of&&t.of.imgDir?[t.of.imgDir]:[])};
  // the club folder's name decides first (another team's file can name an image kept in this club's folder), within its league;
  // a folder whose words all appear in exactly one club's name counts too (Heidenheim, Werder bremen, St. Pauli)
  const lg=T.filter(x=>x.of&&x.of.league&&path.startsWith(x.of.league+'/'));const W=x=>norm(x).split(/\s+/).filter(w=>w.length>=3);
  // words match either way (PSV ↔ PSV Eindhoven, NICE ↔ OGC Nice), and only when exactly one club of the league fits
  const within=(L,f)=>{const fw=W(f);if(!fw.length)return null;const fit=(a,b)=>a.every(w=>b.some(y=>y===w||y.startsWith(w)||w.startsWith(y)));
    const hit=L.filter(x=>{const tw=W(x.name+' '+(x.gameSlot||''));return tw.length&&(fit(fw,tw)||fit(W(x.name),fw))});return hit.length===1?hit[0]:null};
  let t=null,clubFolder=false;const seg=dir.split('/').filter(Boolean);
  // a manager photo or stadium image: the club whose manager or stadium the file name names (Julian Calero.png → the club Julián
  // Calero manages; Eleda Stadion → the club that plays there), within the league first, then anywhere; only one club may fit
  if(kind==='manager'||kind==='stadium'){const fl=norm(orBase(path).replace(/(pesuni|jackliee|stapesuni|manpesuni)$/i,'').replace(/[_\-.]+/g,' '));const fw=fl.split(/\s+/).filter(w=>w.length>=3&&!/^(stadium|stadion|estadio|manager|coach|man|sta)$/.test(w));
    const of=x=>kind==='manager'?((x.manager&&x.manager.name)||''):(x.stadium||'');
    const fits=x=>{const n=norm(of(x));if(!n||!fw.length)return false;const nw=n.split(/\s+/).filter(w=>w.length>=3);return nameScore(of(x),fl)>=0.85||(fw.every(w=>nw.some(y=>y.startsWith(w)||w.startsWith(y)))&&nw.filter(w=>fw.some(y=>y.startsWith(w)||w.startsWith(y))).length>=Math.min(2,nw.length))};
    const one=L=>{const h=L.filter(fits);return h.length===1?h[0]:null};t=one(lg)||one(T)}
  for(let i=seg.length-1;i>=0&&!t;i--){const f=seg[i].replace(/[_\-.]+/g,' ').replace(/\b(kits?|images?|logo|press room|official partners)\b/ig,'').trim();if(!f||OR_GENERIC.test(f)||/^\d\d\. /.test(seg[i]))continue;
    t=byName(lg,f)||within(lg,f)||byName(T,f);if(!t&&!/(kits|real|eropa|europe|asia|afri|amerika|america|press|partner)/i.test(seg[i])&&i===seg.length-1)clubFolder=true}
  // a club named in the file name itself (HondurasAwayPesuni → Honduras), when exactly one club of the league fits
  if(!t){const fl=orBase(path).toLowerCase();const hit=lg.filter(x=>W(x.name).some(w=>w.length>=5&&fl.includes(w)));if(hit.length===1)t=hit[0]}
  // a folder named after a club the project doesn't have leaves the image unowned; otherwise the team whose own images sit here
  if(!t&&!clubFolder)t=T.find(t=>t.of&&t.of.pkg===pkg&&ofDirs(t).includes(dir))||T.find(t=>t.ofNew&&t.ofNew.dir===dir);
  if(!t){const num=toks.find(x=>/^\d{3,}$/.test(x));if(num)t=T.find(t=>+t.gameId===+num)}
  if(!t)t=byName(T,name);if(t)return{type:'team',x:t};
  if(!kind||kind==='logo'||kind==='emblem'){const c=byName(compsArr(),name);if(c)return{type:'comp',x:c}}return null}
// the plan for one image: where it goes, or why it can't
function orPlan(path){const kind0=orKind(path);const o=orOwner(path,kind0);if(!o)return{path,kind:kind0,note:'No team or competition matches its name or folder.'};
  if(o.type==='comp'){const c=o.x;if(!(c.ced&&c.ced.b64)&&!(c.of&&c.of.ced))return{path,kind:'logo',o,note:esc0(c.name)+' has no competition file to name a logo.'};
    if(S.images[c.emblem])return{path,kind:'logo',o,note:'No free slot: '+esc0(c.name)+'\'s competition file already names a logo.'};return{path,kind:'logo',o,ok:true}}
  const t=o.x,kind=kind0==='logo'?'emblem':kind0;if(!kind)return{path,kind:'',o,note:'Its name doesn\'t say which kind of image it is (crest, kit, manager photo, stadium or board).'};
  const nm=esc0(t.name);
  if(kind==='emblem')return S.images[t.emblem]?{path,kind,o,note:'No free slot: '+nm+'\'s team file already names a crest.'}:{path,kind,o,ok:true};
  if(kind==='manager')return S.images[t.managerPhoto]?{path,kind,o,note:'No free slot: '+nm+' already has a manager photo.'}:{path,kind,o,ok:true};
  if(kind==='stadium'){if(isNationalTeam(t))return{path,kind,o,note:nm+' is a national team: its team file has no stadium slot.'};return S.images[t.stadiumImg]?{path,kind,o,note:'No free slot: '+nm+' already has a stadium image.'}:{path,kind,o,ok:true}}
  if(kind==='sponsor'){const i=spOf(t).findIndex(id=>!S.images[id]);return i<0?{path,kind,o,note:'No free slot: all 3 sponsor boards of '+nm+' are taken.'}:{path,kind,o,ok:true,slot:i}}
  const want=orKitSlot(path),fam=/^GK/.test(want)?['GK 1st']:['1st','2nd','3rd'];const has=s=>{const k=(t.kits||[]).find(k=>k.slot===s);return !!(k&&S.images[k.img])};
  // its own slot first (a slot the game fills with its default kit counts as free); a variant kit only takes a free slot of its family
  if(orKitAlt(path)&&has(want)){const free=fam.filter(s=>!has(s));if(!free.length)return{path,kind,o,note:'A variant kit (second home or away, fourth): '+nm+'\'s team file has no free '+(fam.length===2?'goalkeeper':'outfield')+' kit slot for it.'}}
  const slot=[want,...fam.filter(s=>s!==want)].find(s=>!has(s));
  return slot?{path,kind,o,ok:true,slot}:{path,kind,o,note:'No free kit slot: '+nm+'\'s team file has all its '+(fam.length===2?'goalkeeper':'outfield')+' kits ('+fam.join(', ')+').'}}
const orWhere=p=>!p.o?'':p.o.type==='team'?`${OR_LABEL[p.kind]||'image'}${p.kind==='kit'&&p.slot?' '+p.slot:p.kind==='sponsor'&&p.slot!=null?' '+(p.slot+1):''} of <b>${esc(p.o.x.name)}</b>`:`logo of <b>${esc(p.o.x.name)}</b>`;
// Every image name a game file holds, by file name in lower case (the game finds an image by its name, in any folder): every team
// and competition file of the option file, whether or not its team or competition is exported, and the studio's own team and
// competition files, including those of teams and competitions kept without a code. The export still leaves out the images of
// what has no code (its file isn't written); this only keeps them off the health check's list.
async function orNamedBases(pkg){const out=new Set();const add=x=>{if(x)out.add(String(x).split(/[\\/]/).pop().toLowerCase())};
  const tedNames=b=>{try{const n=ofNames(TED.decrypt(TED.unb64(b)));[n.emblem,n.stadium,n.sp1,n.sp2,n.sp3,n.manager,...(n.kits||[])].forEach(add)}catch(e){}};
  const gf=OF_GF.get(pkg)||await ofGameFiles(pkg);Object.entries(gf||{}).forEach(([p,b])=>{if(/\.ted$/i.test(p))tedNames(b);else if(/\.ced$/i.test(p)){try{add(CED.parse(TED.unb64(b)).emblemFile)}catch(e){}}});
  Object.values(S.teds||{}).forEach(x=>{add(x.emblemFile);if(x.b64)tedNames(x.b64)});
  teamsArr().forEach(t=>{const n=t.of&&t.of.names;if(n)[n.emblem,n.stadium,n.sp1,n.sp2,n.sp3,n.manager,...(n.kits||[])].forEach(add)});
  compsArr().forEach(c=>{if(c.ced){add(c.ced.emblemFile);if(c.ced.b64){try{add(CED.parse(TED.unb64(c.ced.b64)).emblemFile)}catch(e){}}}});return out}
// the option file's images no file names, from a dry export plan (worked out once per build of the project)
// everything the image list depends on, as one string: the teams and competitions without their players, the marks and the
// ignore list. A change to players only (an ID, a number, a transfer) leaves it the same, so the list is not worked out again.
function orSig(){const m=orSig.m;if(m&&m.rev===Store.rev&&m.T===S.teams&&m.C===S.comps&&m.I===S.images)return m.v;
  const v=JSON.stringify([Object.values(S.teams).map(t=>{const {players,updatedAt,...r}=t;return r}),Object.values(S.comps).map(c=>{const {updatedAt,ced,...r}=c;return[r,!!(ced&&ced.b64),ced&&ced.emblemFile]}),S.settings.ofOrphan,S.settings.ofOrKind,Object.keys(S.images).length]);
  orSig.m={rev:Store.rev,T:S.teams,C:S.comps,I:S.images,v};return v}
function orList(){const pk=S.settings.ofPkg;if(!pk)return null;const k=pk.id+'|'+pk.builtAt;const R=S.ui.orph;
  if(!R||R.k!==k){if(!S.ui.orphBusy){S.ui.orphBusy=true;ofPlan('full',{dry:true,orphans:true}).then(async p=>{S.ui.orph={k,list:p.orphans,named:await orNamedBases(pk.id)}}).catch(e=>{S.ui.orph={k,list:[],err:e.message}}).finally(()=>{S.ui.orphBusy=false;if(location.hash==='#health'||location.hash==='#overview')rerender()})}return null}
  // kept until something it depends on changes (orSig): working out where each image could go takes about a second for a few hundred images
  const sig=orSig();const M=orList.m;if(M&&M.R===R&&M.sig===sig)return M.v;
  const st=S.settings.ofOrphan||{};const refs=new Set();const add=id=>{const i=id&&S.images[id];if(i&&i.ref)refs.add(i.ref)};
  // linked to any team or competition of the studio (with a code or not), or named by any game file (orNamedBases): never listed
  const P2=t=>{const P=(t.of&&t.of.paths)||{};return[P.emblem,P.manager,P.stadium,...(P.sponsors||[]),...(P.kits||[])]};const paths=new Set();
  teamsArr().forEach(t=>{add(t.emblem);add(t.managerPhoto);add(t.stadiumImg);spOf(t).forEach(add);(t.kits||[]).forEach(k=>add(k.img));P2(t).forEach(x=>x&&paths.add(x))});compsArr().forEach(c=>{add(c.emblem);const x=c.of&&c.of.paths&&c.of.paths.emblem;if(x)paths.add(x)});
  const nb=R.named||new Set(),named=p=>nb.has(p.split('/').pop().toLowerCase());
  const shown=R.list.filter(p=>!refs.has(ofRef(pk.id,p))&&!paths.has(p)&&!named(p));
  const v={err:R.err,all:shown,list:shown.filter(p=>!st[pk.id+'|'+p]).map(orPlan)};orList.m={R,sig,v};return v}
function orphHTML(L){const pk=S.settings.ofPkg;if(!pk)return '<p class="why">No option file in use.</p>';if(!L)return '<p class="why">Reading the option file…</p>';
  const head=`<p class="why">Images of the option file that no team or competition file names: the game never shows them, and ${S.settings.ofNoOrphans===false?'they are exported as they are ("Don\'t include images named by no file" is off on Import / Export → Export Option File)':'the export leaves them out ("Don\'t include images named by no file")'}. <b>Fix: link it</b> names the image in its team or competition file, found by the team folder it sits in and the option file makers' naming (Kits and Sala de Prensa folders, Home/Away/Third/GK, …STA stadium, …MAN manager, …LOG crest, …Press boards), in a free slot of its kind: a slot showing the PES default image counts as free and is switched to the image; an image already named in a slot is never replaced. With no free slot, choose <b>Delete</b> (always left out of the export) or <b>Ignore</b> (kept as the option file has it, hidden here).</p>`;
  if(L.err)return head+`<div class="warnbox" style="margin:0 14px 12px">${esc(L.err)}</div>`;if(!L.list.length)return head+'<p class="why">None left.</p>';
  const lim=S.ui.orMore?L.list.length:60;
  const row=p=>{const u=ofUrl(ofRef(pk.id,p.path)),e=esc(p.path);
    const open=p.o?(p.o.type==='team'?`<button class="sm" data-act="openTeamImg" data-id="${p.o.x.id}">Open team</button>`:`<button class="sm" data-act="tocComp" data-id="${p.o.x.id}">Open competition</button>`):'';
    return hcRow('note',esc(p.path.split('/').pop()),`<span style="word-break:break-all">${esc(ofDir(p.path))}</span><br>${p.ok?'Goes to the '+orWhere(p):'<b>Note:</b> '+p.note}`,
      `${p.ok?`<button class="sm primary" data-act="orAlloc" data-path="${e}" title="Names this image in its slot of the team or competition file (a slot showing the PES default image is switched to it)">Fix: link it</button>`:''}<button class="sm" data-act="orView" data-path="${e}">View</button>${open}${p.ok?'':`<button class="sm" data-act="orSet" data-v="del" data-path="${e}">Delete</button><button class="sm" data-act="orSet" data-v="ign" data-path="${e}">Ignore</button>`}`,
      {lead:`<input type="checkbox" class="orsel" value="${e}" aria-label="Select ${esc(p.path.split('/').pop())}" ${(S.ui.orSel||new Set()).has(p.path)?'checked':''}><button class="orth" data-act="orView" data-path="${e}" title="View ${e}"><img src="${esc(u)}" alt="" loading="lazy"></button>`,tip:p.path})};
  const marks=Object.keys(S.settings.ofOrKind||{}).filter(k=>k.startsWith(pk.id+'|')).length;
  const tools=`<div class="row" style="margin:0 14px 10px;gap:6px;flex-wrap:wrap"><span class="small"><b>Selected images are…</b></span>
    <button class="sm" data-act="orMark" data-k="manager" title="Finds the team whose manager the file name names, else by folder">Manager photos</button><button class="sm" data-act="orMark" data-k="stadium" title="Finds the team whose stadium the file name names, else by folder">Stadium images</button>
    <button class="sm" data-act="orMark" data-k="kit">Kits</button><button class="sm" data-act="orMark" data-k="emblem">Crests</button><button class="sm" data-act="orMark" data-k="sponsor">Sponsor boards</button>
    <span class="spacer"></span><button class="sm ghost" data-act="orSelAll">Select all shown</button><button class="sm ghost" data-act="orSelNone">Select none</button>${marks?`<button class="sm ghost" data-act="orUnmark">Forget my ${marks} mark${marks===1?'':'s'}</button>`:''}</div>`;
  return head+tools+`<div class="hc-rows">${L.list.slice(0,lim).map(row).join('')}${L.list.length>lim?hcMoreRow(L.list.length-lim,`<button class="sm" data-act="orMore">Show all ${L.list.length}</button>`):''}</div>`}
function orHeadBtns(L){if(!L||!L.list.length)return'';const ok=L.list.filter(p=>p.ok).length,no=L.list.length-ok;
  return (ok?`<button class="sm primary" data-act="orAllocAll" title="Gives every image whose team or competition is known to its free slot">Apply all suggested actions (${ok})</button>`:'')+(no?`<button class="sm" data-act="orAskRest">Delete or ignore the rest (${no})</button>`:'')}
// the image record for a package image: the existing one, or a reference to the package file (never a copy in the browser)
function orImg(path,kind,name){const pk=S.settings.ofPkg;const ref=ofRef(pk.id,path);const ex=Object.values(S.images).find(i=>i.ref===ref);if(ex)return ex.id;
  const sz=kindSize(kind)||[256,256];const m=(OF_MAN.get(pk.id)||[]).find(e=>e.path===path);
  const rec={id:uid(),kind,name:String(name||orBase(path)).slice(0,60),ref,w:kind==='kit'?2048:sz[0],h:kind==='kit'?2048:sz[1],size:m?+m.size||0:0,createdAt:Date.now(),of:path};saveImage(rec);return rec.id}
function orApply(p){if(!p||!p.ok)return false;const x=p.o.x;
  if(p.o.type==='comp'){const c=clone(S.comps[x.id]);c.emblem=orImg(p.path,'comp',c.name+' logo');saveComp(c);return true}
  const t=clone(S.teams[x.id]);if(!t)return false;
  if(p.kind==='emblem')t.emblem=orImg(p.path,'emblem',t.name+' crest');
  else if(p.kind==='manager')t.managerPhoto=orImg(p.path,'manager',t.name+' manager');
  else if(p.kind==='stadium')t.stadiumImg=orImg(p.path,'stadium',t.name+' stadium');
  else if(p.kind==='sponsor'){const a=spOf(t);a[p.slot]=orImg(p.path,'sponsor',t.name+' board '+(p.slot+1));t.sponsorImgs=a}
  else if(p.kind==='kit'){t.kits=t.kits||[];let k=t.kits.find(z=>z.slot===p.slot);if(!k){k=teamKit(t,p.slot);t.kits.push(k)}k.img=orImg(p.path,'kit',t.name+' '+p.slot)}else return false;
  saveTeam(t);return true}
const orFind=path=>{const L=orList();return L&&L.list.find(p=>p.path===path)};
const orDone=()=>{if(S.ui.tocSt){delete S.ui.tocSt.full;delete S.ui.tocSt.changes}S.ui.ofEst=null;rerender()};
// selecting rows, and telling the studio what the selected images are; their rows then show where each goes, ready to fix
document.addEventListener('change',e=>{const el=e.target;if(!el||!el.classList||!el.classList.contains('orsel'))return;const S2=S.ui.orSel||(S.ui.orSel=new Set());el.checked?S2.add(el.value):S2.delete(el.value)});
ACT.orAlloc=el=>{const p=orFind(el.dataset.path)||orPlan(el.dataset.path);if(!p.ok){toast(p.note.replace(/<[^>]+>/g,''),'err');return}
  histLabel('Health check: image allocated','Health',()=>orApply(p));closeModal();toast(p.path.split('/').pop()+' is now the '+orWhere(p).replace(/<[^>]+>/g,''),'ok');orDone()};
function orAskRest(rest){if(!rest.length)return;S.ui.orRest=rest.map(p=>p.path);
  modal(`<div class="mhead"><h2>${rest.length} image${rest.length===1?'':'s'} can't be allocated</h2></div><p class="small">Most have no free slot of their kind in their team or competition file. <b>Delete</b> leaves them out of every export; <b>Ignore</b> keeps them as the option file has them and hides them here.</p>
    <div class="small" style="max-height:260px;overflow:auto;margin:8px 0">${rest.slice(0,300).map(p=>`<div style="margin:3px 0"><b>${esc(p.path.split('/').pop())}</b> <span class="muted">${p.note}</span></div>`).join('')}${rest.length>300?`<div class="muted">and ${rest.length-300} more</div>`:''}</div>
    <div class="row end"><button data-act="close">Decide later</button><button data-act="orRest" data-v="ign">Ignore them</button><button class="danger" data-act="orRest" data-v="del">Delete them</button></div>`)}
const orMark=(paths,v)=>{const pk=S.settings.ofPkg;const st=S.settings.ofOrphan||(S.settings.ofOrphan={});paths.forEach(p=>{st[pk.id+'|'+p]=v});saveSettings()};
ACT.orSet=el=>{orMark([el.dataset.path],el.dataset.v);closeModal();toast(el.dataset.path.split('/').pop()+(el.dataset.v==='del'?' is left out of every export':' is ignored'),'ok');orDone()};
ACT.orOpen=el=>{closeModal();ACT.openTeamImg(el)};
// the image at full size, where it would go (or why it can't), and a jump to its team or competition
ACT.orView=el=>{const pk=S.settings.ofPkg;if(!pk)return;const path=el.dataset.path;const p=orFind(path)||orPlan(path);const e=esc(path);const m=(OF_MAN.get(pk.id)||[]).find(x=>x.path===path);
  const open=p.o?(p.o.type==='team'?`<button data-act="orOpen" data-id="${p.o.x.id}">Open ${esc(p.o.x.name)}</button>`:`<button data-act="tocComp" data-id="${p.o.x.id}">Open ${esc(p.o.x.name)}</button>`):'';
  modal(`<div class="mhead"><h2>${esc(path.split('/').pop())}</h2></div><div class="imgview"><img src="${esc(ofUrl(ofRef(pk.id,path)))}" alt="${e}"></div>
    <p class="small muted" style="margin:8px 0 0">From the option file: ${e}${m&&m.size?' · '+kb(+m.size):''}. Named by no team or competition file.</p>
    <p class="small" style="margin:4px 0 0">${p.ok?'Allocate makes it the '+orWhere(p)+'.':'<span class="sev warn">Note</span> '+p.note}</p>
    <div class="row end" style="margin-top:12px"><button data-act="close">Close</button>${open}${p.ok?`<button class="primary" data-act="orAlloc" data-path="${e}">Allocate</button>`:`<button data-act="orSet" data-v="ign" data-path="${e}">Ignore</button><button class="danger" data-act="orSet" data-v="del" data-path="${e}">Delete</button>`}</div>`,true)};
/* ================= Sources in order: a dot per source on every task ================= */
// RULE (rule book, "Sources in order"): free sources first (green), then Claude's own knowledge (yellow), then Claude web search
// (red, only when it is switched on). Each task records the sources it actually used, in that order, and shows one dot per source at
// the far right of its row; a task still waiting shows the source it starts with.
const SRC_DOT={free:['free','Free sources'],claude:['claude','Claude\'s own knowledge'],web:['web','Claude web search']};
const SRC_ORDER=['free','claude','web'];
// with two jobs running, a Claude or web dot goes to the asked job and a free-source dot to the other one
const stageJob=k=>{const R=[...RUN_JOBS];return (k==='free'?R.find(j=>!j.asked):R.find(j=>j.asked))||R[0]||null};
function jobStage(k){const j=CUR_JOB||stageJob(k);if(!j||!SRC_DOT[k])return;const st=j.stages||(j.stages=[]);if(st.includes(k))return;st.push(k);st.sort((a,b)=>SRC_ORDER.indexOf(a)-SRC_ORDER.indexOf(b));jobSave(j)}
// a call to a free source's API marks the task green
{const _f=window.fetch.bind(window);window.fetch=(u,...a)=>{const url=typeof u==='string'?u:(u&&u.url)||'';
  if(/^\/?api\/(efootball|fc|fifa|tm|wp|tsdb|wd|gh|logo|image)\b/.test(url))jobStage('free');return _f(u,...a)}}
const FREE_JOBS=new Set(['free','freePlayers','ef','efPlayers','efImages','tmInfo','compPull','fcPlayers','fifaTeam','freeArt','logos']);
// THE DOTS, REVIEWED (the user, 2026-11-28: "review the colored dots"). A waiting task showed a yellow (Claude) dot for every
// Live update job, because the list of free job types was never given the types Live update uses now: it promised Claude for
// work that never asks it. The first source is told from how the job came in: not asked of Claude → free sources, always;
// asked → the free sources first unless the job is Claude only.
const CLAUDE_FIRST=new Set(['ratings','details','kits','compCheck','comp','intl','nlFind','plTeam','dupClubs']);
function jobPlan(j){if(!j.asked||FREE_JOBS.has(j.type))return['free'];if(j.claudeOnly||CLAUDE_FIRST.has(j.type)&&!efOn())return['claude'];return j.type==='team'||j.type==='live'||j.type==='compFree'?['free','claude']:['claude']}
function jobDots(j){const st=(j.stages&&j.stages.length?j.stages:j.status==='queued'?jobPlan(j).slice(0,1):[]).filter(k=>k!=='web'||webAllowed());
  // the source in use flashes, and only while the task runs; a queued task's first source is dimmed; finished tasks keep steady dots
  const run=j.status==='running',wait=j.status==='queued';
  return st.map((k,i)=>{const live=run&&i===st.length-1,lab=SRC_DOT[k][1]+(live?', in use':'');
    return `<span class="sdot ${SRC_DOT[k][0]}${live?' live':wait?' wait':''}" role="img" aria-label="${lab}" title="${lab}"></span>`}).join('')}
// with web search switched off, nothing offers or starts a web search
{const _c=ACT.updCmd;ACT.updCmd=el=>{if(S.settings.aiWeb==='off'){toast('Web search is off (Claude settings), so no web-search command is made.','err');return}return _c(el)}}
{const _jr=jobRowHTML;jobRowHTML=j=>_jr(j).replace(/<\/tr>\s*$/,`<td class="srcdots" style="text-align:right;white-space:nowrap;width:1%">${jobDots(j)}</td></tr>`)}
