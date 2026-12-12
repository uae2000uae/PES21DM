// PES 2021 Option Studio: the CLAUDE bucket, the Ask Claude table and the router of every job (the user, 2026-11-25).
// The parts are one program in one global scope, loaded in order by index.html; this file wraps queueAdd, aiText and extBoot.
"use strict";
/* ================= Bucket 4 of 4: Claude, only when asked =================
   "no automatic claude triggers. make 'ask claude' appear only in Process and review once a job is not completed from free
   sources." Three parts:

   1 THE TABLE (Process and Review → Ask Claude). One row per thing waiting for an answer the free buckets did not give:
       squad     a team's players no free source has                     Ask Claude → a team job (Claude only)
       details   players' details and ratings still missing              Ask Claude → details and ratings jobs
       comp      a competition's teams the free lists don't have         Ask Claude → a team-list job
       manager   coach, stadium, formation and playstyle                 Ask Claude → a team job (manager part)
       lookup    a look-up the free sources couldn't settle              Ask Claude → the same look-up, with Claude
       kits      a team's kits the free kit store has no image for       Ask Claude → a kits job (colours and sponsors)
     and what has no free source at all, which is put here directly ("bypass the free sources"):
       newteam   a team that is not in the project and no free source has  Ask Claude → a team draft
       newcomp   a competition that is not in the project                Ask Claude → a competition draft
       intl      this season's international competitions                Ask Claude → the international search
     and images, which never go to Claude ("remove claude from this flow"):
       crest     a team crest no image source has                        Create and edit → the studio draws one and
       logo      a competition logo no image source has                    opens it (emblem maker / the competition)
     Kept in this browser (localStorage 'pes21.freeMiss', as the list it grew from): it is not part of the project.

   2 THE ROUTER (queueAdd). Every job passes here before it is queued. A job that was not asked for in the table is turned
     into Live update jobs for the free buckets (app-buckets.js), and what only Claude can do becomes a row of the table.
     Old job types saved in a queue are routed the same way when the studio opens.

   3 THE GUARD (aiText). Claude answers only inside a job that carries asked:true, which only the table sets, or from a
     button that is itself a question to Claude and runs no job (Claude: suggest colours). Anything else is refused. */

// ---- 1. the table
const ASK=(()=>{try{return JSON.parse(localStorage.getItem('pes21.freeMiss')||'{}')}catch(e){return{}}})();
/* THE TABLE SURVIVES A REFRESH (the user, 2026-11-28: "additional actions still get removed when i refresh the page").
   It was kept only in this browser's own storage, written with a silent try: when that storage is full (it also holds every
   look-up's answers) the write fails without a word and the rows are gone at the next refresh. And a row was deleted for good
   the moment its check said "not true now", also while the project and the option file were still loading. Now:
   1 the table is also saved with the project, as a record of its own ('ask' in the settings collection), so it comes back
     after a refresh, in any browser, online or not. The newer of the two copies is used when the studio opens (askLoad).
   2 a row that is not true right now is only left out of the list. It is deleted when what it is about is gone (the team or
     competition no longer exists, a new competition or team is now in the project), when you dismiss or ask it, or after 45
     days out of the list. Nothing is deleted before the project has loaded. */
let ASK_AT=(()=>{try{return +localStorage.getItem('pes21.freeMiss.at')||0}catch(e){return 0}})();
const askSave=()=>{ASK_AT=Date.now();try{localStorage.setItem('pes21.freeMiss',JSON.stringify(ASK));localStorage.setItem('pes21.freeMiss.at',String(ASK_AT))}catch(e){}
  try{if(S._booted&&!S._loadFailed){let rows=ASK;if(JSON.stringify(rows).length>200000){rows={};Object.entries(ASK).sort((a,b)=>(b[1].at||0)-(a[1].at||0)).slice(0,400).forEach(([k,m])=>{rows[k]=m})}Store.put('settings',{id:'ask',at:ASK_AT,rows})}}catch(e){}};
// when the project loads: the copy saved with it replaces this browser's when it is newer
function askLoad(recs){const a=(recs||[]).find(x=>x&&x.id==='ask');if(!a||!a.rows||!(+a.at>ASK_AT))return;
  Object.keys(ASK).forEach(k=>delete ASK[k]);Object.assign(ASK,a.rows);ASK_AT=+a.at;try{localStorage.setItem('pes21.freeMiss',JSON.stringify(ASK));localStorage.setItem('pes21.freeMiss.at',String(ASK_AT))}catch(e){}}
let ASK_NEW=0;// rows added since the last message, so one command says it once
function askAdd(m){const k=m.kind+'|'+m.teamId,o=ASK[k];if(!o)ASK_NEW++;
  if(o&&m.ids)m.ids=[...new Set([...(o.ids||[]),...m.ids])];if(o&&m.keys)m.keys=[...new Set([...(o.keys||[]),...m.keys])];if(o&&m.gaps)m.gaps=Object.assign({},o.gaps,m.gaps);
  ASK[k]=Object.assign({},o,m,{at:Date.now()});askSave();if(typeof navBadges==='function')navBadges()}
const askGaps=(m,p)=>playerGaps(p).filter(g=>g!=='number'&&(!m.gaps||!m.gaps[p.id]||m.gaps[p.id].includes(g)));
const ASK_IMG=new Set(['crest','logo']);
// the rows still true now (the team exists and still misses it); the others are dropped
function askLive(){const out=[];if(!S._booted||S._loadFailed)return out;let ch=false;const drop=k=>{delete ASK[k];ch=true};
  // not true right now: left out of the list, and deleted only after 45 days of that (it can be true again once more has loaded)
  const hide=(k,m)=>{if(!m.hid){m.hid=Date.now();ch=true}else if(Date.now()-m.hid>45*864e5)drop(k)},show=m=>{if(m.hid){delete m.hid;ch=true}};
  for(const [k,m] of Object.entries(ASK)){
    if(m.kind==='comp'||m.kind==='logo'){const c=S.comps[m.compId];if(!c){drop(k);continue}if((m.kind==='comp'&&!emptyComps().includes(c))||(m.kind==='logo'&&!missLogo(c))){hide(k,m);continue}show(m);out.push({k,m,t:{id:c.id,name:c.name},ps:[],comp:c});continue}
    if(m.kind==='newcomp'){if(compsArr().some(c=>norm(c.name)===norm(m.name))){drop(k);continue}out.push({k,m,t:{id:'',name:m.name},ps:[]});continue}
    if(m.kind==='newteam'){if(!m.virtual||teamsArr().some(t=>norm(t.name)===norm(m.name))){drop(k);continue}out.push({k,m,t:{id:'',name:m.name},ps:[]});continue}
    if(m.kind==='intl'){out.push({k,m,t:{id:'',name:'International competitions'},ps:[]});continue}
    if(m.kind==='lookup'){if(!(m.ids||m.keys||[]).length){drop(k);continue}out.push({k,m,t:{id:'',name:m.name||'Look-up'},ps:[]});continue}
    const t=S.teams[m.teamId];if(!t){drop(k);continue}
    if(m.kind==='details'){const ps=(t.players||[]).filter(p=>(m.ids||[]).includes(p.id)&&askGaps(m,p).length);if(!ps.length){hide(k,m);continue}show(m);out.push({k,m,t,ps});continue}
    if(m.kind==='crest'&&!missCrest(t)){hide(k,m);continue}
    if(m.kind==='kits'&&!missKits(t)){hide(k,m);continue}
    if(m.kind==='manager'&&!missCoach(t)&&(t.stadium||isNationalTeam(t))&&t.formation){hide(k,m);continue}
    show(m);out.push({k,m,t,ps:[]})}
  if(ch)askSave();return out.sort((a,b)=>b.m.at-a.m.at)}
// the Claude jobs a row becomes; every one carries asked:true (the guard lets only those through)
function askJobs(x){const season=S.settings.season,t=x.t,m=x.m;const A=j=>Object.assign(j,{asked:true,season});
  switch(m.kind){
    case 'comp':return[A({type:'compCheck',compId:m.compId,label:'Teams: '+t.name})];
    case 'squad':return[A({type:'team',teamId:t.id,parts:['roster','transfers','newStats','bio'],claudeOnly:true,label:'Claude: players for '+t.name})];
    case 'manager':return[A({type:'team',teamId:t.id,parts:['manager'],claudeOnly:true,label:'Claude: manager and stadium of '+t.name})];
    case 'kits':return[A({type:'kits',teamId:t.id,label:'Kits: '+t.name})];
    case 'newteam':return[A({type:'team',virtual:m.virtual,parts:['roster','newStats','bio','styles','manager','kits'],claudeOnly:true,label:m.name+' (new team)'})];
    case 'newcomp':return[A({type:'comp',name:m.name,country:m.country||'',squads:m.squads!==false,stats:m.stats!==false,label:m.name})];
    case 'intl':return[A({type:'intl',full:m.full!==false,label:'International competitions ('+season+')'})];
    case 'lookup':return[A(Object.assign({type:m.job,label:m.name||'Look-up'},m.ids?{ids:m.ids}:{},m.keys?{keys:m.keys}:{}))];
    case 'details':{const jobs=[];const dg=x.ps.filter(p=>detailGaps(p).length).map(p=>p.id);if(dg.length)jobs.push(A({type:'details',ids:dg,label:t.name}));
      const un=x.ps.filter(unrated).map(p=>p.id);if(un.length)jobs.push(A({type:'ratings',ids:un,label:'Claude: ratings for '+t.name}));return jobs}
    default:return[]}}
const askWhat=x=>{const m=x.m,w=m.why?' ('+esc(m.why)+')':'';
  switch(m.kind){
    case 'comp':return'Its teams this season'+w;case 'squad':return'Its players'+w;case 'manager':return'Coach, stadium, formation and playstyle'+w;
    case 'kits':return'Kit colours and sponsors: the free kit store has no image for every kit';case 'newteam':return'A new team: no free source has it'+w;case 'newcomp':return'A new competition: its teams'+(m.squads!==false?', and every team drafted':'')+'. No free source builds one';
    case 'intl':return'This season\'s competitions for national teams, with the teams taking part. No free source lists them';
    case 'lookup':return esc(m.what||'A look-up the free sources could not settle')+' ('+(m.ids||m.keys||[]).length+')';
    case 'crest':return'No image source has its crest';case 'logo':return'No image source has its logo';
    default:{const g={};x.ps.forEach(p=>askGaps(m,p).forEach(k=>g[k]=(g[k]||0)+1));return hcPl(x.ps.length,'player')+' still missing '+esc(Object.entries(g).map(([k,c])=>c+' '+k).join(', '))}}};
function askHTML(){const L=askLive();if(!L.length)return'';const C=L.filter(x=>!ASK_IMG.has(x.m.kind)),all=askCombine(C);
  const btn=x=>ASK_IMG.has(x.m.kind)?`<button class="sm" data-act="askCreate" data-k="${esc(x.k)}" title="The studio draws a ${x.m.kind==='crest'?'crest from the team\'s short name and colours and opens it in the emblem maker':'logo from the competition\'s short name and opens the competition'} for you to change. Claude is not asked.">Create and edit</button>`
    :`<button class="sm" data-act="askClaude" data-k="${esc(x.k)}">Ask Claude</button>`;
  return `<div class="card" id="ask-claude" style="margin-bottom:16px"><div class="row"><div><h2 style="margin:0">Ask Claude</h2><p class="small muted" style="margin:4px 0 0">What the free sources did not have, and what only Claude can do. Nothing here is sent until you press a button; Claude's answers come back to this page to review${C.length?': '+estLine(all):''}. A crest or logo no source has is never asked of Claude: <b>Create and edit</b> draws one for you to change.</p></div><span class="spacer"></span>
    <button class="sm ghost" data-act="askDropAll">Dismiss all</button>${C.length?`<button class="sm primary" data-act="askClaudeAll">Ask Claude for all ${C.length}</button>`:''}</div>
    <div class="tw" style="max-height:340px;margin-top:8px"><table><thead><tr><th scope="col">For</th><th scope="col">What is asked</th><th scope="col">Since</th><th scope="col"></th></tr></thead><tbody>${L.map(x=>`<tr><td><b>${esc(x.t.name)}</b></td><td class="small">${askWhat(x)}</td><td class="small muted">${esc(new Date(x.m.at).toLocaleString([],{dateStyle:'short',timeStyle:'short'}))}</td>
      <td style="white-space:nowrap">${btn(x)} <button class="sm ghost" data-act="askDrop" data-k="${esc(x.k)}" aria-label="Dismiss ${esc(x.t.name)}">Dismiss</button></td></tr>`).join('')}</tbody></table></div></div>`}
/* ----- Ask Claude for all: one task per type (the user, 2026-12-08) -----
   "in process and review, combine similar types if requests into one, so that the app sends it to claude in one go for each
   type. make the 'ask claude for all' dose that, don't change the table."
   The table and each row's own Ask Claude button stay as they are. Ask Claude for all groups the rows by what is asked and
   queues ONE task per type; each task asks for everything of its type together:
     comp      the team lists of every competition                 one request (ASK_N.comps competitions fit a reply); a batch each
     manager   coach, stadium, formation and playstyle of every team one request (ASK_N.managers teams)
     kits      kit colours and sponsors of every team              one request (ASK_N.kits teams)
     details   the missing details of every player                  one task (the reply holds 10 players, as before)
     ratings   the ratings of every unrated player                  one task (6 players a reply, as before)
     lookup    every look-up of the same kind                       one task
     squad, newteam   whole squads                                  one task; a squad fills a reply, so one request a team
     newcomp, intl    one of a kind already
   More than fits one reply is sent in as few requests as fit, inside the same task. A row Claude gave no answer for goes
   back into the table with why, so nothing is lost; a type with one row is asked as that row's own button asks it. */
const ASK_N={comps:5,managers:30,kits:15};
function askCombine(L){const season=S.settings.season,A=j=>Object.assign(j,{asked:true,season}),by=(...k)=>L.filter(x=>k.includes(x.m.kind)),jobs=[];
  const one=(rows,make)=>{if(rows.length===1)jobs.push(...askJobs(rows[0]));else if(rows.length>1)jobs.push(A(make(rows)))};
  one(by('comp'),R=>({type:'askComps',compIds:R.map(x=>x.m.compId),label:'Claude: teams of '+hcPl(R.length,'competition')}));
  one(by('squad','newteam'),R=>({type:'askSquads',teams:R.map(x=>x.m.kind==='newteam'?{virtual:x.m.virtual,name:x.m.name}:{teamId:x.t.id}),label:'Claude: players for '+hcPl(R.length,'team')}));
  one(by('manager'),R=>({type:'askManagers',teamIds:R.map(x=>x.t.id),label:'Claude: manager and stadium of '+hcPl(R.length,'team')}));
  one(by('kits'),R=>({type:'askKits',teamIds:R.map(x=>x.t.id),label:'Claude: kits of '+hcPl(R.length,'team')}));
  {const D=by('details'),dg=[...new Set(D.flatMap(x=>x.ps.filter(p=>detailGaps(p).length).map(p=>p.id)))],un=[...new Set(D.flatMap(x=>x.ps.filter(unrated).map(p=>p.id)))];
    const nm=D.length===1?D[0].t.name:hcPl(D.length,'team');
    if(dg.length)jobs.push(A({type:'details',ids:dg,label:nm}));if(un.length)jobs.push(A({type:'ratings',ids:un,label:'Claude: ratings for '+nm}))}
  {const G=new Map();by('lookup').forEach(x=>{const g=G.get(x.m.job)||{n:0,ids:[],keys:[],name:x.m.name};g.n++;g.ids.push(...(x.m.ids||[]));g.keys.push(...(x.m.keys||[]));G.set(x.m.job,g)});
    G.forEach((g,job)=>jobs.push(A(Object.assign({type:job,label:g.name||'Look-up'},g.ids.length?{ids:[...new Set(g.ids)]}:{},g.keys.length?{keys:[...new Set(g.keys)]}:{}))))}
  by('newcomp','intl').forEach(x=>jobs.push(...askJobs(x)));return jobs}
// Claude's kits for a team, onto a copy of it (as the one-team kit check does)
function askKitsInto(inc,r){if(r.stadium&&!inc.stadium)inc.stadium=r.stadium;if(Array.isArray(r.colors)&&r.colors.length>=2&&r.colors.every(isHex))inc.colors=r.colors.slice(0,2);let n=0;
  (Array.isArray(r.kits)?r.kits:[]).forEach(k=>{if(!k||!KIT_SLOTS.includes(k.slot))return;let ex=(inc.kits=inc.kits||[]).find(x=>x.slot===k.slot);if(!ex){ex=teamKit(inc,k.slot);inc.kits.push(ex)}
    ['shirt','second','shorts','socks','numberColor'].forEach(c=>{if(isHex(k[c]))ex[c]=k[c]});if(COLLARS.includes(k.collar))ex.collar=k.collar;if(k.sponsor)ex.sponsor=k.sponsor;n++});return n}
const askRows=r=>Array.isArray(r)?r:(r&&Array.isArray(r.teams)?r.teams:r&&Array.isArray(r.competitions)?r.competitions:[]);
const askStop=signal=>{if(signal&&signal.aborted)throw new DOMException('Stopped','AbortError')};
// one request for the things of one type: `groups` of what fits a reply, each asked once; back(x, why) returns a row to the table
async function askMany(j,signal,items,per,what,each){const G=chunk(items,per);progSetTotal(G.length);let done=0;jobProg(j,0,items.length,what);
  for(const g of G){askStop(signal);await each(g);done+=g.length;jobProg(j,done,items.length,what)}}
JOB_RUN.askKits=async(j,signal)=>{const season=j.season||S.settings.season,T=(j.teamIds||[]).map(id=>S.teams[id]).filter(Boolean);if(!T.length){aiLog('  No team left to ask about');return}
  const inc={},miss=[];aiLog('Asking Claude for the kits of '+hcPl(T.length,'team')+'…');
  await askMany(j,signal,T,ASK_N.kits,'teams',async g=>{
    const r=await aiJSON(`For eFootball PES 2021, give the ${season} kits of each of these teams.\nTeams:\n${JSON.stringify(g.map((t,i)=>({key:'t'+i,name:t.name,country:t.country||undefined,competition:compName(t.compId)||undefined})))}\nReply with JSON only: {"teams":[{"key":"t0","stadium":"","colors":["#rrggbb","#rrggbb"],"kits":[{"slot":"1st","shirt":"#rrggbb","second":"#rrggbb","shorts":"#rrggbb","socks":"#rrggbb","numberColor":"#rrggbb","collar":"one of ${COLLARS.join(', ')}","sponsor":"main shirt sponsor"}]}],"knowledgeNote":"how current this is"}. One object per team, with its "key". Slots: ${KIT_SLOTS.join(', ')}. Use the most recent kits you know; leave a team's "kits" empty rather than guess.`,signal);
    if(r&&r.knowledgeNote)aiLog('  Note: '+r.knowledgeNote);const R=askRows(r);
    g.forEach((t,i)=>{const k=R.find(x=>x&&x.key==='t'+i),x=clone(t);if(k&&askKitsInto(x,k))inc[x.id]=x;else miss.push(t)})});
  miss.forEach(t=>askAdd({kind:'kits',teamId:t.id,why:'Claude had no kits for it'}));const n=Object.keys(inc).length;
  aiLog('  Kits for '+n+' of '+T.length+' teams'+(miss.length?'; back in the Ask Claude table: '+miss.map(t=>t.name).join(', '):''));
  if(n)finishBatch(batchFromData({teams:inc,comps:{}},{title:'Claude: kits of '+hcPl(n,'team')+' ('+season+')',source:'Claude',removeMissing:false,teamScope:[]}))};
JOB_RUN.askManagers=async(j,signal)=>{const season=j.season||S.settings.season,T=(j.teamIds||[]).map(id=>S.teams[id]).filter(Boolean);if(!T.length){aiLog('  No team left to ask about');return}
  const inc={},miss=[];aiLog('Asking Claude for the manager, stadium, formation and playstyle of '+hcPl(T.length,'team')+'…');
  await askMany(j,signal,T,ASK_N.managers,'teams',async g=>{
    const r=await aiJSON(`For an eFootball PES 2021 option-file update, season ${season}, give the current manager (head coach), home stadium, usual formation and team playstyle of each of these teams.\nTeams:\n${JSON.stringify(g.map((t,i)=>({key:'t'+i,name:t.name,country:t.country||undefined,competition:compName(t.compId)||undefined})))}\nReply with JSON only: {"teams":[{"key":"t0","manager":{"name":"","nat":"","age":0},"stadium":"","formation":"one of ${FORMATIONS.join(', ')}","playstyle":"one of ${PLAYSTYLES.join(', ')}"}],"knowledgeNote":"how current this is"}. One object per team, with its "key". Leave out what you cannot confirm rather than guess.`,signal);
    if(r&&r.knowledgeNote)aiLog('  Note: '+r.knowledgeNote);const R=askRows(r);
    g.forEach((t,i)=>{const k=R.find(x=>x&&x.key==='t'+i),x=clone(t);let n=0;if(k){
        if(k.manager&&k.manager.name){x.manager={name:String(k.manager.name),nat:k.manager.nat||(x.manager&&x.manager.nat)||'',age:+k.manager.age||(x.manager&&x.manager.age)||''};n++}
        if(k.stadium&&!x.stadium&&!isNationalTeam(x)){x.stadium=String(k.stadium);n++}if(FORMATIONS.includes(k.formation)){x.formation=k.formation;n++}if(PLAYSTYLES.includes(k.playstyle)){x.playstyle=k.playstyle;n++}}
      if(n)inc[x.id]=x;else miss.push(t)})});
  miss.forEach(t=>askAdd({kind:'manager',teamId:t.id,why:'Claude had no answer for it'}));const n=Object.keys(inc).length;
  aiLog('  Answers for '+n+' of '+T.length+' teams'+(miss.length?'; back in the Ask Claude table: '+miss.map(t=>t.name).join(', '):''));
  if(n)finishBatch(batchFromData({teams:inc,comps:{}},{title:'Claude: manager and stadium of '+hcPl(n,'team')+' ('+season+')',source:'Claude',removeMissing:false,teamScope:[]}))};
JOB_RUN.askComps=async(j,signal)=>{const season=j.season||S.settings.season,C=(j.compIds||[]).map(id=>S.comps[id]).filter(Boolean);if(!C.length){aiLog('  No competition left to ask about');return}
  let got=0;const miss=[];aiLog('Asking Claude for the teams of '+hcPl(C.length,'competition')+'…');
  await askMany(j,signal,C,ASK_N.comps,'competitions',async g=>{
    const r=await aiJSON(`List the clubs taking part in each of these competitions for season ${season}, for an eFootball PES 2021 option-file update.\nCompetitions:\n${JSON.stringify(g.map((c,i)=>({key:'c'+i,name:c.name,country:c.country||undefined})))}\nReply with JSON only: {"competitions":[{"key":"c0","competition":{"name":"official name","short":"short name","country":"","type":"League or Cup"},"teams":[{"name":"official club name","short":"3-letter code","country":"","stadium":"","league":"the club's domestic league this season"}],"knowledgeNote":"one short sentence on how current this list is"}]}. One object per competition, with its "key" and EVERY club taking part.`,signal);
    const R=askRows(r);
    for(let i=0;i<g.length;i++){const c=g[i],k=R.find(x=>x&&x.key==='c'+i);if(!k||!Array.isArray(k.teams)||!k.teams.length||!S.comps[c.id]){miss.push(c);continue}aiLog('  '+c.name+': '+k.teams.length+' teams');compCheckApply(c,k,season);got++}});
  miss.forEach(c=>askAdd({kind:'comp',teamId:'c:'+c.id,compId:c.id,why:'Claude had no list for it'}));
  aiLog('  Team lists for '+got+' of '+C.length+' competitions'+(miss.length?'; back in the Ask Claude table: '+miss.map(c=>c.name).join(', '):''))};
// whole squads: a squad fills a reply (and may need a second one to finish), so the task asks team by team and leaves one batch.
// Stopped part-way, what is done goes to Process and Review and the task keeps only the teams still to ask.
const ASK_SQUAD_PARTS=['roster','transfers','newStats','bio'],ASK_NEWTEAM_PARTS=['roster','newStats','bio','styles','manager','kits'];
JOB_RUN.askSquads=async(j,signal)=>{const season=j.season||S.settings.season,L=(j.teams||[]).filter(x=>x&&(S.teams[x.teamId]||x.virtual));if(!L.length){aiLog('  No team left to ask about');return}
  const inc={},bad=[];let i=0,stop=null;progSetTotal(L.length);jobProg(j,0,L.length,'teams');
  const flush=()=>{const n=Object.keys(inc).length;if(n)finishBatch(batchFromData({teams:inc,comps:{}},{title:'Claude: players for '+hcPl(n,'team')+' ('+season+')',source:'Claude',removeMissing:true,teamScope:Object.keys(inc)}))};
  for(;i<L.length;i++){if(signal.aborted){stop=new DOMException('Stopped','AbortError');break}const x=L[i],base=S.teams[x.teamId]||x.virtual;
    try{const t=await draftTeam(base,new Set(x.virtual?ASK_NEWTEAM_PARTS:ASK_SQUAD_PARTS),season,signal);inc[t.id]=t}
    catch(e){if(e.name==='AbortError'||signal.aborted){stop=e;break}aiLog('  '+base.name+': '+(e.message||e));bad.push([x,base,e.message||String(e)])}
    jobProg(j,i+1,L.length,'teams')}
  bad.forEach(([x,base,why])=>askAdd(x.virtual?{kind:'newteam',teamId:'v:'+norm(base.name),name:base.name,virtual:x.virtual,why}:{kind:'squad',teamId:base.id,why}));
  flush();if(stop){j.teams=L.slice(i);throw stop}
  aiLog('  Squads for '+Object.keys(inc).length+' of '+L.length+' teams'+(bad.length?'; back in the Ask Claude table: '+bad.map(b=>b[1].name).join(', '):''))};
Object.assign(JOB_KIND,{askKits:'Kits',askManagers:'Teams',askComps:'Teams',askSquads:'Team'});
// the Claude requests of the combined tasks, for the estimate
{const _jr=jobRequests;jobRequests=j=>{switch(j.type){
  case 'askKits':return Math.ceil((j.teamIds||[]).length/ASK_N.kits);case 'askManagers':return Math.ceil((j.teamIds||[]).length/ASK_N.managers);case 'askComps':return Math.ceil((j.compIds||[]).length/ASK_N.comps);
  case 'askSquads':return(j.teams||[]).reduce((n,x)=>n+_jr({type:'team',teamId:x.teamId,virtual:x.virtual,parts:x.virtual?ASK_NEWTEAM_PARTS:ASK_SQUAD_PARTS}),0);
  case 'details':return _jr(j)||Math.ceil((j.ids||[]).length/10);default:return _jr(j)}}}
function askSendAll(L){const jobs=askCombine(L);L.forEach(x=>delete ASK[x.k]);askSave();
  if(jobs.length){queueAdd(jobs);toast('Queued '+hcPl(jobs.length,'Claude task')+', one for each kind of request. The answers come to Process and Review.','ok')}else rerender()}
function askSend(L){const jobs=L.flatMap(askJobs);L.forEach(x=>delete ASK[x.k]);askSave();
  if(jobs.length){queueAdd(jobs);toast('Queued '+hcPl(jobs.length,'Claude job')+'. The answers come to Process and Review.','ok')}else rerender()}
ACT.askClaude=el=>askSend(askLive().filter(x=>x.k===el.dataset.k&&!ASK_IMG.has(x.m.kind)));
ACT.askClaudeAll=async()=>{const L=askLive().filter(x=>!ASK_IMG.has(x.m.kind));if(!L.length){toast('Nothing here is for Claude','ok');return}
  const J=askCombine(L);
  if(!await ask('Ask Claude?',`Claude is asked for ${hcPl(L.length,'row')} in ${hcPl(J.length,'task')}, one for each kind of request: ${estLine(J)}.<ul class="small">${J.map(j=>`<li>${esc(j.label||j.type)}</li>`).join('')}</ul>The answers come to Process and Review for you to accept; what Claude has no answer for goes back into this table.`,'Ask Claude'))return;askSendAll(askLive().filter(x=>L.some(y=>y.k===x.k)))};
ACT.askDrop=el=>{delete ASK[el.dataset.k];askSave();rerender()};
ACT.askDropAll=async()=>{const n=Object.keys(ASK).length;if(!n)return;if(!await ask('Dismiss all?',`${hcPl(n,'row')} ${n===1?'is':'are'} taken off the list. Nothing in your project changes; a later Live update lists again what is still missing.`,'Dismiss all',true))return;
  Object.keys(ASK).forEach(k=>delete ASK[k]);askSave();rerender()};
// Create and edit: the studio draws the image (no source, no Claude), saves it on the team or competition, and opens it to change
ACT.askCreate=async el=>{const x=askLive().find(y=>y.k===el.dataset.k);if(!x){toast('That row is no longer on the list','err');rerender();return}
  try{if(x.m.kind==='crest'){const t=S.teams[x.t.id];await histLabelAsync('Crest made for '+t.name,'Edit',async()=>{await genCrest(t);saveTeam(t)});delete ASK[x.k];askSave();
      toast(t.name+' has a crest made by the studio. Change it here, then Save.','ok');ACT.emblemFor({dataset:{team:t.id}})}
    else{const c=S.comps[x.comp.id];await histLabelAsync('Logo made for '+c.name,'Edit',async()=>{await genCompLogo(c);saveComp(c)});delete ASK[x.k];askSave();
      toast(c.name+' has a logo made by the studio. Choose another image here if you want.','ok');rerender();ACT.editComp({dataset:{id:c.id}})}}
  catch(e){toast('Could not make the image: '+(e.message||e),'err')}};

// ---- 2. the router
// what only Claude can do for a team, as rows of the table (only what the team still lacks). Kits are not here: they are
// a need of the Live update job (the kit store first), which lists what the store did not have
function askTeamParts(t,parts){if(!t||!S.teams[t.id])return;const p=new Set(parts||[]);
  if(p.has('manager')&&!t.formation)askAdd({kind:'manager',teamId:t.id,why:'formation and playstyle'})}
const SQUAD_PARTS=['roster','transfers'],PLAYER_PARTS=['newStats','refreshStats','bio','styles'];
const jPick=(j,...ks)=>{const o={};ks.forEach(k=>{if(j[k]!==undefined)o[k]=j[k]});return o};
/* One job as it was asked for → the jobs that are queued. A job carrying asked:true (from the table) goes through as it
   is; a job queued by a job that was asked (the clubs of a competition Claude listed) inherits it. */
function liveRoute(j){if(j.asked)return[j];const inherit=typeof ROUTE_ASKED!=='undefined'&&ROUTE_ASKED!==null?ROUTE_ASKED:!!(typeof CUR_JOB!=='undefined'&&CUR_JOB&&CUR_JOB.asked);const keep=jPick(j,'season','autoApply');
  switch(j.type){
    case 'team':{const p=new Set(j.parts||[]),t=S.teams[j.teamId];
      const needs=[SQUAD_PARTS.some(k=>p.has(k))||!t?'squad':PLAYER_PARTS.some(k=>p.has(k))?'details':'','crests','coaches','stadiums',p.has('kits')?'kits':''].filter(Boolean);
      if(inherit)return[Object.assign({type:'live',needs,asked:true},keep,jPick(j,'teamId','virtual','parts','label'))];
      askTeamParts(t,j.parts);
      return[Object.assign({type:'live',needs,label:'Live update: '+((t||j.virtual||{}).name||'team')},keep,jPick(j,'teamId','virtual'))]}
    case 'free':case 'ef':case 'compPull':case 'fifaTeam':return[Object.assign({type:'live',needs:LIVE_TEAM.slice(),label:'Live update: '+((S.teams[j.teamId]||{}).name||'team')},keep,jPick(j,'teamId'))];
    case 'freePlayers':case 'efPlayers':case 'fcPlayers':case 'details':return[Object.assign({type:'live',ids:j.ids||[],needs:['details'],label:j.label||'Live update: players'},keep)];
    case 'ratings':return[Object.assign({type:'live',ids:j.ids||[],needs:['details'],rate:true,label:j.label||'Live update: ratings'},keep)];
    case 'kits':{const t=S.teams[j.teamId];return t?[Object.assign({type:'live',teamId:t.id,needs:['kits'],label:'Live update: kits of '+t.name},keep)]:[]}
    case 'compCheck':return[Object.assign({type:'compFree',label:j.label||'Live update: teams'},keep,jPick(j,'compId'))];
    case 'compFree':{const o=Object.assign({},j);delete o.claude;return[o]}
    case 'comp':{if(j.compId&&S.comps[j.compId])return[Object.assign({type:'compFree',compId:j.compId,label:'Live update: '+S.comps[j.compId].name+' teams'},keep)];
      if(j.name)askAdd({kind:'newcomp',teamId:'n:'+norm(j.name),name:j.name,country:j.country||'',squads:j.squads,stats:j.stats});return[]}
    case 'intl':askAdd({kind:'intl',teamId:'intl',full:j.full});return[];
    case 'logos':return[Object.assign({type:'freeArt',teamIds:j.teamIds||[],compIds:j.compIds||[],opts:['crests','logos'],which:/^Flags/.test(j.label||'')?'all':(j.which||'missing'),title:/^Flags/.test(j.label||'')?'Flags':'Live update: crests and logos',label:j.label||''},keep)];
    case 'efImages':return[Object.assign({type:'freeArt',teamIds:j.teamIds||[],compIds:j.compIds||[],opts:['crests','coaches','stadiums','logos'],which:j.which||'missing',title:'Live update: crests, coaches and logos',label:j.label||''},keep)];
    case 'tmInfo':return[Object.assign({type:'freeArt',teamIds:j.teamIds||[],compIds:[],opts:['coaches','stadiums'],which:'missing',title:'Live update: coaches and stadiums',label:j.label||''},keep)];
    default:return[j]}}
{const _q=queueAdd;queueAdd=(list,o)=>{const n0=ASK_NEW;const out=(list||[]).flatMap(liveRoute);
    const added=ASK_NEW-n0;if(added)setTimeout(()=>toast(hcPl(added,'thing')+' only Claude can do '+(added===1?'is':'are')+' waiting in Process and Review under Ask Claude. Nothing is sent until you ask there.',''),0);
    if(!out.length){if(typeof rerender==='function')rerender();return}return _q(out,o)}}
// jobs saved in a queue before this router: routed the same way when the studio opens, so none of them reaches Claude unasked
{const _b=extBoot;extBoot=async()=>{await _b();if(S._loadFailed)return;
  try{const old=jobsArr().filter(j=>j.status==='queued'&&!j.asked&&j.type!=='live'&&j.type!=='freeArt');const move=[];
    old.forEach(j=>{const r=liveRoute(Object.assign({},j));if(r.length===1&&r[0]===undefined)return;if(r.length===1&&r[0].type===j.type)return;delete S.jobs[j.id];Store.del('jobs',j.id);move.push(...r.map(x=>{const y=Object.assign({},x);delete y.id;delete y.status;delete y.attempts;delete y.seq;delete y.createdAt;return y}))});
    if(move.length)queueAdd(move,{run:false})}catch(e){console.error(e)}}}

// ---- 3. the guard
const CLAUDE_REFUSED='Claude is only asked from Process and Review (Ask Claude). This job was not asked for there, so Claude was not called.';
let CLAUDE_DIRECT=0;// >0 while a button that is itself a question to Claude runs (no job)
// With two jobs running at once (one per lane) "the job running now" is not known from a global: the call's own signal says
// which lane it comes from. A call with the signal of a lane answers for that lane's job; otherwise the one job running (if
// exactly one is); with two running and a signal of neither, it is nobody's job and only a direct question passes.
const claudeJob=signal=>{if(typeof LANES!=='undefined')for(const l of ['more','free'])if(signal&&LANES[l].ctrl&&LANES[l].ctrl.signal===signal&&LANES[l].cur)return LANES[l].cur;return typeof CUR_JOB!=='undefined'?CUR_JOB:null};
{const _a=aiText;aiText=async function(prompt,signal,opts){const j=claudeJob(signal);
  if(j?!j.asked:!CLAUDE_DIRECT)throw new Error(CLAUDE_REFUSED);return _a.call(this,prompt,signal,opts)}}
// buttons that are a question to Claude, pressed by you, with no job behind them
['aiKit'].forEach(k=>{const f=ACT[k];if(!f)return;ACT[k]=async(...a)=>{CLAUDE_DIRECT++;try{return await f(...a)}finally{CLAUDE_DIRECT--}}});
// the Claude-only job types: listed so a job of one of them that is not asked never starts (belt and braces with the router)
const CLAUDE_TYPES=new Set(['team','ratings','details','kits','compCheck','comp','intl']);
{const _r=runJob;runJob=async(j,signal)=>{if(CLAUDE_TYPES.has(j.type)&&!j.asked){const r=liveRoute(Object.assign({},j));
      aiLog('  This job would have asked Claude without being asked for in Process and Review: it is run from the free sources instead');
      if(r.length)queueAdd(r.map(x=>{const y=Object.assign({},x);delete y.id;delete y.status;delete y.attempts;delete y.seq;delete y.createdAt;return y}),{run:false});return}
    return _r(j,signal)}}
