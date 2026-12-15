// PES 2021 Option Studio, part 14 of 14: Overview trees, PES default images, Game codes, and the boot sequence (keep this file last).
// The parts are one program in one global scope, loaded in order by index.html; a later part may wrap what an earlier one defined.
"use strict";
/* ================= "Still loading": what the page is still reading, said where you look =================
   (the user, 2026-11-28: "indicate in the top bar that the page is still loading data. also in the health check page besides
   the search text box.") After the page opens it goes on reading: the project itself, then the option file's list, its team
   files (hundreds of them) and the check of every squad against those files. Until that is done the health check and Game
   codes show fewer rows and counts than they will. loadingWhat() names what is still being read; every element marked
   data-load shows it with a turning circle and is empty when nothing is loading. It is looked at twice a second, so no
   reader has to announce itself. */
// Short on screen (the user, 2026-11-28: "too much text", then "use the loading circle to show progress instead of the numbers.
// change the word depending on what's loading"): a few words saying what is being read, and the circle itself is the progress:
// it fills as the count goes up, and turns when there is nothing to count. The numbers are in the tooltip.
function loadingWhat(){if(!S._booted)return{label:'Loading your project',pct:null,tip:'Reading your project'};
  const of=(d,n)=>n?Math.max(0,Math.min(100,Math.round(100*d/n))):null;
  try{if(PC.run){const n=pcFileList().length,d=Math.min(n,PC.files.size);return{label:'Loading team files',pct:of(d,n),tip:'Reading the option file\'s team files'+(n?': '+d+' of '+n:'')}}
    if(NOFILE_RUN){const T=nfTeams(),d=T.filter(t=>noFileOf(t)).length;return{label:'Checking squads',pct:of(d,T.length),tip:'Checking the squads against the team files'+(T.length?': '+d+' of '+T.length:'')}}
    if(S.ui.ofRdLoading||(typeof _fixLoad!=='undefined'&&_fixLoad))return{label:'Loading the option file',pct:null,tip:'Reading the option file'};
    if(S.ui.pesTeamsLoading)return{label:'Loading the game\'s teams',pct:null,tip:'Reading the game\'s team list'}}catch(e){}
  return null}
let _loadTxt=null;
function loadPaint(){const L=loadingWhat(),key=L?L.label+'|'+(L.pct===null?'':L.pct):'';const els=document.querySelectorAll('[data-load]');
  els.forEach(el=>{if(el.dataset.shown===key)return;const same=L&&el.dataset.label===L.label&&el.firstElementChild;el.dataset.shown=key;el.dataset.label=L?L.label:'';
    if(!L){el.innerHTML='';return}
    // the same thing still loading: only the circle and the tooltip move, so the fill glides instead of the row being redrawn
    if(same){const n=el.firstElementChild,r=n.firstElementChild;n.title=L.tip+'. Rows and counts that depend on it appear when it is done.';r.className='lring'+(L.pct===null?' spin':'');r.style.setProperty('--p',L.pct===null?0:L.pct);
      if(L.pct===null)n.removeAttribute('aria-valuenow');else n.setAttribute('aria-valuenow',L.pct);return}
    el.innerHTML=`<span class="loadnote" role="progressbar" aria-valuemin="0" aria-valuemax="100"${L.pct===null?'':` aria-valuenow="${L.pct}"`} aria-label="${esc(L.label)}" title="${esc(L.tip+'. Rows and counts that depend on it appear when it is done.')}"><i class="lring${L.pct===null?' spin':''}" style="--p:${L.pct===null?0:L.pct}"></i>${esc(L.label)}</span>`});
  if(_loadTxt!==key){_loadTxt=key;const m=document.getElementById('main');if(m)m.setAttribute('aria-busy',L?'true':'false')}}
setInterval(loadPaint,500);
{const _r=rerender;rerender=function(...a){const r=_r.apply(this,a);try{loadPaint()}catch(e){}return r}}
/* ================= Boot ================= */
/* ---- Overview → "Option file contents" and "Changes to export": the option file as a collapsing tree, linked to the studio ---- */
// Laid out by the project's data (leagues, cups, teams), never by the option file's folders. A team opens to its team file (which
// opens to its players) and the images that file names; a competition to its file, images and teams. Clicking an ID opens that page.
// Tags come from a dry export plan (nothing is built): "Option file contents" compares with the option file itself (First install),
// "Changes to export" lists only what Changes only would write, compared with the baseline, plus the files it would remove.
const TOC_ST={edited:['Edited','t-upd'],added:['Added','t-add'],removed:['Removed','t-rem']};
const tocTag=s=>s&&TOC_ST[s]?`<span class="tag ${TOC_ST[s][1]} toc-tag">${TOC_ST[s][0]}</span>`:'';
// The number that matters, as the app shows it (files always carry a competition's code and slot as a matching pair): a team's
// code, a competition's slot (the game places a competition file by its slot, 2 bytes at 104). Just the number, no word "Code";
// "game code" for the game's own league folders, "none" without one. Read cached, so a long list reads the slots once.
// (compSlots keeps its answer until a competition changes)
function slotOf(code){return compSlots()[+code]||0}
const shownNo=(kind,id)=>!+id?0:kind==='team'?+id:slotOf(id);
const tocTeamId=t=>{if(t.sameAs){const l=leagueCopy(t);return l?tocTeamId(l):''}const id=+t.gameId;const ok=typeof codePlaced==='function'?codePlaced('team',t):true;
  return `<button class="tocid" data-act="tocTeam" data-id="${t.id}" title="Open ${esc(t.name)}${id?' (team code '+id+')':''}">${id||'none'}</button>${ok?'':` <span class="tag t-mov">no place in the game</span> <button class="sm ghost" data-act="codeAlloc" data-kind="team" data-x="${t.id}">Allocate a slot</button>`}`};
const tocCompId=c=>{const id=c.noCode?0:(+c.gameId||(c.ced&&+c.ced.compId)||0);if(ofGameComp(c))return `<button class="tocid" data-act="tocComp" data-id="${c.id}" title="Open ${esc(c.name)}: one of the game's own competitions; its code and slot are in no file">game code</button>`;
  const ok=typeof codePlaced==='function'?codePlaced('comp',Object.assign({},c,{gameId:id})):true;
  const sl=shownNo('comp',id);return `<button class="tocid" data-act="tocComp" data-id="${c.id}" title="Open ${esc(c.name)}${sl?' (slot '+sl+', code '+id+')':id?' (code '+id+': no slot in the game)':''}">${sl||'none'}</button>${ok?'':` <span class="tag t-mov">no place in the game</span> <button class="sm ghost" data-act="codeAlloc" data-kind="comp" data-x="${c.id}">Allocate a slot</button>`}`};
// The trees come from a dry export plan (nothing is built), file by file, each with the team or competition it belongs to and
// whether the game has it already (edited) or not (added); codes the export no longer writes are "removed". Laid out by the
// project's own competitions and teams; a file is named by what it is, with its own name beside it. No folder is read or shown.
const tocBase=p=>String(p).split('/').pop();
const tocShow=(s,F)=>!F.size||F.has(s);
const tocMatch=(s,F)=>!F.size||[...F].some(k=>s[k]>0);
const tocMarks=s=>Object.keys(TOC_ST).filter(k=>s[k]).map(k=>`<span class="tag ${TOC_ST[k][1]} toc-tag">${s[k]} ${TOC_ST[k][0].toLowerCase()}</span>`).join('');
const tocFiles=n=>n+' file'+(n===1?'':'s');
const tocStat=L=>{const s={edited:0,added:0,removed:0,all:L.length};L.forEach(f=>{if(f.st)s[f.st]++});return s};
const tocNode=(head,s,F,body,open)=>`<details class="toc-d" ${open||F.size?'open':''}><summary>${head} <span class="muted small">${tocFiles(s.all)}</span>${tocMarks(s)}</summary><div class="toc-in">${body}</div></details>`;
const TOC_LBL={ted:'Team file',ced:'Competition file',emblem:'Crest',manager:'Manager photo',stadium:'Stadium',sponsor:'Board',kit:'Kit',comp:'Logo'};
const tocIc=f=>f.kind==='ted'?'TED':f.kind==='ced'?'CED':f.kind?'IMG':'TXT';
const tocOrder=f=>f.kind==='ted'||f.kind==='ced'?0:f.kind==='emblem'||f.kind==='comp'?1:f.kind==='kit'?2:3;
function tocRow(f,F,t){if(!tocShow(f.st,F))return'';const nm=`<span class="muted small">${esc(tocBase(f.path))}</span>`;
  if(t&&f.kind==='ted')return `<details class="toc-f" data-toc-team="${t.id}"><summary><span class="toc-ic">TED</span>Team file ${nm} <span class="muted">${(t.players||[]).length} players</span>${tocTag(f.st)}${(()=>{const o=ofOwnList(t);return o.length?` <span class="muted small" title="${esc(PES_OWN_TIP)}">PES default: ${esc(o.join(', '))}</span>`:''})()}</summary><div class="toc-pl"></div></details>`;
  return `<div class="toc-f"><span class="toc-ic">${tocIc(f)}</span>${esc(TOC_LBL[f.kind]||'File')} ${nm}${tocTag(f.st)}</div>`}
const tocRows=(L,F,t)=>L.slice().sort((a,b)=>tocOrder(a)-tocOrder(b)||tocBase(a.path).localeCompare(tocBase(b.path),undefined,{numeric:true})).map(f=>tocRow(f,F,t)).join('');
async function tocStatus(mode){const p=await ofPlan(mode,{dry:true});return{files:p.files.filter(f=>f.kind),removed:p.removed||[],at:Date.now(),pkg:p.pkg,notes:p.notes,left:p.left||[]}}
function tocBodyHTML(R,F){const byT=new Map(),byC=new Map();R.files.forEach(f=>{if(f.team)(byT.get(f.team)||byT.set(f.team,[]).get(f.team)).push(f);else if(f.comp)(byC.get(f.comp)||byC.set(f.comp,[]).get(f.comp)).push(f)});
  const home=new Map(),noComp=[],own=[];[...byT.keys()].map(id=>S.teams[id]).filter(Boolean).sort((a,b)=>String(a.name).localeCompare(String(b.name))).forEach(t=>{const c=teamCompOf(t);if(c)(home.get(c.id)||home.set(c.id,[]).get(c.id)).push(t);else if(gameNoLeague(t))own.push(t);else noComp.push(t)});
  const teamHTML=t=>{const L=byT.get(t.id)||[];const s=tocStat(L);return tocMatch(s,F)?tocNode(`<b>${esc(t.name)}</b> ${tocTeamId(t)}`,s,F,tocRows(L,F,t)):''};
  const compHTML=c=>{const own=byC.get(c.id)||[],ts=home.get(c.id)||[];const all=own.concat(ts.flatMap(t=>byT.get(t.id)||[]));const s=tocStat(all);if(!s.all||!tocMatch(s,F))return'';
    return tocNode(`<b>${esc(c.name)}</b> ${tocCompId(c)}${ts.length?` <span class="muted small">${ts.length} team${ts.length===1?'':'s'} ·</span>`:''}`,s,F,tocRows(own,F)+ts.map(teamHTML).join(''))};
  const cup=c=>isCupComp(c)||c.worldCup;const comps=compsArr().slice().sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  const sec=(title,L,body,open)=>{const s=tocStat(L);return s.all&&tocMatch(s,F)?tocNode(`<b>${esc(title)}</b>`,s,F,body,open):''};
  const part=(title,L)=>{const all=L.flatMap(c=>(byC.get(c.id)||[]).concat((home.get(c.id)||[]).flatMap(t=>byT.get(t.id)||[])));return sec(title,all,L.map(compHTML).join(''),true)};
  const gone=R.removed.map(x=>({path:x,st:'removed'}));
  return part('Leagues',comps.filter(c=>!cup(c)&&!isOtherPool(c)))+part('Cups',comps.filter(cup))+part('Pools',comps.filter(isOtherPool))
    +sec('Classic Teams',own.flatMap(t=>byT.get(t.id)||[]),own.map(teamHTML).join(''))
    +sec('Teams in no competition',noComp.flatMap(t=>byT.get(t.id)||[]),noComp.map(teamHTML).join(''))
    +(gone.length&&tocShow('removed',F)?tocNode('<b>Codes no longer exported</b>',{removed:gone.length,all:gone.length},F,gone.map(g=>`<div class="toc-f"><span class="toc-ic">−</span>${esc(g.path)}${tocTag('removed')}</div>`).join('')):'')}
function tocHTML(mode){const pk=S.settings.ofPkg;if(!pk)return `<div class="card"><p>No option file yet. Build the project from one on the <a href="#optionfile">Import / Export</a> page (Import Option File tab), and its contents show here.</p></div>`;
  const T=S.ui.tocSt||(S.ui.tocSt={});const R=T[mode];
  if(!R||R.pkg!==pk.id){if(!T['busy_'+mode]){T['busy_'+mode]=true;tocStatus(mode).then(r=>{T[mode]=r}).catch(e=>{T[mode]={err:e.message,pkg:pk.id,files:[],removed:[],at:Date.now()}}).finally(()=>{T['busy_'+mode]=false;rerender()})}
    return '<p class="muted">Checking what the export would write…</p>'}
  const F=S.ui.tocFilter||(S.ui.tocFilter=new Set());const cnt=k=>R.files.filter(f=>f.st===k).length+(k==='removed'?R.removed.length:0);
  const n={ted:R.files.filter(f=>f.kind==='ted').length,ced:R.files.filter(f=>f.kind==='ced').length,img:R.files.filter(f=>f.kind&&f.kind!=='ted'&&f.kind!=='ced').length};
  const chip=(k,l,c)=>`<button class="sm ${k?(F.has(k)?'primary':''):(F.size?'':'primary')}" data-act="tocFilter" data-k="${k}">${l} (${c})</button>`;
  const head=mode==='full'
    ?`<p class="sub" style="margin-top:0">Everything a <b>First install</b> would write: ${n.ted} team files, ${n.ced} competition files, ${n.img} images, by code and image name, tagged against the option file${ofSources().length>1?'s':''} the project was built from. Laid out by the project's own leagues, cups and teams. Click an ID to open it; open a team file to see its players.</p>`
    :`<p class="sub" style="margin-top:0">What <b>Changes only</b> would write now, compared with ${ofInstalledState()?'the export of '+fmtDate(S.settings.ofInstalled.at)+' you confirmed as imported':'the option file as built (no export confirmed yet)'}: ${R.files.length?R.files.length+' files':'nothing'}. Removed are the codes the game has that the export no longer writes.${S.settings.ofPending?' An export of '+fmtDate(S.settings.ofPending.at)+' is waiting for your confirmation, so these may already be in it.':''}</p>`;
  return `${head}<div class="row" style="margin-bottom:8px;flex-wrap:wrap">${chip('','All',R.files.length+R.removed.length)}${chip('edited','Edited',cnt('edited'))}${chip('added','Added',cnt('added'))}${chip('removed','Removed',cnt('removed'))}
      <span class="spacer"></span><button class="sm" data-act="tocAll" data-open="1">Expand all</button><button class="sm" data-act="tocAll" data-open="">Collapse all</button><button class="sm" data-act="tocRefresh" title="Checked ${esc(new Date(R.at).toLocaleTimeString())}">Check again</button></div>
    ${R.err?`<div class="warnbox">${esc(R.err)}</div>`:''}${S.settings.ofExtra===false?'<p class="small muted">Teams the option file lacks aren\'t exported (Import / Export → Export Option File → "Also write new files created by you" is off), so they aren\'t listed.</p>':''}${(R.left||[]).length?`<p class="small muted">${R.left.length} team${R.left.length===1?'':'s'} or competition${R.left.length===1?'':'s'} with no place in the game ${R.left.length===1?'is':'are'} not exported (Import / Export → Export Option File → "Leave out files not in the game" is ticked), so not listed: ${esc(R.left.slice(0,8).join(', '))}${R.left.length>8?' and '+(R.left.length-8)+' more':''}.</p>`:''}
    <div class="card toc" data-toc-mode="${mode}">${!R.files.length&&!R.removed.length?'<p class="muted">Nothing to export.</p>':tocBodyHTML(R,F)}</div>`}// a team's players compared with its option-file record: added (not in the file), edited (any detail differs), removed (in the file,
// not in the studio squad). Drawn when the team file is opened, so the tree stays light with hundreds of teams.
const TOC_PF=['name','shirtName','number','pos','age','height','weight','foot','style','wfUsage','wfAcc','form','injury','skills','comStyles','playables','attrs'];
async function tocPlayers(t){const F=S.ui.tocFilter||new Set();let pkgPl=null;
  if(t.of&&S.teds[t.id]&&isOfRef(S.teds[t.id].ref)){try{const b=await tedTemplateBytes(S.teds[t.id]);const P=TED.parse(TED.unb64(b));pkgPl=P.players.map(tp=>tedPlayerToStudio(tp,P.team.teamId))}catch(e){}}
  const row=(p,s,link)=>tocShow(s,F)?`<div class="toc-p"><span class="muted">${esc(String(p.number||'–'))}</span> ${esc(p.name)} <span class="muted">${esc(p.pos||'')}</span> ${link}${tocTag(s)}</div>`:'';
  const used=new Set();const out=(t.players||[]).slice().sort((a,b)=>(+a.number||99)-(+b.number||99)).map(p=>{let s=null;
    // a player who took over another player's ID (Game codes, "Take over …") is not that player edited: he is added, and the
    // player he is written over shows as removed. Only the same man on that ID, or a player renamed by hand, is "edited".
    if(pkgPl){const pid=p.ted&&+p.ted.pid||+p.gameId;const q=pkgPl.find(q=>!used.has(q)&&+q.ted.pid===pid&&!(p.codeSet&&!samePerson(q.name,p.name)))||pkgPl.find(q=>!used.has(q)&&norm(q.name)===norm(p.name));
      if(!q)s='added';else{used.add(q);if(TOC_PF.some(k=>canon(p[k]??'')!==canon(q[k]??'')))s='edited'}}else if(!t.of)s='added';
    return row(p,s,`<button class="tocid" data-act="tocPlayer" data-id="${p.id}" title="Open ${esc(p.name)}">Player ${esc(String(+p.gameId||(p.ted&&p.ted.pid)||'–'))}</button>`)});
  (pkgPl||[]).filter(q=>!used.has(q)).forEach(q=>{const f=allPlayers().find(x=>+x.gameId===+q.ted.pid);const took=f&&!samePerson(f.name,q.name);// someone else is written over him now
    out.push(row(q,'removed',f?`<button class="tocid" data-act="tocPlayer" data-id="${f.id}" title="${took?'His ID now belongs to '+esc(f.name):'Now at another team'}">Player ${esc(String(q.ted.pid))}</button>${took?` <span class="muted small">ID taken over by ${esc(f.name)}</span>`:''}`:`<span class="muted small">Player ${esc(String(q.ted.pid))}</span>`))});
  return out.join('')||'<div class="muted small">'+(F.size?'No players with this tag.':'No players in the studio: the game keeps its own players.')+'</div>'}
document.addEventListener('toggle',async e=>{const d=e.target;if(!d||!d.dataset||!d.dataset.tocTeam||!d.open)return;const box=d.querySelector('.toc-pl');if(!box||box.dataset.done)return;const t=S.teams[d.dataset.tocTeam];if(!t)return;
  box.dataset.done='1';box.innerHTML='<div class="muted small">…</div>';box.innerHTML=await tocPlayers(t)},true);
ACT.tocTeam=el=>{S.ui.teamComp='';ACT.openTeam(el)};
ACT.tocComp=el=>{const id=el.dataset.id;location.hash='competitions';setTimeout(()=>ACT.editComp({dataset:{id}}),60)};
ACT.tocPlayer=el=>{const f=findPlayer(el.dataset.id);if(!f)return;S.ui.teamId=f.t.id;S.ui.teamTab='squad';location.hash='teams';setTimeout(()=>ACT.editPlayer({dataset:{id:el.dataset.id}}),60)};
ACT.tocAll=el=>{document.querySelectorAll('.toc details.toc-d').forEach(d=>d.open=!!el.dataset.open)};
ACT.tocFilter=el=>{const F=S.ui.tocFilter||(S.ui.tocFilter=new Set());const k=el.dataset.k;if(!k)F.clear();else if(F.has(k))F.delete(k);else F.add(k);rerender()};
ACT.tocRefresh=()=>{const T=S.ui.tocSt||{};delete T.full;delete T.changes;rerender()};
// opening a tab checks again, so the tags follow the latest edits
ACT.ovTab=el=>{S.ui.ovTab=el.dataset.tab;if(el.dataset.tab!=='summary'&&S.ui.tocSt)delete S.ui.tocSt[el.dataset.tab==='toc'?'full':'changes'];rerender()};
{const _ov=VIEWS.overview;VIEWS.overview=()=>{const tab=S.ui.ovTab||'summary';const tabs=[['summary','Summary'],['tree','Project structure'],['toc','Option file contents'],['tocChanges','Changes to export']];
  const bar=`<div class="row" style="align-items:flex-end;gap:8px"><div class="tabs" role="tablist" aria-label="Overview sections" style="flex:1;min-width:0">${tabs.map(([k,l])=>`<button role="tab" aria-selected="${tab===k}" class="${tab===k?'on':''}" data-act="ovTab" data-tab="${k}">${l}</button>`).join('')}</div>${roomBtn()}</div>`;
  if(tab==='summary'){const h=_ov();const i=h.indexOf('</h1>');return i<0?bar+h:h.slice(0,i+5)+bar+h.slice(i+5)}
  return `<h1>Your PES 2021 update</h1>${bar}${tab==='tree'?treeHTML():tocHTML(tab==='toc'?'full':'changes')}`}}
/* ---- website visitors who aren't signed in: everything works except importing and exporting ---- */
const isGuest=()=>!!(window.claude&&window.claude.isGuest&&window.claude.isGuest());
const GUEST_VIEWS=['import','export','optionfile'];
const GUEST_ACTS=['pxCheck','pxGo','xferExport','xferImport','importPkg','importCSV','impGo','impInstall','impToReview','impPkg','impTransfer','ofRegister','ofBuild','ofPlan','ofGo','ofConfirm'];
const GUEST_MSG='Sign in with Google (bottom of the left menu) to import or export. Everything you did before signing in carries over.';
GUEST_VIEWS.forEach(v=>{const o=VIEWS[v];if(!o)return;VIEWS[v]=(...a)=>isGuest()?`<h1>${v==='export'?'Partial Export':v==='import'?'Import':'Import / Export'}</h1><div class="card"><h3>Sign in to import or export</h3><p class="small">${esc(GUEST_MSG)}</p><p class="small muted">Without signing in you can still edit everything; your project is kept in this browser.</p></div>`:o(...a)});
GUEST_ACTS.forEach(n=>{const o=ACT[n];if(!o)return;const A=o.constructor&&o.constructor.name==='AsyncFunction';// an async command stays one, so it keeps its waiting circle from the first moment
  ACT[n]=A?async(...a)=>{if(isGuest()){toast(GUEST_MSG,'err');return}return o(...a)}:(...a)=>{if(isGuest()){toast(GUEST_MSG,'err');return}return o(...a)}});
document.addEventListener('drop',e=>{if(isGuest()&&impTabOpen()){e.preventDefault();e.stopImmediatePropagation();toast(GUEST_MSG,'err')}},true);
window.addEventListener('studio-me',()=>{if(isGuest()&&GUEST_VIEWS.includes(S.ui.view)&&$('#main'))rerender()});
/* ---- Overview → "Project structure": the project as the game sees it, competition by competition ---- */
// Competitions (leagues, then cups) → each one's logo and clubs → each club's images (crest, kits, sponsor boards), players,
// manager (photo) and stadium (image). Then the same records by stadium and by sponsor, and what nothing links to.
// Club details are drawn when a club is opened; images open in a viewer; IDs open the club, competition or player.
const trImg=(id,label)=>{const i=S.images[id];if(!i)return '';return `<div class="toc-f"><span class="toc-ic">IMG</span><button class="tocimg" data-act="viewImg" data-id="${esc(i.id)}" title="View ${esc(i.name)}">${esc(label)}</button> <span class="muted small">${esc(i.name)}${i.w?' · '+i.w+'×'+i.h:''}${i.generated?' · drawn by the studio':''}</span></div>`};
const trSec=(title,count,body,open)=>`<details class="toc-d" ${open?'open':''}><summary><b>${esc(title)}</b>${count!=null?` <span class="muted small">${count}</span>`:''}</summary><div class="toc-in">${body||'<div class="muted small">None</div>'}</div></details>`;
const trTeamRow=t=>`<details class="toc-f" data-tree-team="${t.id}"><summary><b>${esc(t.name)}</b> ${tocTeamId(t)} <span class="muted small">${(t.players||[]).length} players</span></summary><div class="tree-body"></div></details>`;
const trOwn=(label,own)=>`<div class="toc-f"><span class="toc-ic">IMG</span>${esc(label)} ${own?pesOwnTag():'<span class="muted small">none</span>'}</div>`;
function trTeamBody(t){const kitRows=OF_KIT_SLOT.map((s,i)=>{const k=(t.kits||[]).find(z=>z.slot===s);return k&&S.images[k.img]?trImg(k.img,'Kit: '+kitPlaceLabel(s)):ofOwnSlot(t,'kit:'+i)||(k&&!k.img)?trOwn('Kit: '+kitPlaceLabel(s),ofOwnSlot(t,'kit:'+i)):''}).filter(Boolean);
  const sp=spOf(t),boardRows=[0,1,2].map(i=>S.images[sp[i]]?trImg(sp[i],'Board '+(i+1)):trOwn('Board '+(i+1),ofOwnSlot(t,'sp'+(i+1))));
  const imgs=[t.emblem&&S.images[t.emblem]?trImg(t.emblem,isFlagImage(t.emblem)?'Flag':'Crest'):trOwn('Crest',ofOwnSlot(t,'emblem')),
    trSec('Kits',(t.kits||[]).filter(k=>S.images[k.img]).length+' of '+OF_KIT_SLOT.length,kitRows.join('')),
    trSec('Sponsor boards',sp.filter(id=>S.images[id]).length+' of 3',boardRows.join(''))].join('');
  const ps=(t.players||[]).slice().sort((a,b)=>(+a.number||99)-(+b.number||99)).map(p=>`<div class="toc-p"><span class="muted">${esc(String(p.number||'–'))}</span> ${esc(p.name)} <span class="muted">${esc(p.pos||'')}</span> <button class="tocid" data-act="tocPlayer" data-id="${p.id}">Player ${esc(String(+p.gameId||(p.ted&&p.ted.pid)||'–'))}</button></div>`).join('');
  const m=t.manager||{};const st=t.stadium||'';
  return trSec('Images',null,imgs,true)+trSec('Players',(t.players||[]).length,ps)
    +trSec('Manager',m.name||'no name',(m.name?`<div class="toc-f">${esc(m.name)}${m.nat?' <span class="muted small">'+esc(m.nat)+'</span>':''}</div>`:'')+(S.images[t.managerPhoto]?trImg(t.managerPhoto,'Photo'):ofOwnSlot(t,'manager')?trOwn('Photo',true):'<div class="toc-f muted small">No photo (a neutral placeholder is exported)</div>'))
    +trSec('Stadium',st||'no name',(st?`<div class="toc-f">${esc(st)}</div>`:'')+(S.images[t.stadiumImg]?trImg(t.stadiumImg,'Stadium image'):ofOwnSlot(t,'stadium')?trOwn('Stadium image',true):'<div class="toc-f muted small">No stadium image</div>'))}
function trCompHTML(c){const ts=compMembers(c).filter(t=>!t.sameAs).sort((a,b)=>a.name.localeCompare(b.name));const boards=(c.sponsorImgs||[]).filter(id=>S.images[id]);
  const imgs=(S.images[c.emblem]?trImg(c.emblem,'Logo'):trOwn('Logo',ofOwnSlot(c,'emblem')))+boards.map((id,i)=>trImg(id,'Board '+(i+1))).join('');
  return `<details class="toc-d"><summary><b>${esc(c.name)}</b> ${tocCompId(c)} ${ts.length?`<span class="muted small">${ts.length} team${ts.length===1?'':'s'}</span>`:''}</summary><div class="toc-in">${trSec('Images',null,imgs)}${ts.length?trSec('Teams',ts.length,ts.map(trTeamRow).join('')):''}</div></details>`}
function treeHTML(){const comps=compsArr().slice().sort((a,b)=>a.name.localeCompare(b.name));const leagues=comps.filter(c=>!isCupComp(c)&&!c.worldCup&&!isOtherPool(c)),cups=comps.filter(c=>isCupComp(c)||c.worldCup),pools=comps.filter(isOtherPool);const teams=teamsArr().filter(t=>!t.sameAs);
  // stadiums: one per name (clubs sharing a ground share it), with every stadium image its clubs use
  const stad=new Map();teams.forEach(t=>{const k=norm(t.stadium||'');if(!k&&!S.images[t.stadiumImg])return;const g=stad.get(k)||stad.set(k,{name:t.stadium||'Unnamed stadium',teams:[],imgs:new Set()}).get(k);g.teams.push(t);if(S.images[t.stadiumImg])g.imgs.add(t.stadiumImg)});
  const stadHTML=[...stad.values()].sort((a,b)=>a.name.localeCompare(b.name)).map(g=>`<details class="toc-d"><summary><b>${esc(g.name)}</b> <span class="muted small">${g.teams.length} team${g.teams.length===1?'':'s'}</span></summary><div class="toc-in">${trSec('Image',g.imgs.size,[...g.imgs].map(id=>trImg(id,'Stadium image')).join(''),true)}${trSec('Teams',g.teams.length,g.teams.map(t=>`<div class="toc-f">${esc(t.name)} ${tocTeamId(t)}</div>`).join(''),true)}</div></details>`).join('');
  // sponsors: one per sponsor-board image (an option file shares a set across a league), and one per shirt-sponsor name
  const brd=new Map();const addB=(id,who)=>{if(!S.images[id])return;(brd.get(id)||brd.set(id,[]).get(id)).push(who)};teams.forEach(t=>spOf(t).forEach(id=>addB(id,tocTeamId(t)+' '+esc(t.name))));compsArr().forEach(c=>(c.sponsorImgs||[]).forEach(id=>addB(id,tocCompId(c)+' '+esc(c.name))));
  const brdHTML=[...brd.entries()].sort((a,b)=>S.images[a[0]].name.localeCompare(S.images[b[0]].name)).map(([id,who])=>`<details class="toc-d"><summary><b>${esc(S.images[id].name)}</b> <span class="muted small">board on ${who.length} team${who.length===1?'':'s'}</span></summary><div class="toc-in">${trSec('Image',1,trImg(id,'Sponsor board'),true)}${trSec('Teams',who.length,[...new Set(who)].map(w=>`<div class="toc-f">${w}</div>`).join(''),true)}</div></details>`).join('');
  const shirt=new Map();teams.forEach(t=>(t.kits||[]).forEach(k=>{const n=String(k.sponsor||'').trim();if(n)(shirt.get(norm(n))||shirt.set(norm(n),{name:n,teams:new Set()}).get(norm(n))).teams.add(t)}));
  const shirtHTML=[...shirt.values()].sort((a,b)=>a.name.localeCompare(b.name)).map(g=>`<details class="toc-d"><summary><b>${esc(g.name)}</b> <span class="muted small">on the shirts of ${g.teams.size} team${g.teams.size===1?'':'s'}</span></summary><div class="toc-in">${[...g.teams].map(t=>`<div class="toc-f">${esc(t.name)} ${tocTeamId(t)}</div>`).join('')}</div></details>`).join('');
  // unlinked: what no club or competition points at
  const used=new Set();teamsArr().forEach(t=>{[t.emblem,t.managerPhoto,t.stadiumImg,...spOf(t),...(t.kits||[]).map(k=>k.img)].forEach(x=>x&&used.add(x))});compsArr().forEach(c=>[c.emblem,...(c.sponsorImgs||[])].forEach(x=>x&&used.add(x)));
  const loose=Object.values(S.images).filter(i=>!used.has(i.id)&&i.kind!=='extra').sort((a,b)=>a.name.localeCompare(b.name));
  const noComp=teams.filter(t=>inNoComp(t)&&!compsArr().some(c=>(c.teams||[]).includes(t.id)));const ownNL=teams.filter(gameNoLeague);/* the Classic Teams pool: no competition of the studio */const emptyC=comps.filter(c=>!compMembers(c).length&&!c.of);// an option-file cup's teams are chosen by the game
  const orphanTeds=Object.values(S.teds||{}).filter(x=>!S.teams[x.id]);const extras=Object.values(S.images).filter(i=>i.kind==='extra');
  return `<p class="sub" style="margin-top:0">The project the way the game puts it together: competitions and their teams, each team with its images, players, manager and stadium; then the same records by stadium and by sponsor, and whatever nothing links to. Click an image to view it, or an ID to open it.</p>
    <div class="row" style="margin-bottom:8px"><span class="spacer"></span><button class="sm" data-act="tocAll" data-open="1">Expand all</button><button class="sm" data-act="tocAll" data-open="">Collapse all</button></div>
    <div class="card toc">
    ${trSec('Competitions',comps.length+' ('+leagues.length+' leagues, '+cups.length+' cups, '+pools.length+' pools)',trSec('Leagues',leagues.length,leagues.map(trCompHTML).join(''))+trSec('Cups',cups.length,cups.map(trCompHTML).join(''))+trSec('Pools',pools.length,pools.map(trCompHTML).join('')),true)}
    ${ownNL.length?trSec('Classic Teams',ownNL.length,ownNL.map(trTeamRow).join('')):''}
    ${trSec('Stadiums',stad.size,stadHTML)}
    ${trSec('Sponsors',brd.size+' boards, '+shirt.size+' shirt sponsors',trSec('Sponsor boards',brd.size,brdHTML)+trSec('Shirt sponsors',shirt.size,shirtHTML))}
    ${trSec('Unlinked',loose.length+noComp.length+emptyC.length+orphanTeds.length+' items',
      trSec('Images no team or competition uses',loose.length,loose.map(i=>trImg(i.id,i.kind)).join(''))
      +trSec('Teams in no competition',noComp.length,noComp.map(trTeamRow).join(''))
      +trSec('Competitions with no teams',emptyC.length,emptyC.map(c=>`<div class="toc-f">${esc(c.name)} ${tocCompId(c)}</div>`).join(''))
      +trSec('Team files whose team was deleted',orphanTeds.length,orphanTeds.map(x=>`<div class="toc-f"><span class="toc-ic">TED</span>${esc(x.file||x.id)} <span class="muted small">${esc(x.origName||'')}</span></div>`).join(''))
      +trSec('Extra files (credits, help images)',extras.length,extras.map(i=>trImg(i.id,i.kind==='extra'?'Extra file':i.name)).join(''))
      +(()=>{const D=teamsArr().flatMap(msDangling);return trSec('Images the team files name but the option file doesn\'t include',D.length,D.map(m=>`<div class="toc-f">${esc(m.t.name)} ${tocTeamId(m.t)} <span class="muted small">${esc(msSlotLabel(m))}: “${esc(m.name)}”</span></div>`).join(''))})()
      )}
    </div>`}
document.addEventListener('toggle',e=>{const d=e.target;if(!d||!d.dataset||!d.dataset.treeTeam||!d.open)return;const box=d.querySelector('.tree-body');if(!box||box.dataset.done)return;const t=S.teams[d.dataset.treeTeam];if(!t)return;box.dataset.done='1';box.innerHTML=trTeamBody(t)},true);
// the image viewer: the image at full size on a checked background, what it is and who uses it
ACT.viewImg=el=>{const i=S.images[el.dataset.id];if(!i)return;const u=Store.url(i.ref);const by=(usage()[i.id]||[]);
  modal(`<div class="mhead"><h2>${esc(i.name)}</h2></div><div class="imgview">${u?`<img src="${esc(u)}" alt="${esc(i.name)}">`:'<p class="muted">This image isn\'t loaded in this browser.</p>'}</div>
    <p class="small muted" style="margin:8px 0 0">${esc(i.kind||'image')}${i.w?' · '+i.w+' × '+i.h+' px':''}${i.size?' · '+kb(i.size):''}${i.generated?' · drawn by the studio':''}${isOfRef(i.ref)?' · from the option file: '+esc(ofParse(i.ref).path):''}</p>
    ${by.length?`<p class="small" style="margin:4px 0 0">Used by: ${esc(by.join(', '))}</p>`:''}<div class="row end" style="margin-top:12px"><button data-act="close">Close</button></div>`,true)};
/* ================= PES default images: slots the option file leaves to the game ================= */
// RULE (rule book, "PES default images"): a team file that names no image in a slot leaves it to the game, which shows its own
// default (the licensed crest, kit, stadium). The team file says so: crest number 0xFFFF at team block +8 and stadium number
// 0xFFFF at +12 (a real number when a name is given), and an all-zero 20-byte kit header before each kit name. Pages and trees
// mark these slots "PES default"; nothing is drawn or written for them unless an image is chosen, and then the export switches
// the slot off the default as well (below).
const PES_OWN_TIP='The option file names no image here, so PES 2021 shows its own default image. Nothing is written for it unless you choose an image.';
function ofOwnSlot(o,key){const pk=S.settings.ofPkg;if(!o||!pk)return false;
  if(Array.isArray(o.players)){if(key==='emblem'&&typeof teamRuleLock==='function'&&teamRuleLock(o,'temblems'))return true;// the relay: the game keeps its own crest
    if(!o.of)return false;const n=o.of.names||{};const v=/^kit:/.test(key)?(n.kits||[])[+key.slice(4)]:n[key];return !v}
  return key==='emblem'&&(ofGameComp(o)||!!(o.of&&o.of.names&&!o.of.names.emblem))}
const pesOwnTag=label=>`<span class="tag t-upd" title="${esc(PES_OWN_TIP)}">${esc(label||'PES default')}</span>`;
const pesOwnNote=what=>`<p class="small" style="margin:6px 0 0">${pesOwnTag()} The option file names no ${esc(what)} here, so PES 2021 shows its own. Choose an image to replace it.</p>`;
// the slots of a team that use the game's default, for the trees
function ofOwnList(t){const out=[];if(!t||!t.of)return out;const has=id=>!!S.images[id];
  if(!has(t.emblem)&&ofOwnSlot(t,'emblem'))out.push('crest');OF_KIT_SLOT.forEach((s,i)=>{const k=(t.kits||[]).find(z=>z.slot===s);if(!(k&&has(k.img))&&ofOwnSlot(t,'kit:'+i))out.push('kit '+kitPlaceLabel(s))});
  if(!has(t.managerPhoto)&&ofOwnSlot(t,'manager'))out.push('manager photo');if(!isNationalTeam(t)&&!has(t.stadiumImg)&&ofOwnSlot(t,'stadium'))out.push('stadium');
  const sp=spOf(t);[0,1,2].forEach(i=>{if(!has(sp[i])&&ofOwnSlot(t,'sp'+(i+1)))out.push('board '+(i+1))});return out}
// When a name goes into a slot the file left to the game, the slot is switched off the default too: the crest and stadium numbers
// become 0 (named files carry small numbers; the game sets its own on import), and an empty kit header takes the header of a
// working kit of the same family in the same file (else of a built-in team file).
let _KIT_TPL;const kitTpl=()=>{if(_KIT_TPL!==undefined)return _KIT_TPL;_KIT_TPL=null;
  for(const b of builtinTeams()){try{const d=TED.decrypt(TED.unb64(b.b64));if([0,1,2].every(k=>d.subarray(1746+132*k,1766+132*k).some(x=>x))){_KIT_TPL=d;break}}catch(e){}}return _KIT_TPL};
{const _b=TED.build;TED.build=async(team,tpl,opts={})=>{const o=await _b(team,tpl,opts);const raw=o.bytes;const d=TED.decrypt(raw);let ch=false;
  const named=off=>!!TED.readStr(d,off,TED.IMGLEN);const H=20,hdr=k=>1766+132*k-H,blank=(x,k)=>x.subarray(hdr(k),hdr(k)+H).every(v=>!v);
  if(named(OF_IMG.emblem)&&TED.readNum(d,TED.TEAM+8,2)===0xFFFF){TED.writeNum(d,TED.TEAM+8,2,0);ch=true}
  // TED_MARK (7 December 2026, all 650 team files of the option file): a file that names a crest has bit 7 of byte 103 set (196
  // of 196; none of the 454 without), and one that names a manager photo has bit 2 of byte 676 set (96 of 96; none of the 554
  // without). The studio wrote the names without the marks; a named picture now carries its mark, as every working file does.
  if(named(OF_IMG.emblem)&&!(d[103]&0x80)){d[103]|=0x80;ch=true}
  if(named(OF_IMG.manager)&&!(d[676]&4)){d[676]|=4;ch=true}
  // the manager photo has a number too (two bytes at 674): 0xFFFF in all 554 files without a photo, a small number in all 96
  // with one. A named photo gets 0, as a named crest does (the game sets its own on import).
  if(named(OF_IMG.manager)&&TED.readNum(d,674,2)===0xFFFF){TED.writeNum(d,674,2,0);ch=true}
  /* A kit picture put into a strip record that is not set (its first number is 0): the record takes the settings of a working
     strip of the same kind, its own strip ID, and a line in the team's list of strips at 128, as every strip of the option
     file has (the ID says which strip it is: TED.DET). Records in the option file: place 2 is the goalkeeper's 1st (128), the
     others outfield (0, 1, 2, 3). Only in a file that carries its own strips (byte 14816 = 0), or for a 3rd or 4th strip:
     a file that leaves its main strips to the game has no record for them in any of the 412 such files. The fifth record
     is an outfield strip in every option-file file that uses it, so it takes the 3rd or 4th strip's ID as the fourth does
     (it was called "GK 2nd" until 7 December 2026). */
  {const D=TED.DET,code=TED.readNum(d,TED.TEAM,4),rec=k=>D.KIT+D.KITLEN*k,idOf=k=>{const v=TED.readNum(d,rec(k),4);return v?v%16384:-1};
    for(let k=0;k<5;k++){if(!named(rec(k)+D.KITNAME)||idOf(k)>=0)continue;const used=new Set([0,1,2,3,4].map(idOf));
      const id=k===2?128:[[0,1,0,2,3][k],2,3].find(x=>!used.has(x));if(id===undefined||used.has(id)||(d[D.OWN]!==0&&id!==2&&id!==3))continue;
      const src=[0,1,2,3,4].find(j=>j!==k&&idOf(j)>=0&&(idOf(j)>=128)===(id>=128));if(src===undefined)continue;
      d.set(d.subarray(rec(src)+4,rec(src)+D.KITNAME),rec(k)+4);TED.writeNum(d,rec(k),4,code*16384+id);
      const L=[...Array(10).keys()].map(i=>TED.readNum(d,D.LIST+4*i,4));
      if(!L.some(v=>Math.floor(v/16384)!==D.NONE&&v%16384===id)){const i=L.findIndex(v=>Math.floor(v/16384)===D.NONE);if(i>=0)TED.writeNum(d,D.LIST+4*i,4,code*16384+id)}
      ch=true}}
  if(named(OF_IMG.stadium)&&TED.readNum(d,TED.TEAM+12,2)===0xFFFF){TED.writeNum(d,TED.TEAM+12,2,0);ch=true}
  for(let k=0;k<5;k++){if(!named(1766+132*k)||!blank(d,k))continue;const fam=k===2?[2]:[0,1,3,4];
    let from=d,src=[...fam,0,1,2,3,4].find(j=>j!==k&&named(1766+132*j)&&!blank(d,j));
    if(src==null){const t=kitTpl();if(t){from=t;src=[k,...fam,0,1,2,3,4].find(j=>!blank(t,j))}}
    if(src!=null){d.set(from.subarray(hdr(src),hdr(src)+H),hdr(k));ch=true}}
  if(ch)o.bytes=await TED.encrypt(d,raw);return o}}

/* ---- names a team file gives that the option file has no image for ---- */
// RULE (rule book, "PES default images"): 144 names in the 2026-27 file point to images it doesn't include (left over from an
// earlier version: the game keeps imported images by name, so they still show for someone who installed it). The health check
// looks for the related file among the option file's images no file names: same club folder (else league), same kind and
// kit slot, closest name. "Relink" puts it in the slot (written under the team's own name at export, replacing the dead name).
const MS_KIND={emblem:'crest',manager:'manager photo',stadium:'stadium',sp1:'sponsor board',sp2:'sponsor board',sp3:'sponsor board'};
// a name the team's file gives that no option file has a picture for (found by name, the only link there is)
function msDangling(t){const out=[];const R=typeof ofReadNow==='function'?ofReadNow():null;if(!t||!t.of||!R)return out;const n=t.of.names||{};const none=nm=>!!nm&&!ofImgOf(R,nm);
  ['emblem','manager','stadium'].forEach(k=>{if(none(n[k]))out.push({t,key:k,kind:k,name:n[k]})});
  [0,1,2].forEach(i=>{const k='sp'+(i+1);if(none(n[k]))out.push({t,key:k,kind:'sponsor',slot:i,name:n[k]})});
  (n.kits||[]).forEach((nm,i)=>{if(none(nm))out.push({t,key:'kit:'+i,kind:'kit',slot:OF_KIT_SLOT[i],name:nm})});return out}
const MS_RE={kit:/(home|away|third|fourth|goalkeeper|gk\d?|kit|uniform|strip|1st|2nd|3rd|casa|visita)/i,sponsor:/(press|sponsor|board|sala|^sp_|^p\d_)/i,manager:/(manager|coach|trainer|man(pesuni)?$|^m_)/i,stadium:/(stadium|estadio|stadion|sta(pesuni)?$|^s_)/i,emblem:/(logo|log(pesuni)?$|crest|badge|escudo|emblem|^e_)/i};
// the slots still empty: an image chosen since fills the slot, and the export writes it under the name
function msList(){if(!S.settings.ofPkg)return[];const rows=[];teamsArr().forEach(t=>{if(!t.of||t.sameAs)return;msDangling(t).forEach(m=>{
  const have=m.kind==='kit'?((t.kits||[]).find(z=>z.slot===m.slot)||{}).img:m.kind==='sponsor'?spOf(t)[m.slot]:m.kind==='emblem'?t.emblem:m.kind==='manager'?t.managerPhoto:t.stadiumImg;
  if(!S.images[have])rows.push(m)})});return rows}const msSlotLabel=m=>m.kind==='kit'?'kit '+m.slot:m.kind==='sponsor'?'sponsor board '+(m.slot+1):MS_KIND[m.key]||m.kind;
function msApply(m){const t=clone(S.teams[m.t.id]);if(!t||!m.cand)return false;const nm=t.name+' '+msSlotLabel(m);
  if(m.kind==='emblem')t.emblem=orImg(m.cand,'emblem',nm);else if(m.kind==='manager')t.managerPhoto=orImg(m.cand,'manager',nm);else if(m.kind==='stadium')t.stadiumImg=orImg(m.cand,'stadium',nm);
  else if(m.kind==='sponsor'){const a=spOf(t);a[m.slot]=orImg(m.cand,'sponsor',nm);t.sponsorImgs=a}
  else{t.kits=t.kits||[];let k=t.kits.find(z=>z.slot===m.slot);if(!k){k=teamKit(t,m.slot);t.kits.push(k)}k.img=orImg(m.cand,'kit',nm)}saveTeam(t);return true}
function msHTML(M){if(!OF_RD.r)return '<p class="why">Reading the option file…</p>';
  const head=`<p class="why">Names a team file gives that the option file has no image for (left over from an earlier version: the game keeps imported images by name, so they show only for someone who still has them). Choose an image for the slot on the team's page (the export writes it under that name), or <b>Remove reference</b> blanks the dead name in the team file, so the slot shows the game's own image.</p>`;
  if(!M.length)return head+'<p class="why">None left.</p>';
  return head+`<div class="hc-rows">${M.slice(0,S.ui.msMore?M.length:60).map((m,i)=>hcRow('note',esc(m.t.name),esc(msSlotLabel(m))+': “'+esc(m.name)+'”<br>'+(m.cand?'Related file: <b>'+esc(m.cand.split('/').pop())+'</b> <span style="word-break:break-all">'+esc(ofDir(m.cand))+'</span>':'<b>Note:</b> no related file in the option file. In the game this slot shows only what was imported earlier under that name.'),
    (m.cand?`<button class="sm primary" data-act="msRelink" data-i="${i}">Relink</button>`:'')+`<button class="sm${m.cand?'':' primary'}" data-act="msRemove" data-i="${i}" title="Blanks this name in the team file, so the slot shows the game's own image">Remove reference</button><button class="sm" data-act="openTeamImg" data-id="${m.t.id}">Open team</button>`,
    {lead:m.cand?`<button class="orth" data-act="orView" data-path="${esc(m.cand)}"><img src="${esc(ofUrl(ofRef(pk.id,m.cand)))}" alt="" loading="lazy"></button>`:'<span class="orth"></span>'})).join('')}${M.length>60&&!S.ui.msMore?hcMoreRow(M.length-60,`<button class="sm" data-act="msMore">Show all ${M.length}</button>`):''}</div>`}
const msHeadBtns=M=>{const n=M.filter(m=>m.cand).length;return (n?`<button class="sm primary" data-act="msRelinkAll">Apply all suggested actions (${n})</button>`:'')+(M.length?`<button class="sm" data-act="msRemoveAll" title="Blanks every one of these names in its team file, so the slot shows the game's own image">Remove all references (${M.length})</button>`:'')};
// Remove the reference: the dead name is blanked in the team file (written at the next export, in the team's second file too),
// so the slot is the game's own image. Nothing else of the team changes; the old name is kept on the team (t.of.cleared).
function msRemove(m){const t=clone(S.teams[m.t.id]);if(!t||!t.of||!t.of.names)return false;const n=t.of.names,k=/^kit:(\d)$/.exec(m.key);
  if(k){if(!(n.kits||[])[+k[1]])return false;n.kits[+k[1]]=''}else{if(!n[m.key])return false;n[m.key]=''}
  (t.of.cleared||(t.of.cleared={}))[m.key]=m.name;saveTeam(t);return true}
ACT.msRemove=el=>{const m=msList()[+el.dataset.i];if(!m)return;histLabel('Health check: image reference removed','Health',()=>msRemove(m));toast(m.t.name+': the '+msSlotLabel(m)+' name “'+m.name+'” is removed; the slot shows the game\'s own image','ok');orDone()};
ACT.msRemoveAll=async()=>{const M=msList();if(!M.length)return;const c=M.filter(m=>m.cand).length,nt=new Set(M.map(m=>m.t.id)).size;
  if(!await ask('Remove the references?',`<b>${M.length}</b> image name${M.length===1?'':'s'} in <b>${nt}</b> team file${nt===1?'':'s'} point${M.length===1?'s':''} to ${M.length===1?'an image':'images'} the option file doesn't include. Each name is blanked in its team file, so the slot shows the game's own image. Nothing else changes, and the ${nt===1?'team is':'teams are'} written at the next export.${c?`<br><br><b>${c}</b> of them ${c===1?'has':'have'} a related file in the option file: press <b>Apply all suggested actions</b> first if you want ${c===1?'it':'those'} relinked instead of removed.`:''}<br><br>A snapshot is taken first, and you can undo it from the change history.`,'Remove '+M.length,true))return;
  await takeSnapshot('Before removing '+M.length+' image references',true);let n=0;histLabel('Health check: '+M.length+' image references removed','Health',()=>{M.forEach(m=>{if(msRemove(m))n++})});toast(n+' reference'+(n===1?'':'s')+' removed','ok');orDone()};
ACT.msMore=()=>{S.ui.msMore=true;rerender()};
ACT.msRelink=el=>{const m=msList()[+el.dataset.i];if(!m||!m.cand)return;histLabel('Health check: image relinked','Health',()=>msApply(m));toast(m.t.name+': '+msSlotLabel(m)+' relinked to '+m.cand.split('/').pop(),'ok');orDone()};
ACT.msRelinkAll=async()=>{const M=msList().filter(m=>m.cand);if(!M.length)return;
  if(!await ask('Relink the images?',`<b>${M.length}</b> slot${M.length===1?'':'s'} whose team file names an image the option file doesn't include get the related file it does include. You can undo it from the change history.`,'Relink '+M.length))return;
  let n=0;histLabel('Health check: '+M.length+' images relinked','Health',()=>{M.forEach(m=>{if(msApply(m))n++})});toast(n+' relinked','ok');orDone()};
/* ================= Game codes: the option file's competition and team codes, and who holds each ================= */
// RULE (rule book, "Game codes"): every competition and team in PES 2021 sits at a code (competition ID, team ID); the option file
// fills codes with its competition and team files. This page lists the codes (PES 2021's team list from PES Master, the option
// file's own files, and every code a studio record holds) and lets you give a code to any competition or club: it gets that code
// (its file is written with it at export) and the one that held it loses it ("no code": not exported until it gets one).
// "In Option File" reads the baseline (the option file as installed, settings.baseline), not the session: what the game has at
// each code even after a club or competition is deleted or moved in the studio. No baseline yet: the session's own files.
let _OPTB={k:'',v:null};
function codeOptBase(){const id=S.settings.baseline,d=id?dataFor('baseline'):null;const src=d||{teds:S.teds,comps:S.comps};const k=(d?id:'cur|'+Object.keys(S.teds||{}).length+'|'+compsArr().length);
  if(_OPTB.k===k)return _OPTB.v;const T=new Map(),C=new Map();
  Object.values(src.teds||{}).forEach(r=>{if(r&&!r.generated&&+r.tedTeamId&&r.origName&&!T.has(+r.tedTeamId))T.set(+r.tedTeamId,r.origName)});
  Object.values(src.comps||{}).forEach(c=>{const x=c&&c.ced;if(!x||x.generated||!+x.compId||C.has(+x.compId))return;C.set(+x.compId,inGameComp(c)||x.origName||'')});
  const v={T,C,loading:!!id&&d===undefined};if(!v.loading)_OPTB={k,v};return v}
const codeOptName=(kind,id)=>(kind==='team'?codeOptBase().T:codeOptBase().C).get(+id)||'';
function codeRows(kind){const ids=new Set();
  const B=codeOptBase();
  if(kind==='team'){(PES21_TEAMS||[]).forEach(x=>ids.add(+x.id));Object.values(S.teds||{}).forEach(r=>{if(+r.tedTeamId)ids.add(+r.tedTeamId)});teamsArr().forEach(t=>{if(+t.gameId)ids.add(+t.gameId)});B.T.forEach((n,i)=>ids.add(i))}
  else{KNOWN_COMP_IDS.forEach(i=>ids.add(i));compsArr().forEach(c=>{if(+c.gameId)ids.add(+c.gameId);if(c.ced&&+c.ced.compId)ids.add(+c.ced.compId)});B.C.forEach((n,i)=>ids.add(i))}
  const pes=new Map((PES21_TEAMS||[]).map(x=>[+x.id,x]));
  // competitions: only codes with a usable slot are the game's; a file holding any other ID is listed under Files with no Codes
  const rows=[...ids].filter(id=>id&&(kind==='team'||slotOf(id))).sort((a,b)=>a-b).map(id=>{const held=(kind==='team'?teamsArr().filter(t=>!t.sameAs):compsArr()).filter(x=>+x.gameId===id);const p=pes.get(id);
    return{id,held,opt:codeOptName(kind,id),pes:p?p.name:'',league:p?p.league:''}});
  // not allocated: a club or competition with no code at all (the game's own league folders excepted: they are in the game)
  const none=(kind==='team'?teamsArr().filter(t=>!t.sameAs):compsArr().filter(c=>!ofGameComp(c))).filter(x=>!+x.gameId).sort((a,b)=>a.name.localeCompare(b.name)).map(x=>({id:null,held:[x],opt:'',pes:'',league:'',none:true}));
  return none.concat(rows)}
// A competition is in the game only when it is one of the game's own (fixed: no file, ofGameComp) or holds a usable slot: a code
// in the game's slot table, with its file carrying that code and its own slot together. A file whose code and slot are two
// competitions' is accepted and changes nothing (tests 21 to 23, 22 November 2026), so an ID alone is not a place in the game.
const _CPAIR=new WeakMap();
function compPairOk(x,id){const d=x.ced;if(!d||!d.b64)return !!x.codeSet;// no file yet: one is made from a template with the slot's pair at export
  let m=_CPAIR.get(d);if(!m)_CPAIR.set(d,m=new Map());const k=(x.codeSet?id:0)+'|'+d.b64;if(!m.has(k))m.set(k,!cedProblem(d.b64,x.codeSet?id:0));return m.get(k)}
const compPlaced=x=>{if(!x)return false;if(ofGameComp(x))return true;const id=+x.gameId;return !!(id&&!x.noCode&&slotOf(id)&&compPairOk(x,id))};
const codePlaced=(kind,x)=>{if(kind!=='team')return compPlaced(x);const P=placeOf(),id=+x.gameId;return !!(id&&!x.noCode&&!notInGame(id)&&(x.codeSet||P.T.has(id)))};
const codeHolder=(kind,x)=>`<button class="tocid" data-act="${kind==='team'?'tocTeam':'tocComp'}" data-id="${x.id}">${esc(x.name)}</button>${x.codeSet&&+x.gameId?' <span class="tag t-upd" title="Code set on this page">set</span>':''}${codePlaced(kind,x)?'':' <span class="tag t-mov" title="'+(+x.gameId?'A code the game does not have: it would come in as a new one':'No code')+'">no place in the game</span>'}`;
// the table: Code · In PES · In Option File · Your Update · [Apply]. "Your Update" shows who holds the code in the studio now, and a
// list of every competition or team without a code (or with one the game doesn't have) to give it to; choosing another shows Apply.
/* ----- A team's league is its code (rule book "A team's league is its team code"; database rules §3) -----
   Every team code of the game belongs to one league or group of the game, for good: the 20 codes of the PAS League are the BRI
   SUPER LEAGUE's 20 places whoever sits on them, also after a team is deleted and its code is free. So a team filed under a
   league is only ever offered that league's own codes, and a code is only ever offered to teams of its league (or to teams
   filed under no league). The league of a code is the game's own list (slotLeagueOf); the league of a team is the game league
   its competition stands for (c.gameLeague). */
const teamLeagueKey=t=>{const c=t&&S.comps[t.compId];return c&&isLeagueComp(c)&&c.gameLeague?c.gameLeague:''};
const codeLeagueOk=(t,code)=>{const k=teamLeagueKey(t),l=slotLeagueOf(code);return !k||!l||k===l};
const codeUncoded=kind=>(kind==='team'?teamsArr().filter(t=>!t.sameAs):compsArr().filter(c=>!ofGameComp(c))).filter(x=>!+x.gameId||!codePlaced(kind,x)).sort((a,b)=>(!!a.parked-!!b.parked)||a.name.localeCompare(b.name));
/* ----- Game codes page: Competitions · Teams · Images · Free codes, each in the same two or three tables -----
   Competitions, Teams and Images each have "Game Codes" (only the codes the game has: its preset slots, team codes and image
   names) and "Files with no Codes" (every competition, team or image file that has none). Free codes has Competitions, Teams
   and Images: the codes no file holds, ready to give to a file without one. A code is free when no file holds it, whether it
   was freed on this page or never used. */
const codeSubOf=tab=>((S.ui.codeSub||(S.ui.codeSub={}))[tab])||(tab==='free'?'comp':'codes');
const codePreset=(kind,id)=>{const P=placeOf();return (kind==='team'?P.T:P.C).has(+id)};
// every preset code no file holds: those freed on this page (with the image names the game has there) and those never used
// A team code PES fixes (codeFixedWhy) is never a free code, held or not: the game keeps its own team there, so it is not
// listed, counted or offered as free anywhere (the user, 2026-11-28).
/* ----- Codes not in the user's game (the user, 2026-12-03: "add it") -----
   The game's team list the studio uses (pesmaster) and the option file can name a team code the user's game does not have: on
   3 December 2026, 2496 and 2497 (NEW YORK RED BULLS and TORONTO in the option file) did not exist in the user's PES 2021 at
   all, so every file on them was refused ("doesn't exist") and SHABAB AL AHLI DUBAI and SHARJAH never came in. A code marked
   on Game codes → Teams ("Not in my game") is never offered as a free code and is not a confirmed game ID: a team holding it
   has the ID taken off (codeSweep, the one rule of 7 December 2026). The mark is about the game's list of codes, not a kind
   of team, and can be taken off again. */
/* Codes the game has a team on and takes no file for (docs/GAME_TESTS.md 61): 128, the game's Bayer Leverkusen, refused FC
   BARCELONA's file, "prohibited", on 12 December 2026; 127, FC Bayern München, is the same kind (the option file carries
   neither club there) and is not offered either (the user, 12 December 2026: "just stop the system from offering"). */
const GAME_REFUSES={128:'the game refused a team file on it ("prohibited", 12 December 2026)',127:'the game keeps FC Bayern München there, as it keeps Bayer Leverkusen on 128, where a team file was refused'};
const notInGame=id=>!!(GAME_REFUSES[+id]||((S.settings.notInGame||{}).team||{})[+id]);
ACT.codeNIG=el=>{const id=+el.dataset.code;if(!id)return;const N=S.settings.notInGame||(S.settings.notInGame={team:{}});N.team=N.team||{};
  if(N.team[id])delete N.team[id];else N.team[id]=Date.now();saveSettings();
  const h=teamsArr().filter(t=>!t.sameAs&&!t.noCode&&+t.gameId===id).map(t=>t.name);
  toast(N.team[id]?'Code '+id+' is marked as not in your game: it is never offered as a free code'+(h.length?'; '+h.join(', ')+' hold'+(h.length===1?'s':'')+' it: not in the game now, until '+(h.length===1?'it gets':'they get')+' another game ID':''):'Code '+id+' is in your game again','ok');codeSweep();rerender()};
function codeFreeAll(kind){const av=new Map(codeAvail(kind).filter(e=>!(kind==='team'&&notInGame(e.id))).map(e=>[e.id,e]));const out=[];const fx=id=>kind==='team'&&(nameFixed(id)===2||notInGame(id));
  codeRows(kind).forEach(r=>{if(r.none||r.held.length||!codePreset(kind,r.id)||fx(r.id))return;out.push(Object.assign({pes:kind==='team'?r.pes:'',opt:r.opt,league:r.league},av.get(r.id)||{id:r.id,from:'',names:null,unused:true}))});
  av.forEach((e,id)=>{if(!fx(id)&&!out.some(x=>x.id===id))out.push(e)});return out.sort((a,b)=>a.id-b.id)}
const codeNo=(kind,id)=>kind==='comp'?'slot '+(slotOf(id)||id):'code '+id;
/* image names are the game's codes for images: it keeps every imported image by its file name */
const IMG_SLOTS_T=[['emblem',0],['manager',0],['stadium',0],['sp1',0],['sp2',0],['sp3',0],['kit',0],['kit',1],['kit',2],['kit',3],['kit',4]],IMG_SLOTS_C=[['emblem',0]];
const imgIsT=o=>Array.isArray(o.players);
const imgSlotKey=(o,kind,k)=>(imgIsT(o)?'T':'C')+':'+o.id+':'+kind+':'+(k||0);
const imgSlotLabel=(o,kind,k)=>!imgIsT(o)?'Logo':kind==='kit'?'Kit: '+(OF_KIT_SLOT[k]?kitPlaceLabel(OF_KIT_SLOT[k]):k+1):({emblem:'Crest',manager:'Manager photo',stadium:'Stadium',sp1:'Board 1',sp2:'Board 2',sp3:'Board 3'})[kind];
const imgSlotCls=(o,kind)=>kind==='kit'?'kit':/^sp\d$/.test(kind)?'sponsor':kind==='emblem'?(imgIsT(o)?'emblem':'comp'):kind;
const IMG_CLS_LBL={emblem:'Team crest',comp:'Competition logo',kit:'Kit',manager:'Manager photo',stadium:'Stadium',sponsor:'Sponsor board'};
function imgSlotImage(o,kind,k){if(!imgIsT(o))return o.emblem||'';if(kind==='emblem')return o.emblem||'';if(kind==='manager')return o.managerPhoto||'';if(kind==='stadium')return o.stadiumImg||'';
  if(kind==='kit'){const z=(o.kits||[]).find(z=>z.slot===OF_KIT_SLOT[k]);return z?z.img||'':''}return spOf(o)[+kind[2]-1]||''}
function imgSlotSet(o,kind,k,id){if(!imgIsT(o)){o.emblem=id;saveComp(o);return}
  if(kind==='emblem')o.emblem=id;else if(kind==='manager')o.managerPhoto=id;else if(kind==='stadium')o.stadiumImg=id;
  else if(kind==='kit'){o.kits=o.kits||[];let z=o.kits.find(z=>z.slot===OF_KIT_SLOT[k]);if(!z){z=teamKit(o,OF_KIT_SLOT[k]);o.kits.push(z)}z.img=id}
  else{const s=spOf(o).slice();s[+kind[2]-1]=id;o.sponsorImgs=s}saveTeam(o)}
const imgNameIn=(N,P,kind,k)=>{N=N||{};P=P||{};const nm=kind==='kit'?(N.kits||[])[k]:N[kind];const pt=kind==='kit'?(P.kits||[])[k]:/^sp\d$/.test(kind)?(P.sponsors||[])[+kind[2]-1]:P[kind];return nm?{name:nm,path:pt||''}:null};
// the game name a file's image is written under: its own file's, one given on this page, or the one its code brings; null = none
function imgSlotName(o,kind,k){const ov=(S.settings.imgCodes||{})[imgSlotKey(o,kind,k)];if(ov&&ov.name)return Object.assign({set:true},ov);
  if(o.of&&o.of.names&&!codeMoved(o)&&!o.noCode){const n=imgNameIn(o.of.names,null,kind,k);if(n)return n}return codeImgName(o,kind,k)}
function imgCodeData(){const rows=new Map();const add=(n,cls,label,opt)=>{if(!n||!n.name)return;const key=n.name.toLowerCase();if(!rows.has(key))rows.set(key,{key,name:n.name,path:n.path,cls,label,opt,holder:null})};
  const T=teamsArr().filter(t=>!t.sameAs),C=compsArr();
  T.forEach(t=>{if(t.of&&t.of.names)IMG_SLOTS_T.forEach(([kind,k])=>add(imgNameIn(t.of.names,null,kind,k),imgSlotCls(t,kind),imgSlotLabel(t,kind,k),t.name))});
  C.forEach(c=>{if(c.of&&c.of.names)add(imgNameIn(c.of.names,null,'emblem',0),'comp','Logo',c.name)});
  // names of codes whose holder was deleted: kept in the code book
  [['team',IMG_SLOTS_T],['comp',IMG_SLOTS_C]].forEach(([kd,SL])=>Object.values(codeBook(kd)).forEach(e=>{if(!e.names)return;const fake=kd==='team'?{players:[]}:{};SL.forEach(([kind,k])=>add(imgNameIn(e.names,null,kind,k),imgSlotCls(fake,kind),imgSlotLabel(fake,kind,k),e.from||''))}));
  // images of the option file that no file names, deleted or ignored in the health check: the game still has their names
  {const pk=S.settings.ofPkg,st=S.settings.ofOrphan||{};if(pk)Object.keys(st).forEach(key=>{if(!key.startsWith(pk.id+'|'))return;const path=key.slice(pk.id.length+1);let kd='';try{kd=orKind(path)||''}catch(e){}
    add({name:path.split('/').pop(),path},IMG_CLS_LBL[kd]?kd:kd==='logo'?'comp':'emblem',st[key]==='del'?'deleted from the export':'ignored',path.split('/').slice(-2,-1)[0]||'')})}
  const un=[];const live=o=>!o.parked&&!o.noCode;
  const scan=(o,SL)=>SL.forEach(([kind,k])=>{const n=live(o)?imgSlotName(o,kind,k):null;const img=imgSlotImage(o,kind,k);const has=!!(img&&S.images[img]);
    if(n&&rows.has(n.name.toLowerCase())){const r=rows.get(n.name.toLowerCase());if(!r.holder)r.holder={o,kind,k,img:has?img:'',set:!!n.set}}
    else if(has&&!n)un.push({key:imgSlotKey(o,kind,k),o,kind,k,img,cls:imgSlotCls(o,kind),label:imgSlotLabel(o,kind,k)})});
  T.forEach(t=>scan(t,IMG_SLOTS_T));C.forEach(c=>{if(!ofGameComp(c))scan(c,IMG_SLOTS_C)});
  const all=[...rows.values()].sort((a,b)=>a.name.localeCompare(b.name));return{rows:all,un,free:all.filter(r=>!r.holder&&r.path),given:all.filter(r=>r.holder&&r.holder.set)}}
// the count in the Free codes tab is slow to work out (over a second on a full option file), so it is kept for 3 seconds
let _CFN={at:0,n:0};const codeTabsHTML=tab=>{if(Date.now()-_CFN.at>3000||_CFN.r!==pcReady())_CFN={r:pcReady(),n:codeFreeAll('comp').length+codeFreeAll('team').length+(pcFreeCount()||0)+imgCodeData().free.length,at:Date.now()};const nF=_CFN.n;
  return `<div class="tabs" role="tablist" aria-label="Game codes">${[['rules','What can change'],['comp','Competitions'],['team','Teams'],['pl','Players'],['img','Images'],['free','Free codes ('+nF+')']].map(([k,l])=>`<button role="tab" aria-selected="${tab===k}" class="${tab===k?'on':''}" data-act="codeTab" data-tab="${k}">${l}</button>`).join('')}</div>`};
const codeSubsHTML=(tab,list)=>`<div class="row" role="tablist" aria-label="Tables" style="gap:6px;margin:-6px 0 12px">${list.map(([k,l])=>`<button type="button" role="tab" aria-selected="${codeSubOf(tab)===k}" class="chip ${codeSubOf(tab)===k?'on':''}" data-act="codeSub" data-tab="${tab}" data-sub="${k}">${l}</button>`).join('')}</div>`;
const codeIntro={pl:'Every player in the game sits at a code, his player ID. The game only changes players it has: a team file can\'t add one, so a player with no code is left out of the export. Give him the code of a player the game has that no team uses any more (one you deleted or replaced): he is written over that player and keeps that player\'s look until you edit it in the game.',comp:'Every competition in PES 2021 sits at a slot; the game places a competition file by its slot, and its code goes with it.',team:'Every team in PES 2021 sits at a code, its team ID.',img:'The game keeps every imported image by its file name, so an image name is the code of an image: a new image goes in without taking space only under a name the game already has. Deleted and ignored images leave their names free; Apply renames an image with no code to the name you choose.',
  free:'Codes no file holds: freed on this page (kept out of the game, or deleted) or never used. Give one to a file without a code; a freed code also brings the image names the game has there, so the new images overwrite those and take no space.'};
const codeFind=(tab,ph)=>`<input type="search" data-in="codeQ" placeholder="${ph}" value="${esc((S.ui.codeF||{}).q||'')}" style="min-width:220px">`;
// the competition filter lists the competitions that have teams (a league of the game, the World Cup, a pool): a cup has no
// team codes of its own, so choosing one always gave an empty table
const codeCompSel=()=>`<select data-ch="codeComp" aria-label="Competition filter"><option value="">All competitions</option>${opts(compsArr().filter(c=>c.gameLeague||c.worldCup||compMembers(c).some(t=>!t.sameAs)).sort((a,b)=>a.name.localeCompare(b.name)).map(c=>[c.id,c.name]),(S.ui.codeF||{}).comp||'')}</select>`;
const codeMoreHTML=(n,lim)=>n>lim?`<div class="row" style="margin-top:8px"><span class="small muted">Showing ${lim} of ${n}</span><button class="sm" data-act="codeMore">Show all</button></div>`:'';
const codeApplyTd=(act,attrs,show)=>`<td><button class="sm primary code-apply" data-act="${act}" ${attrs}${show?'':' hidden'}>Apply</button></td>`;
/* ----- The code suggested for a team that has none (the user, 2026-11-28: "when offering to assign a game ID for a team,
   suggest (auto select) the league that they came with") -----
   Where the team came from says which league's code it should get. In order: the code it had and lost (the code book), the
   code of its own team file, a code it still carries that the game does not have. That exact code is suggested when it is
   free; otherwise the first free code of the same league; otherwise the first free code of the league it is filed under.
   The suggestion is selected in the list, with why, and Apply is ready: nothing changes until it is pressed. */
function codeCame(t){let was=0,at=-1;Object.entries(codeBook('team')).forEach(([id,e])=>{if(e&&e.fromId===t.id&&(e.at||0)>at){was=+id;at=e.at||0}});
  const r=(S.teds||{})[t.id],file=r&&!r.generated&&+r.tedTeamId?+r.tedTeamId:0,old=+t.gameId||0;
  const src=was?[was,'the code it had']:file?[file,'the code of its own team file']:old?[old,'the code it came with']:null;
  return{id:src?src[0]:0,why:src?src[1]:'',league:(src&&slotLeagueOf(src[0]))||''}}
function codeSuggest(t,free){if(!t||!free||!free.length)return null;const c=codeCame(t),key=teamLeagueKey(t);
  // a code the league gives up when it is made smaller is suggested last: one that stays longer comes first (LEAGUE_DROP)
  const stay=k=>free.filter(e=>slotLeagueOf(e.id)===k).sort((a,b)=>codeDropAt(a.id)-codeDropAt(b.id))[0];
  const ex=c.id&&free.find(e=>e.id===c.id);if(ex){const s=codeDropAt(ex.id)?stay(slotLeagueOf(ex.id)):null;if(!s||s.id===ex.id)return{e:ex,note:c.why};
    return{e:s,note:'a code that stays in '+csLeagueName(slotLeagueOf(s.id))+' longer than '+ex.id+' ('+c.why+'), which the game moves to the pool when the league is set to '+codeDropAt(ex.id)+' teams'}}
  const lg=c.league&&stay(c.league);if(lg)return{e:lg,note:'a code of '+csLeagueName(c.league)+', the league it came with'};
  const fk=key&&stay(key);if(fk)return{e:fk,note:'a code of '+csLeagueName(key)+', the league it is filed under'};
  return null}
const codeTable=(heads,body,empty,w0)=>body.length?`<div class="tw"><table class="codes"><thead><tr>${heads.map((h,i)=>`<th${i===0?' style="width:'+(w0||90)+'px"':i===heads.length-1?' style="width:90px"':''}>${h}</th>`).join('')}</tr></thead><tbody>${body.join('')}</tbody></table></div>`:`<p class="muted small">${empty}</p>`;
const codeInPes=(kind,id,pes,league)=>kind==='team'?(pes?esc(pes)+`<div class="small muted">${esc(csLeagueName(league))}</div>`:'<span class="muted">—</span>'):(KNOWN_COMP_IDS.includes(id)?'<span class="small muted">a competition of the game</span>':'<span class="muted">—</span>');
const FREE_TAG=t=>`<span class="tag t-add" title="${esc(t)}">free code</span>`;
// Fixed codes can't be changed on Game codes (the user, 2026-11-23, from the game tests). The tag comes from the What can change
// rules (the relay, gameRule): a team code is fixed when its league's teams can't be replaced (Which teams ✕): the game keeps its
// own team there under its own name. It is never given to another team, and the game's own team there never takes another
// code. Since 2026-11-29 a fixed team code can still be given on Game codes (codeFixedAsk): the tag sits beside the game's
// team, and the team given the code plays under that name with its own players. A competition slot held by a
// competition that can't lose it (the World Cup, a competition holding one of the game's fixed teams: compLockWhy) stays.
function codeFixedWhy(kind,id,holder){if(kind==='team'){if(+id&&nameFixed(+id)===2){const pn=pesTeamName(+id)||'its team';
      // a club of the project on a fixed code: the code is fixed all the same (the user, 2026-11-28); the club leaves it from its own page
      return 'Code '+id+' is fixed by PES: the game keeps '+pn+' here under its own name, whatever file is imported (What can change: the teams of its league can\'t be replaced). A team given it plays under the name '+pn+' with its own players.'+(holder&&!gameOwnTeam(holder)?' '+holder.name+' is expected to play under the name '+pn+' with its own players.':'')}
    if(holder&&teamFixed(holder))return holder.name+' is a team the game keeps at its code: it can\'t take another code.';return ''}
  // a competition slot: fixed by its own row (the World Cup is kept by the studio; Which teams ✕: its teams can't be replaced)
  return compFixedWhy(holder)}
// A competition PES fixes, from the relay (gameRule, Which teams ✕), whether it holds a slot or is one of the game's own
// leagues with no competition file and no slot (Serie A, Ligue 1: they were in no table of Game codes, so they had no tag;
// the user, 2026-11-28). The World Cup is kept by the studio. One tag, Fixed by PES, on Game codes (Competitions, What can
// change) and on the Competitions page.
function compFixedWhy(c){if(!c)return '';if(c.worldCup)return 'This slot stays with '+c.name+': '+compLockWhy(c);
  const r=gameRule(c,'teams');if(r.k!=='n')return '';
  return c.name+' is fixed by PES: its teams can\'t be replaced in the game, they keep the game\'s own names (What can change: Which teams). '+(ofGameComp(c)?'It is one of the game\'s own leagues: it has no competition file and no slot to give.':'Its slot stays with it.')}
const compFixedTag=c=>{const w=compFixedWhy(c);return w?' '+FIXED_TAG(w):''};
const FIXED_TAG=why=>`<span class="tag t-upd" title="${esc(why)}">Fixed by PES</span>`;
// the codes of a competition, for the competition filter: a team's league is its code, so they are the codes of its league in
// the game (the World Cup: the national teams' codes), whoever holds them and also when no one does
const codeInComp=(c,id)=>{const g=slotLeagueOf(id);return !!g&&(c.worldCup?isNatKey(g):g===c.gameLeague)};
// until the option file's team files are read no code is known to be fixed, so the team tables wait: a fixed code never shows
// as free, with a picker, for a moment (pcLoadAll redraws the page when it is done)
const codeFixWaitHTML=()=>`<p class="muted" role="status">Reading the team files to see which codes PES fixes… <span id="pc-prog">${PC.run&&PC.of?PC.n+' of '+PC.of+' team files':''}</span></p>`;
// --- Competitions / Teams ---
function codeKindHTML(tab,q){if(S.settings.ofPkg&&!pcReady())pcLoadAll();// which codes PES fixes comes from the team files
  const sub=codeSubOf(tab),lim=S.ui.codeAll?1e9:200;const un=codeUncoded(tab);const noun=tab==='team'?'team':'competition';
  const subs=codeSubsHTML(tab,[['codes','Game Codes'],['files','Files with no Codes ('+un.length+')']]);
  if(tab==='team'&&!PES21_TEAMS)return subs+'<p class="muted">Reading PES 2021\'s team list…</p>';
  if(S.settings.ofPkg&&!pcReady())return subs+codeFixWaitHTML();
  if(sub==='files'){const free=codeFreeAll(tab);const fcF=tab==='team'?S.comps[(S.ui.codeF||{}).comp]:null;const inF=fcF?new Set(compMembers(fcF).map(t=>t.id)):null;
    const shown=un.filter(x=>(!q||norm(x.name+' '+(tab==='team'?compName(x.compId):'')).includes(q))&&(!inF||inF.has(x.id)));
    // a team filed under a league is offered that league's own codes only (codeLeagueOk): a team's league in the game is its code
    const sgUsed=new Set();
    // codes PES fixes that no team holds can be given too (the user, 2026-11-29): offered after the free ones, never suggested
    const fixFree=tab==='team'?codeRows('team').filter(r=>!r.none&&!r.held.length&&codePreset('team',r.id)&&nameFixed(r.id)===2).map(r=>({id:r.id,pes:r.pes,opt:r.opt,fixed:true})):[];
    const foFor=x=>{const key=tab==='team'?teamLeagueKey(x):'';const L=(key?free.filter(e=>slotLeagueOf(e.id)===key).sort(codeGiveSort):free).filter(e=>!codeFixedWhy(tab,e.id,null)&&(tab!=='team'||!poolContWhy(x,slotLeagueOf(e.id))));const more=tab==='team'&&key?codeContFree(x,key):[];
      const LF=key?fixFree.filter(e=>slotLeagueOf(e.id)===key):fixFree;
      if(!L.length&&!LF.length&&!more.length)return{html:`<option value="" selected>${key?'No free code in '+esc(csLeagueName(key)):'No available codes'}</option>`,n:0,key};
      const sg=tab==='team'?codeSuggest(x,L.filter(e=>!sgUsed.has(e.id))):null;if(sg)sgUsed.add(sg.e.id);// one free code is suggested to one team only
      return{sg,html:`<option value=""${sg?'':' selected'}>— No code —</option>${L.map(e=>`<option value="${e.id}"${sg&&sg.e.id===e.id?' selected':''}>${tab==='comp'?'Slot '+(slotOf(e.id)||'—'):e.id}${e.pes||e.opt?' · '+esc(e.pes||e.opt):''}${e.from?' (freed from '+esc(e.from)+')':''}${tab==='team'?codeDropNote(e.id):''}</option>`).join('')}${LF.map(e=>`<option value="${e.id}">${e.id} · ${esc(e.pes||e.opt||'')} (fixed by PES: the team plays under this name)</option>`).join('')}${codeMoveOpts(x,more)}`,n:L.length+LF.length+more.length,key,more:more.length}};
    return subs+`<div class="row" style="margin-bottom:8px;gap:10px;flex-wrap:wrap">${codeFind(tab,'Find a '+noun)}${tab==='team'?codeCompSel():''}<span class="small muted">${un.length} ${noun}${un.length===1?'':'s'} with no code · ${free.length} free ${tab==='comp'?'slots':'codes'} to give</span></div>`
     +codeTable([tab==='team'?'Team':'Competition',tab==='team'?'Competition':'Type','Status','Give it a code',''],shown.slice(0,lim).map(x=>{const fo=foFor(x);return `<tr data-x="${x.id}"><td colspan="1"><button class="tocid" data-act="${tab==='team'?'tocTeam':'tocComp'}" data-id="${x.id}">${esc(x.name)}</button></td>
       <td class="small muted">${tab==='team'?esc(compName(x.compId)||'—'):compKindLabel(x)}</td>
       <td class="small">${x.parked?'kept out of the game':+x.gameId?'code '+x.gameId+' is not one the game has':x.noCode?'lost its code':'no code yet'}</td>
       <td><select class="code-sel" data-cur="" aria-label="A code for ${esc(x.name)}" ${fo.n?'':'disabled'}>${fo.html}</select>${fo.key?`<div class="small muted">${fo.n?'The codes of '+esc(csLeagueName(fo.key))+' first'+(fo.more?', then the free codes of the other leagues and pools of its continent: taking one of those moves the team there':'; no other league or pool of its continent has a free code'):'Every code of this league is held, and no other league or pool of its continent has a free code: free one by giving its team another code'}</div>`:''}${fo.sg?`<div class="small muted">Suggested and selected: ${esc(fo.sg.e.id)}, ${esc(fo.sg.note)}</div>`:''}</td>${codeApplyTd('codeFileApply',`data-kind="${tab}" data-x="${x.id}"`,!!fo.sg)}</tr>`}),`Every ${noun} has a code.`)+codeMoreHTML(shown.length,lim)}
  const rows=codeRows(tab).filter(r=>!r.none&&(codePreset(tab,r.id)||tab==='team'&&notInGame(r.id)));/* a code marked not in the game stays listed, to take the mark off */const avail=new Map(codeAvail(tab).map(e=>[e.id,e]));
  // Teams: the competition filter keeps the codes whose club, now or in the option file, plays in that competition
  const fc=tab==='team'?S.comps[(S.ui.codeF||{}).comp]:null;const inC=fc?new Set(compMembers(fc).map(t=>t.id)):null;
  const origAt=new Map();if(fc)Object.values(S.teds||{}).forEach(x=>{if(!x.generated&&+x.tedTeamId&&S.teams[x.id])(origAt.get(+x.tedTeamId)||origAt.set(+x.tedTeamId,[]).get(+x.tedTeamId)).push(x.id)});
  if(tab==='comp')rows.sort((a,b)=>(slotOf(a.id)||999)-(slotOf(b.id)||999)||a.id-b.id);
  // Which codes: Free (no holder and not fixed), Fixed by PES, or all. Teams open on Free, competitions on all.
  const fwOf=new Map(rows.map(r=>[r.id,codeFixedWhy(tab,r.id,r.held[0])]));const isFree=r=>!r.held.length&&!fwOf.get(r.id);
  const sk=tab==='team'?'show':'showC';let show=(S.ui.codeF||{})[sk]||(tab==='team'?'free':'all');if(!['free','fixed','mismatch','all'].includes(show)||(show==='mismatch'&&tab!=='team'))show='all';
  // Mismatch (the user, 2026-11-29: "add mismatched rows to the filter"): fixed team codes whose team is not the game's own (fxNote)
  const isMis=r=>tab==='team'&&!!fwOf.get(r.id)&&!!fxNote(r.pes,r.held[0]);const nMis=tab==='team'?rows.filter(isMis).length:0;
  const nFree=rows.filter(isFree).length,nFixed=rows.filter(r=>fwOf.get(r.id)).length;
  const shown=rows.filter(r=>(show==='free'?isFree(r):show==='fixed'?!!fwOf.get(r.id):show==='mismatch'?isMis(r):true)&&(!q||norm([tab==='comp'?slotOf(r.id):r.id,r.opt,r.pes,...r.held.map(x=>x.name)].join(' ')).includes(q))&&(!fc||codeInComp(fc,r.id)||r.held.some(x=>inC.has(x.id))||(origAt.get(r.id)||[]).some(id=>inC.has(id))));
  const freeIds=tab==='team'?new Set(codeFreeAll('team').map(e=>e.id)):new Set();
  const optsFor=r=>{const cur=r.held[0];const list=[...(cur?[cur]:[]),...un.filter(x=>(!cur||x.id!==cur.id)&&(tab!=='team'||codeTeamOk(x,r.id,!cur&&freeIds.has(r.id))))];// teams of the code's own league, and for a free code the teams of its continent (they move there)
    return `<option value="" ${cur?'':'selected'}>— Free —</option>${list.map(x=>`<option value="${x.id}" ${cur&&x.id===cur.id?'selected':''}>${esc(x.name)}${x===cur?'':x.parked?' (kept out of the game)':tab==='comp'?' (no slot in the game)':+x.gameId?' (code '+x.gameId+', no place in the game)':' (no code)'}${tab==='team'&&x!==cur&&codeMoveKey(x,r.id)?' · moves here from '+esc(compName(x.compId)):''}</option>`).join('')}`};
  const N=tab==='comp'?'slots':'codes';
  // Competitions: the game's own leagues (no competition file, so no slot) come after the slots, each with its answer from the
  // relay: Fixed by PES, or its teams can be replaced. They have nothing to give, so no picker.
  const own=tab==='comp'?compsArr().filter(c=>!c.noCode&&crKind(c)==='own').sort((x,y)=>x.name.localeCompare(y.name)).map(c=>({c,fw:compFixedWhy(c)})):[];
  const ownShown=own.filter(o=>(show==='fixed'?!!o.fw:show==='all')&&(!q||norm(o.c.name+' '+(inGameComp(o.c)||'')).includes(q)));
  const ownFixed=own.filter(o=>o.fw).length;
  const ownTr=o=>`<tr data-own="${o.c.id}"><td><span class="muted" title="One of the game's own leagues: no competition file, so no slot">—</span></td><td>${esc(inGameComp(o.c)||o.c.name)}</td>
      <td><b>${esc(o.c.name)}</b> ${o.fw?FIXED_TAG(o.fw):'<span class="small muted">the game\'s own league: no slot to give; its teams can be replaced</span>'}</td><td></td></tr>`;
  return subs+`<div class="row" style="margin-bottom:8px;gap:10px;flex-wrap:wrap">${codeFind(tab,'Find a '+(tab==='comp'?'slot':'code')+' or name')}<select data-ch="codeShow" data-k="${sk}" aria-label="Which ${N}">${opts([['free','Free '+N+' ('+nFree+')'],['fixed','Fixed by PES ('+(nFixed+ownFixed)+')'],...(tab==='team'?[['mismatch','Mismatch ('+nMis+')']]:[]),['all','All '+(tab==='team'?'team codes':'slots'+(own.length?' and leagues':''))+' ('+(rows.length+own.length)+')']],show)}</select>${tab==='team'?codeCompSel():''}
    <span class="small muted">${rows.length} ${N} the game has · ${nFree} free · ${nFixed+ownFixed} fixed by PES${own.length?' · '+own.length+' leagues of the game\'s own, with no slot':''}</span></div>`
   +codeTable(tab==='comp'?['Slot','In Option File','Your Update','']:['Code','In PES','In Option File','Your Update',''],shown.slice(0,lim).map(r=>{const e=avail.get(r.id),fw=fwOf.get(r.id);return `<tr data-code="${r.id}"><td><b>${tab==='comp'?(slotOf(r.id)||'—'):r.id}</b></td>
      ${tab==='comp'?'':`<td>${codeInPes(tab,r.id,r.pes,r.league)}${fw?' '+FIXED_TAG(fw):''}${GAME_REFUSES[r.id]?` <span class="tag t-rem" title="Never offered: ${esc(GAME_REFUSES[r.id])}. A team holding it needs another code">takes no file</span>`:notInGame(r.id)?` <span class="tag t-rem" title="Marked on this page: your game has no team on this code, so it is never offered and a team holding it loses it">not in my game</span> <button class="sm ghost" data-act="codeNIG" data-code="${r.id}" title="Your game has this code after all">It is in my game</button>`:` <button class="sm ghost" data-act="codeNIG" data-code="${r.id}" title="Your game has no team on this code (a file for it is refused: 'doesn't exist'): it is never offered, and a team holding it has the ID taken off">Not in my game</button>`}</td>`}<td>${r.opt?esc(r.opt):'<span class="muted">—</span>'}</td>
      <td>${fw&&tab==='comp'?`<b>${esc(r.held[0]?r.held[0].name:(r.opt||r.pes||'its team'))}</b> ${FIXED_TAG(fw)}`:`<select class="code-sel" data-kind="${tab}" data-code="${r.id}" data-cur="${r.held[0]?r.held[0].id:''}" aria-label="Who gets ${codeNo(tab,r.id)}">${optsFor(r)}</select>`}${tab==='team'&&r.held[0]?akaTag(r.held[0]):''}${tab==='team'&&fw?`${fxTag(r.pes,r.held[0])}`:''}${r.held.length>1?` <span class="sev err" title="${esc(r.held.map(x=>x.name).join(', '))}">held twice</span>`:''}${r.held[0]&&r.held[0].codeSet?' <span class="tag t-upd" title="Set on this page">set</span>':''}${isFree(r)?' '+FREE_TAG(e?'Freed from '+(e.from||'')+': '+codeNameList(e).length+' image names the game has':'No file holds it'):''}</td>
      ${fw&&tab==='comp'?'<td></td>':codeApplyTd('codeRowApply',`data-kind="${tab}" data-code="${r.id}"`)}</tr>`}).concat(lim>=1e9||shown.length<=lim?ownShown.map(ownTr):[]),(show==='free'?'No free '+N:show==='fixed'?'No '+N+' fixed by PES':show==='mismatch'?'No fixed code is held by a team other than the game\'s own':'No '+N+' match')+(fc?' in this competition':'')+(q?' for this search':'')+(show==='all'?'.':`. Choose "All ${tab==='team'?'team codes':'slots'+(own.length?' and leagues':'')}" to see every one.`))+codeMoreHTML(shown.length,lim)}
// --- Images ---
// Deleted/ignored images (free codes): names the game has that no file writes to now. Apply renames the chosen image with no
// code to that name: it is written under it at export, over what the game has there.
function codeImgFreeTable(D,q,cls,lim){const list=D.given.concat(D.free).filter(r=>(!cls||r.cls===cls)&&(!q||norm(r.name+' '+r.opt+' '+(r.holder?r.holder.o.name:'')).includes(q)));
  return codeTable(['Code','Kind','Deleted/ignored from','Give it to',''],list.slice(0,lim).map(r=>{const h=r.holder,un=D.un.filter(u=>u.cls===r.cls).slice(0,150);
    return `<tr data-name="${esc(r.key)}"><td style="overflow-wrap:anywhere"><b>${esc(r.name)}</b></td><td class="small muted">${esc(IMG_CLS_LBL[r.cls]||'')}</td>
     <td>${r.opt?esc(r.opt)+`<div class="small muted">${esc(r.label)}</div>`:`<span class="small muted">${esc(r.label||'—')}</span>`}</td>
     <td>${h?`<div style="margin-bottom:4px">${imgCell(h.img)}<div class="small muted">${esc(h.o.name)} · ${esc(imgSlotLabel(h.o,h.kind,h.k))}</div></div>`:''}<select class="code-sel" data-cur="${h?'cur':''}" aria-label="Which image is renamed to ${esc(r.name)}">${h?'<option value="cur" selected>Keep this image</option><option value="">— Free —</option>':'<option value="" selected>— Free —</option>'}${un.map(u=>`<option value="${esc(u.key)}">${esc(u.o.name)} · ${esc(u.label)} (no code)</option>`).join('')}</select>${h?' <span class="tag t-upd" title="Renamed on this page">renamed</span>':' '+FREE_TAG('No file writes to this image name')}</td>
     ${codeApplyTd('imgCodeApply',`data-name="${esc(r.key)}"`)}</tr>`}),'No free image names yet: they come from codes freed on this page and from images deleted or ignored in the health check.',190)+codeMoreHTML(list.length,lim)}
const imgCell=id=>id&&S.images[id]?`<span class="row" style="gap:6px;flex-wrap:nowrap">${imgThumb(id)}<span class="small">${esc(S.images[id].name||'')}</span></span>`:'<span class="muted small">no image</span>';
const imgClsSel=()=>`<select data-ch="codeImgCls" aria-label="Kind of image"><option value="">All kinds</option>${opts(Object.entries(IMG_CLS_LBL),(S.ui.codeF||{}).cls||'')}</select>`;
function codeImgHTML(q){const sub=codeSubOf('img'),lim=S.ui.codeAll?1e9:200;const D=imgCodeData();const cls=(S.ui.codeF||{}).cls||'';
  const subs=codeSubsHTML('img',[['codes','Deleted/ignored images (free codes) ('+D.free.length+')'],['files','Images with no code ('+D.un.length+')']]);
  if(sub==='files'){const shown=D.un.filter(u=>(!cls||u.cls===cls)&&(!q||norm(u.o.name+' '+u.label+' '+(S.images[u.img].name||'')).includes(q)));
    return subs+`<div class="row" style="margin-bottom:8px;gap:10px;flex-wrap:wrap">${codeFind('img','Find a team or image')}${imgClsSel()}<span class="small muted">${D.un.length} image${D.un.length===1?'':'s'} with no name in the game · ${D.free.length} free image names to give</span></div>`
     +codeTable(['Image','Where it is used','Status','Rename it to',''],shown.slice(0,lim).map(u=>{const fr=D.free.filter(r=>r.cls===u.cls);return `<tr data-key="${esc(u.key)}"><td>${imgCell(u.img)}</td>
       <td><button class="tocid" data-act="${imgIsT(u.o)?'tocTeam':'tocComp'}" data-id="${u.o.id}">${esc(u.o.name)}</button><div class="small muted">${esc(u.label)}</div></td>
       <td class="small">${u.o.noCode||u.o.parked?'its '+(imgIsT(u.o)?'team':'competition')+' has no code':'goes in under a new name, which takes image space'}</td>
       <td><select class="code-sel" data-cur="" aria-label="An image name for ${esc(u.o.name)} ${esc(u.label)}"><option value="" selected>— No code —</option>${fr.slice(0,300).map(r=>`<option value="${esc(r.key)}">${esc(r.name)}${r.opt?' (was '+esc(r.opt)+')':''}</option>`).join('')}</select></td>${codeApplyTd('imgFileApply',`data-key="${esc(u.key)}"`)}</tr>`}),'Every image goes in under a name the game has.',190)+codeMoreHTML(shown.length,lim)}
  return subs+`<div class="row" style="margin-bottom:8px;gap:10px;flex-wrap:wrap">${codeFind('img','Find an image name')}${imgClsSel()}<span class="small muted">${D.free.length} free image names${D.given.length?' · '+D.given.length+' given on this page':''} · ${D.un.length} image${D.un.length===1?'':'s'} with no code</span></div>`+codeImgFreeTable(D,q,cls,lim)}
// --- Free codes ---
function codeFreeHTML(q){if(S.settings.ofPkg&&!pcReady())pcLoadAll();// which team codes PES fixes comes from the team files
  const lim=S.ui.codeAll?1e9:200;const D=imgCodeData();const F={comp:codeFreeAll('comp'),team:PES21_TEAMS?codeFreeAll('team'):[]};
  const nP=pcFreeCount();
  // until you pick a part, the tab opens on the first one with free codes (it opened on Competitions, empty, and looked like nothing was freed)
  if(!(S.ui.codeSub||{}).free){const first=[['comp',F.comp.length],['team',F.team.length],['pl',nP||0],['img',D.free.length]].find(x=>x[1]>0);if(first)(S.ui.codeSub||(S.ui.codeSub={})).free=first[0]}
  const sub=codeSubOf('free');const subs=codeSubsHTML('free',[['comp','Competitions ('+F.comp.length+')'],['team','Teams ('+F.team.length+')'],['pl','Players'+(nP==null?'':' ('+nP+')')],['img','Images ('+D.free.length+')']]);
  if(sub==='pl')return subs+codePlHTML(q,'free');
  if(sub==='img'){const cls=(S.ui.codeF||{}).cls||'';
    return subs+`<div class="row" style="margin-bottom:8px;gap:10px;flex-wrap:wrap">${codeFind('free','Find an image name')}${imgClsSel()}<span class="small muted">${D.free.length} free image names · ${D.un.length} image${D.un.length===1?'':'s'} with no code</span></div>`
     +codeImgFreeTable(D,q,cls,lim)}
  const kind=sub==='team'?'team':'comp';if(kind==='team'&&!PES21_TEAMS)return subs+'<p class="muted">Reading PES 2021\'s team list…</p>';if(kind==='team'&&S.settings.ofPkg&&!pcReady())return subs+codeFixWaitHTML();const un=codeUncoded(kind);
  const fc=kind==='team'?S.comps[(S.ui.codeF||{}).comp]:null;
  const shown=F[kind].filter(e=>(!q||norm([kind==='comp'?slotOf(e.id):e.id,e.pes,codeOptName(kind,e.id),e.from].join(' ')).includes(q))&&(!fc||codeInComp(fc,e.id)));
  return subs+`<div class="row" style="margin-bottom:8px;gap:10px;flex-wrap:wrap">${codeFind('free','Find a '+(kind==='comp'?'slot':'code')+' or name')}${kind==='team'?codeCompSel():''}<span class="small muted">${F[kind].length} free ${kind==='comp'?'slots':'codes'} · ${un.length} ${kind==='team'?'team':'competition'}${un.length===1?'':'s'} with no code</span></div>`
   +codeTable(kind==='comp'?['Slot','In Option File','Freed from','Give it to','']:['Code','In PES','In Option File','Freed from','Give it to',''],shown.slice(0,lim).map(e=>{const rec=e.fromId?(kind==='team'?S.teams:S.comps)[e.fromId]:null;const opt=codeOptName(kind,e.id);
     const optTd=`<td>${opt?esc(opt):'<span class="muted">—</span>'}</td>`;
     return `<tr data-code="${e.id}"><td><b>${kind==='comp'?(slotOf(e.id)||'—'):e.id}</b></td>${kind==='team'?`<td>${codeInPes(kind,e.id,e.pes,e.league)}</td>`:''}${optTd}
      <td>${rec?`<button class="tocid" data-act="${kind==='team'?'tocTeam':'tocComp'}" data-id="${rec.id}">${esc(rec.name)}</button> <span class="small muted">${rec.parked?'kept out of the game':'no code'}</span>`:e.from?`${esc(e.from)} <span class="small muted">${e.deleted?'deleted':'gone'}</span>`:'<span class="small muted">never used</span>'}</td>
      <td><select class="code-sel" data-kind="${kind}" data-code="${e.id}" data-cur="" aria-label="Who gets ${codeNo(kind,e.id)}"><option value="" selected>— Free —</option>${un.filter(x=>kind!=='team'||codeTeamOk(x,e.id,nameFixed(e.id)!==2&&!notInGame(e.id))).map(x=>`<option value="${x.id}">${esc(x.name)}${x.parked?' (kept out of the game)':''}${kind==='team'&&codeMoveKey(x,e.id)?' · moves here from '+esc(compName(x.compId)):''}</option>`).join('')}</select></td>
      ${codeApplyTd('codeRowApply',`data-kind="${kind}" data-code="${e.id}"`)}</tr>`}),'No free '+(kind==='comp'?'slots':'codes')+(fc?' in this competition':'')+(q?' for this search':'')+'.')+codeMoreHTML(shown.length,lim)}
/* ----- What can change: every competition, and what a file can change about it in PES 2021 (the user, 2026-11-24: "add this
   table to the app in game codes, make it the first tab"). A tick or a cross rests on a game test up to test 64 (22 November
   2026; docs/GAME_TEST_RUN_2026-11-22.md; 61 to 64 kept, the user: "keep those and apply their results"). Everything recorded on 24 November is withdrawn (the user, 2026-11-24: "I don't
   trust the tests I did after t60 … I'll have to test them again") and shows the hourglass: team emblems (tests 81 to 85),
   Classic Teams (86, 87), the game's own leagues' title and logo (13c), and what was never tested (number of teams, question
   15; cups' teams, 19 and 27). What stands: titles and logos by a competition file (2026-11-22); a team stays in its code's
   league and takes another squad (17 to 20, 25 to 57; Vitória Guimarães, 37, unexplained); MLS takes one too (19); licensed
   teams and national teams keep their names (18, 20, 25 to 31, 49 to 52, 58, 59), the others take the file's (17, 19, 32,
   33, 39 to 41, 45, 46, 57, 60); squads of 11, 15 and 17 play (7 to 9).
   1 December 2026 (tests 81 to 87 run again, docs/GAME_TESTS.md 26 and 28). Classic Teams: the name changed (86, 87), THE ICONS
   went from 40 players to 32 (87), and another club's players showed on THE LEGENDS' code (23 of them). The crest tests of that day decide
   nothing (no team showed the crest its file named); Team emblems follows Team names from the tests of 19 and 22 November. ----- */
const CR_ICON={y:['✓','var(--good,#30a46c)','Can change (tested)'],n:['✕','var(--bad,#e5484d)','Cannot'],
  w:['<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 7h11M6.5 17h11M6 20v-2a6 6 0 1 1 12 0v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1zM6 4v2a6 6 0 1 0 12 0V4a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/></svg>','var(--warn)','Not tested yet'],
  l:['<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>','var(--muted)','Kept by the studio'],
  na:['–','var(--muted)','Does not apply']};
// [key, group title, marks for: logo, name, which teams, number of teams, team names, team emblems, players, number of players]
// THE MARKS ARE THE USER'S OWN TABLE of 2 December 2026 (edited cell by cell and sent: "Use this table for the What can
// change page"), one fixed mark per kind and column. Nothing is worked out per competition any more ('tn', 'tt', 'te' are
// still understood by the code below but no row uses them). Change a mark only when the user says so.
// The user's answers of 2 December: players and number of players change in the game's own leagues (tests 25 to 57, 54)
// and in the World Cup (test 20; 1 December). "One team is not a rule. If the majority do not accept a change, make that
// the rule for that league": a team that behaves unlike its league (MILAN, 1 December) does not change a mark.
// the marks are the ledger's rows by kind (js/app-ledger.js); this is their shape for the page
const CR_GROUPS=LG_KINDS.map(([k,label])=>[k,label,LG_KEYS.map(w=>ledgerKind(k,w))]);
const crKind=c=>c.worldCup?'wc':isOtherPool(c)?'pool':/afc champions league/i.test(c.name||'')?'afc':isCupComp(c)?'cup':ofGameComp(c)?'own':c.gameLeague==='pla-league'?'mls':'file';
// The line under a competition's title: what its marks leave out. Team names is one answer per competition, but the game goes
// by team (22 November: in Liga Betplay Cúcuta Deportivo's place took a new name, Santa Fe's did not), so a competition
// with both kinds says how many. A competition the studio made (ADNOC Pro League) has its teams on other leagues' codes: in the
// game each team plays in its code's league (tests 17 to 57), so the row says which.
function crNote(c,CT){if(c.worldCup)return 'Title and logo: a newer published edition only';const N=[];
  if(c.gameLeague==='liga-nos')N.push('Players: one file did not change them (Vitória Guimarães, test 37)');
  if(S.settings.ofPkg&&PES21_TEAMS&&pcReady()){const all=CT.filter(t=>+t.gameId).map(t=>+t.gameId),codes=all.filter(slotLeagueOf),n=codes.length;
    const k=codes.filter(x=>nameFixed(x)===2).length;
    if(n&&k&&k<n)N.push('Team names: '+k+' of '+n+' teams are on codes whose name the game keeps (fixed on the Teams tab)');
    const by=new Map();all.forEach(x=>{const g=slotLeagueOf(x)||'';by.set(g,(by.get(g)||0)+1)});
    if(all.length&&[...by.keys()].some(g=>g!==(c.gameLeague||'')&&(c.gameLeague||by.size>1||g==='')))N.push('In the game its teams play where their codes belong: '+[...by.entries()].sort((a,b)=>b[1]-a[1]).map(([g,x])=>x+' '+(g?(compsArr().find(y=>y.gameLeague===g)||{}).name||csLeagueName(g):'on codes the console game doesn\'t have (J1, J2 and Other Teams (Africa) codes, refused in tests 62 to 64: Teams, Files with no Codes)')).join(', '))}
  return N.join('. ')}
// Team names, one answer per competition (the user, 2026-11-24: if one team changes name in a competition, every other team will).
// A competition whose teams are mostly licensed (nameFixed 2: the option file keeps the game's crest for them) keeps the game's
// names (tests 58–60: Brøndby, 3F Superliga); otherwise the file's names show (ACF Fiorentina, Other Teams). Hourglass until
// the option file's team files are read, or with no option file.
// Which teams, the same answer per competition (the user, 2026-11-24): in a competition whose names are fixed, a club put on a
// team's code only brings its players; the team keeps the game's name and crest, so it isn't replaced (Cobresal, test 18;
// AGF and Brøndby, 58-59; national teams, 20 and 49-52). Where names change, another club takes the place (17, 19, 25-57).
// A competition made from nothing but an option-file folder ("29. National Teams": no file, code or league) whose teams are all
// in the World Cup is the World Cup's own teams over again: it gets no row (the user, 2026-11-24: "national teams are already
// replaced with World Cup, why are they both shown?")
const crDouble=(c,CT)=>{if(!folderOnlyComp(c)||!CT.length)return false;const wc=compsArr().find(x=>x.worldCup);if(!wc)return false;const ids=new Set(compMembers(wc).map(t=>t.id));return CT.every(t=>ids.has(t.id))};
const crWhichTeams=L=>{const [k]=crTeamNames(L);return k==='n'?['n',"A club put on one of its codes plays under the old team's name: only the players change (Cobresal, test 18; a new name was refused in tests 58 and 59). Its crest is the Team emblems column"]:k==='y'?['y',"Another club can take a team's place with its name and players (tests 17, 19, 32, 33, 39 to 41, 45, 46, 57). Its crest is the Team emblems column: those tests kept the old crest"]:['w','']};
function crTeamNames(L){if(!S.settings.ofPkg||!PES21_TEAMS||!pcReady())return ['w',''];const codes=L.filter(t=>+t.gameId).map(t=>+t.gameId).filter(slotLeagueOf);// only codes the game has (tests 62 to 64)
  if(!codes.length)return ['w',''];
  const k=codes.filter(c=>nameFixed(c)===2).length;return k*2>=codes.length?['n',`Licensed: the game keeps its own team names (${k} of ${codes.length} teams; tests 58 to 60)`]:['y',`The team files' names show (${codes.length-k} of ${codes.length} teams unlicensed; tests 58 to 60)`]}
/* ----- The relay: one place that answers "can this change in the game?" for a competition or a team, from the What can change
   rules (the user, 2026-11-24: "make a relay to automatically tag them based on the What can change rules … also apply this
   automatically on editing competitions, teams, players and their assets (aka PES Default) based on the relay"). Game codes'
   "fixed" tags, the edit locks of competitions and teams, the player buttons and the PES default mark of an image all ask it,
   so a mark changed in CR_GROUPS changes them all. what: logo, name, teams, nteams, tnames, temblems, players, nplayers.
   Answer: {k,why}; k = y (can change), n (cannot), w (not tested: nothing is locked), l (kept by the studio), na.
   A competition answers from its own row. A team answers from the row of its place in the game, which is its code's league
   (tests 17 to 57), never the competition the studio files it under. ----- */
const GR_KEYS=LG_KEYS;
const GR_HEAD=['Logo','Name','Which teams','Number of teams','Team names','Team emblems','Players','Number of players'];
function gameRule(o,what){const i=GR_KEYS.indexOf(what),isT=!!o&&Array.isArray(o.players);if(!o||(i<0&&!(isT&&LG_WHAT[what])))return{k:'w',why:''};let kind,where,m;
  const ready=!!(S.settings.ofPkg&&PES21_TEAMS&&pcReady());
  if(Array.isArray(o.players)){const code=!o.noCode&&!o.sameAs&&+o.gameId;if(!code)return{k:'w',why:''};const g=slotLeagueOf(code);
    if(gameNoLeague(o)){kind='classic';where='Classic Teams'}else if(!g)return{k:'w',why:''};
    else if(isNatKey(g)){kind='wc';where='national teams'}else if(OTHER_POOL_KEYS.has(g)){kind='pool';where=csLeagueName(g)}
    else{const c=compsArr().find(c=>c.gameLeague===g&&!c.noCode);kind=c?crKind(c):'own';where=c?c.name:csLeagueName(g)}
    // the ledger answers (js/app-ledger.js): the team's own row, its league's, the fixed-team row, its kind's. The tag and the
    // lock ask the same thing since 7 December 2026, so they can no longer disagree
    m=ledgerTeam(code,g,kind,what,ready&&nameFixed(code)===2).a}
  else{kind=crKind(o);where=o.name;const CT=compMembers(o).filter(t=>!t.sameAs);m=CR_GROUPS.find(x=>x[0]===kind)[2][i];if(m==='tn'||m==='te')m=crTeamNames(CT)[0];else if(m==='tt')m=crWhichTeams(CT)[0]}
  return{k:m,why:m==='n'?`The game keeps its own here: ${GR_HEAD[i]||LG_WHAT[what]} can't change for ${isT&&ledgerTeamRow(+o.gameId,what)?o.name:where} (Game codes, What can change).`:''}}
// what the relay forbids for a team the game has at its code (a club of the project on a fixed code is not that team: free)
const teamRuleLock=(t,what)=>{if(!t||!gameOwnTeam(t))return'';const r=gameRule(t,what);return r.k==='n'?r.why:''};
// The export follows the relay too (the user, 2026-11-25): ruleView gives the team or competition as the game will have it.
// Where a mark is ✕ for the game's own team: its name is the option file's, its crest is left to the game (no image, no
// name in the file), and with Players ✕ its squad is not written (the option file's own team file is copied as it is when
// there is one, else a team-info file that keeps the game's squad). A competition: its title and logo likewise. With no ✕
// that applies it returns the object itself, so nothing changes for anything else.
function ruleView(o){if(!o)return o;const v={};
  if(Array.isArray(o.players)){if(teamRuleLock(o,'tnames')){const r=(S.teds||{})[o.id];if(r&&r.origName&&r.origName!==o.name)v.name=r.origName}
    if(teamRuleLock(o,'temblems')&&o.emblem)v.emblem='';if(teamRuleLock(o,'players')){v.players=[];v.ruleKeepSquad=true}}
  else{if(compRuleLock(o,'name')){const n=inGameComp(o);if(n&&n!==o.name)v.name=n}if(compRuleLock(o,'logo')&&o.emblem)v.emblem=''}
  return Object.keys(v).length?Object.assign({},o,v):o}
// Editing follows the relay. Players: no edit where Players is ✕, no add or remove where Number of players is ✕. Images: no
// crest chosen or designed where Team emblems is ✕ (the slot shows as PES default, ofOwnSlot), no logo where Logo is ✕.
{const stop=why=>{if(why)toast(why,'err');return !!why};const tOf=el=>S.teams[el&&el.dataset&&el.dataset.team]||null;
  const _a=ACT.addPlayer;ACT.addPlayer=(el,e)=>{const t=tOf(el);if(stop(teamRuleLock(t,'players')||teamRuleLock(t,'nplayers')))return;return _a(el,e)};
  const _e=ACT.editPlayer;ACT.editPlayer=(el,e)=>{const f=findPlayer(el.dataset.id);if(f&&stop(teamRuleLock(f.t,'players')))return;return _e(el,e)};
  const _d=ACT.delPlayer;ACT.delPlayer=(el,e)=>{const t=tOf(el),why=teamRuleLock(t,'players')||teamRuleLock(t,'nplayers');if(why){if(e&&e.stopPropagation)e.stopPropagation();stop(why);return}return _d(el,e)};
  const _s=ACT.savePlayer;ACT.savePlayer=(el,e)=>{const t=S.ui.edit&&S.teams[S.ui.edit.teamId];if(stop(teamRuleLock(t,'players')))return;
    const sel=$('#pe-team'),to=sel&&S.teams[sel.value];// the team he is moved to, or added to (the user, 2026-12-03: no edit may cause what the game refuses)
    if(to&&(to!==t||S.ui.edit.isNew)){if(stop(teamRuleLock(to,'players')||teamRuleLock(to,'nplayers')))return;
      if((to.players||[]).length>=40&&!(to.players||[]).some(x=>x.id===S.ui.edit.p.id)){stop(to.name+' already has 40 players, the most a team file holds. Take one out first.');return}}
    return _s(el,e)};
  const _ps=ACT.peStep;ACT.peStep=(el,e)=>{const t=S.ui.edit&&S.teams[S.ui.edit.teamId];if(stop(teamRuleLock(t,'players')))return;return _ps(el,e)};
  const imgWhy=target=>{const [k,id]=String(target||'').split(':');return k==='emblem'&&S.teams[id]?teamRuleLock(S.teams[id],'temblems'):''};
  const _p=ACT.pickImage;ACT.pickImage=(el,e)=>{if(stop(imgWhy(el.dataset.target)))return;return _p(el,e)};
  const _f=ACT.emblemFor;ACT.emblemFor=(el,e)=>{if(stop(teamRuleLock(S.teams[el.dataset.team],'temblems')))return;return _f(el,e)}}
// What the marks say the game keeps, and the project still holds: a team's own crest, or a name the game will not show.
// The export used to leave these out by itself (ruleView), without a word; now the project is put right by a command and the
// export writes what the project holds (the user, 2026-12-03).
function ruleKept(){const T=teamsArr().filter(t=>!t.sameAs).map(t=>[t,ruleView(t)]).filter(([a,b])=>a!==b),C=compsArr().map(c=>[c,ruleView(c)]).filter(([a,b])=>a!==b);return{T,C,n:T.length+C.length}}
ACT.ruleGiveBack=async()=>{const K=ruleKept();if(!K.n){toast('Nothing to give back: the project holds nothing the game keeps for itself','');return}
  const say=([a,b])=>esc(a.name)+': '+[b.name!==a.name?'name back to '+esc(b.name):'',a.emblem&&!b.emblem?(Array.isArray(a.players)?'crest':'logo')+' left to the game':''].filter(Boolean).join(', ');
  if(!await ask('Leave these to the game',`<p>The game keeps its own name or crest for these (the ✕ marks below), so the project should not hold one for them:</p><ul>${[...K.T,...K.C].slice(0,40).map(x=>'<li>'+say(x)+'</li>').join('')}</ul>${K.n>40?'<p>… and '+(K.n-40)+' more.</p>':''}<p>The pictures stay in your image library. A snapshot is taken first, and the change history can undo it.</p>`,'Leave '+K.n+' to the game'))return;
  await takeSnapshot('Before leaving '+K.n+' names and crests to the game',true);
  histLabel('Names and crests the game keeps: left to the game ('+K.n+')','Game codes',()=>{K.T.forEach(([t,v])=>{if(v.name!==t.name)t.name=v.name;if(t.emblem&&!v.emblem)t.emblem='';saveTeam(t)});K.C.forEach(([c,v])=>{if(v.name!==c.name)c.name=v.name;if(c.emblem&&!v.emblem)c.emblem='';saveComp(c)})});
  toast('Left '+K.n+' to the game','ok');rerender()};
function codeRulesHTML(q){const cell=(k,tip)=>{const [g,col,t]=CR_ICON[k];const tt=esc(tip||t);return `<td style="text-align:center;color:${col};font-size:15px" title="${tt}"><span aria-label="${tt}" role="img">${g}</span></td>`};
  if(S.settings.ofPkg&&!(PES21_TEAMS&&pcReady())&&!codeRulesHTML.wait){codeRulesHTML.wait=1;fixedReady().then(()=>{codeRulesHTML.wait=0;if(location.hash==='#codes'&&(S.ui.codeTab||'rules')==='rules')rerender()})}
  const C=compsArr().filter(c=>!c.noCode&&(!q||norm(c.name).includes(q))),T=teamsArr().filter(t=>!t.sameAs);
  const legend=`<div class="row" style="flex-wrap:wrap;gap:14px;margin:4px 0 10px">${Object.values(CR_ICON).map(([g,col,t])=>`<span class="small" style="display:inline-flex;align-items:center;gap:5px"><span style="color:${col};font-size:15px">${g}</span>${t}</span>`).join('')}</div>`;
  const heads=['Logo','Name','Which teams','Number of teams','Team names','Team emblems','Players','Number of players'];
  const row=(nm,CT,note,marks)=>`<tr><td>${nm}${note?`<div class="small muted">${esc(note)}</div>`:''}</td>${marks.map(m=>m==='tn'?cell(...crTeamNames(CT)):m==='te'?cell(crTeamNames(CT)[0],({n:'The game keeps its own crests here, as it keeps its team names (test 59, 22 November 2026)',y:'The team files\' crests show, as their names do (the option file\'s own crests, 19 and 22 November 2026)'})[crTeamNames(CT)[0]]||''):m==='tt'?cell(...crWhichTeams(CT)):cell(m)).join('')}</tr>`;
  const head=(title,n)=>`<tr><td colspan="9" style="background:var(--panel2,rgba(127,127,127,.08));font-weight:600">${esc(title)} <span class="small muted">(${n})</span></td></tr>`;
  // The table's groups (the user, 2026-11-24: "regroup the table rows by: Usable Leagues / Default leagues / Pools (include
  // classic teams) / Cups"). Usable = leagues with a competition file, MLS among them; Default = the game\'s own leagues; the
  // World Cup is a cup and comes first there. Marks still go by kind (CR_GROUPS); rows are sorted by slot, then name.
  const pad='<span style="display:inline-block;min-width:2.4em"></span>';let body='';
  [['Usable leagues (with a competition file)',['file','mls']],['Default leagues (the game\'s own, no competition file)',['own']],['Pools (not shown as leagues in the game)',['pool','classic']],['Cups',['wc','afc','cup']]].forEach(([title,kinds])=>{const R=[];
    kinds.forEach((k,ki)=>{const marks=CR_GROUPS.find(g=>g[0]===k)[2];
      // the Classic Teams pool holds THE ICONS and THE LEGENDS by code; the studio keeps no competition for it (the user, 2026-11-24)
      if(k==='classic'){const CT=T.filter(gameNoLeague);if(!CT.length||(q&&!norm('Classic Teams').includes(q)))return;
        R.push({o:2,sl:9999,nm:'Classic Teams',h:row(`${pad}<b>Classic Teams</b> <span class="small muted">· ${hcPl(CT.length,'team')}</span>`,CT,CT.map(t=>t.name).sort().join(' and '),marks)});return}
      // compMembers: the World Cup holds its national teams in its own list, not by their compId (it showed "0 teams")
      C.filter(c=>crKind(c)===k).forEach(c=>{const CT=compMembers(c).filter(t=>!t.sameAs),n=CT.length;if(crDouble(c,CT))return;const note=crNote(c,CT);
        // a competition with no competition file (ofGameComp) is named in plain text, not as a link (the user, 2026-11-24)
        const sl=+c.gameId?slotOf(+c.gameId):0;// the slot, the number the game goes by (the user, 2026-11-24), left of the title; the code in its tooltip
        R.push({o:k==='wc'?0:k==='afc'?1:2,sl:sl||9999,nm:String(c.name),h:row(`${sl?`<span class="small muted" style="display:inline-block;min-width:2.4em" title="Slot ${sl} (code ${+c.gameId})">${sl}</span>`:pad}${ofGameComp(c)?`<span>${esc(c.name)}</span>`:`<button class="tocid" data-act="tocComp" data-id="${c.id}">${esc(c.name)}</button>`}${compFixedTag(c)}${k!=='cup'?` <span class="small muted">· ${hcPl(n,'team')}</span>`:''}`,CT,note,marks)})})});
    if(R.length)body+=head(title,R.length)+R.sort((x,y)=>x.o-y.o||x.sl-y.sl||x.nm.localeCompare(y.nm)).map(r=>r.h).join('')});
  const kept=ruleKept().n,keptBar=kept?`<div class="row" style="gap:10px;align-items:center;margin:8px 0;flex-wrap:wrap"><span>${kept} team${kept===1?"":"s"} or competition${kept===1?"":"s"} in the project hold a name or crest the game keeps for itself.</span><button class="sm primary" data-act="ruleGiveBack" title="Lists them and asks first. A snapshot is taken, and the change history can undo it.">Leave these to the game…</button></div>`:"";
  return keptBar+`<p class="small muted" style="margin:8px 0 2px">What a competition file and team files can change in PES 2021, for every competition of the project. The marks are your own table of 2 December 2026, one answer per kind of competition. The hourglass marks what is still waiting for a test.</p>${legend}
   ${body?`<div class="tw"><table class="codes"><thead><tr><th style="width:26%">Competition</th>${heads.map(h=>`<th style="text-align:center">${h}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div>`:'<p class="muted small">No competition matches.</p>'}`}
/* The rest of the ledger, under the What can change table (the user, 7 December 2026: the ledger "is also the driver for
   'what can change' page"): the rows for single leagues and single teams, for a team the game keeps the name of, for every
   team, and the game rules that are not marks. Each with its reason, straight from js/app-ledger.js. */
// the marks of the table follow the ledger, your edits included; the fixed-name answers are worked out again
LEDGER_HOOKS.push(()=>{CR_GROUPS.forEach(g=>{g[2]=LG_KEYS.map(w=>ledgerKind(g[0],w))});if(typeof PCV!=='undefined')PCV++});
const LG_ANS=[['y','Can change'],['n','Cannot'],['w','Not tested yet']];
const lgWhoText=w=>w.team?esc(pesTeamName(w.team)||'Team')+' <span class="small muted">(code '+w.team+')</span>':w.league?esc(csLeagueName(w.league)):w.kind?esc((LG_KINDS.find(k=>k[0]===w.kind)||[,w.kind])[1]):w.fixed?'A team the game keeps the name of (Fixed by PES)':w.sign==='ownCrest'?'A league where most team files keep the game\'s own crest':w.sign==='gameStrips'?'A team whose file leaves its strips to the game':'Every other team';
function ledgerNotesHTML(){ledgerSync();const E=S.settings.ledgerEdits||{};const n=Object.keys(E).length;
  const sel=(key,a)=>`<select data-ch="lgSet" data-key="${esc(key)}" aria-label="Answer">${['y','n','w'].includes(a)?'':`<option value="${esc(a)}" selected>${esc((CR_ICON[a]||['','',a])[2])}</option>`}${opts(LG_ANS,a)}</select>`;
  const tr=r=>{const k=ledgerKey(r),base=LEDGER_BASE.some(b=>ledgerKey(b)===k),one=!!(r.who.team||r.who.league);
    return `<tr><td>${lgWhoText(r.who)}${r.edited?' <span class="tag t-upd">Changed by you</span>':r.added?' <span class="tag t-add">Added by you</span>':''}</td><td>${esc(LG_WHAT[r.what]||r.what)}</td><td>${sel(k,r.a)}</td>
      <td><input type="text" data-ch="lgWhy" data-key="${esc(k)}" value="${esc(r.why)}" aria-label="Why" style="width:100%"></td>
      <td style="white-space:nowrap">${r.edited?`<button class="sm ghost" data-act="lgBack" data-key="${esc(k)}" title="Puts the original answer and reason back">Original</button>`:''}${r.added||(one&&base)?`<button class="sm ghost danger" data-act="lgDel" data-key="${esc(k)}" title="${r.added?'Removes the row you added':'Takes this row out: the league\'s or the kind\'s answer applies instead. It can be put back below'}">Remove</button>`:''}</td></tr>`};
  const tbl=(title,why,rows)=>rows.length?`<h3 style="margin:18px 0 4px">${esc(title)}</h3><p class="small muted" style="margin:0 0 6px">${why}</p><div class="tw"><table class="codes"><thead><tr><th style="width:24%">Who</th><th style="width:16%">What</th><th style="width:14%">Answer</th><th>Why</th><th style="width:12%"></th></tr></thead><tbody>${rows.map(tr).join('')}</tbody></table></div>`:'';
  const one=LEDGER.filter(r=>r.who.team||r.who.league).sort((x,y)=>(x.who.league?0:1)-(y.who.league?0:1)||(x.who.team||0)-(y.who.team||0));
  const gone=LEDGER_BASE.filter(b=>(E[ledgerKey(b)]||{}).del);
  const leagues=[...new Set((PES21_TEAMS||[]).map(t=>t.league))].sort((a,b)=>csLeagueName(a).localeCompare(csLeagueName(b)));
  const whats=Object.keys(LG_WHAT).filter(w=>!['logo','name','teams','nteams','players','nplayers'].includes(w));
  const add=`<h3 style="margin:18px 0 4px">Add a rule</h3><p class="small muted" style="margin:0 0 6px">For one league or one team of the game. It comes before the answers of its kind, and a team's rule before its league's.</p>
    <div class="form" id="lg-add" style="align-items:end">
      <label class="f">For<select id="lg-who" data-ch="lgWhoKind"><option value="league"${S.ui.lgWho==='team'?'':' selected'}>A league</option><option value="team"${S.ui.lgWho==='team'?' selected':''}>A team</option></select></label>
      ${S.ui.lgWho==='team'?`<label class="f">Team code<input type="number" id="lg-team" min="1" step="1" placeholder="e.g. 101"></label>`:`<label class="f">League<select id="lg-league">${leagues.map(k=>`<option value="${esc(k)}">${esc(csLeagueName(k))}</option>`).join('')}</select></label>`}
      <label class="f">What<select id="lg-what">${whats.map(w=>`<option value="${w}">${esc(LG_WHAT[w])}</option>`).join('')}</select></label>
      <label class="f">Answer<select id="lg-a">${opts(LG_ANS,'n')}</select></label>
      <label class="f" style="flex:2">Why (the test, or what you saw)<input type="text" id="lg-why" placeholder="e.g. Seen in the game, 8 December 2026"></label>
      <button class="primary" data-act="lgAdd">Add the rule</button></div>`;
  const grid=`<details style="margin-top:18px" ${S.ui.lgGrid?'open':''} data-lg="grid"><summary><b>Edit the marks of the table above</b> <span class="small muted">by kind of competition</span></summary>
    <div class="tw" style="margin-top:8px"><table class="codes"><thead><tr><th style="width:24%">Kind</th>${LG_KEYS.map(w=>`<th style="text-align:center">${esc(LG_WHAT[w])}</th>`).join('')}</tr></thead><tbody>${LG_KINDS.map(([k,label])=>`<tr><td>${esc(label)}</td>${LG_KEYS.map(w=>{const r=LEDGER.find(x=>x.who.kind===k&&x.what===w);return `<td style="text-align:center">${r?sel(ledgerKey(r),r.a)+(r.edited?'<div class="small muted">changed</div>':''):''}</td>`}).join('')}</tr>`).join('')}</tbody></table></div></details>`;
  return `<h2 style="margin:22px 0 2px">The ledger of game rules</h2><p class="small muted" style="margin:0">Every rule behind the table, the <b>Fixed by PES</b> tags and the locks. Change an answer or its reason and it applies at once, everywhere. ${n?`<b>${n}</b> ${n===1?'row is':'rows are'} changed, added or removed by you. <button class="sm ghost" data-act="lgBackAll">Put the whole ledger back as it ships</button>`:'Nothing here is changed by you.'}</p>`
    +tbl('Single leagues and teams','These come before everything else: a team\'s own answer first, then its league\'s.',one)
    +(gone.length?`<p class="small" style="margin:6px 0 0">Removed by you: ${gone.map(b=>`${lgWhoText(b.who)} · ${esc(LG_WHAT[b.what]||b.what)} <button class="sm ghost" data-act="lgBack" data-key="${esc(ledgerKey(b))}">Put back</button>`).join(' &nbsp; ')}</p>`:'')
    +add
    +tbl('Teams the game keeps the name of','What else such a team can and cannot change. A league is one of these when most of its team files keep the game\'s own crest, unless a row above says otherwise.',LEDGER.filter(r=>r.who.fixed||r.who.sign))
    +tbl('Every other team','What a team file can set when no row above applies.',LEDGER.filter(r=>r.who.any))
    +grid
    +`<h3 style="margin:18px 0 4px">Other game rules the studio follows</h3><p class="small muted" style="margin:0 0 6px">These are not marks: each is built into how files are written, so they are listed, not edited.</p><div class="tw"><table class="codes"><thead><tr><th>Rule</th><th style="width:34%">Why</th></tr></thead><tbody>${LEDGER_ELSEWHERE.map(r=>`<tr><td>${esc(r[0])}</td><td class="small">${esc(r[1])}</td></tr>`).join('')}</tbody></table></div>`}
/* Editing the ledger. Every change is kept in the project (settings.ledgerEdits), applies at once and says what it did. */
const lgRowNow=key=>LEDGER.find(r=>ledgerKey(r)===key)||null;
const lgSay=(key,txt)=>{const w=lgWhoOf(key),what=key.split('|')[1];toast((LG_WHAT[what]||what)+' for '+lgWhoText(w).replace(/<[^>]+>/g,'')+': '+txt,'ok')};
const lgStamp=()=>'Set on Game codes, '+new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
CH.lgSet=el=>{const key=el.dataset.key,r=lgRowNow(key);if(!r||!['y','n','w'].includes(el.value))return;if(r.a===el.value)return;const base=LEDGER_BASE.find(b=>ledgerKey(b)===key);
  if(base&&base.a===el.value&&!r.added){ledgerEdit(key,null);lgSay(key,'back to the original answer')}else{ledgerEdit(key,{a:el.value,why:r.edited||r.added?r.why:lgStamp()+' (was: '+r.why+')'});lgSay(key,(LG_ANS.find(x=>x[0]===el.value)||[])[1].toLowerCase())}
  S.ui.lgGrid=!!el.closest('[data-lg=grid]');rerender()};
CH.lgWhy=el=>{const key=el.dataset.key,r=lgRowNow(key);if(!r)return;const v=el.value.trim();if(!v){toast('A rule needs its reason: say which test or what you saw','err');el.value=r.why;return}if(v===r.why)return;
  ledgerEdit(key,{a:r.a,why:v});lgSay(key,'reason saved');rerender()};
ACT.lgBack=el=>{ledgerEdit(el.dataset.key,null);lgSay(el.dataset.key,'the original is back');rerender()};
ACT.lgDel=el=>{const key=el.dataset.key,base=LEDGER_BASE.some(b=>ledgerKey(b)===key);ledgerEdit(key,base?{del:true}:null);lgSay(key,'removed'+(base?'; put it back from the line under the list':''));rerender()};
ACT.lgBackAll=async()=>{const n=Object.keys(S.settings.ledgerEdits||{}).length;if(!n)return;if(!await ask('Put the whole ledger back?',`Your ${n} change${n===1?'':'s'} to the ledger ${n===1?'is':'are'} dropped: every answer and reason goes back to the ones the studio ships with, and the tags and locks follow at once.`,'Put it back',true))return;
  S.settings.ledgerEdits={};S.settings.ledgerAt=Date.now();saveSettings();ledgerSync();toast('The ledger is as it ships again','ok');rerender()};
CH.lgWhoKind=el=>{S.ui.lgWho=el.value==='team'?'team':'league';rerender()};
ACT.lgAdd=()=>{const v=id=>{const e=document.getElementById(id);return e?String(e.value).trim():''};const team=S.ui.lgWho==='team',what=v('lg-what'),a=v('lg-a'),why=v('lg-why');
  if(!LG_WHAT[what]||!['y','n','w'].includes(a)){toast('Choose what the rule is about and its answer','err');return}
  if(!why){toast('A rule needs its reason: say which test or what you saw','err');return}
  let who;if(team){const c=+v('lg-team');if(!c||c!==Math.round(c)||c<1){toast('Give the team\'s code, a whole number','err');return}
    if(PES21_TEAMS&&!PES21_TEAMS.some(t=>+t.id===c)&&!teamsArr().some(t=>+t.gameId===c)){toast('Code '+c+' is not a team code the game or this project has','err');return}who={team:c}}
  else{const k=v('lg-league');if(!k){toast('Choose a league','err');return}who={league:k}}
  const key=lgWhoKey(who)+'|'+what;if(lgRowNow(key)){toast('There is a rule for that already: change its answer in the list','err');return}
  ledgerEdit(key,{a,why});lgSay(key,'rule added');rerender()};
{const _c=codeRulesHTML;codeRulesHTML=q=>_c(q)+(q?'':ledgerNotesHTML())}
VIEWS.codes=()=>{const tab=['rules','comp','team','pl','img','free'].includes(S.ui.codeTab)?S.ui.codeTab:'rules',q=norm((S.ui.codeF||{}).q||'');
  if(!PES21_TEAMS){pes21Teams().then(()=>{if(location.hash==='#codes')rerender()})}
  if(tab==='rules')return `<h1>Game codes</h1><p class="sub">What the game lets a file change about each competition, its teams and players. The other tabs give competitions, teams, players and images their codes.</p>${codeTabsHTML(tab)}${codeRulesHTML('')}`;
  return `<h1>Game codes</h1><p class="sub">${codeIntro[tab]} ${tab==='free'?'Choose who gets one in <b>Give it to</b> and press <b>Apply</b>. A code PES fixes is never free.':'<b>Game Codes</b> lists what the game has, with who holds each in <b>Your Update</b>; <b>Files with no Codes</b> lists your files that have none. Choose another and press <b>Apply</b>.'}</p><div class="row end" style="margin:-4px 0 10px">${roomBtn()}</div>${codeTabsHTML(tab)}${tab==='team'?codeNoFileHTML():''}${tab==='free'?codeFreeHTML(q):tab==='img'?codeImgHTML(q):tab==='pl'?codePlHTML(q,'pl'):codeKindHTML(tab,q)}`};
// Teams: clubs whose squads list players no game file has (the same finding as the health check and the export notes)
function codeNoFileHTML(){let F;try{F=noFileFind()}catch(e){return ''}const bad=F.bad;
  if(!bad.length)return F.scan?'<p class="small muted">Checking the teams against the game files…</p>':'';const n=bad.reduce((a,b)=>a+b[1].length,0);
  return `<div class="card" style="margin-bottom:12px"><b>${n} player${n===1?'':'s'} in ${bad.length} team${bad.length===1?'':'s'} that no game file has.</b> <span class="small">A team file can't add a player to the game, so the export leaves them out. Give them the codes of players the game has that no team uses any more: <a href="#" data-act="pcOpen" data-id="">Players → Players with no Codes</a>.${F.scan?' Still checking…':''}</span><details class="small" style="margin-top:6px"><summary>By team</summary>${bad.map(([t,L])=>`<div><a href="#" data-act="pcOpen" data-id="${esc(t.id+'|'+L[0].id)}">${esc(t.name)}</a> (${L.length}): <span class="muted">${L.map(x=>esc(x.name)).join(', ')}</span></div>`).join('')}</details></div>`}
// --- Players: the same two tables as Teams. Game Codes: every player code the game has, with who holds it in Your Update.
// Players with no Codes: every player no game file has, with the free code suggested for him.
const pcWaitHTML=()=>`<p class="muted" role="status">Reading the players the game has from the team files… <span id="pc-prog">${PC.run&&PC.of?PC.n+' of '+PC.of+' team files':''}</span></p>`;
function pcState(){const F=noFileFind();const ok=pcReady();if(!ok)pcLoadAll();return ok&&!F.scan}
// free player codes, or null while the files are still being read (never starts the reading)
function pcFreeCount(){if(!pcReady()||nfTeams().some(t=>!noFileOf(t)))return null;const H=pcHeld();let n=0;pcGame().forEach(g=>{if(!H.has(g.pid))n++});return n}
const pcLbl=g=>`${g.pid} · ${g.name}${g.pos?' ('+g.pos+')':''} · ${g.files[0].club}`;
const pcKey=g=>g.k||(g.k=(g.files[0].club+'|'+g.name).toLowerCase());
function codePlHTML(q,mode){const ready=pcState();const need=ready?pcNeedy():[];
  const subs=mode==='free'?'':codeSubsHTML('pl',[['codes','Game Codes'],['files','Players with no Codes'+(ready?' ('+need.length+')':'')]]);
  if(!ready)return subs+pcWaitHTML();
  const sub=mode==='free'?'codes':codeSubOf('pl'),lim=S.ui.codeAll?1e9:200;const G=pcGame(),H=pcHeld(),P=pcPlan();
  const fc=S.comps[(S.ui.codeF||{}).comp];const inC=fc?new Set(compMembers(fc).map(t=>t.id)):null;const codeC=inC?new Set(teamsArr().filter(t=>inC.has(t.id)&&+t.gameId).map(t=>+t.gameId)):null;
  const free=[],freeBy=new Map();G.forEach(g=>{if(H.has(g.pid))return;free.push(g);g.files.forEach(f=>(freeBy.get(f.team)||freeBy.set(f.team,[]).get(f.team)).push(g))});
  if(sub==='files'){const shown=need.filter(({t,p})=>(!q||norm(p.name+' '+t.name).includes(q))&&(!inC||inC.has(t.id)));const sug=shown.filter(x=>P.has(x.p.id));S.ui.pcShown=sug.map(x=>x.t.id+'|'+x.p.id);
    return subs+`<div class="row" style="margin-bottom:8px;gap:10px;flex-wrap:wrap">${codeFind('pl','Find a player or team')}${codeCompSel()}<span class="small muted">${need.length} player${need.length===1?'':'s'} with no code · ${free.length} free player codes to give</span>${sug.length?`<button class="sm primary" data-act="pcGiveAll" title="Each player takes the code suggested in his row">Give the suggested code to ${sug.length===need.length?'all '+sug.length:'the '+sug.length+' shown'}</button>`:''}</div>`
     +codeTable(['Player','Team','Status','Give him a code',''],shown.slice(0,lim).map(({t,p})=>{const s=P.get(p.id),x=esc(t.id+'|'+p.id),ln=pcLine(p.pos);const own=(freeBy.get(+t.gameId)||[]).filter(g=>!s||g.pid!==s.g.pid);
        const oth=[];for(const g of free){if(oth.length>=60)break;if((s&&g.pid===s.g.pid)||g.files.some(f=>f.team===+t.gameId))continue;if(pcLine(g.pos)===ln)oth.push(g)}
        const og=(l,L)=>L.length?`<optgroup label="${l}">${L.map(g=>`<option value="${g.pid}">${esc(pcLbl(g))}</option>`).join('')}</optgroup>`:'';
        return `<tr data-x="${x}"><td><b>${esc(p.name)}</b><div class="small muted">${esc(p.pos||'')}</div></td>
         <td><button class="tocid" data-act="tocTeam" data-id="${t.id}">${esc(t.name)}</button></td>
         <td class="small">${p.ted&&+p.ted.pid?'his team-file entry ('+p.ted.pid+') is in no game file':'no game file has him'}</td>
         <td><select class="code-sel" data-cur="" aria-label="A code for ${esc(p.name)}"><option value="" selected>— No code —</option>${s?`<option value="${s.g.pid}">Suggested: ${esc(pcLbl(s.g))}</option>`:''}${og('Free at this team\'s code',own)}${og('Other free players',oth)}</select>${s?`<div class="small muted">Suggested: ${esc(pcWhyNote(s,t))}</div>`:'<div class="small muted">No free code is left for him</div>'}</td>${codeApplyTd('pcFileApply',`data-x="${x}"`)}</tr>`}),'Every player is one the game has.',200)+codeMoreHTML(shown.length,lim)}
  const onlyFree=mode==='free'||((S.ui.codeF||{}).show||'free')==='free';const needBy=new Map();need.forEach(x=>(needBy.get(+x.t.gameId)||needBy.set(+x.t.gameId,[]).get(+x.t.gameId)).push(x));
  // In Option File (the user, 2026-12-03: "give me another filter by competition ... to filter 'in option file', keep the current
  // ones"): the league of the team codes whose option-file team files list the player, beside the project's competition filter
  // (2026-12-03, the user: "the 'in option file' column show only players from that competition as per the option file, not my
  // update"): only the option file's own team files count (a package reference, isOfRef), never a file your update imported,
  // and each competition is named as the option file names it (settings.ofBase), not as your update renamed it
  const ofF=g=>g.files.filter(f=>isOfRef(f.ref));const ofName=k=>{const B=(S.settings.ofBase||{}).comps||{};const code=Object.keys(B).find(c=>LEAGUE_OF_CODE[+c]===k);return code?B[code]:csLeagueName(k)};
  const ofk=(S.ui.codeF||{}).ofComp||'';const ofKeys=new Map();G.forEach(g=>ofF(g).forEach(f=>{const k=slotLeagueOf(f.team);if(k&&!ofKeys.has(k))ofKeys.set(k,ofName(k))}));
  const ofSel=`<select data-ch="codeOfComp" aria-label="Competition in the option file"><option value="">In Option File: all competitions</option>${opts([...ofKeys].sort((a,b)=>String(a[1]).localeCompare(String(b[1]))).map(([k,n])=>[k,'In Option File: '+n]),ofk)}</select>`;
  const rows=(onlyFree?free:[...G.values()]).filter(g=>{const h=H.get(g.pid);return (!ofk||ofF(g).some(f=>slotLeagueOf(f.team)===ofk))&&(!q||norm(g.pid+' '+g.name+' '+g.files.map(f=>f.club).join(' ')+(h&&h.p?' '+h.p.name+' '+h.t.name:'')).includes(q))&&(!inC||g.files.some(f=>codeC.has(f.team))||!!(h&&inC.has(h.t.id)))})
    .sort((a,b)=>{const x=pcKey(a),y=pcKey(b);return x<y?-1:x>y?1:0});
  const optsFor=g=>{const L=[];g.files.forEach(f=>(needBy.get(f.team)||[]).forEach(x=>{if(!L.includes(x))L.push(x)}));for(const x of need){if(L.length>=150)break;if(!L.includes(x))L.push(x)}
    return L.map(x=>`<option value="${esc(x.t.id+'|'+x.p.id)}">${esc(x.p.name)}${x.p.pos?' ('+esc(x.p.pos)+')':''} · ${esc(x.t.name)} (no code)</option>`).join('')};
  return subs+`<div class="row" style="margin-bottom:8px;gap:10px;flex-wrap:wrap">${codeFind(mode,'Find a code, player or team')}${mode==='free'?'':`<select data-ch="codeShow" aria-label="Which codes">${opts([['free','Free codes'],['all','All player codes']],onlyFree?'free':'all')}</select>`}${codeCompSel()}${ofSel}
    <span class="small muted">${G.size} player codes the game has · ${free.length} free · ${need.length} player${need.length===1?'':'s'} with no code</span></div>`
   +codeTable(['Code','In Option File',mode==='free'?'Give it to':'Your Update',''],rows.slice(0,lim).map(g=>{const h=H.get(g.pid);return `<tr data-pid="${g.pid}"><td><b>${g.pid}</b></td>
      <td>${esc(g.name)}<div class="small muted">${(()=>{const of=ofF(g);return esc([g.pos,...new Set(of.map(f=>f.club))].filter(Boolean).join(' · '))+(of.length?'':' <i>only in a file your update imported ('+esc([...new Set(g.files.map(f=>f.club))].join(', '))+')</i>')})()}</div></td>
      <td><select class="code-sel" data-cur="${h?'cur':''}" aria-label="Who gets player code ${g.pid}">${h?`<option value="cur" selected>${esc(h.p?h.p.name:'a player')} · ${esc(h.t.name)}</option>`:''}<option value="" ${h?'':'selected'}>— Free —</option>${optsFor(g)}</select>${h&&h.p&&h.p.codeSet?(pcMis(g,h)?' <span class="tag t-rem" title="'+esc(pcMis(g,h))+'">mismatch</span>':' <span class="tag t-upd" title="Given on this page: he is written over '+esc(g.name)+'">set</span>'):''}${h||mode==='free'?'':' '+FREE_TAG('No team uses this player')}</td>
      ${codeApplyTd('pcRowApply',`data-pid="${g.pid}"`)}</tr>`}),onlyFree?'No free player codes'+(fc||ofk?' in this competition':'')+'.':'No codes match.',110)+codeMoreHTML(rows.length,lim)}
// (2026-12-03, the user: "mark the players that are set in a player ID of a league that is not in the same code as their current. in
// those cases change 'set' tag to a red 'mismatch'"): the code's league is that of the option file's team files that list it;
// his own league is that of his team's code. The text says which, for the tag's tooltip; '' when they agree or can't be told.
function pcMis(g,h){if(!g||!h||!h.t||!+h.t.gameId)return'';const own=slotLeagueOf(+h.t.gameId);if(!own)return'';
  const of=g.files.filter(f=>isOfRef(f.ref));const ks=[...new Set(of.map(f=>slotLeagueOf(f.team)).filter(Boolean))];if(!ks.length||ks.includes(own))return'';
  return 'Player code '+g.pid+' is '+g.name+' of '+[...new Set(of.map(f=>f.club))].join(', ')+' in the option file ('+ks.map(csLeagueName).join(', ')+'), but '+(h.p.name||'he')+' plays for '+h.t.name+' (code '+h.t.gameId+', '+csLeagueName(own)+')'}
ACT.pcOpen=el=>{const x=pcFind(el.dataset.id);S.ui.codeTab='pl';(S.ui.codeSub||(S.ui.codeSub={})).pl='files';const f=S.ui.codeF||(S.ui.codeF={});f.q=x?x.t.name:'';f.comp='';S.ui.codeAll=false;if(location.hash==='#codes')rerender();else location.hash='codes'};
ACT.pcGive=el=>{const x=pcFind(el.dataset.id);const s=x&&pcPlan().get(x.p.id);if(!s){toast('No free player code for him now','err');return}
  histLabel('Player code '+s.g.pid+' to '+x.p.name,'Edit',()=>{pcGive(x.t,x.p,s);pcFlush()});toast(`${x.p.name} takes ${s.why==='own'||s.why==='club'?'':'over '+s.g.name+'\'s '}code ${s.g.pid}`,'ok');rerender()};
/* ----- Players without a code: allocate the free codes, and when none is left, make room (rule book "Player codes") -----
   Every player the game has sits in one or more team files. A code is free when no team of the project uses it. When the
   free codes run out, the only way to get more is to delete teams or competitions you don't want: their players' codes then
   become free (the game keeps those players; their records are taken over). The list ranks what would free the most. */
/* ----- New players take free IDs by themselves (the user, 2026-11-22) -----
   After any change that adds players (applying from Process and Review, an import, a player added by hand: every save goes
   through ensureGameFiles), the players with no game record are given free IDs the game has, by the same logic as Allocate free
   IDs (pcPlan: his own record, the same name, his code's, his league's, a club no longer in the game, then any free player; a
   player moves between clubs freely in the game, tests 1 to 5 and 11). One undo step; whoever is left shows in the health check.
   A player who has an ID is never given another player's. Never a made-up ID. */
let AF={run:false,t:0};
function autoFreeIdsSoon(){clearTimeout(AF.t);AF.t=setTimeout(autoFreeIds,1500)}
// SWITCHED OFF (2026-12-03). On the real project the squad check (noFileScan) gave a different answer from one start of the
// studio to the next (199, 394 and 818 players listed as "no game file has him" from the same backup), and this step gave IDs
// to whoever was listed: 15, 31, 150, 180 and 382 players on five starts, some of them players who already had a record.
// Two causes are closed below (a file that failed to load was read as "no record"; a player already given a record was given
// another). A third is not found: the lists still differed with no failed read. Until the squad check gives the same answer
// every time, nothing is given automatically. Health check -> Allocate free IDs still does it when the user presses it.
const AUTO_FREE_IDS=false;
async function autoFreeIds(){if(!AUTO_FREE_IDS)return;if(AF.run||!S.settings.ofPkg||S.ui.ai.running)return;
  if(!teamsArr().some(t=>!t.sameAs&&!t.noCode&&!t.parked&&(t.players||[]).some(p=>!(p.ted&&+p.ted.pid)||notGamePid(p.ted.pid))))return;// notGamePid: an ID only an imported package has (test 36)
  AF.run=true;try{if(!pcReady())await pcLoadAll();
    if(!pcAllRead()){console.warn('free IDs: a game file did not load, so no ID is given this time');return}
    // THE SAME RESULT EVERY TIME (2026-12-03: three starts from one backup gave IDs to 15, 31 and 150 players, and two settled runs
    // differed in 36 team files). The step used to act on whatever the squad check had read so far, a few squads at a time, and
    // which free ID a player takes depends on who else is asking. Now it waits until every squad is checked and nothing has
    // moved for a moment, then works out one plan for everyone who needs an ID, in a fixed order (team code, then squad order),
    // and gives them all at once. If the project is still moving it does nothing and tries again later.
    const checked=async()=>{for(let i=0;i<40&&noFileFind().scan;i++)await noFileScan(true);return !noFileFind().scan};
    const sig=()=>dataKey()+'|'+pcNeedy().map(x=>x.p.id).join(',');
    if(!await checked()){autoFreeIdsSoon();return}
    const s0=sig();await new Promise(r=>setTimeout(r,1200));
    if(!await checked()||sig()!==s0){autoFreeIdsSoon();return}
    const ord=new Map();teamsArr().forEach(t=>(t.players||[]).forEach((p,i)=>ord.set(p.id,i)));
    const all=pcNeedy().sort((a,b)=>(+a.t.gameId||0)-(+b.t.gameId||0)||String(a.t.id).localeCompare(String(b.t.id))||ord.get(a.p.id)-ord.get(b.p.id));
    // a player the studio already gave a record the game holds keeps it: he is never given a second one (the record still carries
    // its old owner's name until the next export, so pcHasId alone would say he has none)
    const G=pcGame(),given=p=>!!(p.codeSet&&p.ted&&+p.ted.pid&&G.has(+p.ted.pid));
    const P=pcPlanMake(all,false);const need=all.filter(x=>!pcHasId(x.p)&&!given(x.p)&&P.has(x.p.id));if(!need.length)return;
    let k=0;histLabel(need.length+' new player'+(need.length===1?'':'s')+' given free IDs the game has','Edit',()=>{need.forEach(x=>{pcGive(x.t,x.p,P.get(x.p.id));k++});pcFlush()});
    PCV++;const left=pcNeedy().filter(x=>!pcHasId(x.p)).length;
    if(k)toast(k+' new player'+(k===1?'':'s')+' took free IDs the game has (in the game after the next export and import)'+(left?'; '+left+' still need one (Health check → Game IDs)':''),'ok');rerender()}
  catch(e){console.warn('free IDs',e)}finally{AF.run=false}}
{const _eg=ensureGameFiles;let healed=false;ensureGameFiles=async(...a)=>{const r=await _eg(...a);if(!healed){healed=true;pbookHeal().then(n=>{if(n){toast(n+' entries of the player code book were missing and are put back','ok');rerender()}}).catch(e=>console.warn('code book',e))}autoFreeIdsSoon();return r}}
// a player who arrives with only a source's number (eFootball's) has no game record either: his team's save sets it off too
{const _on=window.__onSaveTeam;window.__onSaveTeam=t=>{if(_on)_on(t);if(t&&!t.sameAs&&!t.noCode&&(t.players||[]).some(p=>!(p.ted&&+p.ted.pid)||notGamePid(p.ted.pid)))autoFreeIdsSoon()}}
ACT.pcAllocAll=async()=>{const P=pcPlan();const need=pcNeedy().filter(x=>!pcHasId(x.p)||pcMay(x.p,P.get(x.p.id)));// a player with an ID takes no other player's ID here
  const ids=need.filter(x=>P.has(x.p.id)).map(x=>x.t.id+'|'+x.p.id);const left=need.length-ids.length;
  if(!need.length){toast('Only players who already have an ID are left: find their teams on the health check, or pick an ID for each by hand','err');return}
  if(!ids.length){toast('No free player code is left: delete teams or competitions you don\'t want to make room','err');ACT.pcRoomOpen();return}
  const teams=new Set(need.filter(x=>P.has(x.p.id)).map(x=>x.t.id)).size;
  if(!await ask('Allocate free codes?',`<b>${ids.length}</b> player${ids.length===1?'':'s'} in <b>${teams}</b> team${teams===1?'':'s'} each take the code of a player the game has that no team uses (the one suggested in his row). At the next export each is written over that player and keeps that player's look until you edit it in the game.${left?`<br><br><b>${left}</b> player${left===1?' still has':'s still have'} no code afterwards: there are no more free codes. <b>Make room</b> then opens, with the teams and competitions you could delete to free more.`:''}<br><br>A snapshot is taken first, and you can undo it from the change history.`,'Allocate '+ids.length))return;
  await takeSnapshot('Before allocating '+ids.length+' player codes',true);let k=0;histLabel('Health check: '+ids.length+' player codes allocated','Health',()=>{k=pcGiveMany(ids)});
  toast(k+' player'+(k===1?'':'s')+' now '+(k===1?'has':'have')+' a code'+(left?'; '+left+' still have none: no free code is left':''),left?'':'ok');rerender();if(left)ACT.pcRoomOpen()};
// Make room is a popup, on whatever page needs it: the health check, Game codes, allocation, pool clubs, shared game IDs
ACT.pcRoomOpen=async()=>{if(!pcReady()||noFileFind().scan){modal(`<div class="mhead"><h2>Make room</h2></div><p class="muted">Checking which codes are free…</p>`,true);
    if(!pcReady())await pcLoadAll();for(let i=0;i<3&&noFileFind().scan;i++)await noFileScan(true)}
  await fixedReady();// which teams and competitions the game fixes: they are never offered
  const R=pcRoomData(),need=pcReady()?pcNeedy().length:0;
  modal(`<div class="mhead"><h2>Make room for players without a code</h2></div>
    ${R?pcRoomHTML(R,true):`<p>${need?`Every player without a code can take a free one now.`:'Every player has a code. There is nothing to make room for.'}</p>`}
    <div class="row end" style="margin-top:12px"><button data-act="roomClose">Close</button>${need?`<button class="primary" data-act="roomAlloc">Allocate free codes</button>`:''}</div>`,true)};
ACT.roomClose=()=>{closeModal();rerender()};
// Make room on the Overview and Game codes pages too (the user, 2026-11-22), with an option file in use
const roomBtn=()=>S.settings.ofPkg?`<button class="sm" data-act="pcRoomOpen" title="Which teams and competitions you could delete to free player codes for the players who have none">Make room</button>`:'';
ACT.roomAlloc=async()=>{closeModal();await ACT.pcAllocAll()};
// a delete asks in the same popup window; afterwards (or on Cancel) Make room comes back with the new numbers
ACT.roomDelTeam=async el=>{await ACT.delTeam(el);PCV++;_PCP.k='';ACT.pcRoomOpen()};
ACT.roomDelComp=async el=>{await ACT.delComp(el);PCV++;_PCP.k='';ACT.pcRoomOpen()};
ACT.roomOpenTeam=el=>{closeModal();ACT.openTeam(el)};
// what each team or competition would free if deleted: the codes only its squads use
function pcRoomData(){if(!pcReady()||noFileFind().scan)return null;const need=pcNeedy();if(!need.length)return null;const P=pcPlan();const left=need.length-need.filter(x=>P.has(x.p.id)).length;if(!left)return null;
  const G=pcGame();const by=new Map();const ts=teamsArr().filter(t=>!t.sameAs&&!t.noCode);
  ts.forEach(t=>{const c=NOFILE.get(t.id);const pids=c&&c.k===nfKey(t)?c.used.map(u=>u[0]):(t.players||[]).map(p=>p.ted&&+p.ted.pid).filter(Boolean);new Set(pids).forEach(pid=>{if(!G.has(pid))return;(by.get(pid)||by.set(pid,new Set()).get(pid)).add(t.id)})});
  const frees=t=>{let n=0;by.forEach((set,pid)=>{if(set.size===1&&set.has(t.id))n++});return n};
  const needT=new Set(need.map(x=>x.t.id));const legend=t=>/legend|icon|classic|all.?star|veteran/i.test(t.name+' '+compName(t.compId));
  const teams=ts.filter(t=>!needT.has(t.id)&&!isNationalTeam(t)&&!teamFixed(t)).map(t=>({t,n:frees(t),why:legend(t)?'classic side':!isLeagueComp(S.comps[t.compId])?'in no league':''})).filter(x=>x.n>0)
    .sort((a,b)=>(!!b.why-!!a.why)||b.n-a.n);
  const comps=compsArr().filter(c=>!c.noCode&&!compLockWhy(c)).map(c=>{const cl=ts.filter(t=>t.compId===c.id&&!isNationalTeam(t));return{c,cl,n:cl.reduce((a,t)=>a+frees(t),0),blocked:cl.some(t=>needT.has(t.id))}}).filter(x=>x.n>0&&!x.blocked).sort((a,b)=>b.n-a.n);
  return{left,teams,comps}}
function pcRoomHTML(R,pop){const row=(cells,acts)=>`<tr>${cells.map(c=>`<td>${c}</td>`).join('')}<td style="text-align:right;white-space:nowrap">${acts}</td></tr>`;
  return `<p class="why"><b>${R.left}</b> player${R.left===1?' has':'s have'} no code, and every player the game has is in one of your teams. Deleting a team or competition you don't want frees the codes only its teams use: the game keeps those players, and your players take them over. Each delete asks first and takes a snapshot. Then press <b>Allocate free codes</b>.</p>
   <div style="padding:${pop?'0':'0 14px 12px'};display:grid;gap:14px">
   <div><b class="small">Teams</b><div class="tw" style="max-height:320px;margin-top:6px"><table><thead><tr><th>Team</th><th>Competition</th><th class="num">Frees</th><th></th></tr></thead><tbody>
   ${R.teams.slice(0,60).map(x=>row([`${esc(x.t.name)}${x.why?` <span class="tag t-upd">${x.why}</span>`:''}`,`<span class="small muted">${esc(compName(x.t.compId)||'—')}</span>`,`<b>${x.n}</b>`],`<button class="sm" data-act="${pop?'roomOpenTeam':'openTeam'}" data-id="${x.t.id}">Open</button><button class="sm danger" data-act="${pop?'roomDelTeam':'delTeam'}" data-id="${x.t.id}">Delete</button>`)).join('')||'<tr><td colspan="4" class="muted small">No team would free a code.</td></tr>'}</tbody></table></div></div>
   <div><b class="small">Competitions</b> <span class="small muted">(with their teams)</span><div class="tw" style="max-height:320px;margin-top:6px"><table><thead><tr><th>Competition</th><th class="num">Teams</th><th class="num">Frees</th><th></th></tr></thead><tbody>
   ${R.comps.slice(0,40).map(x=>row([esc(x.c.name),String(x.cl.length),`<b>${x.n}</b>`],compDelBtn(x.c,pop?'roomDelComp':'delComp','sm danger','Delete…'))).join('')||'<tr><td colspan="4" class="muted small">No competition would free a code.</td></tr>'}</tbody></table></div></div></div>`}
ACT.pcGiveAll=async()=>{const ids=S.ui.pcShown||[];const P=pcPlan();const n=ids.filter(id=>{const x=pcFind(id);return x&&P.has(x.p.id)}).length;if(!n)return;
  if(!await ask('Give the suggested codes?',`<b>${n}</b> player${n===1?'':'s'} each take the code of a player the game has that no team uses any more. At the next export they are written over those players; each keeps the replaced player's look until you edit it in the game. You can undo this from the change history.`,'Give '+n))return;
  await takeSnapshot('Before giving '+n+' player codes',true);let k=0;histLabel('Game codes: '+n+' player codes given','Edit',()=>{k=pcGiveMany(ids)});toast(k+' player'+(k===1?'':'s')+' now '+(k===1?'has':'have')+' a code the game has','ok');rerender()};
ACT.pcFileApply=el=>{const x=pcFind(el.dataset.x);const s=el.closest('tr').querySelector('.code-sel');const g=s&&pcGame().get(+s.value);if(!x||!g)return;if(pcHeld().has(g.pid)){toast('That code is held now','err');rerender();return}
  histLabel('Player code '+g.pid+' to '+x.p.name,'Edit',()=>{pcGive(x.t,x.p,{g,why:'free'});pcFlush()});toast(`${x.p.name} takes over ${g.name}'s code (${g.pid})`,'ok');rerender()};
ACT.pcRowApply=el=>{const pid=+el.dataset.pid,g=pcGame().get(pid);const s=el.closest('tr').querySelector('.code-sel');if(!g||!s||s.value==='cur')return;const h=pcHeld().get(pid);const x=s.value?pcFind(s.value):null;if(s.value&&!x)return;
  histLabel('Player code '+pid+(x?' to '+x.p.name:' freed'),'Edit',()=>{if(h&&h.p)pcLose(h.t,h.p);if(x)pcGive(x.t,x.p,{g,why:'free'});pcFlush()});
  toast(x?`${x.p.name} takes over ${g.name}'s code (${pid})${h&&h.p?'; '+h.p.name+' lost it':''}`:`Player code ${pid} is free${h&&h.p?'; '+h.p.name+' lost it':''}`,'ok');rerender()};
/* ----- Player IDs and Make room need an option file, at both ends (the user, 2026-11-25: "make room for players or assigning
   new ID for players will not work without importing an option file. make that known whenever its needed") -----
   1. In the studio: a player's ID is the ID of a record in a team file, so a project with no option file (and no imported team
      file) has no ID to give and nothing to free. Every command that gives an ID or makes room says so and stops.
   2. In the game: an ID given here, or room made here, is only in the studio. The game gets it when the option file is
      exported and imported in PES 2021. Every such command says so when it has changed something, and Make room says it up front. */
const pcNoFileWhy=()=>S.settings.ofPkg||pcFileList().length?'':'This needs an option file. Player IDs come from the team files of an option file, and this project has none: import yours first (Import / Export → Import Option File). Then players can be given IDs, and Make room can free more.';
const PC_GAME_NOTE='The game has this only after you export the option file and import it in PES 2021 (Import / Export → Export Option File).';
const pcIdSig=()=>teamsArr().reduce((n,t)=>n+(t.players||[]).reduce((k,p)=>k+(p.codeSet?1:0)+(p.ted&&+p.ted.pid?1:0),0),0)+'|'+teamsArr().length+'|'+compsArr().length;
['pcGive','pcAllocAll','pcGiveAll','pcFileApply','pcRowApply','pcRoomOpen','roomAlloc','sharedKeep','sharedAll'].forEach(k=>{const f=ACT[k];if(!f)return;
  ACT[k]=async(...a)=>{const why=pcNoFileWhy();if(why){toast(why,'err');return}
    const sig=pcIdSig();const r=await f(...a);
    if(k==='pcRoomOpen'){const h=document.querySelector('#modal .mhead');if(h&&!document.getElementById('pc-game-note'))h.insertAdjacentHTML('afterend','<p class="small muted" id="pc-game-note">Deleting a team or competition frees its players\' IDs in the studio only. '+esc(PC_GAME_NOTE)+'</p>')}
    else if(k!=='roomAlloc'&&pcIdSig()!==sig)toast(PC_GAME_NOTE,'');
    return r}});
ACT.codeSub=el=>{(S.ui.codeSub||(S.ui.codeSub={}))[el.dataset.tab]=el.dataset.sub;S.ui.codeAll=false;rerender()};
CH.codeShow=el=>{(S.ui.codeF||(S.ui.codeF={}))[el.dataset.k||'show']=el.value;S.ui.codeAll=false;rerender()};
CH.codeImgCls=el=>{(S.ui.codeF||(S.ui.codeF={})).cls=el.value;S.ui.codeAll=false;rerender()};
// Files with no Codes: a competition or team takes the free code chosen in its row
ACT.codeFileApply=async el=>{const kind=el.dataset.kind,x=(kind==='team'?S.teams:S.comps)[el.dataset.x];const s=el.closest('tr').querySelector('.code-sel');if(!x||!s||!s.value)return;const id=+s.value;{const fw=codeFixedWhy(kind,id,null);if(fw&&kind!=='team'){toast(fw,'err');return}}
  if(kind==='team'){const mk=codeMoveKey(x,id);if(mk){await teamMoveTo(x,mk,id);rerender();return}}
  if(kind==='team'){const pw=poolContWhy(x,slotLeagueOf(id));if(pw){toast(pw,'err');return}}
  if(kind==='team'&&codeLeagueStop(x,id))return;if(kind==='team'&&!await codeFixedAsk(id,x))return;
  await takeSnapshot('Before giving code '+id+' to '+x.name,true);const info=codeTakeNote(kind,id);const lost=codeAssign(kind,x,id);const pn=kind==='team'?await pcTeamTake(x):'';toast(`${x.name} now has ${codeNo(kind,id)}${lost.length?'; '+lost.join(', ')+' lost it':''}${info}${pn}`,'ok');rerender()};
// Images. A free image name goes to an image without one (its file is then written under that name). A name a file already
// holds takes the chosen image into that file's place: the image that was there stays in the library.
const imgCodeSet=(u,r)=>{(S.settings.imgCodes||(S.settings.imgCodes={}))[u.key]={name:r.name,from:r.opt||'',was:(S.images[u.img]||{}).name||''};saveSettings();
  const im=S.images[u.img];if(im){im.name=r.name.replace(/\.[a-z0-9]+$/i,'');saveImage(im)}};
ACT.imgCodeApply=async el=>{const D=imgCodeData();const r=D.rows.find(x=>x.key===el.dataset.name);const s=el.closest('tr').querySelector('.code-sel');if(!r||!s)return;const v=s.value;
  if(v===''){if(r.holder&&r.holder.set){const k=imgSlotKey(r.holder.o,r.holder.kind,r.holder.k),ov=S.settings.imgCodes[k],im=S.images[r.holder.img];if(im&&ov&&ov.was){im.name=ov.was;saveImage(im)}delete S.settings.imgCodes[k];saveSettings();toast(r.name+' is free again; the image has its old name back','ok')}rerender();return}
  const u=D.un.find(x=>x.key===v);if(!u)return;
  if(r.holder){const h=r.holder;await takeSnapshot('Before changing the image at '+r.name,true);histLabel('Game codes: '+r.name+' takes the image of '+u.o.name,'Edit',()=>imgSlotSet(h.o,h.kind,h.k,u.img));toast(`${r.name} now takes the ${u.label.toLowerCase()} image of ${u.o.name}`,'ok')}
  else{imgCodeSet(u,r);toast(`${u.o.name}'s ${u.label.toLowerCase()} is renamed to ${r.name}: it goes in over what the game has there`,'ok')}rerender()};
ACT.imgFileApply=el=>{const D=imgCodeData();const u=D.un.find(x=>x.key===el.dataset.key);const s=el.closest('tr').querySelector('.code-sel');const r=s&&D.free.find(x=>x.key===s.value);if(!u||!r)return;
  imgCodeSet(u,r);toast(`${u.o.name}'s ${u.label.toLowerCase()} is renamed to ${r.name}: it goes in over what the game has there`,'ok');rerender()};
// choosing another in Your Update shows that row's Apply (no redraw, so other choices in progress stay)
/* A team code PES fixes, held by or given to a team other than the game's own (the user, 2026-11-29: "add a comment to the update
   column whenever there is a difference between teams that are fixed by PES and the selected team"): the Your Update cell says
   which name the game shows, as a red tag "Mismatch" (the whole sentence on hover; the user: "replace the comment
   with a red tag"). It follows the picker as you choose. */
function fxTag(pes,t){const w=fxNote(pes,t);return ` <span class="tag t-rem fx-note" data-pes="${esc(pes||'')}" title="${esc(w)}"${w?'':' style="display:none"'}>Mismatch</span>`}
// by name, the same test as the health check's Name in the game (fxNameDiffers), not by whose team file it is: the option
// file's own file for Brescia's 187 holds COMO 1907, and the game still shows Brescia (the user, 2026-11-29: "why is it not in
// game codes as mismatch?")
const fxNameDiffers=(pes,name)=>!!pes&&!!name&&norm(pes)!==norm(name)&&nameScore(pes,name)<0.6&&!(typeof samePerson==='function'&&samePerson(pes,name));
function fxNote(pes,t){if(!t||!pes||!fxNameDiffers(pes,t.name))return '';
  return 'In the game '+t.name+' plays as '+pes+': PES keeps that name at this code, with its own players.'}
document.addEventListener('change',e=>{const s=e.target;if(!s||!s.classList||!s.classList.contains('code-sel')||s.dataset.kind!=='team')return;const n=s.closest('td')&&s.closest('td').querySelector('.fx-note');if(n){const w=fxNote(n.dataset.pes,S.teams[s.value]);n.style.display=w?'':'none';n.title=w}});
document.addEventListener('change',e=>{const s=e.target;if(!s||!s.classList||!s.classList.contains('code-sel'))return;const b=s.closest('tr').querySelector('.code-apply');if(b)b.hidden=s.value===s.dataset.cur});
/* A team code PES fixes can be given on Game codes (the user, 2026-11-29: "the fixed teams should not stop me from giving their
   codes to teams without codes. Move the fixed by PES tag to the teams and allow the code select"). The tag sits beside the
   game's team (In PES), the picker is there as on any code, and Apply asks once: the team given it plays under the game's name
   for that code with its own players, and the team holding it now loses it. */
async function codeFixedAsk(id,t){if(!t||nameFixed(+id)!==2)return true;const pn=pesTeamName(+id)||'the game\'s own team';
  const h=teamsArr().find(o=>!o.sameAs&&o!==t&&+o.gameId===+id&&!o.noCode);
  return ask('Give fixed code '+id+' to '+t.name+'?',`PES fixes code ${id}: the game keeps the name <b>${esc(pn)}</b> there, whatever file is imported. <b>${esc(t.name)}</b> will play under that name with its own players.${h?' <b>'+esc(h.name)+'</b> loses the code and is left with no ID.':''} A snapshot is taken first.`,'Give it',false,true)}
ACT.codeRowApply=async el=>{const kind=el.dataset.kind,id=+el.dataset.code;const s=el.closest('tr').querySelector('.code-sel');if(!s)return;const v=s.value;
  if(kind!=='team'){const h=compsArr().find(x=>+x.gameId===id&&!x.noCode);const fw=codeFixedWhy(kind,id,h)||(v&&codeFixedWhy(kind,0,S.comps[v]));if(fw){toast(fw,'err');rerender();return}}
  if(kind==='team'&&v){const mk=codeMoveKey(S.teams[v],id);if(mk&&!teamsArr().some(o=>!o.sameAs&&!o.noCode&&+o.gameId===id)){await teamMoveTo(S.teams[v],mk,id);rerender();return}}
  if(kind==='team'&&v&&codeLeagueStop(S.teams[v],id))return;if(kind==='team'&&v&&!await codeFixedAsk(id,S.teams[v]))return;
  const L=kind==='team'?S.teams:S.comps;const held=(kind==='team'?teamsArr().filter(t=>!t.sameAs):compsArr()).filter(x=>+x.gameId===id&&x.id!==v);
  // a competition that loses its slot: keep it and its clubs out of the game, or delete them (rule book, "Free codes")
  let how='';if(kind==='comp'&&held.length){how=await codeLoseAsk(held,v?L[v]:null,id);if(!how)return}
  await takeSnapshot('Before changing code '+id,true);const info=codeTakeNote(kind,id);
  if(!v){histLabel('Game codes: code '+id+' freed','Edit',()=>held.forEach(o=>{codeRecord(kind,o);o.gameId='';o.noCode=true;o.codeSet=true;kind==='team'?saveTeam(o):saveComp(o)}));
    toast((kind==='comp'?'Slot '+(slotOf(id)||id):'Code '+id)+' is free'+(held.length?'; '+held.map(x=>x.name).join(', ')+' lost it':''),'ok')}
  else{const x=L[v];if(!x)return;const lost=codeAssign(kind,x,id);const pn=kind==='team'?await pcTeamTake(x):'';toast(`${x.name} now has ${kind==='comp'?'slot '+(slotOf(id)||id):'code '+id}${lost.length?'; '+lost.join(', ')+' lost it':''}${info}${pn}`,'ok')}
  if(how)codeRetire(held,how);
  rerender()};
// A place in the game: a code the game knows (PES 2021's team list, the option file's own team and competition files, the game's
// known competition codes) or one you set on Game codes. The rest are "Not in the game" (no confirmed game ID) with "Give a game ID", which opens
// Game codes with the picker for it.
function placeSets(){const T=new Set((PES21_TEAMS||[]).map(x=>+x.id));Object.values(S.teds||{}).forEach(r=>{if(!r.generated&&+r.tedTeamId)T.add(+r.tedTeamId)});
  // competitions: only the codes with a usable slot (the game's slot table), never just any ID a file carries
  const C=new Set(Object.keys(compSlots()).map(Number));
  // the installed option file's codes are in the game, even once their club or competition is deleted in the studio
  const B=codeOptBase();B.T.forEach((n,i)=>T.add(i));B.C.forEach((n,i)=>{if(slotOf(i))C.add(i)});
  Object.keys(((S.settings.notInGame||{}).team)||{}).forEach(i=>T.delete(+i));Object.keys(GAME_REFUSES).forEach(i=>T.delete(+i));return{T,C}}
let _PLACE={k:'',v:null};const placeOf=()=>{codeOptBase();const k=Object.keys(S.teds||{}).length+'|'+compsArr().length+'|'+(PES21_TEAMS?PES21_TEAMS.length:0)+'|'+_OPTB.k+'|'+Object.keys(((S.settings.notInGame||{}).team)||{}).join(',');if(_PLACE.k!==k)_PLACE={k,v:placeSets()};return _PLACE.v};
// while the team-code list loads, one redraw when it arrives (not one per team row: that ran into the redraw-loop guard)
let _placeWait=null;function placeTag(kind,x){if(!x)return'';if(kind==='team'&&!PES21_TEAMS&&!_placeWait){_placeWait=pes21Teams().then(()=>{_placeWait=null;if(/^#(teams|competitions)/.test(location.hash||'#'))rerender()})}
  if(kind==='team'&&x.sameAs)return '<span class="small muted">cup copy: uses its league club\'s code</span>';
  if(kind==='comp'&&ofGameComp(x))return '<span class="tag t-add" title="One of the game\'s own competitions (the option file names it by its folder; its code isn\'t in any file)">In the game</span>'+compFixedTag(x);
  const id=+x.gameId;const ok=codePlaced(kind,x);
  const no=shownNo(kind,id)||id;
  // filed under one league but on a code of another: in the game it plays where its code is, so it is not a team of this league there
  if(ok&&kind==='team'){const key=teamLeagueKey(x),lk=slotLeagueOf(id);if(key&&lk&&lk!==key)return `<span class="tag t-mov" title="Team code ${id} belongs to ${esc(csLeagueName(lk))} in the game, so that is where this team plays. It is not one of ${esc(compName(x.compId))}'s teams in the game until it has a code of that league.">In the game in ${esc(csLeagueName(lk))} · ${no}</span>`}
  return ok?`<span class="tag t-add" title="${kind==='team'?'Team code '+id:'Slot '+no+' (code '+id+')'}: it has a place in the game${x.codeSet?' (set on Game codes)':''}">In the game · ${no}</span>${kind==='comp'?compFixedTag(x):''}`
    :`<span class="tag t-mov" title="No game ID: nothing is written to the game for it until it is given one on Game codes">Not in the game</span> <button class="sm" data-act="codeAlloc" data-kind="${kind}" data-x="${x.id}">Give a game ID</button>`}
/* ONE RULE (the user, 7 December 2026: "the rule is any change that renders a file with no confirmed game ID is not
   in-the-game. the ID must be removed from the file, it should be that simple. when it's given an ID the system writes it in
   the file. no other rules apply. no other types of any kind"). A team or competition is in the game when it holds a confirmed
   game ID (codePlaced: a code the game has), and not in the game when it holds none; there is nothing in between. So an ID
   that is not confirmed is taken off its holder as soon as it is seen: a team code the game's list and the option file do not
   have, a code marked "Not in my game" on Game codes, a competition code with no usable slot. Nothing is written to the game
   for it until Game codes gives it a confirmed ID, which the next export writes into its file. Never run before the game's
   code lists are read, and never when it would strip more than a fifth of the holders (the lists are not right then). */
function codeSweep(){if(!S._booted||S._loadFailed||!S.settings.ofPkg||typeof ofPlaceReady!=='function'||!ofPlaceReady())return[];
  const T=teamsArr().filter(t=>!t.sameAs&&!t.noCode&&+t.gameId),C=compsArr().filter(c=>!ofGameComp(c)&&!c.noCode&&+c.gameId);
  const bt=T.filter(t=>!codePlaced('team',t)),bc=C.filter(c=>!compPlaced(c));if(!bt.length&&!bc.length)return[];
  if(bt.length*5>T.length||bc.length*5>C.length){console.warn('codeSweep: too many unconfirmed IDs, nothing changed',bt.length,bc.length);return[]}
  const out=[];histLabel('Game IDs the game does not have taken off '+(bt.length+bc.length)+' file'+(bt.length+bc.length===1?'':'s'),'Game codes',()=>{
    bt.forEach(t=>{out.push(t.name+' ('+t.gameId+')');t.gameId='';t.noCode=true;t.codeSet=true;saveTeam(t)});bc.forEach(c=>{out.push(c.name+' ('+c.gameId+')');c.gameId='';c.noCode=true;c.codeSet=true;saveComp(c)})});
  toast(out.length+(out.length===1?' file is':' files are')+' not in the game now: '+out.slice(0,4).join(', ')+(out.length>4?' and '+(out.length-4)+' more':'')+'. The game ID was not one the game has, so it was removed. Give a game ID on Game codes.','err');return out}
let _csT=null;const codeSweepSoon=()=>{clearTimeout(_csT);_csT=setTimeout(()=>{try{if(codeSweep().length)rerender()}catch(e){console.warn('codeSweep',e)}},2500)};
{const _on=window.__onSaveTeam;window.__onSaveTeam=t=>{if(_on)_on(t);if(t&&!t.sameAs&&!t.noCode&&+t.gameId)codeSweepSoon()}}
{const _eg=ensureGameFiles;ensureGameFiles=async(...a)=>{const r=await _eg(...a);codeSweepSoon();return r}}
ACT.codeAlloc=el=>{const kind=el.dataset.kind,x=el.dataset.x;S.ui.codeTab=kind;location.hash='codes';setTimeout(()=>ACT.codeGive({dataset:{kind,x}}),80)};
ACT.codeTab=el=>{S.ui.codeTab=el.dataset.tab;S.ui.codeAll=false;rerender()};
CH.codeComp=el=>{(S.ui.codeF||(S.ui.codeF={})).comp=el.value;S.ui.codeAll=false;rerender()};
CH.codeOfComp=el=>{(S.ui.codeF||(S.ui.codeF={})).ofComp=el.value;S.ui.codeAll=false;rerender()};
ACT.codeMore=()=>{S.ui.codeAll=true;rerender()};
IN.codeQ=el=>{(S.ui.codeF||(S.ui.codeF={})).q=el.value;clearTimeout(S.ui.codeT);S.ui.codeT=setTimeout(()=>{rerender();const i=$('[data-in=codeQ]');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},250)};

/* A club or competition without a code: choose a code for it (the user, 15 December 2026: "the popup should list all the teams
   in the same league not only the free ones, in addition to all other free codes. the list must show the current holder team
   name or the last holder team name not PES or option file by default").
   Every code of its own league is listed, free or held: a held one moves to it and the holder loses it; one the game keeps
   for its own team is shown and cannot be chosen. Then every free code of the other leagues and pools of its continent
   (codeContFree). Each code is named by who holds it now, else who held it last (the code book); the option file's or the
   game's own name only when no team of the project ever held it, and marked as that. */
function codeWho(kind,r,e,notFree){if(r&&r.held&&r.held.length)return{name:r.held.map(h=>h.name).join(', '),how:'holds it now'};
  if(notFree){const p=(r&&(r.pes||r.opt))||'';return{name:p,how:'no team of your project holds it · the game\'s own team, not one of its free codes'}}
  if(e&&e.from)return{name:e.from,how:'free · held it last'+(e.deleted?', deleted since':'')};
  const o=(r&&r.opt)||(e&&e.opt)||'',p=(r&&r.pes)||(e&&e.pes)||'';return o?{name:o,how:'free · never held in your project; the option file\'s team'}:p?{name:p,how:'free · never held in your project; the game\'s own team'}:{name:'',how:'free'}}
ACT.codeGive=el=>{const kind=el.dataset.kind,x=(kind==='team'?S.teams:S.comps)[el.dataset.x];if(!x)return;const lk=kind==='team'?teamLeagueKey(x):'';const fx=codeFixedWhy(kind,0,x);if(fx){toast(fx,'err');return}const more=kind==='team'&&lk?codeContFree(x,lk):[];
  const av=new Map(codeAvail(kind).map(e=>[e.id,e])),freeIds=new Set(codeFreeAll(kind).map(e=>e.id));
  const rows=codeRows(kind).filter(r=>!r.none&&(kind!=='team'||codeLeagueOk(x,r.id)&&!poolContWhy(x,slotLeagueOf(r.id)))).map(r=>Object.assign({},r,{fw:codeFixedWhy(kind,r.id,r.held[0])||''}));
  const can=rows.filter(r=>!r.fw),SG=kind==='team'?codeSuggest(x,codeAvail(kind).filter(e=>can.some(r=>r.id===e.id&&freeIds.has(e.id)))):null;
  const opt=r=>{const e=av.get(r.id),w=codeWho(kind,r,e,!r.held.length&&!freeIds.has(r.id)),n=e?codeNameList(e).length:0;
    return `<option value="${r.id}"${SG&&SG.e.id===r.id?' selected':''}${r.fw?` disabled title="${esc(r.fw)}"`:''}>${kind==='comp'?'Slot '+(slotOf(r.id)||'—'):r.id} · ${esc(w.name||'no name')} (${r.fw?'the game keeps this team here':esc(w.how)+(n?', '+n+' image names':'')})${kind==='team'?codeDropNote(r.id):''}</option>`};
  // free codes first, then the held ones, then the ones the game keeps; a code its league gives up when made smaller comes last
  const ord=r=>r.fw?3:r.held.length?1:freeIds.has(r.id)?0:2,list=rows.sort((a,b)=>ord(a)-ord(b)||(av.has(b.id)-av.has(a.id))||(kind==='team'?codeDropAt(a.id)-codeDropAt(b.id):0)||a.id-b.id);
  const lgName=lk?codeLgName(lk):'',nFree=list.filter(r=>ord(r)===0).length,nHeld=list.filter(r=>ord(r)===1).length;
  modal(`<div class="mhead"><h2>A code for ${esc(x.name)}</h2></div><p class="small">${SG?'Suggested and selected: <b>'+esc(SG.e.id)+'</b>, '+esc(SG.note)+'. ':''}${lk?`Every code of <b>${esc(lgName)}</b> is listed: ${nFree} free, ${nHeld} held. `:''}Each code is named by the team that holds it now, or held it last. A code another one holds moves to ${esc(x.name)}, and that one loses it.${lk?(more.length?' Below them are the free codes of the other leagues and pools of its continent: taking one of those moves '+esc(x.name)+' to that league, because the league a team plays in is its code.':' No other league or pool of its continent has a free code.'):''}</p>
    <select id="code-pick2" size="14" style="width:100%">${lk?`<optgroup label="${esc(lgName)}: its own league">${list.map(opt).join('')}</optgroup>`:list.map(opt).join('')}${codeMoveOpts(x,more)}</select>
    <div class="row end" style="margin-top:12px"><button data-act="close">Cancel</button><button class="primary" data-act="codeApply2" data-kind="${kind}" data-x="${x.id}">Give this code</button></div>`)};
/* Every free code a team can move to (the user, 12 December 2026: "it should offer all free codes in all editable leagues and
   pools in the continent. we established yesterday that we can move around teams in all editable leagues"): the free codes of
   the other leagues and pools of the team's continent, a code whose team the game keeps under its own name left out
   (codeFreeAll), national teams' codes left out. A club whose continent the studio cannot tell is offered none of them. */
const codeLgName=k=>{const c=compsArr().find(c=>c.gameLeague===k);return c?c.name:(LEAGUE_NAME[k]||csLeagueName(k))};
function codeContFree(t,lk){if(!t||teamMoveWhy(t))return[];const cont=teamContinent(t).c;if(!cont)return[];
  return codeFreeAll('team').filter(e=>{const k=slotLeagueOf(e.id);return k&&k!==lk&&!isNatKey(k)&&(POOL_CONT[k]||LEAGUE_CONT[k])===cont&&!poolContWhy(t,k)})}
// taking this code moves the team to another league: that league's key ('' for a code of its own league, or a team in no league)
const codeMoveKey=(t,id)=>{const lk=teamLeagueKey(t),l=slotLeagueOf(id);return lk&&l&&l!==lk?l:''};
// may this team be offered this code: a code of its own league, or (free: nobody holds it and the game does not fix it) a code of
// another league or pool of its continent; never one of another continent
function codeTeamOk(t,id,free){const l=slotLeagueOf(id);if(poolContWhy(t,l))return false;if(codeLeagueOk(t,id))return true;const c=teamContinent(t).c;
  return !!free&&!!c&&!isNatKey(l)&&!teamMoveWhy(t)&&(POOL_CONT[l]||LEAGUE_CONT[l])===c}
const codeMoveOpts=(x,more)=>{const by=new Map();more.forEach(e=>{const k=slotLeagueOf(e.id);(by.get(k)||by.set(k,[]).get(k)).push(e)});
  return [...by].sort((a,b)=>codeLgName(a[0]).localeCompare(codeLgName(b[0]))).map(([k,L])=>`<optgroup label="${esc(codeLgName(k))}: moves ${esc(x.name)} there">${L.map(e=>{const w=codeWho('team',null,e);return `<option value="${e.id}">${e.id} · ${esc(w.name||'no name')} (${esc(w.how)})${codeDropNote(e.id)}</option>`}).join('')}</optgroup>`).join('')};
// a team never takes a code of another league than the one it is filed under (codeLeagueOk): refused before anything changes
const codeLeagueStop=(t,id)=>{if(!t||codeLeagueOk(t,id))return false;const pn=pesTeamName(id);
  toast(`Code ${id}${pn?' ('+pn+')':''} belongs to ${csLeagueName(slotLeagueOf(id))} in the game, and ${t.name} is filed under ${compName(t.compId)}. A team's league is its code: give it a code of its own league, or file it under ${csLeagueName(slotLeagueOf(id))} first.`,'err');return true};
function codeAssign(kind,x,id){const L=kind==='team'?teamsArr().filter(t=>!t.sameAs):compsArr();const lost=[];
  histLabel('Game codes: code '+id+' to '+x.name,'Edit',()=>{L.forEach(o=>{if(o.id!==x.id&&+o.gameId===id){codeRecord(kind,o);o.gameId='';o.noCode=true;o.codeSet=true;lost.push(o.name);kind==='team'?saveTeam(o):saveComp(o)}});
    if(+x.gameId&&+x.gameId!==id)codeRecord(kind,x);
    // the code brings its image names to its new holder: an image given one of them on its own gives it back
    {const e=codeBook(kind)[id],M=S.settings.imgCodes;if(e&&M){const ns=new Set(codeNameList(e).map(n=>String(n).toLowerCase()));Object.keys(M).forEach(k=>{if(ns.has(String(M[k].name).toLowerCase()))delete M[k]});saveSettings()}}
    x.gameId=kind==='team'?id:String(id);x.codeSet=true;delete x.noCode;delete x.parked;kind==='team'?saveTeam(x):saveComp(x)});return lost}
/* ----- Moving a team to another league (rule book, top rule: what doesn't work in the game is not accepted) -----
   The game places a team by its code alone (tests 17 to 20, 25 to 57), so filing a team under another league changes nothing
   there. A move is a free code of the new league: the team takes it (codeAssign, the Game codes allocation: its old code goes to
   the code book, its players take over the IDs the code's file has), and is filed under that league's competition, which comes
   back if it was deleted (slotComp). Only teams that can leave their code move, and only to leagues with a free code. */
const isNatKey=k=>/^national-teams-/.test(k||'');
function teamMoveWhy(t){if(!t)return'';if(t.sameAs)return 'A cup copy: it uses its league club\'s code. Move the league club instead.';
  if(isNationalTeam(t))return 'A national team stays with its country: its code is a national team\'s.';
  if(teamFixed(t))return 'The game keeps this team at its code under its own name (licensed), so it can\'t leave its league. Its players can still change.';return ''}
/* A pool takes a club of its own continent only (the user, 12 December 2026, on PERSIB BANDUNG's file refused on OESTE's code:
   "because these are from different continents"; docs/GAME_TESTS.md 52: an Asian club's file was accepted on a code of Other
   Teams (Asia) and "prohibited" on one of Other Teams (Latin America), where a Latin American club's file was accepted).
   A club's continent: its country when it has one, else its competition's country, else the league its code is in, else the
   game league of the competition it is filed under. Teams seldom carry a country, so the code's league is what usually
   answers; a club the studio cannot place is not stopped. */
const POOL_CONT={'other-european-teams':'europe','other-teams-latin-america':'america','other-teams-asia':'asia'},CONT_LBL={europe:'Europe',america:'the Americas',asia:'Asia',africa:'Africa'};
const LEAGUE_CONT_SRC={europe:'english-league spanish-league other-european-teams ligue-1-conforama eredivisie serie-a-tim spor-toto-super-lig ladbrokes-premiership russian-premier-liga jupiler-pro-league english-2nd-division dominos-ligue-2 serie-bkt liga-nos peu-league spanish-2nd-division 3f-superliga raiffeisen-super-league national-teams-europe',
  america:'campeonato-brasileiro-serie-a campeonato-brasileiro-serie-b superliga-quilmes-clasica campeonato-afp-planvital colombian-league other-teams-latin-america pla-league national-teams-south-america national-teams-north-central-america',
  asia:'j1-league j2-league pas-league other-teams-asia chinese-super-league thai-league afc-champions-league national-teams-asia',africa:'other-teams-africa national-teams-africa'};
const COUNTRY_CONT_SRC={europe:'albania,andorra,armenia,austria,azerbaijan,belarus,belgium,bosnia and herzegovina,bulgaria,croatia,cyprus,czech republic,czechia,denmark,england,estonia,faroe islands,finland,france,georgia,germany,gibraltar,greece,hungary,iceland,ireland,republic of ireland,israel,italy,kazakhstan,kosovo,latvia,liechtenstein,lithuania,luxembourg,malta,moldova,monaco,montenegro,netherlands,north macedonia,northern ireland,norway,poland,portugal,romania,russia,san marino,scotland,serbia,slovakia,slovenia,spain,sweden,switzerland,turkey,türkiye,ukraine,wales,uk,united kingdom',
  america:'argentina,bolivia,brazil,chile,colombia,ecuador,paraguay,peru,uruguay,venezuela,mexico,usa,united states,canada,costa rica,honduras,jamaica,panama,guatemala,el salvador,nicaragua,cuba,haiti,dominican republic,trinidad and tobago,curacao',
  asia:'afghanistan,australia,bahrain,bangladesh,china,china pr,hong kong,india,indonesia,iran,iraq,japan,jordan,kuwait,kyrgyzstan,lebanon,malaysia,myanmar,nepal,new zealand,north korea,korea dpr,oman,pakistan,palestine,philippines,qatar,saudi arabia,singapore,south korea,korea republic,syria,tajikistan,thailand,turkmenistan,uae,united arab emirates,uzbekistan,vietnam,yemen',
  africa:'algeria,angola,benin,burkina faso,cameroon,cape verde,congo,dr congo,egypt,ethiopia,gabon,ghana,guinea,ivory coast,kenya,libya,mali,morocco,mozambique,nigeria,senegal,south africa,sudan,tanzania,togo,tunisia,uganda,zambia,zimbabwe'};
const LEAGUE_CONT={},COUNTRY_CONT={};
for(const k in LEAGUE_CONT_SRC)LEAGUE_CONT_SRC[k].split(' ').forEach(x=>{LEAGUE_CONT[x]=k});
for(const k in COUNTRY_CONT_SRC)COUNTRY_CONT_SRC[k].split(',').forEach(x=>{COUNTRY_CONT[x]=k});
function teamContinent(t){if(!t)return{c:'',why:''};const cn=s=>COUNTRY_CONT[String(s||'').trim().toLowerCase()]||'';let c=cn(t.country);if(c)return{c,why:'its country, '+t.country};
  const comp=S.comps[t.compId];c=comp?cn(comp.country):'';if(c)return{c,why:'the country of '+comp.name};
  const gl=teamGameLeague(t);c=LEAGUE_CONT[gl]||'';if(c)return{c,why:'its code is in '+(LEAGUE_NAME[gl]||csLeagueName(gl))};
  c=comp&&comp.gameLeague?LEAGUE_CONT[comp.gameLeague]||'':'';return c?{c,why:'it is filed under '+comp.name}:{c:'',why:''}}
function poolContWhy(t,key){const pool=!!POOL_CONT[key],pc=POOL_CONT[key]||(isNatKey(key)?'':LEAGUE_CONT[key]);if(!pc||teamGameLeague(t)===key)return'';const x=teamContinent(t);if(!x.c||x.c===pc)return'';
  if(!pool)return (LEAGUE_NAME[key]||csLeagueName(key))+' is a league of '+CONT_LBL[pc]+': a team moves only between the leagues and pools of its own continent. '+t.name+' counts as '+CONT_LBL[x.c]+' ('+x.why+').';
  return (LEAGUE_NAME[key]||csLeagueName(key))+' takes clubs of '+CONT_LBL[pc]+' only: the game refuses a team file of another continent on a pool\'s code. '+t.name+' counts as '+CONT_LBL[x.c]+' ('+x.why+').'}
// the league a team is in, in the game: its code's
const teamGameLeague=t=>(t&&+t.gameId&&!t.noCode&&slotLeagueOf(t.gameId))||'';
// the free codes of a league a club can take: a licensed team's code is left out (the game would keep that team's name there)
// (a code the option file has no file for gives no sign either way, so it is marked "may" too: FC Barcelona's, for one)
const leagueFreeCodes=key=>codeFreeAll('team').filter(e=>slotLeagueOf(e.id)===key&&nameFixed(e.id)!==2).sort(codeGiveSort).map(e=>({id:e.id,from:e.from||pesTeamName(e.id)||'',may:nameFixed(e.id)===1||!codeOptName('team',e.id)}));
function teamMoveTargets(t){const cur=teamGameLeague(t);const keys=new Set();codeFreeAll('team').forEach(e=>{const k=slotLeagueOf(e.id);if(k&&k!==cur&&!isNatKey(k))keys.add(k)});
  return [...keys].filter(key=>!poolContWhy(t,key)).map(key=>{const comp=compsArr().find(c=>c.gameLeague===key)||null;return{key,comp,name:comp?comp.name:(LEAGUE_NAME[key]||csLeagueName(key)),codes:leagueFreeCodes(key)}}).filter(g=>g.codes.length).sort((a,b)=>a.name.localeCompare(b.name))}
async function teamMoveTo(t,key,id){const why=teamMoveWhy(t)||poolContWhy(t,key);if(why){toast(why,'err');return false}
  if(!leagueFreeCodes(key).some(x=>x.id===+id)){toast('Code '+id+' is no longer a free code of '+csLeagueName(key),'err');return false}
  await takeSnapshot('Before moving '+t.name+' to '+csLeagueName(key),true);const info=codeTakeNote('team',+id);let c=null;
  histLabel('Move '+t.name+' to '+(LEAGUE_NAME[key]||csLeagueName(key))+' (code '+id+')','Edit',()=>{c=slotComp(key,S.settings.ofPkg&&S.settings.ofPkg.id);t.compId=c.id;codeAssign('team',t,+id)});
  const pn=await pcTeamTake(t);toast(`${t.name} moves to ${c.name} on code ${id}${info}${pn}`,'ok');return true}
// filing a team under a league competition: only where the game has it (its code's league), else a move with a free code
async function teamFileUnder(t,c){if(!t||!c)return false;const key=c.gameLeague||'';
  if(!key){toast(c.name+' is not one of the game\'s leagues, so no team can be added to it in the game','err');return false}
  if(teamGameLeague(t)===key){histLabel('File '+t.name+' under '+c.name,'Edit',()=>{t.compId=c.id;saveTeam(t)});return true}
  const why=teamMoveWhy(t)||poolContWhy(t,key);if(why){toast(t.name+': '+why,'err');return false}
  const F=leagueFreeCodes(key);if(!F.length){toast(c.name+' has no free code: a team has to give its code up first (Game codes, Make room)','err');return false}
  const x=F[0];if(!await ask('Move '+t.name+' to '+c.name+'?',`A team's league in the game is its code, so ${esc(t.name)} takes free code <b>${x.id}</b>${x.from?' (was '+esc(x.from)+')':''} of ${esc(c.name)}${+t.gameId&&!t.noCode?', and its code '+t.gameId+' is freed':''}.${x.may?' The game may keep the old team\'s name at this code.':''} A snapshot is taken first.`,'Move'))return false;
  return teamMoveTo(t,key,x.id)}
ACT.codeApply2=async el=>{const kind=el.dataset.kind,x=(kind==='team'?S.teams:S.comps)[el.dataset.x],s=$('#code-pick2');if(!x||!s||!s.value){toast('Choose a code first','err');return}closeModal();
  {const h=(kind==='team'?teamsArr().filter(t=>!t.sameAs):compsArr()).find(o=>+o.gameId===+s.value&&!o.noCode);const fw=codeFixedWhy(kind,+s.value,h&&h.id!==x.id?h:null)||codeFixedWhy(kind,0,x);if(fw){toast(fw,'err');return}}
  // a free code of another league of its continent: the team moves there (filed under that league, on that code)
  if(kind==='team'){const lk=teamLeagueKey(x),l=slotLeagueOf(+s.value);if(lk&&l&&l!==lk){if(await teamMoveTo(x,l,+s.value))rerender();return}}
  await takeSnapshot('Before giving code '+s.value+' to '+x.name,true);const info=codeTakeNote(kind,+s.value);const lost=codeAssign(kind,x,+s.value);const pn=kind==='team'?await pcTeamTake(x):'';toast(`${x.name} now has code ${s.value}${lost.length?'; '+lost.join(', ')+' lost it':''}${info}${pn}`,'ok');rerender()};
/* ----- Free codes (rule book, "Free codes"): codes whose holder lost them, and the image names the game has there ----- */
// settings.codeBook[kind][code] = {from, fromId, names, paths, at, deleted}: written when a code is freed or taken, so the names
// outlive the record (kept out of the game, or deleted). A code is free while no record holds it.
const codeBook=kind=>{const b=S.settings.codeBook||(S.settings.codeBook={team:{},comp:{}});if(kind==='player')PB_DIRTY=true;/* stored apart: saveSettings */return b[kind]||(b[kind]={})};
// the image names the game has at o's code now: its own file's, or those it took over (names only: DATABASE_RULES 5a)
function codeNamesOf(o,kind){const id=+o.gameId;if(!id)return null;if(o.of&&o.of.names&&codeFileId(o)===id)return{names:clone(o.of.names)};
  const names={kits:[]};let any=false;
  (kind==='team'?['emblem','manager','stadium','sp1','sp2','sp3']:['emblem']).forEach(k=>{const y=codeImgName(o,k,0);if(!y)return;any=true;names[k]=y.name});
  if(kind==='team')for(let k=0;k<5;k++){const y=codeImgName(o,'kit',k);if(y){any=true;names.kits[k]=y.name}}
  return any?{names}:null}
// only a code the game has is freed: a made-up code (no place in the game) is simply dropped
function codeRecord(kind,o,deleted){const id=+o.gameId;if(!id||!codePlaced(kind,o))return;const B=codeBook(kind),prev=B[id],n=codeNamesOf(o,kind);
  B[id]={from:o.name,fromId:o.id,names:n?n.names:prev?prev.names:null,at:Date.now(),deleted:!!deleted};saveSettings()}
const codeNameList=e=>{const N=(e&&e.names)||{};return [N.emblem,N.manager,N.stadium,N.sp1,N.sp2,N.sp3,...(N.kits||[])].filter(Boolean)};
// free codes: in the code book and held by no one; also codes lost before the book existed (the record still names them)
function codeAvail(kind){const L=kind==='team'?teamsArr().filter(t=>!t.sameAs):compsArr();const held=new Set(L.filter(x=>+x.gameId&&!x.noCode).map(x=>+x.gameId));const m=new Map();
  const P=placeOf(),inGame=id=>(kind==='team'?P.T:P.C).has(+id);
  Object.entries(codeBook(kind)).forEach(([id,e])=>{if(+id&&!held.has(+id))m.set(+id,Object.assign({id:+id},e))});
  L.filter(x=>x.noCode).forEach(x=>{const id=codeFileId(x);if(id&&!held.has(id)&&!m.has(id)&&inGame(id))m.set(id,{id,from:x.name,fromId:x.id,names:x.of&&x.of.names||null})});
  return [...m.values()].sort((a,b)=>a.id-b.id)}
const codeTakeNote=(kind,id)=>{const e=codeAvail(kind).find(e=>e.id===+id);const n=e?codeNameList(e).length:0;return n?`; its images go in under ${e.from}'s ${n} image name${n===1?'':'s'}`:''};
// Keep or delete a competition that loses its slot, with its league clubs
function codeLoseAsk(held,to,id){const cl=held.flatMap(c=>teamsArr().filter(t=>t.compId===c.id&&!t.sameAs));const wc=held.some(c=>c.worldCup);const nm=esc(held.map(c=>c.name).join(', '));
  return new Promise(res=>{S.ui.askRes=res;modal(`<div class="mhead"><h2>${nm} loses slot ${slotOf(id)||id}</h2></div>
    <p>${to?esc(to.name)+' takes the slot. ':''}What happens to <b>${nm}</b> and its ${cl.length} team${cl.length===1?'':'s'}?</p>
    <p class="small muted">${cl.length?'Teams: '+esc(cl.map(t=>t.name).join(', ')):'No teams are filed under it in the studio, so only the competition is kept or deleted.'}</p>
    <ul class="small"><li><b>Keep them</b>: the competition, its teams, their players and images stay in the studio with no place in the game, and are left out of every export. You can give them codes again later.</li>
    <li><b>Delete them</b>: the competition, its teams, their players and images are deleted from the studio (a snapshot is taken first).</li></ul>
    <p class="small">Either way their codes and image file names become free codes (Game codes → Free codes) for teams and competitions without a code: one given a free code writes its images under those names, so they overwrite what the game has and take no new space.</p>
    <div class="row end"><button data-act="askNo">Cancel</button><button data-act="codeLoseKeep">Keep them</button>${wc?'':'<button class="danger" data-act="codeLoseDel">Delete them</button>'}</div>`)})}
ACT.codeLoseKeep=el=>askAnswer(el,'keep');
ACT.codeLoseDel=el=>askAnswer(el,'del');
// the competitions (already without a code) and their league clubs go out of the game: kept with no code, or deleted. Their codes
// and image names go into the code book first.
function codeRetire(comps,how){const del=how==='del';let nT=0;
  histLabel('Game codes: '+comps.map(c=>c.name).join(', ')+(del?' deleted':' kept out of the game'),'Edit',()=>{const imgs=new Set();const addImgs=o=>{[o.emblem,o.managerPhoto,o.stadiumImg,...(o.sponsorImgs||[]),...(o.kits||[]).map(k=>k.img)].forEach(x=>x&&imgs.add(x))};
    comps.forEach(c=>{if(del&&c.worldCup)return;const teams=teamsArr().filter(t=>t.compId===c.id&&!t.sameAs);
      teams.forEach(t=>{if(+t.gameId)codeRecord('team',t,del);nT++;
        if(del){teamsArr().filter(x=>x.sameAs&&leagueCopy(x)===t).forEach(x=>{addImgs(x);dropTeam(x)});addImgs(t);dropTeam(t)}
        else{t.gameId='';t.noCode=true;t.codeSet=true;t.parked=true;saveTeam(t)}});
      if(del){teamsArr().filter(x=>x.compId===c.id).forEach(x=>{addImgs(x);dropTeam(x)});Object.values(codeBook('comp')).forEach(e=>{if(e.fromId===c.id)e.deleted=true});addImgs(c);delete S.comps[c.id];Store.del('comps',c.id)}
      else{c.parked=true;saveComp(c)}});
    if(del){saveSettings();impDropImages([...imgs])}});
  toast(comps.map(c=>c.name).join(', ')+' and '+nT+' team'+(nT===1?'':'s')+(del?' deleted':' kept out of the game')+'; their codes are free','ok')}
// Missing ratings rows get their own Random fill (ratings only); Missing details' Random fill fills the other details only
{const _hi=healthIssues;healthIssues=()=>_hi().map(i=>{if(i.cat!=='Ratings')return i;const a=i.acts||(i.act?[i.act]:[]);const id=(a.find(x=>x&&x.id)||{}).id;if(!id||a.some(x=>x&&x.a==='randomRate'))return i;const j=Object.assign({},i,{acts:[...a,{a:'randomRate',id,label:'Random fill'}]});delete j.act;return j})}
// what is kept out of the game is not a problem: the health check leaves it alone (rule book, "Don't flag what isn't a problem")
{const _hi=healthIssues;healthIssues=()=>_hi().filter(i=>!(i.acts||(i.act?[i.act]:[])).some(a=>a&&a.id&&((S.teams[a.id]&&S.teams[a.id].parked)||(S.comps[a.id]&&S.comps[a.id].parked))))}
// Health check layout: only what is in the game is checked (a team or competition without a code is listed under "Files not in
// the game"); every row gets its problem key and the level set for that problem (HC_PROBLEMS). Problems are
// never combined: each keeps its own key, level and rows (user, 2026-11-21).
{const _hi=healthIssues;healthIssues=()=>{const of=!!S.settings.ofPkg;const out=[];
  _hi().forEach(i=>{const a=hcActs(i)[0];const id=a&&String(a.id||'').split('|')[0];const t=S.teams[id],c=S.comps[id];if((t&&t.noCode)||(c&&c.noCode))return;
    const P=HC_PROBLEMS.find(p=>p[2](i));if(P){if(!P[1]||(of&&P[0]==='noplid'&&i.cat==='Game IDs'))return;/* with an option file, players without an ID are listed one by one instead */i.k=P[0];i.sev=P[1]}else i.k='other';out.push(i)});
  const rank={err:0,warn:1,info:2,note:3};return out.map((x,n)=>[x,n]).sort((a,b)=>rank[a[0].sev]-rank[b[0].sev]||a[1]-b[1]).map(x=>x[0])}}
/* THE HEALTH CHECK IS KEPT UNTIL THE PROJECT CHANGES (2026-11-29, the user: "Why does every click and every movement in the
   website takes very long to respond?"). The whole check (every team, every player, every wrapper above) ran again on every
   redraw of every page, for the badge in the left menu, and twice on the Health check page. Its answer is now kept while
   nothing it reads has moved: the project's records (Store.rev), what was read in the background (Store.bg: the game's team
   list, the flags, the option file read, the baseline snapshot, a squad checked against its team file, all team files read),
   the player codes (PCV), and whether this page checks squads (nfOn: only there does the check start the squad check and the
   team-file reads, so arriving there works it out again). An answer worked out while one of those moved under it is used once
   and not kept. Callers get their own copy of the list; the rows themselves are shared: read them, never change them.
   This wrapper stays the outermost: a wrapper added after it must go above it. */
let _HI={k:'',v:null};
{const _hi=healthIssues;healthIssues=()=>{const d=dataKey(),k=d+'|'+nfOn()+'|'+!!S._booted;
  if(_HI.k===k&&_HI.v&&_HI.T===S.teams&&_HI.C===S.comps&&_HI.St===S.settings)return _HI.v.slice();
  const v=_hi();_HI={k:dataKey()===d?k:'',v,T:S.teams,C:S.comps,St:S.settings};return v.slice()}}
// a code set here changes the export: the hash notices it, so the file is rebuilt with the new code
{const _h=ofHash;ofHash=t=>{const h=_h(t);return t&&t.codeSet?String(fnv(h+'|code'+(t.gameId||'none'))):h}}
{const _h=ofCompHash;ofCompHash=c=>{const h=_h(c);return c&&c.codeSet?String(fnv(h+'|code'+(c.gameId||'none'))):h}}
(async function boot(){APP_READY=true;
  const mode=await Store.init();status();
  try{
    const [teams,comps,images,snaps,pending,settings,teds,jobs,history]=await Promise.all(['teams','comps','images','snaps','pending','settings','teds','jobs','history'].map(c=>Store.list(c).catch(e=>{S._loadFailed=true;console.warn('load '+c,e);return []})));teds.forEach(x=>S.teds[x.id]=x);jobs.forEach(x=>S.jobs[x.id]=x);history.forEach(x=>S.history[x.id]=x);
    teams.forEach(t=>{t.players=(t.players||[]).map(p=>normPlayer(Object.assign(newPlayer(),p,{attrs:Object.assign(newPlayer({pos:p.pos}).attrs,p.attrs||{})})));S.teams[t.id]=t;Store.rev++});
    comps.forEach(c=>S.comps[c.id]=c);images.forEach(i=>S.images[i.id]=i);snaps.forEach(s=>S.snaps[s.id]=s);pending.forEach(b=>S.pending[b.id]=b);
    const st=settings.find(x=>x.id==='main');if(st)S.settings=Object.assign(clone(DEFAULT_SETTINGS),st,{sizes:Object.assign(clone(DEFAULT_SETTINGS.sizes),st.sizes||{})});
    // the code book's player part is stored apart (app-core.js) and is loaded FIRST: nothing below may save the settings before it
    const pbSplit=!S._loadFailed&&st?pbookLoad(settings):false;if(!S._loadFailed)PB_READY=true;
    if(!S._loadFailed&&typeof askLoad==='function')askLoad(settings);
    if(!S._loadFailed&&S.settings.sqFix){delete S.settings.sqFix;saveSettings()}// repair marks are gone: every export writes a broken team file again (2026-11-29)// the Ask Claude table saved with the project
    if(pbSplit)saveSettings();// a project saved before the split is split now
    if(!S._loadFailed){rollSeason();if(Object.keys(S.teams).length)ensureWorldCup()} // an empty project gets it with the baseline load // only with the saved settings loaded, so a failed load never overwrites them
    if(mode==='local')await Promise.all(images.map(i=>Store.preload(i.ref)));
    await extBoot();
  }catch(e){toast('Could not load your project: '+e.message,'err')}
  if(mode==='memory')toast('Storage is unavailable in this view. Pack the project (Settings → Copy and move) before closing.','err');
  S._booted=true;Store.rev++;Store.bg++;/* the project is read: nothing worked out before this is kept */status();uiRestore();route();scRestore();loadPaint();
  // a page left open over 1 September switches when you come back to it
  if(!S._loadFailed)document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&S.settings.seasonSeen&&S.settings.seasonSeen!==currentSeason()){rollSeason();rerender()}});
})();

/* ---- file windows ---- */
// While the browser's file window is open the page must not be redrawn: a redraw replaces the <input type=file> the window
// belongs to, and the files chosen then go to an input that is no longer on the page, so nothing happens (two big ZIPs chosen
// at once kept the window open long enough for a background redraw). Redraws wait until the window closes. If an input was
// replaced anyway, its choice is handed back to the page through a stand-in, so the files are still read.
{let FD=null;
  const fdEnd=()=>{if(!FD)return;clearTimeout(FD.t);FD=null;RR_HOLD=Math.max(0,RR_HOLD-1);if(!RR_HOLD&&RR_PEND){RR_PEND=false;rerender()}};
  document.addEventListener('click',e=>{const i=e.target;if(!i||i.tagName!=='INPUT'||i.type!=='file'||i.disabled)return;
    if(!FD){RR_HOLD++;FD={i}}else FD.i=i;clearTimeout(FD.t);FD.t=setTimeout(fdEnd,600000);// never held for more than 10 minutes
    if(i._fdBound)return;i._fdBound=true;
    i.addEventListener('change',()=>{fdEnd();if(i.isConnected||!i.files||!i.files.length)return;
      // the input was replaced while the window was open: put it back for a moment so the page's listeners get the files
      i.style.display='none';document.body.appendChild(i);try{i.dispatchEvent(new Event('change',{bubbles:true}))}finally{i.remove()}});
    i.addEventListener('cancel',fdEnd)},true);
  // a window closed without a choice (older browsers have no 'cancel'): let go once the page has its focus back
  window.addEventListener('focus',()=>{if(FD){clearTimeout(FD.t);FD.t=setTimeout(fdEnd,1500)}})}

/* ---- something went wrong ---- */
// No failure is silent: anything that breaks without its own message gets one here.
{let last=0;const tell=m=>{m=String(m||'').trim();if(!m||/ResizeObserver|^Script error\.?$/i.test(m))return;const now=Date.now();if(now-last<4000)return;last=now;
    toast('Something went wrong: '+m.slice(0,200)+'. What was done so far is kept; try that step again.','err')};
  window.addEventListener('error',e=>tell(e.message||(e.error&&e.error.message)));
  window.addEventListener('unhandledrejection',e=>{const r=e.reason;tell(r&&r.message||r)})}
