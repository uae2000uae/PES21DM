// PES 2021 Option Studio, part 2 of 14: Pages: Overview, Competitions, Teams, Players, the image library, emblem maker and kit designer.
// The parts are one program in one global scope, loaded in order by index.html; a later part may wrap what an earlier one defined.
"use strict";
// The Players tile: the main number is the players a game file holds under an ID (pcOwnRec), each ID once; under it, the player IDs the game has.
// Counted once per state of the project (dataKey); while the team files are still being read the tile says so and redraws once.
let _OVP={k:null,n:0},_OVW=false;
function ovPlayerIds(nP){const num=n=>Number(n).toLocaleString('en-US');
  if(!S.settings.ofPkg)return{n:0,sub:"0 Players' IDs",tip:`${num(nP)} player${nP===1?'':'s'} in the studio. A player's ID is the ID of a record in a team file: import an option file to have IDs to give.`};
  if(!pcReady()){if(!_OVW){_OVW=true;pcLoadAll().catch(()=>{}).then(()=>{_OVW=false;if(pcReady()&&(!location.hash||/^#overview/.test(location.hash)))rerender()})}
    return{n:'…',sub:"Reading the team files…",tip:`${num(nP)} player${nP===1?'':'s'} in the studio. Counting who has an ID needs the option file's team files, which are being read.`}}
  // THE SAME COUNT AS THE FREE IDs (the user, 2026-12-08: "16,548 Players, 16,980 Players' IDs, but only 10 free left"): an ID is taken
  // when a squad holds it (pcHeld: what the export writes each checked squad with, which includes a player matched to his record by
  // name at export, with no ID stored on him). So players with an ID + free IDs = the game's IDs, always. The squads are checked
  // here too (the check ran on Health check and Game codes only), and the tile redraws once when it ends.
  const todo=nfTeams().some(t=>!noFileOf(t)&&!nfFailed(t));
  if(todo&&!_OVW){_OVW=true;Promise.resolve(noFileScan(true)).catch(()=>{}).then(()=>{_OVW=false;if(!location.hash||/^#overview/.test(location.hash))rerender()})}
  const k=dataKey();if(_OVP.k!==k){const G=pcGame();let n=0;pcHeld().forEach((v,pid)=>{if(G.has(pid))n++});let no=0;if(!todo)noFileFind().bad.forEach(([t,L])=>no+=L.length);_OVP={k,n,no}}
  const ids=pcGame().size,no=_OVP.no,free=ids-_OVP.n;
  return{n:num(_OVP.n),sub:`${num(ids)} Players' IDs`,tip:`${num(_OVP.n)} of the game's ${num(ids)} player IDs are held by a player here, his own or a free one he was given (a player in his club's squad and his country's is one player; the squads have ${num(nP)} places). ${free>0?num(free)+(free===1?' ID is':' IDs are')+' free':'None is free'}${todo?'; the squads are still being checked, so these numbers may move':''}${no>0?`. ${num(no)} squad place${no===1?' has':'s have'} a player with no ID yet`:''}.`}}
// The Teams tile, as one sum (the user, 2026-12-08: "675 Teams, 672 team files, 32 teams with no code · 10 free codes to give ... the
// numbers don't add up, trace them"). Before, each number had its own rule: 675 counted cup copies too, 672 counted every club holding
// a team file in the studio whether or not it has a code, so 675 - 32 was not 672. Now: clubs = in the game + with no code; a club in
// the game is written one team file, a club with no code none; a cup copy is its league club (no file of its own), named in the tip.
function ovTeamsTile(nT){const T=teamsArr().filter(t=>!t.sameAs),cop=nT-T.length;
  if(!S.settings.ofPkg)return `<div class="tile"><div class="n">${nT}</div><div class="l">Teams</div></div>`;
  let inG=0,kept=0;T.forEach(t=>{let ok=false;try{ok=codePlaced('team',t)}catch(e){ok=!!+t.gameId&&!t.noCode}if(ok)inG++;else if(t.of||S.teds[t.id])kept++});const nc=T.length-inG;
  let fc=null;try{fc=codeFreeAll('team').length}catch(e){}
  const pl=(n,w)=>n+' '+w+(n===1?'':'s');
  const tip=`${pl(T.length,'team')} = ${inG} in the game + ${nc} with no code. A team in the game has a code and is written one team file at export: ${pl(inG,'team file')}. A team with no code is not in the game and no file is written for it${kept?' ('+kept+' of them still '+(kept===1?'keeps':'keep')+' a team file in the studio, which is not exported)':''}; it needs a free code (Game codes).${fc===null?'':' '+(fc?pl(fc,'team code')+(fc===1?' is':' are')+' free to give':'No team code is free')+(nc&&fc<nc?', so '+(nc-fc)+' of the teams with no code cannot get one until a code is freed':'')+'.'}${cop?' Not counted: '+(cop===1?'1 cup copy':cop+' cup copies')+' of these teams (the same club listed in a cup).':''}`;
  // THE MAIN NUMBER IS THE TEAMS IN THE GAME (the user, 2026-12-09: "make the competitions and teams with IDs (a.k.a in-the-game) as the
  // main number"): the teams with a code, one team file each. Under it the same sum as before: of N teams, M with no code.
  return `<div class="tile" title="${esc(tip)}"><div class="n">${inG}</div><div class="l">Teams<div class="small muted">${nc?'of '+pl(T.length,'team')+', '+nc+' with no code':'every team has a code'}${fc===null?'':' · '+pl(fc,'free code')+' to give'}</div></div></div>`}
// The Competitions tile, by the same rule: the main number is the competitions in the game (compPlaced: a code the game has, or one of
// the game's own competitions, which have a code and no competition file); under it the competition files and those with no code.
function ovCompsTile(nC){const f=typeof ofFileCounts==='function'&&ofFileCounts();
  if(!f)return `<div class="tile"><div class="n">${nC}</div><div class="l">Competitions</div></div>`;
  const C=compsArr();let inG=0;C.forEach(c=>{let ok=false;try{ok=compPlaced(c)}catch(e){ok=!!+c.gameId&&!c.noCode}if(ok)inG++});const nc=C.length-inG;
  const pl=(n,w)=>n+' '+w+(n===1?'':'s');
  const tip=`${pl(C.length,'competition')} = ${inG} in the game + ${nc} with no code. ${pl(f.ced,'competition file')+(f.ced===1?' is':' are')} written at export${f.own?'; '+f.own+(f.own===1?' is':' are')+' the game’s own: in the game, with no competition file':''}.${nc?' A competition with no code is not in the game; it needs a free code (Game codes).':''}`;
  return `<div class="tile" title="${esc(tip)}"><div class="n">${inG}</div><div class="l">Competitions<div class="small muted">${nc?'of '+pl(C.length,'competition')+', '+nc+' with no code · ':''}${pl(f.ced,'competition file')}</div></div></div>`}
/* ================= View: Overview ================= */
VIEWS.overview=()=>{
  const nT=Object.keys(S.teams).length,nC=Object.keys(S.comps).length,nP=allPlayers().length,nI=Object.keys(S.images).length;
  const nR=Object.values(S.pending).reduce((a,b)=>a+(b.items||[]).length,0);
  const base=dataFor('baseline');let nD='–';if(base){nD=diffCount(diffData(base,currentData()))}
  const empty=!nT&&!nC;
  const snaps=Object.values(S.snaps).sort((a,b)=>b.createdAt-a.createdAt).slice(0,5);
  return `<h1>Your PES 2021 update</h1>
  <p class="sub">Edit teams, ratings, competitions, emblems and kits here, review every change before it lands, then export a USB package for <b>Edit → Import/Export</b> on your PS5. Season label: <b>${esc(S.settings.season)}</b>.</p>
  ${seasonNote()}
  <div class="grid g4">
    ${ovCompsTile(nC)}
    ${ovTeamsTile(nT)}
    ${(()=>{const I=ovPlayerIds(nP);return `<div class="tile" title="${esc(I.tip)}"><div class="n">${I.n}</div><div class="l">Players<div class="small muted">${I.sub}</div></div></div>`})()}
    <div class="tile"><div class="n">${nI}</div><div class="l">Logos &amp; kits</div></div>
    <div class="tile ${nR?'warn':''}"><div class="n">${nR}</div><div class="l">Waiting for review</div></div>
    <div class="tile"><div class="n">${nD}</div><div class="l">Changes since baseline</div></div>
  </div>
  ${empty?`<h2>Start your project</h2><div class="grid g3">
    <div class="card"><h3>From Claude</h3><p class="small">Build a full league (teams, players, ratings) from Claude's football knowledge. Everything lands in Process and Review first.</p><button class="primary" data-act="go" data-to="ai">Open Live Update</button></div>
    <div class="card"><h3>From a spreadsheet</h3><p class="small">Import a players CSV (any column order; names like "Finishing" or "Speed" are recognised).</p><button data-act="importCSV">Import CSV</button></div>
    <div class="card"><h3>By hand</h3><p class="small">Add a competition, then teams and players one by one.</p><button data-act="addComp">Add competition</button></div>
    <div class="card"><h3>From a backup</h3><p class="small">Restore a project backup (.json) or a package (.zip) exported from this studio.</p><button data-act="importPkg">Open backup or package</button></div>
  </div>`:''}
  <h2>Getting it onto your PS5</h2>
  <div class="steps">
    <div class="step"><b>Export</b> a package here and unzip it. Copy the <b>WEPES</b> folder to the root of a USB drive formatted exFAT or FAT32.</div>
    <div class="step">In PES 2021: <b>Settings → Edit → Data Management → Import/Export → Import Images</b>. Import team emblems, competition emblems, strips and manager photos.</div>
    <div class="step">Open the <b>Update Sheet</b> from the package on your phone. Apply names, players and ratings in <b>Edit → Teams / Players</b>, and paste each imported image where the sheet says.</div>
    <div class="step"><b>Save</b> the edit data in-game, then mark this export as your new baseline so the next update only shows what changed.</div>
  </div>
  <h2>Baseline &amp; versions</h2>
  <div class="grid g2">
    <div class="card"><h3>Baseline</h3>${S.settings.baseline&&S.snaps[S.settings.baseline]?`<p>Comparing against <b>${esc(S.snaps[S.settings.baseline].name)}</b> from ${fmtDate(S.snaps[S.settings.baseline].createdAt)}.</p>`:`<p class="small">No baseline yet. Take one when your data matches what's in the game, so later changes show up as differences.</p>`}
      <div class="row"><button class="primary" data-act="snapBaseline">Snapshot now &amp; set as baseline</button><button data-act="go" data-to="compare">Compare</button></div></div>
    <div class="card"><h3>Recent snapshots</h3>${snaps.length?`<table><tbody>${snaps.map(s=>`<tr><td>${esc(s.name)}${S.settings.baseline===s.id?' <span class="tag t-upd">baseline</span>':''}</td><td class="muted small">${fmtDate(s.createdAt)}</td></tr>`).join('')}</tbody></table>`:'<p class="muted small">None yet.</p>'}</div>
  </div>`;
};
ACT.snapBaseline=async()=>{const sn=await takeSnapshot('Baseline '+new Date().toLocaleDateString());S.settings.baseline=sn.id;saveSettings();rerender()};

/* ================= View: Competitions ================= */
VIEWS.competitions=()=>{
  const comps=compsArr();const counts={};teamsArr().forEach(t=>counts[t.compId]=(counts[t.compId]||0)+1);comps.forEach(c=>counts[c.id]=compMembers(c).length);
  // tag filters (the user, 2026-11-22): PES Fixed (name and logo can't change: compEditLocked) or Editable; Cups or Leagues.
  // Tags of one pair add up, the two pairs narrow each other; none ticked shows every competition
  const F=S.ui.compF||(S.ui.compF={}),CF=[['fixed','PES Fixed',c=>compEditLocked(c)],['edit','Editable',c=>!compEditLocked(c)],['cup','Cups',c=>isCupComp(c)],['league','Leagues',c=>!isCupComp(c)&&!isOtherPool(c)],['pool','Pools',c=>isOtherPool(c)]];
  const pass=(keys,c)=>{const on=CF.filter(([k])=>keys.includes(k)&&F[k]);return !on.length||on.some(([,,f])=>f(c))};
  const shown=comps.filter(c=>pass(['fixed','edit'],c)&&pass(['cup','league','pool'],c));
  const cfBar=comps.length?`<div class="row" role="group" aria-label="Filter competitions" style="gap:6px;margin:0 0 12px">${CF.map(([k,l,f])=>`<button type="button" class="chip ${F[k]?'on':''}" aria-pressed="${!!F[k]}" data-act="compF" data-k="${k}">${l} <span class="muted small">${comps.filter(f).length}</span></button>`).join('')}${Object.values(F).some(Boolean)?`<button type="button" class="sm ghost" data-act="compF" data-k="">Clear</button><span class="small muted">${shown.length} of ${comps.length}</span>`:''}</div>`:'';
  return `<div class="row"><div><h1>Competitions</h1><p class="sub">Leagues and cups with their names and emblem. <b>In the game as</b> is the competition's name in the option file you installed, the one to open in Edit mode.</p></div><div class="spacer"></div><button data-act="intlSearch">Search international competitions</button><button data-act="go" data-to="compteams">Add or remove teams</button><button class="primary" data-act="addComp">Add competition</button></div>
  ${updateBar('comps')}
  ${cfBar}${comps.length&&!shown.length?'<p class="muted">No competition matches these tags.</p>':''}${shown.length?`<div class="grid g3">${shown.map(c=>`<div class="card"><div class="row" style="align-items:flex-start">${slotThumb(c,'emblem',c.emblem,'lg')}<div style="flex:1;min-width:0"><div style="font:700 20px/1.1 var(--font-display)">${esc(c.name)}</div><div class="muted small">${esc(c.country||'—')} · ${esc(compKindLabel(c))} · ${esc(c.season||'')}</div><div class="small">In the game as: ${esc(inGameComp(c)||(S.settings.ofPkg?'new competition':'not set'))}</div>${counts[c.id]?`<div class="small">${counts[c.id]} team${counts[c.id]===1?'':'s'}</div>`:''}${typeof srcListLine==='function'?srcListLine(c):''}<div class="small" style="margin-top:4px">${placeTag('comp',c)}</div>${c.worldCup?'<div class="small muted">Always kept, with every national team</div>':''}</div></div>
    <div class="row" style="margin-top:10px">${compEditLocked(c)?'':`<button class="sm" data-act="editComp" data-id="${c.id}">Edit</button>`}<button class="sm" data-act="openCompTeams" data-id="${c.id}">Teams</button><button class="sm" data-act="compLive" data-id="${c.id}" title="${esc(LIVE_TIP)}">Live update</button><span class="spacer"></span>${compDelBtn(c)}</div></div>`).join('')}</div>`
  :comps.length?'':`<div class="card"><p>No competitions yet. Add one, or let Claude build a whole league from the <a href="#ai">Live Update</a> page.</p></div>`}
  ${teamsArr().some(inNoComp)?`<p class="muted small" style="margin-top:12px">${teamsArr().filter(inNoComp).length} teams aren't assigned to a competition.</p>`:''}`;
};
function compForm(c){const nl=S.comps[c.id]?compNameLock(c):'',ll=S.comps[c.id]?compLogoLock(c):'';const dis=w=>w?` disabled title="${esc(w)}"`:'';
  return `<div class="mhead"><h2>${S.comps[c.id]?'Edit competition':'Add competition'}</h2></div>
  <div class="form" id="cf">
    <label class="f">Name<input data-k="name" type="text" value="${esc(c.name)}"${dis(nl)}></label>
    <label class="f">Short name<input data-k="short" type="text" maxlength="12" value="${esc(c.short)}"${dis(nl)}></label>
    ${nl?`<p class="small muted" style="margin:0;grid-column:1/-1">The name can't be changed: ${esc(nl)}</p>`:''}
    ${S.settings.ofPkg?`<label class="f">In the game as<input type="text" readonly value="${esc(inGameComp(c))}" placeholder="not in the option file: a new competition"></label>`
      :`<label class="f">In-game competition<input data-k="gameSlot" type="text" value="${esc(c.gameSlot)}" placeholder="the competition's name in your game"></label>`}
    <label class="f">In-game competition ID<input data-k="gameId" type="number" min="1" value="${esc(c.gameId||'')}" placeholder="filled from its competition file"></label>
    <label class="f">Country / region<input data-k="country" type="text" value="${esc(c.country)}"></label>
    <label class="f">Type<select data-k="type">${opts(['League','Cup'],c.type)}</select></label>
    <label class="f">Season<input data-k="season" type="text" value="${esc(c.season)}"></label>
  </div>
  ${gameFileNote(compFileInfo(c),'competition')}
  <h3 style="margin-top:14px">Emblem</h3>
  <div class="row">${slotThumb(c,'emblem',c.emblem,'lg')}<button data-act="pickImage" data-kind="comp" data-target="comp:${c.id}"${dis(ll)}>Choose or upload</button>${c.emblem?`<button class="ghost" data-act="clearCompEmblem" data-id="${c.id}"${dis(ll)}>Remove</button>`:''}</div>
  ${ll?`<p class="small muted" style="margin:6px 0 0">The logo can't be changed: ${esc(ll)}</p>`:''}
  <div class="row end" style="margin-top:16px"><button data-act="close">Cancel</button><button class="primary" data-act="saveCompForm" data-id="${c.id}">Save</button></div>`;
}
ACT.compF=el=>{const F=S.ui.compF||(S.ui.compF={});const k=el.dataset.k;if(!k)S.ui.compF={};else F[k]=!F[k];rerender()};
// adding a competition is app-comp-add.js (Live Update → Process and Review → its place in the game); this form only edits
ACT.editComp=el=>{const c=S.comps[el.dataset.id];if(!c)return;if(compEditLocked(c)){toast(c.name+': '+compNameLock(c),'err');return}S.ui.draftComp=clone(c);modal(compForm(S.ui.draftComp))};
function readCompForm(){const c=S.ui.draftComp;$$('#cf [data-k]').forEach(i=>c[i.dataset.k]=i.value.trim());return c}
ACT.saveCompForm=()=>{const c=readCompForm();if(!c.name){toast('Give the competition a name','err');return}saveComp(c);closeModal();rerender()};
ACT.clearCompEmblem=()=>{readCompForm();S.ui.draftComp.emblem='';modal(compForm(S.ui.draftComp))};
// Deleting a competition asks what happens to what is filed under it: only the competition (its teams stay, unassigned), or the
// competition with its teams, their players and images. Either way the codes go to the code book first, so the slot, the team
// codes, their image names and the players' codes are free codes on Game codes (rule book, "Free codes").
ACT.delComp=async el=>{const c=S.comps[el.dataset.id];if(!c)return;if(c.worldCup){toast('The World Cup is always kept: it holds every national team in the project.','err');return}
  const T=teamsArr().filter(t=>t.compId===c.id),nP=T.reduce((n,t)=>n+(t.players||[]).length,0);
  const im=new Set();[c,...T].forEach(o=>[o.emblem,o.managerPhoto,o.stadiumImg,...(o.sponsorImgs||[]),...(o.kits||[]).map(k=>k.img)].forEach(x=>{if(x&&S.images[x])im.add(x)}));
  const pl=(n,w)=>n+' '+w+(n===1?'':'s');
  const how=await new Promise(res=>{S.ui.askRes=res;modal(`<div class="mhead"><h2>Delete ${esc(c.name)}</h2></div>
    <p>${T.length?`<b>${esc(c.name)}</b> has ${pl(T.length,'team')} with ${pl(nP,'player')} and ${pl(im.size,'image')}. Delete them along with it?`:`No teams are filed under <b>${esc(c.name)}</b>, so only the competition${im.size?' and its logo are':' is'} deleted.`}</p>
    ${T.length?`<p class="small muted">Teams: ${esc(T.slice(0,30).map(t=>t.name).join(', '))}${T.length>30?' and '+(T.length-30)+' more':''}</p>
    <ul class="small"><li><b>Delete everything</b>: the competition, its teams, their players and their images are deleted from the studio.</li>
    <li><b>Competition only</b>: the competition is deleted; its teams stay with their players and images, in no competition.</li></ul>`:''}
    <p class="small">What is deleted leaves its place in the game free: the competition's slot, the team codes, their image file names and the players' codes become free codes (Game codes → Free codes, and Players) that you can give to others. A snapshot is taken first, so you can restore it.</p>
    <div class="row end"><button data-act="askNo">Cancel</button>${T.length?'<button data-act="codeLoseKeep">Competition only</button>':''}<button class="danger" data-act="codeLoseDel">${T.length?'Delete everything':'Delete'}</button></div>`)});
  if(!how)return;await takeSnapshot('Before deleting '+c.name,true);
  if(+c.gameId)codeRecord('comp',c,true);
  if(how==='del')codeRetire([c],'del');
  else histLabel('Delete competition '+c.name,'Edit',()=>{delete S.comps[c.id];Store.del('comps',c.id);T.forEach(t=>{t.compId='';saveTeam(t)});if(c.emblem)impDropImages([c.emblem]);
    toast(c.name+' deleted'+(T.length?'; its '+pl(T.length,'team')+' stay, in no competition':'')+(+c.gameId?'; its slot is free':''),'ok')});
  rerender()};
ACT.openCompTeams=el=>{S.ui.teamComp=el.dataset.id;S.ui.teamId=null;location.hash='teams'};

/* ----- competition membership: a league holds each club through team.compId; a cup also lists league clubs in comp.teams ----- */
// a competition's name in a list, with its number of teams only when it has some (a cup's entrants are set by the game
// unless its list is filled in the studio, so 0 means "not listed", not "no teams")
// The game keeps imported images by file name and has little free space (rule book, "Images"): a new image goes in only by
// overwriting a file of the same name. When a club or competition takes over a code (Game codes), its images take the names
// the game already has for that code: those of the option-file club or competition that held it (kept in the studio after it
// lost the code: its original code is its team file's, S.teds[id].tedTeamId, or its competition file's compId).
function codeOrigTeam(code,self){code=+code;if(!code)return null;return teamsArr().find(o=>o!==self&&!o.sameAs&&o.of&&o.of.names&&S.teds[o.id]&&!S.teds[o.id].generated&&+S.teds[o.id].tedTeamId===code)||null}
function codeOrigComp(code,self){code=+code;if(!code)return null;return compsArr().find(o=>o!==self&&o.of&&o.of.ced&&o.of.names&&o.ced&&!o.ced.generated&&+o.ced.compId===code)||null}
// the name (and package path) the game has for a kind of image at this record's code: kind emblem/manager/stadium, sp1-3, kit
// The holder may since have been deleted: then the names come from the code book (settings.codeBook, written when a code is freed).
function codeImgName(o,kind,k){if(!o)return null;
  // an image name given to this file's image on Game codes -> Images comes first
  {const ov=o.id&&(S.settings.imgCodes||{})[imgSlotKey(o,kind,k)];if(ov&&ov.name)return{name:ov.name,from:ov.from||''}}
  if(!+o.gameId)return null;const isT=Array.isArray(o.players);const Y=isT?codeOrigTeam(o.gameId,o):codeOrigComp(o.gameId,o);let N,from;
  if(Y){N=Y.of.names||{};from=Y.name}else{const e=((S.settings.codeBook||{})[isT?'team':'comp']||{})[+o.gameId];if(!e||!e.names||e.fromId===o.id)return null;N=e.names;from=e.from}
  const nm=kind==='kit'?(N.kits||[])[k]:N[kind];return nm?{name:nm,from}:null}
// the code its own game file was made for (team file's team ID, competition file's code), 0 when it has none
const codeFileId=o=>Array.isArray(o.players)?(S.teds[o.id]&&!S.teds[o.id].generated&&+S.teds[o.id].tedTeamId)||0:(o.ced&&!o.ced.generated&&+o.ced.compId)||0;
// an option-file club or competition given another code than its own file's: it is exported like a new one, its images under
// the names the game has for its new code (rule book, "Free codes"), and its old file is left out
const codeMoved=o=>!!(o&&o.codeSet&&!o.noCode&&+o.gameId&&o.of&&o.of.names&&codeFileId(o)&&codeFileId(o)!==+o.gameId);
const compOptLabel=c=>{const n=compMembers(c).length;return c.name+(n?' ('+n+')':'')};
function compMembers(c){const ids=new Set(c.teams||[]);return teamsArr().filter(t=>t.compId===c.id||(isCupComp(c)&&ids.has(t.id)))}
function teamCups(t){return compsArr().filter(c=>c.id!==t.compId&&isCupComp(c)&&(c.teams||[]).includes(t.id))}
// adding to a league moves the club there; adding to a cup only lists it as a participant and keeps its league
function compAddTeam(c,t){if(isCupComp(c)){if(t.compId===c.id||(c.teams||[]).includes(t.id))return;c.teams=[...(c.teams||[]),t.id];saveComp(c)}else if(t.compId!==c.id){t.compId=c.id;saveTeam(t)}}
function compRemoveTeam(c,t){if(c.worldCup&&isNationalTeam(t))return;// every national team stays in the World Cup
  if((c.teams||[]).includes(t.id)){c.teams=c.teams.filter(x=>x!==t.id);saveComp(c)}if(t.compId===c.id){t.compId='';saveTeam(t)}}

/* ----- page: add and remove teams in a competition ----- */
// the teams the "Add teams" list offers: not yet in the competition, narrowed by the page's filter and search
function ctOthers(c){  const st=S.ui.ct,q=norm(st.q),inSet=new Set(compMembers(c).map(t=>t.id));
  return teamsArr().filter(t=>!inSet.has(t.id)&&(!st.from||(st.from==='__none'?inNoComp(t):t.compId===st.from))&&(!q||norm(t.name).includes(q)||norm(t.short).includes(q)))}
// a league's "Add teams": only teams that can join it in the game, and only while it has a free code (or the team's code is
// already one of its own, filed elsewhere)
function ctLeagueOthers(c){const key=c.gameLeague;if(!key)return[];const free=leagueFreeCodes(key).length;
  return ctOthers(c).filter(t=>teamGameLeague(t)===key||(free&&!teamMoveWhy(t)))}
function lgAddNote(c){const key=c.gameLeague;if(!key)return '<p class="small" style="color:var(--warn)">This league is not one of the game\'s leagues, so no team can join it in the game.</p>';
  const n=leagueFreeCodes(key).length;return `<p class="small muted">${n?`<b>${n}</b> free code${n===1?'':'s'}: a team that joins takes one and frees its old code (asked first). Licensed teams, national teams and cup copies can't move, so they aren't listed.`:'<b>No free code</b>: a team has to give its code up first (Game codes, Make room). Only teams the game already has here are listed.'}</p>`}
/* ----- League size in the game, on top of this page (the user, 15 December 2026: "League size in the game is not an issue. move
   it to the competition teams view on top"; chosen first on 12 December: "Keep those IDs to know exactly what teams get into
   other Asia pool") -----
   One row per league the game lets be made smaller that the project has: the choice, the codes it gives up at that size and
   who is on them. Nothing here is a problem to fix: the codes go to the pool by themselves, and a team on one takes a free
   code that stays, or goes with its code (leagueSizePlan, app-option-file.js). null while the game's team list is still being read. */
function lgSizeRows(){if(!PES21_TEAMS){if(!S.ui.pesTeamsLoading){S.ui.pesTeamsLoading=true;pes21Teams().then(()=>{S.ui.pesTeamsLoading=false;if(S.ui.view==='compteams')rerender()})}return null}
  const held=new Map(teamsArr().filter(t=>!t.sameAs&&!t.noCode&&+t.gameId).map(t=>[+t.gameId,t])),out=[];
  Object.keys(LEAGUE_DROP).forEach(key=>{const D=LEAGUE_DROP[key],c=compsArr().find(x=>x.gameLeague===key&&!isCupComp(x));if(!c||c.noCode)return;
    const gone=leagueGone(key),codes=PES21_TEAMS.filter(x=>x.league===key&&!gone.includes(+x.id)).map(x=>+x.id);
    out.push({c,key,D,size:leagueSizeOf(key),gone,n:codes.filter(id=>held.has(id)).length,on:gone.map(id=>({id,t:held.get(id)||null})),todo:leagueSizePlan(key),
      stay:codes.filter(id=>!held.has(id)&&!codeFixedWhy('team',id,null)).sort((a,b)=>codeGiveSort({id:a},{id:b}))})});return out}
function lgSizePanel(){const L=lgSizeRows();if(L&&!L.length)return'';
  const pool=x=>{const p=compsArr().find(c=>c.gameLeague===x.D.pool);return p?p.name:csLeagueName(x.D.pool)};
  const row=x=>{const more=x.D.max-x.size,P=esc(pool(x));
    const msg=`${x.n} of your teams on the ${x.size} codes it has at this size`
      +(x.gone.length?`. Code${x.gone.length===1?'':'s'} moved to ${P}: ${x.on.map(o=>o.id+(o.t?' ('+esc(o.t.name)+')':' (free)')).join(', ')}`:'')
      +(more&&!x.D.out.length?`. Which codes the game moves to ${P} is not known for this league yet, so all its codes stay listed in it`:'')
      +(x.gone.length&&x.on.some(o=>o.t)&&x.stay.length?`. Free code${x.stay.length===1?'':'s'} that stay${x.stay.length===1?'s':''} in the league: ${x.stay.join(', ')}`:'');
    const acts=leagueSizeSel(x.key)+(x.todo.length?`<button class="sm primary" data-act="leagueSizeFile" data-key="${x.key}" title="${esc(x.todo.map(o=>o.t.name+' ('+o.id+')').join(', '))}: on a code that is the pool's at this size. Each takes a free code that stays, or is filed under the pool. Asks first.">Move ${x.todo.length} team${x.todo.length===1?'':'s'} off the last codes…</button>`:'')
      +(x.stay.length?x.on.filter(o=>o.t).map(o=>`<button class="sm" data-act="codeGive" data-kind="team" data-x="${o.t.id}" title="Opens A code for ${esc(o.t.name)}: a free code that stays in ${esc(x.c.name)} is suggested">Keep ${esc(o.t.short||o.t.name)} in the league…</button>`).join(''):'');
    return hcRow('',`<button type="button" class="hc-link" data-act="ctOpen" data-id="${x.c.id}" title="Show the teams of ${esc(x.c.name)}">${esc(x.c.name)}</button>`,msg,acts)};
  return `<div class="card" style="margin-bottom:12px"><h3 style="margin:0">League size in the game</h3>
   <p class="small muted" style="margin:4px 0 6px">The game lets these leagues be set to 20, 18, 16 or 14 teams. Choose here the number you set in the game. A league made smaller gives up its last codes to the pool of its continent, two per step and always the same ones. Those codes move to the pool by themselves: a team on one takes a free code that stays in the league, or goes to the pool with its code when none is free. You are asked first when a team moves.</p>
   ${L?`<div class="hc-rows">${L.map(row).join('')}</div>`:'<p class="small muted">Reading PES 2021\'s league list…</p>'}</div>`}
ACT.ctOpen=el=>{if(S.comps[el.dataset.id]){(S.ui.ct||(S.ui.ct={comp:'',q:'',from:''})).comp=el.dataset.id;rerender()}};
/* ----- The league's team list from the sources, in its teams view (the user, 8 December 2026: the list is kept on the
   competition "for reference"; 15 December: "have the teams in this list also show a tick mark if they exist and an X if they
   don't, with a button that takes you to that team if it exists in the app") -----
   Every team the source listed at the last update (comp.srcList, read by srcListTeams): a tick when the project has the team,
   an X when it has not; where the team is (this league, another competition, no game ID); Open goes to the team. */
// a team of a league with no game ID: the button that opens A code for (every code of its league, and the free codes of the others)
const ctGiveBtn=t=>t&&!t.sameAs&&!isNationalTeam(t)&&(!+t.gameId||t.noCode)?`<button class="sm primary" data-act="codeGive" data-kind="team" data-x="${t.id}" title="${esc(t.name)} has no game ID, so it is not in the game. Opens the codes of its league, each with the team that holds it now or held it last, and the free codes of the other leagues of its continent.">Give a game ID</button>`:'';
/* Move an X team to its league from the list (the user, 15 December 2026: "add a button to move the X teams to their league, if
   no ID is available move it without ID"). The team takes a free code of the league (teamFileUnder asks and moves). With no
   free code it is filed under the league with no game ID: its own code is freed, and it is not in the game until it is given
   one (Give a game ID). Not offered for a team that can't leave its code (teamMoveWhy). */
const ctMoveBtn=(t,c,label)=>!t||!c||t.compId===c.id||teamMoveWhy(t)?'':`<button class="sm primary" data-act="ctMoveHere" data-id="${t.id}" data-c="${c.id}" title="Moves ${esc(t.name)} to ${esc(c.name)} on a free code of it; with no free code, files it there with no game ID. Asks first.">${esc(label)}</button>`;
ACT.ctMoveHere=async el=>{const t=S.teams[el.dataset.id],c=S.comps[el.dataset.c];if(!t||!c)return;await fixedReady();
  if(t.compId===c.id){toast(t.name+' is already in '+c.name,'');rerender();return}
  const why=teamMoveWhy(t);if(why){toast(t.name+': '+why,'err');return}
  const key=c.gameLeague||'';if(!key){toast(c.name+' is not one of the game\'s leagues, so no team can be added to it in the game','err');return}
  if(teamGameLeague(t)===key||leagueFreeCodes(key).length){if(await teamFileUnder(t,c))rerender();return}
  const had=+t.gameId&&!t.noCode?+t.gameId:0,placed=had&&codePlaced('team',t);
  if(!await ask('Move '+t.name+' to '+c.name+' with no game ID?',`${esc(c.name)} has no free code, so <b>${esc(t.name)}</b> is filed under it with <b>no game ID</b>: it is not in the game until it is given one (Give a game ID, when a team of ${esc(c.name)} gives its code up).${had?' Its code <b>'+had+'</b> in '+esc(csLeagueName(slotLeagueOf(had))||'its league')+' is freed'+(placed?' (Game codes → Free codes)':'')+'.':''} A snapshot is taken first.`,'Move with no ID'))return;
  await takeSnapshot('Before moving '+t.name+' to '+c.name,true);
  histLabel('Move '+t.name+' to '+c.name+' (no game ID)','Edit',()=>{if(placed)codeRecord('team',t);if(had){t.gameId='';t.noCode=true;t.codeSet=true}t.compId=c.id;saveTeam(t)});
  toast(`${t.name} is filed under ${c.name} with no game ID${had?'; code '+had+' is free':''}. Give it a game ID when a code of ${c.name} is free.`,'ok');rerender()};
function ctSrcList(c){if(!c||isCupComp(c)||isNationalComp(c))return'';const L=c.srcList;
  if(!L||!L.teams||!L.teams.length)return `<div class="card" style="margin-bottom:12px"><h3 style="margin:0">Teams as per the sources</h3><p class="small muted" style="margin:4px 0 0">No team list yet for ${esc(c.name)}: a <b>Live update</b> of this competition keeps the list the source has for the season, and it is shown here for reference.</p></div>`;
  /* What the marks mean (the user, 15 December 2026: "the teams in the list don't match the teams in the app listing, yet the
     fixed list mark it as ticked. and teams that exist in the app listing do not exist in the fixed list as X"): a tick is a
     listed team that is in THIS league in the project. A listed team that is not (filed under another competition, or not in
     the project) has an X, and so has every team the project files under this league that the list does not name; those are
     listed after it. A team that may be the listed one, unsure, has a question mark. */
  const R=srcListTeams(c),inLg=t=>!!t&&t.compId===c.id,have=R.filter(x=>inLg(x.t)).length,old=L.season!==S.settings.season;
  const ids=new Set(R.map(x=>x.t&&x.t.id).filter(Boolean)),extra=compMembers(c).filter(t=>!t.sameAs&&!isNationalTeam(t)&&!ids.has(t.id));
  const mark=(k)=>`<span aria-hidden="true" style="flex:none;width:16px;text-align:center;font-weight:700;color:${k==='ok'?'var(--good)':k==='q'?'var(--warn)':'var(--bad)'}">${k==='ok'?'✓':k==='q'?'?':'✕'}</span>`;
  const line=(k,sr,name,sub,subWarn,btns)=>`<div class="row" style="gap:8px;padding:3px 0;break-inside:avoid;flex-wrap:nowrap">${mark(k)}<span class="sr">${sr}:</span>
      <span style="min-width:0;flex:1">${name}<br><span class="small ${subWarn?'':'muted'}"${subWarn?' style="color:var(--warn)"':''}>${sub}</span></span>${btns}</div>`;
  const open=t=>`<button class="sm" data-act="openTeam" data-id="${t.id}" title="Open ${esc(t.name)}">Open</button>`;
  const row=x=>{const t=x.t;let m=null;if(!t)try{const r=clubMatch(x.e.name,srcListCountry(c));if(r.v==='maybe'&&r.t)m=r.t}catch(e){}
    const here=inLg(t),good=here&&+t.gameId&&!t.noCode;
    const st=here?(good?'in this league · code '+esc(t.gameId):'in this league · no game ID'):t?'not in this league: filed under '+esc(compName(t.compId)||'no competition')
      :m?'may be '+esc(m.name)+' ('+esc(compName(m.compId)||'no competition')+'): not sure it is the same club':'not in your project';
    return line(here?'ok':m?'q':'x',here?'In this league':m?'Maybe in your project':'Not in this league',`<span>${esc(x.e.name)}</span>${t&&norm(t.name)!==norm(x.e.name)?` <span class="muted small">= ${esc(t.name)}</span>`:''}${t?akaTag(t):''}`,st,!good,(here?ctGiveBtn(t):t?ctMoveBtn(t,c,'Move here'):'')+(t||m?open(t||m):''))};
  const xrow=t=>line('x','Not on the list',`<span>${esc(t.name)}</span>${akaTag(t)}`,'in this league in your project'+(+t.gameId&&!t.noCode?' · code '+esc(t.gameId):' · no game ID')+', not on the list',true,(g=>g&&g.comp?ctMoveBtn(t,g.comp,'Move to '+g.comp.name):g&&g.key?`<button class="sm primary" data-act="slPut" data-id="${t.id}" data-k="${g.key}" title="${esc(g.why||'')}">Move to ${esc(g.name)}</button>`:'')(typeof lgOutTarget==='function'?lgOutTarget(t,c):null)+open(t));
  const X=c=>`<span style="color:var(--bad);font-weight:700">✕</span>`;
  return `<div class="card" style="margin-bottom:12px"><div class="row"><h3 style="margin:0">Teams as per ${esc(L.src||'the sources')} <span class="muted small">(${esc(L.season)}${old?', an earlier season':''} · ${esc(srcDate(L.at))})</span></h3><span class="spacer"></span><span class="small muted">${have} of ${R.length} in this league${extra.length?' · '+extra.length+' of yours not on the list':''}</span></div>
    <p class="small muted" style="margin:4px 0 8px">The teams the source listed for this league at its last update. <span style="color:var(--good);font-weight:700">✓</span> in this league in your project. ${X()} not in this league, or a team of yours the list does not name. <span style="color:var(--warn);font-weight:700">?</span> a team of yours may be it.</p>
    <div style="columns:3 240px;column-gap:24px">${R.map(row).join('')}</div>
    ${extra.length?`<h3 style="margin:12px 0 6px;font-size:14px">In your ${esc(c.name)}, not on the list <span class="muted small">(${extra.length})</span></h3><div style="columns:3 240px;column-gap:24px">${extra.map(xrow).join('')}</div>`:''}</div>`}
VIEWS.compteams=()=>{const comps=compsArr();const st=S.ui.ct||(S.ui.ct={comp:'',q:'',from:''});if(!S.comps[st.comp])st.comp=comps[0]?comps[0].id:'';const c=S.comps[st.comp];
  const head=`<div class="row"><div><h1>Teams in competitions</h1><p class="sub">Add teams to a competition or take them out. A team has one league, so adding it to a league moves it from its old one. A cup lists league teams as participants and leaves their league as it is.</p></div><span class="spacer"></span><button data-act="go" data-to="competitions">Back to competitions</button></div>`;
  if(!c)return head+`<div class="card"><p>No competitions yet. <a href="#competitions">Add one</a> first.</p></div>`;
  const cup=isCupComp(c);const members=compMembers(c);const others=cup?ctOthers(c):ctLeagueOthers(c);
  const where=t=>S.comps[t.compId]?esc(compName(t.compId)):'<span class="muted">Unassigned</span>';
  const row=(t,btn)=>`<div class="li" style="cursor:default">${slotThumb(t,'emblem',t.emblem)}<div style="min-width:0;flex:1"><div class="nm">${esc(t.name)}${akaTag(t)}</div><div class="meta">${where(t)} · ${(t.players||[]).length} players</div></div>${btn}</div>`;
  return head+lgSizePanel()+`<div class="row" style="margin-bottom:12px"><label class="f" style="flex-direction:row;align-items:center;gap:8px;margin:0">Competition<select data-ch="ctComp">${opts(comps.map(x=>[x.id,x.name+' · '+compKindLabel(x).toLowerCase()]),c.id)}</select></label></div>
  ${ctSrcList(c)}
  <div class="grid g2">
   <div class="card"><div class="row"><h3 style="margin:0">In ${esc(c.name)} <span class="muted small">(${members.length})</span></h3><span class="spacer"></span>${members.length?`<button class="sm" data-act="compLive" data-id="${c.id}" title="${esc(LIVE_TIP)}">Live update</button>`:''}</div>
    <p class="small muted">${cup?'Removing a team takes it out of this cup only; its league stays.':'A team leaves a league in the game only by taking a free code of another: <b>Move…</b>.'}</p>
    ${c.worldCup?'<p class="small muted">The World Cup always includes every national team in the project, so they can\'t be removed here.</p>':''}
    <div class="list" style="max-height:560px;overflow:auto">${members.map(t=>row(t,c.worldCup&&isNationalTeam(t)?'<span class="small muted">always in</span>':(cup?`<button class="sm ghost danger" data-act="ctRemove" data-id="${t.id}">Remove</button>`:ctGiveBtn(t)+`<button class="sm" data-act="teamComp" data-id="${t.id}" title="A team leaves a league only by moving to a free code of another">Move…</button>`))).join('')||'<p class="muted small" style="padding:8px">No teams yet.</p>'}</div></div>
   <div class="card"><div class="row"><h3 style="margin:0">Add teams</h3><span class="spacer"></span>${cup&&others.length>1?`<button class="sm" data-act="ctAddAll">Add all ${others.length} shown</button>`:''}</div>
    <div class="grid" style="gap:8px;margin:10px 0"><select data-ch="ctFrom" aria-label="Show teams from"><option value="">Teams from all competitions</option>${opts(comps.filter(x=>x.id!==c.id).map(x=>[x.id,x.name]),st.from)}<option value="__none" ${st.from==='__none'?'selected':''}>Unassigned teams</option></select>
     <input type="search" placeholder="Search teams" value="${esc(st.q)}" data-in="ctQ" aria-label="Search teams"></div>
    ${cup?'':lgAddNote(c)}
    <div class="list" style="max-height:480px;overflow:auto">${others.slice(0,300).map(t=>row(t,`<button class="sm" data-act="ctAdd" data-id="${t.id}">Add</button>`)).join('')||'<p class="muted small" style="padding:8px">No teams match.</p>'}</div>
    ${others.length>300?`<p class="small muted">Showing 300 of ${others.length}. Search to narrow the list.</p>`:''}</div>
  </div>`};
CH.ctComp=el=>{S.ui.ct.comp=el.value;rerender()};
CH.ctFrom=el=>{S.ui.ct.from=el.value;rerender()};
IN.ctQ=el=>{S.ui.ct.q=el.value;clearTimeout(S.ui.ctq);S.ui.ctq=setTimeout(()=>{rerender();const i=$('[data-in=ctQ]');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},250)};
// a league takes a team only on a free code of its own (teamFileUnder: a move, asked first); a cup only lists it
ACT.ctAdd=async el=>{const c=S.comps[S.ui.ct.comp],t=S.teams[el.dataset.id];if(!c||!t)return;
  if(!isCupComp(c)){await fixedReady();if(await teamFileUnder(t,c))rerender();return}
  compAddTeam(c,t);toast(t.name+' added to '+c.name,'ok');rerender()};
ACT.ctRemove=el=>{const c=S.comps[S.ui.ct.comp],t=S.teams[el.dataset.id];if(!c||!t)return;compRemoveTeam(c,t);toast(t.name+' removed from '+c.name,'ok');rerender()};
ACT.ctAddAll=async()=>{const c=S.comps[S.ui.ct.comp];if(!c||!isCupComp(c))return;const list=ctOthers(c);
  const moving=isCupComp(c)?0:list.filter(t=>S.comps[t.compId]).length;
  if(!await ask('Add '+list.length+' teams',`Add ${list.length} teams to <b>${esc(c.name)}</b>?${moving?` ${moving} of them move here from their current league.`:''}`,'Add'))return;
  list.forEach(t=>compAddTeam(c,t));toast(list.length+' teams added to '+c.name,'ok');rerender()};

/* ----- a team's competitions, from the team page ----- */
function teamCompBar(t){const lg=S.comps[t.compId];const cups=teamCups(t);
  return `<div class="row small" style="margin-bottom:12px;padding:8px 12px;border-radius:8px;background:var(--panel2);gap:8px;flex-wrap:wrap">
   <span>Competition: ${lg?`<b>${esc(lg.name)}</b>`:'<b style="color:var(--warn)">not assigned</b>'}</span>${cups.length?`<span class="muted">· Cups: ${cups.map(c=>esc(c.name)).join(', ')}</span>`:''}
   <span class="spacer"></span><button class="sm" data-act="teamComp" data-id="${t.id}">${lg?'Change competition…':'Assign to a competition…'}</button></div>`}
// The league part is a move to a free code of another league (teamMoveTargets, teamMoveTo in app-boot.js): the only way a team
// changes league in the game. A team that can't leave its code says why, and nothing else is offered.
ACT.teamComp=async el=>{const t=S.teams[el.dataset.id];if(!t)return;modal('<div class="mhead"><h2>Competitions for '+esc(t.name)+'</h2></div><p class="muted">Checking which leagues have a free code…</p>');
  await fixedReady();try{await pes21Teams()}catch(e){}
  const why=teamMoveWhy(t),T=why?[]:teamMoveTargets(t),gl=teamGameLeague(t),cur=S.comps[t.compId],avM=new Map(codeAvail('team').map(e=>[e.id,e]));const curName=cur&&isLeagueComp(cur)?cur.name:gl?(LEAGUE_NAME[gl]||csLeagueName(gl)):'no league';
  const cups=compsArr().filter(c=>isCupComp(c)&&c.id!==t.compId);
  const lg=why?`<p class="small"><span class="tag t-upd">can't move</span> ${esc(why)}</p>`
    :T.length?`<label class="f">Move to another league<select id="tc-move"><option value="">Stay in ${esc(curName)}</option>${T.map(g=>`<optgroup label="${esc(g.name)}${g.comp?'':' (deleted: it comes back)'} · ${g.codes.length} free code${g.codes.length===1?'':'s'}">${g.codes.map(x=>{const e=avM.get(x.id),w=codeWho('team',null,e&&e.from?e:{pes:x.from});return `<option value="${esc(g.key)}|${x.id}">Code ${x.id}${w.name?' · '+esc(w.name)+' ('+esc(w.how.replace(/^free · /,''))+')':''}${x.may?' · the game may keep the old name here':''}</option>`}).join('')}</optgroup>`).join('')}</select></label>
      <p class="small muted" style="margin:6px 0 0">A team's league in the game is its code, so a move takes a free code of the new league and frees the old one. Only leagues with a free code are listed, and a pool only for a club of its continent; a licensed team's code is left out, since the game would keep that team's name there.</p>`
    :`<p class="small">No other league has a free code${+t.gameId?'':' for it'}. A code is freed when a team gives its code up or is deleted (Game codes, Make room).</p>`;
  const give=!why&&(!+t.gameId||t.noCode)&&!t.sameAs&&!isNationalTeam(t)?`<p class="small">${esc(t.name)} has no game ID. To give it a code of its own league, held or free: <button class="sm primary" data-act="codeGive" data-kind="team" data-x="${t.id}">Give a game ID</button></p>`:'';
  modal(`<div class="mhead"><h2>Competitions for ${esc(t.name)}</h2></div>${give}
  <p class="small" style="margin-top:0">League: <b>${esc(curName)}</b>${+t.gameId&&!t.noCode?' · code '+t.gameId:' · no code yet'}</p>${lg}
  ${cups.length?`<h3 style="margin-top:14px">Cups</h3><p class="small muted">Tick the cups this team plays in. Its league stays the same.</p><div class="grid" style="gap:6px">${cups.map(c=>`<label class="c"><input type="checkbox" class="tc-cup" value="${c.id}" ${(c.teams||[]).includes(t.id)?'checked':''}> ${esc(c.name)}</label>`).join('')}</div>`:''}
  <div class="row end" style="margin-top:16px"><button data-act="close">Cancel</button><button class="primary" data-act="teamCompSave" data-id="${t.id}">Save</button></div>`)};
ACT.teamCompSave=async el=>{const t=S.teams[el.dataset.id];if(!t)return;const mv=($('#tc-move')||{}).value||'';const ticks=$$('.tc-cup').map(cb=>[cb.value,cb.checked]);closeModal();
  if(mv){const i=mv.lastIndexOf('|');if(!await teamMoveTo(t,mv.slice(0,i),+mv.slice(i+1))){rerender();return}}
  let n=0;ticks.forEach(([id,on])=>{const c=S.comps[id];if(!c)return;const isIn=(c.teams||[]).includes(t.id);if(on&&!isIn){compAddTeam(c,t);n++}else if(!on&&isIn){compRemoveTeam(c,t);n++}});
  if(!mv&&n)toast('Cups saved for '+t.name,'ok');rerender()};

/* ================= View: Teams ================= */
// The list follows the opened team (the user, 2026-12-09: "when a team is opened in the edit page, the league column on the left must
// filter to its league automatically"): once per opened team, from wherever it was opened, the competition filter is set to the team's
// league (Unassigned for a team in none). After that the filter is the user's to change until another team is opened.
let _TL_FOR=null;
function teamListFollow(){const t=S.teams[S.ui.teamId];if(!t){_TL_FOR=null;return}if(_TL_FOR===t.id)return;_TL_FOR=t.id;
  S.ui.teamComp=S.comps[t.compId]?t.compId:(inNoComp(t)?'__none':'')}
VIEWS.teams=()=>{teamListFollow();
  const q=norm(S.ui.teamQ);let list=teamsArr();
  if(S.ui.teamComp==='__none')list=list.filter(inNoComp);else if(S.ui.teamComp)list=list.filter(t=>t.compId===S.ui.teamComp);
  if(q)list=list.filter(t=>norm(t.name).includes(q)||norm(t.short).includes(q)||akaNames(t).some(a=>norm(a).includes(q)));
  const t=S.teams[S.ui.teamId];
  return `<div class="row"><h1>Teams</h1><span class="spacer"></span><button class="primary" data-act="addTeam">Add team</button></div>
  ${updateBar('teams')}
  ${S.ui.teamComp&&S.comps[S.ui.teamComp]?`<div style="margin-top:12px">${ctSrcList(S.comps[S.ui.teamComp])}</div>`:''/* the league's team list from the sources, where a competition's Teams button lands (the user, 15 December 2026: "i don't see it") */}
  <div class="split" style="margin-top:12px">
    <div class="card" style="padding:10px">
      <div class="grid" style="gap:8px;margin-bottom:8px">
        <select data-ch="teamComp" aria-label="Competition filter"><option value="">All competitions</option>${opts(compsArr().map(c=>[c.id,c.name]),S.ui.teamComp)}<option value="__none" ${S.ui.teamComp==='__none'?'selected':''}>Unassigned</option></select>
        <input type="search" placeholder="Search teams" value="${esc(S.ui.teamQ)}" data-in="teamQ" aria-label="Search teams">
      </div>
      <div class="list">${list.map(x=>`<div class="li ${x.id===S.ui.teamId?'on':''}" data-act="selTeam" data-id="${x.id}">${slotThumb(x,'emblem',x.emblem)}<div style="min-width:0"><div class="nm">${esc(x.name)}${akaTag(x)}</div><div class="meta">${esc(x.short)} · ${(x.players||[]).length} players · ${esc(compName(x.compId))}</div><div style="margin-top:3px">${placeTag('team',x)}</div></div></div>`).join('')||'<p class="muted small" style="padding:8px">No teams here yet.</p>'}</div>
    </div>
    <div>${t?teamDetail(t):`<div class="card"><p>Pick a team on the left, or add one. A team holds its details, kits, emblem, manager and players.</p></div>`}</div>
  </div>`;
};
IN.teamQ=el=>{S.ui.teamQ=el.value;clearTimeout(S.ui.tq);S.ui.tq=setTimeout(()=>{rerender();const i=$('[data-in=teamQ]');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},250)};
CH.teamComp=el=>{S.ui.teamComp=el.value;rerender()};
ACT.selTeam=el=>{S.ui.teamId=el.dataset.id;rerender()};
ACT.addTeam=async()=>{const name=await inputDialog('Add team','Team name');if(!name)return;const t=newTeam({name:name.trim(),short:shortName(name),compId:S.comps[S.ui.teamComp]?S.ui.teamComp:''});saveTeam(t);S.ui.teamId=t.id;S.ui.teamTab='info';rerender()};
function teamDetail(t){
  const tabs=[['squad','Players ('+(t.players||[]).length+')'],['info','Team info'],['kits','Kits'],['images','Emblem & manager photo']];
  return `<div class="card">${teamCompBar(t)}<div class="row" style="align-items:center">${slotThumb(t,'emblem',t.emblem,'lg')}<div><div style="font:700 28px/1 var(--font-display)">${esc(t.name)}${akaTag(t)}</div><div class="muted">${esc(t.short)}</div>
    <div class="row" style="margin-top:6px">${typeof tdSwatches==='function'?tdSwatches(t):''}</div></div><span class="spacer"></span>
    <button class="sm" data-act="akaOpen" data-id="${t.id}" title="The other names sources use for this club. A source that uses one is read as this team.">Other names…</button>${teamDelBtn(t)}</div>
    <div class="tabs">${tabs.map(([k,l])=>`<button class="${S.ui.teamTab===k?'on':''}" data-act="teamTab" data-tab="${k}">${l}</button>`).join('')}</div>
    ${S.ui.teamTab==='squad'?squadTab(t):S.ui.teamTab==='info'?infoTab(t):S.ui.teamTab==='kits'?kitsTab(t):imagesTab(t)}</div>`;
}
ACT.teamTab=el=>{S.ui.teamTab=el.dataset.tab;rerender()};
ACT.delTeam=async el=>{const t=S.teams[el.dataset.id];if(!await ask('Delete team',`Delete <b>${esc(t.name)}</b> and its ${(t.players||[]).length} players? A snapshot is taken first so you can restore it.`,'Delete',true))return;
  await takeSnapshot('Before deleting '+t.name,true);if(+t.gameId&&!t.sameAs)codeRecord('team',t,true);dropTeam(t);S.ui.teamId=null;rerender()};
// Deleting a team removes every link to it (docs/DATABASE_RULES.md, 7.1): its place in cup lists and its team-file record.
// The team file's blob stays, so undo and snapshots bring the team back with its real file.
function dropTeam(t){const cups=[];compsArr().forEach(c=>{if((c.teams||[]).includes(t.id)){c.teams=c.teams.filter(x=>x!==t.id);cups.push(c.id);saveComp(c)}});
  histDeleteTeam(t,{ted:S.teds[t.id]?clone(S.teds[t.id]):null,cups});if(S.teds[t.id]){delete S.teds[t.id];Store.del('teds',t.id)}
  delete S.teams[t.id];Store.del('teams',t.id)}
function squadTab(t){
  const order={GK:0,CB:1,LB:2,RB:3,DMF:4,CMF:5,LMF:6,RMF:7,AMF:8,LWF:9,RWF:10,SS:11,CF:12};
  const ps=(t.players||[]).slice().sort((a,b)=>order[a.pos]-order[b.pos]||ovr(b)-ovr(a));
  const avg=ps.length?Math.round(ps.slice().sort((a,b)=>ovr(b)-ovr(a)).slice(0,11).reduce((s,p)=>s+ovr(p),0)/Math.min(11,ps.length)):0;
  return `<div class="row" style="margin-bottom:10px"><button class="primary sm" data-act="addPlayer" data-team="${t.id}">Add player</button><button class="sm" data-act="teamLive" data-id="${t.id}" title="${esc(LIVE_TIP)}">Live update</button><span class="muted small">Best XI average: ${statHTML(avg||'')}</span><span class="spacer"></span><span class="muted small">Click a player to edit ratings</span></div>
  <div class="tw"><table><thead><tr><th>#</th><th>Name</th><th>Pos</th><th class="num">Age</th><th>Nat.</th><th class="num">OVR</th><th class="num">SPD</th><th class="num">FIN</th><th class="num">PAS</th><th class="num">DRI</th><th class="num">DEF</th><th class="num">PHY</th><th></th></tr></thead><tbody>
  ${ps.map(p=>`<tr class="click" data-act="editPlayer" data-id="${p.id}"><td>${esc(p.number)}</td><td><b>${esc(p.name||'(unnamed)')}</b></td><td>${posHTML(p.pos)}</td><td class="num">${esc(p.age)}</td><td>${esc(p.nat)}</td><td class="num">${statHTML(ovr(p))}</td>
  ${p.pos==='GK'?`<td class="num" colspan="6"><span class="muted small">GK: Reflexes ${esc(p.attrs.gkReflex)} · Reach ${esc(p.attrs.gkReach)} · Awareness ${esc(p.attrs.gkAw)}</span></td>`:['speed','finish','lowPass','drib','defAw','contact'].map(k=>`<td class="num">${statHTML(p.attrs[k])}</td>`).join('')}
  <td><button class="sm ghost" data-act="delPlayer" data-team="${t.id}" data-id="${p.id}" aria-label="Remove ${esc(p.name)}">Remove</button></td></tr>`).join('')||'<tr><td colspan="13" class="muted">No players yet.</td></tr>'}
  </tbody></table></div>`;
}
function infoTab(t){
  const m=t.manager||{};
  // a licensed team keeps the game's name whatever its file says (tests 58 to 60, 22 November 2026): its name can't be
  // changed here, like a competition's (rule book, "Edit only what the game lets change")
  const lk=w=>typeof teamRuleLock==='function'?teamRuleLock(t,w):'';const nl=lk('tnames'),sl=lk('tshort'),stl=lk('tstadium');// the ledger of game rules, through gameRule (app-boot.js)
  // a club of the project on a code whose team the game keeps: free to edit, but told what the game will show
  const guest=!nl&&typeof nameFixed==='function'&&!t.noCode&&nameFixed(t.gameId)===2&&!gameOwnTeam(t)?(pesTeamName(t.gameId)||'another team'):'';
  return `<div class="form" id="tf">
    <label class="f">Team name<input data-k="name" type="text" value="${esc(t.name)}"${nl?` disabled title="${esc(nl)}"`:''}>${nl?`<span class="small muted">Can't be changed: the game keeps its own name for this team.</span>`:guest?`<span class="small muted">Its code, ${esc(t.gameId)}, is fixed: the game keeps ${esc(guest)} there under its own name, so expect this team to play as ${esc(guest)}. Give it another code on Game codes.</span>`:''}</label>
    <label class="f">Short name (3)<input data-k="short" type="text" maxlength="3" value="${esc(t.short)}"${sl?` disabled title="${esc(sl)}"`:` title="3 capital letters or digits, shown on the scoreboard in the game"`}>${sl?`<span class="small muted">Can't be changed: the game keeps its own short name for this team.</span>`:''}</label>
    <label class="f">Country<input data-k="country" type="text" value="${esc(t.country)}" title="Kept in the studio to find the team in its sources. The game takes a team's country from its code"></label>
    <label class="f">Competition<input type="text" readonly value="${esc(compName(t.compId)||'Unassigned')}" title="A team's league in the game is its code: change it with Change competition"><button type="button" class="sm" data-act="teamComp" data-id="${t.id}" style="margin-top:4px;align-self:flex-start">Change competition…</button></label>
    <label class="f">Stadium<input data-k="stadium" type="text" value="${esc(t.stadium)}"${stl?` disabled title="${esc(stl)}"`:''}>${stl?`<span class="small muted">Can't be changed: the game keeps its own home ground for this team.</span>`:''}</label>
    ${S.settings.ofPkg?`<label class="f">In the game as<input type="text" readonly value="${esc(inGameTeam(t))}" placeholder="not in the option file: a new team"></label>`
      :`<label class="f">Replaces in-game team<input data-k="gameSlot" type="text" value="${esc(t.gameSlot||'')}" placeholder="the team's name in your game"></label>`}
    <label class="f">In-game team ID<input type="number" value="${esc(t.gameId||'')}" placeholder="none yet" disabled title="A team's ID is its code: it is set on Game codes, never typed here"><span class="small muted">Set on <a href="#codes" data-act="codeOpen">Game codes</a>.</span></label>
  </div>
  ${typeof tdInfoHTML==='function'?tdInfoHTML(t):''}
  <label class="f" style="margin-top:12px">Notes<textarea data-k="notes" placeholder="Anything to remember for this team">${esc(t.notes)}</textarea></label>
  ${gameFileNote(teamFileInfo(t),'team')}
  <div class="row end" style="margin-top:12px"><span class="muted small">Changes save automatically.</span></div>`;
}
// The four supporter banner texts the team's own file holds (TED.banners), shown read only. A generic template's banners are
// another club's and are cleared when it is written, so only a file that is this team's is read.
async function tfBannersFill(t){const box=()=>{const el=document.getElementById('tf-ban');return el&&el.dataset.team===t.id?el:null};if(!box())return;
  const info=teamFileInfo(t);let html;
  if(!info||info.kind==='generic')html='None: this team has no team file of its own.';
  else try{const L=TED.banners(TED.decrypt(TED.unb64(await info.load()))).filter(Boolean);
    html=L.length?`<div class="row" style="gap:6px;flex-wrap:wrap">${L.map(s=>`<span class="chip" style="cursor:default">${esc(s)}</span>`).join('')}</div><div class="muted" style="margin-top:4px">Read from the team file (up to 4 texts of 15 letters). Shown only: the studio doesn't change them.</div>`
      :'None: the team file holds no banner texts.'}catch(e){html='Could not read the team file: '+esc(e.message||String(e))}
  const el=box();if(el){el.innerHTML=html;el.classList.toggle('muted',!/chip/.test(html))}}
document.addEventListener('change',e=>{const el=e.target;if(!el.closest||!el.closest('#tf')||!el.dataset.k)return;const t=S.teams[S.ui.teamId];if(!t)return;
  let v=el.value;const k=el.dataset.k;if(k.startsWith('colors.')){t.colors=t.colors||['#000000','#ffffff'];t.colors[+k.split('.')[1]]=v}else{if(NUMERIC.has(k))v=v===''?'':+v;if(k==='short'){v=shortClean(v).slice(0,3);el.value=v}setP(t,k,v)}
  saveTeam(t);if(['name','compId','short'].includes(k))rerender()});
function kitsTab(t){const own=OF_KIT_SLOT.filter((s,i)=>{const k=(t.kits||[]).find(z=>z.slot===s);return !(k&&S.images[k.img])&&ofOwnSlot(t,'kit:'+i)});
  return `${own.length?`<p class="small" style="margin:0 0 8px">${pesOwnTag()} The option file names no kit texture for ${esc(own.map(s=>kitLabel(t,s)).join(', '))}, so PES 2021 shows the game's own kit${own.length>1?'s':''} there. Add a kit and choose a texture to replace one.</p>`:''}<p class="small muted">Kit textures import as <b>Strip</b> images (PNG, up to 2048×2048). Under each kit are the colours the game's Edit, Strip lets you set on it: its base colour, shorts and socks, and the font colour of the name, squad number, chest number and shorts number.</p>
  <div class="grid g2">${(after.push(()=>kgFill(t)),t.kits||[]).map((k,i)=>`<div class="card" data-kit="${i}"><div class="row"><h3 style="margin:0">${esc(kitLabel(t,k.slot))}</h3><span class="spacer"></span><button class="sm ghost danger" data-act="delKit" data-i="${i}">Remove</button></div>
    <div class="row" style="margin:10px 0">${slotThumb(t,'kit:'+OF_KIT_SLOT.indexOf(k.slot),k.img,'lg')}<div class="grid" style="gap:6px"><button class="sm" data-act="pickImage" data-kind="kit" data-target="kit:${t.id}:${i}">Texture: choose or upload</button>${k.img?`<button class="sm ghost" data-act="clearKitImg" data-i="${i}">Remove texture</button>`:''}<button class="sm" data-act="openKitDesigner" data-team="${t.id}" data-i="${i}">Open in kit designer</button>${k.img&&S.images[k.img]?`<button class="sm" data-act="kcAgain" data-i="${i}" title="Reads the settings written on this kit's picture again (shirt and shorts colour, collar number) and sets the strip's base colour and shorts from them. Numbers typed by hand are replaced by what is read.">Read kit info</button>`:''}${typeof kcPicOk==='function'&&kcPicOk(k,'one')?`<button class="sm" data-act="kcPic" data-i="${i}" title="Measures the commonest colour of the shirt and of the shorts on this kit's picture and keeps them as its shirt and shorts numbers. This kit only.">Take colours from the picture</button>`:''}</div></div>${!S.images[k.img]&&ofOwnSlot(t,'kit:'+OF_KIT_SLOT.indexOf(k.slot))?pesOwnNote('kit texture'):''}
    <div class="form kitf" data-i="${i}">
      <label class="f">Slot<select data-k="slot">${opts(KIT_SLOTS,k.slot,s=>kitLabel(t,s))}</select></label>
      <label class="f">Collar<select data-k="collar">${opts(COLLARS,k.collar)}</select></label>
      <label class="f">Sponsor<input type="text" data-k="sponsor" value="${esc(k.sponsor)}"></label>
    </div>${kgBox(t)}${kitSetupHTML(t,k,i)}</div>`).join('')}</div>
  <div class="row" style="margin-top:12px"><button data-act="addKit">Add kit</button></div>`;
}
document.addEventListener('change',e=>{const el=e.target;const f=el.closest&&el.closest('.kitf');if(!f||!el.dataset.k)return;const t=S.teams[S.ui.teamId];const k=t&&t.kits[+f.dataset.i];if(!k)return;k[el.dataset.k]=el.value;saveTeam(t)});
ACT.addKit=async()=>{const t=S.teams[S.ui.teamId];try{if(typeof tdFile==='function')await tdFile(t)}catch(e){}const used=t.kits.map(k=>k.slot);t.kits.push(teamKit(t,KIT_SLOTS.find(s=>!used.includes(s))||'3rd'));saveTeam(t);rerender()};
ACT.delKit=el=>{const t=S.teams[S.ui.teamId];t.kits.splice(+el.dataset.i,1);saveTeam(t);rerender()};
ACT.clearKitImg=el=>{const t=S.teams[S.ui.teamId];t.kits[+el.dataset.i].img='';saveTeam(t);rerender()};
function imagesTab(t){
  return `<div class="grid g2">
   <div class="card"><h3>Team emblem</h3><div class="row">${slotThumb(t,'emblem',t.emblem,'lg')}<div class="grid" style="gap:6px">
     <button class="sm" data-act="pickImage" data-kind="emblem" data-target="emblem:${t.id}">Choose or upload</button>
     <button class="sm" data-act="emblemFor" data-team="${t.id}">Design in emblem maker</button>
     ${t.emblem?`<button class="sm ghost" data-act="clearTeamImg" data-k="emblem">Remove</button>`:''}</div></div>
     ${!S.images[t.emblem]&&ofOwnSlot(t,'emblem')?pesOwnNote('crest'):''}<p class="small muted">Imports as <b>Team Emblem</b>, ${S.settings.sizes.emblem}×${S.settings.sizes.emblem} PNG with transparency.</p></div>
   <div class="card"><h3>Manager photo</h3><div class="row">${slotThumb(t,'manager',t.managerPhoto,'lg')}<div class="grid" style="gap:6px">
     <button class="sm" data-act="pickImage" data-kind="manager" data-target="manager:${t.id}">Choose or upload</button>${t.managerPhoto?`<button class="sm ghost" data-act="clearTeamImg" data-k="managerPhoto">Remove</button>`:''}</div></div>
     ${!S.images[t.managerPhoto]&&ofOwnSlot(t,'manager')?pesOwnNote('manager photo'):''}<p class="small muted">Use a photo you have the rights to; it's cropped square to ${S.settings.sizes.manager}×${S.settings.sizes.manager}.</p></div></div>`;
}
ACT.clearTeamImg=el=>{const t=S.teams[S.ui.teamId];t[el.dataset.k]='';saveTeam(t);rerender()};

/* ================= Player editor ================= */
ACT.addPlayer=el=>{const t=S.teams[el.dataset.team];const p=newPlayer({name:''});S.ui.edit={teamId:t.id,p,isNew:true};openPlayerModal()};
ACT.editPlayer=el=>{const f=findPlayer(el.dataset.id);if(!f)return;S.ui.edit={teamId:f.t.id,p:clone(f.p),isNew:false};openPlayerModal()};
ACT.delPlayer=async(el,e)=>{e.stopPropagation();const t=S.teams[el.dataset.team];const p=t.players.find(x=>x.id===el.dataset.id);if(!await ask('Remove player',`Remove <b>${esc(p.name)}</b> from ${esc(t.name)}?`,'Remove',true))return;t.players=t.players.filter(x=>x.id!==p.id);saveTeam(t);rerender()};
function openPlayerModal(){
  const {p,teamId,isNew}=S.ui.edit;const base=dataFor('baseline');let bp=null;
  if(base)Object.values(base.teams||{}).forEach(t=>(t.players||[]).forEach(x=>{if(x.id===p.id)bp=x}));
  const delta=(k)=>{if(!bp)return'';const d=(+p.attrs[k])-(+bp.attrs[k]);return d?`<span class="${d>0?'up':'down'} small" title="vs baseline">${d>0?'+':''}${d}</span>`:''};
  const grp=g=>ATTRS.filter(a=>a[2]===g).map(([k,l])=>`<div class="attr"><span>${l} ${delta(k)}</span><input type="range" min="40" max="99" value="${p.attrs[k]}" data-in="attrRange" data-k="${k}" aria-label="${l}"><input type="number" min="40" max="99" value="${p.attrs[k]}" data-in="attrNum" data-k="${k}" aria-label="${l} value"></div>`).join('');
  modal(`<div class="mhead"><h2>${isNew?'New player':esc(p.name)}</h2><span class="stat ${statCls(ovr(p))}" id="pe-ovr" style="font-size:20px">${ovr(p)}</span><span class="muted small">OVR (estimate)</span><span class="spacer"></span>
    <select id="pe-team" aria-label="Team">${opts(teamsArr().map(t=>[t.id,t.name]),teamId)}</select></div>
  <div id="pe">
  <div class="form">
    <label class="f">Name<input data-p="name" type="text" value="${esc(p.name)}"></label>
    <label class="f">Shirt name<input data-p="shirtName" type="text" value="${esc(p.shirtName)}"></label>
    <label class="f">Kit no.<input data-p="number" type="number" min="1" max="99" value="${esc(p.number)}"></label>
    <label class="f">Position<select data-p="pos" data-in="peOvr">${opts(POS,p.pos)}</select></label>
    <label class="f">Age<input data-p="age" type="number" min="15" max="50" value="${esc(p.age)}"></label>
    <label class="f">Nationality<input data-p="nat" type="text" value="${esc(p.nat)}"></label>
    <label class="f">Height cm<input data-p="height" type="number" min="150" max="210" value="${esc(p.height)}"></label>
    <label class="f">Weight kg<input data-p="weight" type="number" min="50" max="110" value="${esc(p.weight)}"></label>
    <label class="f">Foot<select data-p="foot">${opts([['R','Right'],['L','Left']],p.foot)}</select></label>
    <label class="f">Playing style<select data-p="style">${opts(STYLES,p.style)}</select></label>
    <label class="f">Weak foot usage<select data-p="wfUsage">${opts([1,2,3,4],p.wfUsage)}</select></label>
    <label class="f">Weak foot accuracy<select data-p="wfAcc">${opts([1,2,3,4],p.wfAcc)}</select></label>
    <label class="f">Form (1–8)<select data-p="form">${opts([1,2,3,4,5,6,7,8],p.form)}</select></label>
    <label class="f">Injury resistance<select data-p="injury">${opts([1,2,3],p.injury)}</select></label>
    <label class="f">Overall override<input data-p="ovrOverride" type="number" min="40" max="99" value="${esc(p.ovrOverride)}" placeholder="auto" data-in="peOvr"></label>
  </div>
  <div class="grid g2" style="margin-top:16px">${Object.keys(GROUPS).map(g=>`<div><h3>${GROUPS[g]}</h3><div class="grid" style="gap:4px">${grp(g)}</div></div>`).join('')}</div>
  <h3 style="margin-top:16px">Playable positions</h3>
  <div class="posgrid">${POS.map(x=>`<label>${x}<select data-pl="${x}" ${x===p.pos?'disabled':''}>${opts([['','–'],['C','C'],['B','B'],['A','A']],x===p.pos?'A':(p.playables[x]||''))}</select></label>`).join('')}</div>
  <h3 style="margin-top:16px">Player skills</h3><div>${SKILLS.map(s=>`<label class="chip ${p.skills.includes(s)?'on':''}"><input type="checkbox" data-sk="${esc(s)}" ${p.skills.includes(s)?'checked':''}>${esc(s)}</label>`).join('')}</div>
  <h3 style="margin-top:12px">COM playing styles</h3><div>${COM.map(s=>`<label class="chip ${p.comStyles.includes(s)?'on':''}"><input type="checkbox" data-cs="${esc(s)}" ${p.comStyles.includes(s)?'checked':''}>${esc(s)}</label>`).join('')}</div>
  <details id="pe-look-d" style="margin-top:12px"><summary><h3 style="display:inline;margin:0">Appearance</h3> <span class="tag t-mov">experimental</span> <span class="small muted">read from his game record, shown only</span></summary><div id="pe-look" data-pid="${esc(p.id)}" class="small muted" style="margin-top:8px">Reading his game record…</div></details>
  </div>
  <div class="row end" style="margin-top:16px">${isNew?'':'<button data-act="aiOnePlayer">Live update</button>'}<button data-act="peCopy" title="Copy this player's abilities, playing style, weak foot, form, playable positions, skills and COM styles">Copy abilities</button><button data-act="pePaste" ${S.ui.peClip?'':'disabled'} title="${S.ui.peClip?'Put the abilities copied from '+esc(S.ui.peClip.from)+' on this player. Nothing is saved until you press Save player.':'Copy the abilities of another player first'}">Paste abilities${S.ui.peClip?' ('+esc(S.ui.peClip.from)+')':''}</button><span class="spacer"></span>${isNew||((S.teams[teamId]||{}).players||[]).length<2?'':'<button data-act="peStep" data-d="-1" title="Save this player if you changed him, then open the player before him in the squad">‹ Save &amp; previous</button><button data-act="peStep" data-d="1" title="Save this player if you changed him, then open the next player in the squad">Save &amp; next ›</button>'}<button data-act="close">Cancel</button><button class="primary" data-act="savePlayer">Save player</button></div>`,true);
  peLookFill(p,teamId);
}
// EXPERIMENTAL: what the player's appearance entry in his game record says (TED.look), shown only. His record is read from the
// team file that holds his game ID: this team's own, else the file of the team his record came from. Nothing here is written:
// whether the game takes an edited entry is docs/GAME_TESTS.md 31.
const PE_SLEEVES=['Kit default','Short','Long','3 (not known)'],PE_SOCKS=['Standard','Long','Short','No shin guards'];
async function peLookFill(p,teamId){const box=()=>{const el=document.getElementById('pe-look');return el&&el.dataset.pid===p.id?el:null};if(!box())return;
  const pid=p.ted&&+p.ted.pid;let html;
  if(!pid)html='No game record: no team file holds this player yet, so the game has no appearance for him.';
  else try{let r=null;const t=S.teams[teamId],info=t&&teamFileInfo(t);
    if(info&&info.kind!=='generic'&&info.teamId===p.ted.team)r=recsOf(info.key,await info.load()).byPid.get(pid)||null;
    if(!r)r=await recFromAnyFile(pid,p.ted.team);
    if(!r)html='His game record isn\'t in any team file of the project.';
    else{const L=TED.look(TED.unb64(r.rec));const sw=c=>`<span title="R ${c[0]} G ${c[1]} B ${c[2]} (0–63)" style="display:inline-block;width:14px;height:14px;vertical-align:-3px;border-radius:3px;border:1px solid var(--line);background:rgb(${c.map(v=>v*4).join(',')})"></span>`;
      const row=(k,v)=>`<tr><td class="muted" style="padding:2px 12px 2px 0">${k}</td><td style="padding:2px 0">${v}</td></tr>`;
      const ed=Object.entries({face:'face',hair:'hair',body:'body',kit:'kit wear'}).filter(([k])=>L.edited[k]).map(([,l])=>l);
      const cp=L.copyOf&&L.copyOf!==L.pid?(allPlayers().find(x=>+x.gameId===L.copyOf||(x.ted&&+x.ted.pid===L.copyOf))||{}).name:'';
      const sl=v=>v>0?'+'+v:String(v);
      html=`<table style="border-collapse:collapse;width:auto"><tbody>
        ${row('Skin colour',L.skin?esc(String(L.skin))+' <span class="muted">(1–6)</span>':'special (0)')}
        ${row('Hair colour',sw(L.hair))}${row('Hair length',esc(String(L.hairLen)))}
        ${row('Facial hair',(L.beardType?'type '+L.beardType+' ':'none ')+sw(L.beard))}
        ${row('Eye colour',esc(String(L.eyes))+' <span class="muted">(0–10)</span>')}
        ${row('Sleeves',esc(PE_SLEEVES[L.sleeves]))}${row('Socks',esc(PE_SOCKS[L.socks]))}${row('Shirt',L.tailOut?'untucked':'tucked in')}
        ${row('Boots',L.boots?'ID '+L.boots:'the game\'s default (0)')}${row('Gloves',L.gloves?'ID '+L.gloves:'none or the game\'s default (0)')}
        ${row('Edited in the game',ed.length?esc(ed.join(', ')):'no')}
        ${L.copyOf&&L.copyOf!==L.pid?row('Look taken from','player '+L.copyOf+(cp?' ('+esc(cp)+')':'')):''}
      </tbody></table>
      <h4 style="margin:10px 0 4px">Body (−7 to +7, 0 = as the game builds him from height and weight)</h4>
      <div class="grid g2" style="gap:2px 16px">${TED.LOOK_BODY.map(([k,l])=>`<div class="row" style="justify-content:space-between"><span class="muted">${l}</span><span>${sl(L.body[k])}</span></div>`).join('')}</div>
      <p class="muted" style="margin:8px 0 0">Decoded from the 72-byte appearance entry at byte 240 of his record, following community reverse-engineering notes; not yet checked in the game. The studio doesn't change it.</p>`}}
  catch(e){html='Could not read his game record: '+esc(e.message||String(e))}
  const el=box();if(el){el.innerHTML=html;el.classList.remove('muted');el.classList.add('small')}}
function readPlayerForm(){
  const p=S.ui.edit.p;$$('#pe [data-p]').forEach(i=>{let v=i.value;if(NUMERIC.has(i.dataset.p)||['wfUsage','wfAcc','form','injury'].includes(i.dataset.p))v=v===''?'':+v;p[i.dataset.p]=v});
  $$('#pe [data-in=attrNum]').forEach(i=>p.attrs[i.dataset.k]=+i.value);
  p.playables={};$$('#pe [data-pl]').forEach(s=>{if(s.value&&!s.disabled)p.playables[s.dataset.pl]=s.value});
  p.skills=$$('#pe [data-sk]').filter(c=>c.checked).map(c=>c.dataset.sk);p.comStyles=$$('#pe [data-cs]').filter(c=>c.checked).map(c=>c.dataset.cs);
  return normPlayer(p);
}
IN.attrRange=el=>{const n=el.parentNode.querySelector('[data-in=attrNum]');n.value=el.value;IN.peOvr()};
IN.attrNum=el=>{const r=el.parentNode.querySelector('[data-in=attrRange]');r.value=el.value;IN.peOvr()};
IN.peOvr=()=>{const p=clone(S.ui.edit.p);$$('#pe [data-in=attrNum]').forEach(i=>p.attrs[i.dataset.k]=+i.value);p.pos=$('#pe [data-p=pos]').value;const o=$('#pe [data-p=ovrOverride]').value;p.ovrOverride=o;const v=ovr(p);const b=$('#pe-ovr');b.textContent=v;b.className='stat '+statCls(v)};
document.addEventListener('change',e=>{const el=e.target;if(el.dataset&&(el.dataset.sk||el.dataset.cs))el.parentNode.classList.toggle('on',el.checked);if(el.closest&&el.closest('#pe')&&el.dataset.p==='pos')IN.peOvr()});
// Save & previous / Save & next: work down a squad without closing the editor. The player is saved only when something in the
// form differs from what is stored; a player moved to another team in the form is saved the usual way and the editor closes.
ACT.peStep=el=>{const {teamId,isNew}=S.ui.edit;if(isNew)return;if($('#pe-team').value!==teamId){ACT.savePlayer();return}
  const p=readPlayerForm();if(!p.name){toast('Enter the player name','err');return}const t=S.teams[teamId];if(!t)return;const i=t.players.findIndex(x=>x.id===p.id);if(i<0)return;
  const changed=JSON.stringify(normPlayer(clone(t.players[i])))!==JSON.stringify(p);if(changed){t.players[i]=p;saveTeam(t);rerender()}
  const n=t.players[(i+(+el.dataset.d||1)+t.players.length)%t.players.length];S.ui.edit={teamId,p:clone(n),isNew:false};openPlayerModal();if(changed)toast('Saved '+p.name,'ok')};
// Copy / paste abilities between players: everything that makes a player play the way he does (abilities, playing style, weak
// foot, form, injury resistance, playable positions, skills, COM styles), never who he is (name, number, position, age, body,
// game ID). Paste fills the open form only; Save player writes it, like any other edit. The copy lasts until the page is closed.
const PE_CLIP_FIELDS=['style','wfUsage','wfAcc','form','injury'];
ACT.peCopy=()=>{const p=clone(readPlayerForm());S.ui.peClip={from:p.name||'a player',attrs:clone(p.attrs),playables:clone(p.playables||{}),skills:[...(p.skills||[])],comStyles:[...(p.comStyles||[])]};
  PE_CLIP_FIELDS.forEach(k=>S.ui.peClip[k]=p[k]);openPlayerModal();toast('Copied the abilities of '+S.ui.peClip.from+'. Open another player and press Paste abilities.','ok')};
ACT.pePaste=()=>{const c=S.ui.peClip;if(!c)return;const p=readPlayerForm();Object.assign(p.attrs,clone(c.attrs));PE_CLIP_FIELDS.forEach(k=>{if(c[k]!==undefined&&c[k]!=='')p[k]=c[k]});
  p.playables=clone(c.playables);delete p.playables[p.pos];p.skills=[...c.skills];p.comStyles=[...c.comStyles];p.ovrOverride='';S.ui.edit.p=normPlayer(p);openPlayerModal();
  toast('Pasted the abilities of '+c.from+'. Press Save player to keep them.','ok')};
ACT.savePlayer=()=>{
  const p=readPlayerForm();if(!p.name){toast('Enter the player name','err');return}
  const newTeamId=$('#pe-team').value;const {teamId,isNew}=S.ui.edit;
  if(!isNew&&newTeamId!==teamId){const old=S.teams[teamId];old.players=old.players.filter(x=>x.id!==p.id);saveTeam(old)}
  const t=S.teams[newTeamId];const i=t.players.findIndex(x=>x.id===p.id);if(i>=0)t.players[i]=p;else t.players.push(p);saveTeam(t);closeModal();rerender();toast('Saved '+p.name,'ok')};

/* ================= View: Players ================= */
function filteredPlayers(){const f=S.ui.pf;const q=norm(f.q);let rows=allPlayers();
  if(f.team)rows=rows.filter(r=>r.t.id===f.team);if(f.pos)rows=rows.filter(r=>POS_GROUP(r.p.pos)===f.pos||r.p.pos===f.pos);
  if(q)rows=rows.filter(r=>norm(r.p.name).includes(q)||norm(r.p.nat).includes(q));if(f.min)rows=rows.filter(r=>ovr(r.p)>=+f.min);return rows}
VIEWS.players=()=>{
  const f=S.ui.pf;let rows=filteredPlayers();
  const key=f.sort,dir=f.dir;const val=r=>key==='ovr'?ovr(r.p):key==='team'?r.t.name:ATTR_KEYS.includes(key)?r.p.attrs[key]:r.p[key];
  sortByVal(rows,val,dir);
  const shown=rows.slice(0,f.limit);const sel=S.ui.sel;
  const cols=[['name','Name'],['team','Team'],['pos','Pos'],['age','Age'],['ovr','OVR'],['speed','SPD'],['accel','ACC'],['finish','FIN'],['lowPass','PAS'],['drib','DRI'],['ballCtl','BC'],['defAw','DEF'],['contact','PHY'],['stamina','STA']];
  const th=([k,l])=>`<th class="s ${['name','team','pos'].includes(k)?'':'num'}" data-act="pSort" data-k="${k}">${l}${f.sort===k?(f.dir>0?' ▲':' ▼'):''}</th>`;
  return `<h1>Players</h1><p class="sub">Every player across your teams. Sort by any rating, select players for bulk actions, click a row to edit.</p>
  ${updateBar('players')}
  <div class="row" style="margin-bottom:10px">
    <input type="search" placeholder="Name or nationality" value="${esc(f.q)}" data-in="pfQ" aria-label="Search players">
    <select data-ch="pfTeam" aria-label="Team"><option value="">All teams</option>${opts(teamsArr().map(t=>[t.id,t.name]),f.team)}</select>
    <select data-ch="pfPos" aria-label="Position"><option value="">All positions</option>${opts([['GK','Goalkeepers'],['DEF','Defenders'],['MID','Midfielders'],['ATT','Attackers'],...POS.filter(p=>p!=='GK')],f.pos)}</select>
    <select data-ch="pfMin" aria-label="Minimum overall"><option value="">Any OVR</option>${opts([[90,'90+'],[85,'85+'],[80,'80+'],[75,'75+'],[70,'70+']],f.min)}</select>
    <span class="muted small">${rows.length} players</span>
  </div>
  <div class="row" style="margin-bottom:10px"><span class="small"><b>${sel.size}</b> selected</span>${sel.size&&efAvailable()?'<button class="sm" data-act="efSel" title="Details, ratings and game IDs from eFootball, then EA SPORTS FC; goes to Process and Review">Pull from free sources</button>':''}
    <button class="sm" data-act="selAll" ${rows.length?'':'disabled'}>Select all ${rows.length}</button><button class="sm ghost" data-act="selNone" ${sel.size?'':'disabled'}>Clear</button>
    <button class="sm" data-act="bulkAdjust" ${sel.size?'':'disabled'}>Adjust ratings…</button><button class="sm" data-act="bulkMove" ${sel.size?'':'disabled'}>Move to team…</button>
    <button class="sm" data-act="bulkAI" ${sel.size?'':'disabled'}>Claude: refresh ratings</button><button class="sm" data-act="h2hSel" ${sel.size===2?'':'disabled'}>Head-to-head</button><button class="sm danger" data-act="bulkDel" ${sel.size?'':'disabled'}>Remove</button></div>
  <div class="tw"><table><thead><tr><th></th>${cols.map(th).join('')}</tr></thead><tbody>
  ${shown.map(({p,t})=>`<tr class="click" data-act="editPlayer" data-id="${p.id}"><td><input type="checkbox" data-act="selP" data-id="${p.id}" ${sel.has(p.id)?'checked':''} aria-label="Select ${esc(p.name)}"></td><td><b>${esc(p.name)}</b></td><td class="small">${esc(t.short||t.name)}</td><td>${posHTML(p.pos)}</td><td class="num">${esc(p.age)}</td><td class="num">${statHTML(ovr(p))}</td>${['speed','accel','finish','lowPass','drib','ballCtl','defAw','contact','stamina'].map(k=>`<td class="num">${statHTML(p.attrs[k])}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="15" class="muted">No players match.</td></tr>`}
  </tbody></table></div>
  ${rows.length>shown.length?`<div class="row" style="margin-top:10px"><button data-act="pMore">Show ${Math.min(150,rows.length-shown.length)} more</button></div>`:''}`;
};
IN.pfQ=el=>{S.ui.pf.q=el.value;clearTimeout(S.ui.pq);S.ui.pq=setTimeout(()=>{rerender();const i=$('[data-in=pfQ]');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},250)};
CH.pfTeam=el=>{S.ui.pf.team=el.value;rerender()};CH.pfPos=el=>{S.ui.pf.pos=el.value;rerender()};CH.pfMin=el=>{S.ui.pf.min=el.value;rerender()};
ACT.pSort=el=>{const k=el.dataset.k;if(S.ui.pf.sort===k)S.ui.pf.dir*=-1;else{S.ui.pf.sort=k;S.ui.pf.dir=['name','team','pos'].includes(k)?1:-1}rerender()};
ACT.pMore=()=>{S.ui.pf.limit+=150;rerender()};
ACT.selP=(el,e)=>{e.stopPropagation();const id=el.dataset.id;el.checked=!S.ui.sel.has(id);if(el.checked)S.ui.sel.add(id);else S.ui.sel.delete(id);setTimeout(rerender,0)};
ACT.selAll=()=>{const f=S.ui.pf;const q=norm(f.q);allPlayers().filter(r=>(!f.team||r.t.id===f.team)&&(!f.pos||POS_GROUP(r.p.pos)===f.pos||r.p.pos===f.pos)&&(!q||norm(r.p.name).includes(q)||norm(r.p.nat).includes(q))&&(!f.min||ovr(r.p)>=+f.min)).forEach(r=>S.ui.sel.add(r.p.id));rerender()};
ACT.selNone=()=>{S.ui.sel.clear();rerender()};
ACT.bulkAdjust=()=>{modal(`<div class="mhead"><h2>Adjust ratings</h2></div><p class="small">Applies to ${S.ui.sel.size} players. Values stay between 40 and 99. A snapshot is taken first.</p>
  <div class="form"><label class="f">Ratings<select id="ba-g"><option value="all">All outfield + GK ratings</option>${Object.entries(GROUPS).map(([k,l])=>`<option value="${k}">${l}</option>`).join('')}${ATTRS.map(a=>`<option value="a:${a[0]}">${a[1]}</option>`).join('')}</select></label>
  <label class="f">Change by<input id="ba-n" type="number" value="1" min="-20" max="20"></label></div>
  <div class="row end" style="margin-top:14px"><button data-act="close">Cancel</button><button class="primary" data-act="bulkAdjustGo">Apply</button></div>`)};
ACT.bulkAdjustGo=async()=>{const g=$('#ba-g').value,n=+$('#ba-n').value||0;closeModal();await takeSnapshot('Before bulk adjust',true);
  const keys=g==='all'?ATTR_KEYS:g.startsWith('a:')?[g.slice(2)]:ATTRS.filter(a=>a[2]===g).map(a=>a[0]);const touched=new Set();
  S.ui.sel.forEach(id=>{const f=findPlayer(id);if(!f)return;keys.forEach(k=>f.p.attrs[k]=clamp(f.p.attrs[k]+n,40,99));touched.add(f.t)});touched.forEach(saveTeam);toast('Adjusted '+S.ui.sel.size+' players','ok');rerender()};
ACT.bulkMove=()=>{modal(`<div class="mhead"><h2>Move ${S.ui.sel.size} players</h2></div><label class="f">To team<select id="bm-t">${opts(teamsArr().map(t=>[t.id,t.name]))}</select></label><div class="row end" style="margin-top:14px"><button data-act="close">Cancel</button><button class="primary" data-act="bulkMoveGo">Move</button></div>`)};
ACT.bulkMoveGo=()=>{const to=S.teams[$('#bm-t').value];closeModal();const touched=new Set([to]);S.ui.sel.forEach(id=>{const f=findPlayer(id);if(!f||f.t.id===to.id)return;f.t.players=f.t.players.filter(x=>x.id!==id);to.players.push(f.p);touched.add(f.t)});touched.forEach(saveTeam);toast('Moved to '+to.name,'ok');rerender()};
ACT.bulkDel=async()=>{if(!await ask('Remove players',`Remove ${S.ui.sel.size} players? A snapshot is taken first.`,'Remove',true))return;await takeSnapshot('Before removing players',true);const touched=new Set();S.ui.sel.forEach(id=>{const f=findPlayer(id);if(!f)return;f.t.players=f.t.players.filter(x=>x.id!==id);touched.add(f.t)});touched.forEach(saveTeam);S.ui.sel.clear();rerender()};
ACT.bulkAI=()=>{S.ui.aiPrefill={players:[...S.ui.sel]};location.hash='ai'};
ACT.h2hSel=()=>{const [a,b]=[...S.ui.sel];S.ui.h2h={a,b,bVer:'current'};location.hash='compare'};

/* ================= Image library & tools ================= */
function loadImage(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('Could not read that image'));i.src=src})}
function canvasBlob(c){return new Promise(r=>c.toBlob(r,'image/png'))}
async function fitToCanvas(img,w,h,mode='contain',bg=null){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}
  const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;const s=mode==='cover'?Math.max(w/iw,h/ih):mode==='stretch'?null:Math.min(w/iw,h/ih);
  x.imageSmoothingQuality='high';if(s===null)x.drawImage(img,0,0,w,h);else{const dw=iw*s,dh=ih*s;x.drawImage(img,(w-dw)/2,(h-dh)/2,dw,dh)}return c}
function kindSize(kind){const s=S.settings.sizes;return kind==='emblem'?[s.emblem,s.emblem]:kind==='comp'?[s.comp,s.comp]:kind==='kit'?[s.kit,s.kit]:kind==='manager'?[s.manager,s.manager]:null}
async function addImageFromBlob(blob,kind,name,{mode}={}){
  const url=URL.createObjectURL(blob);let img;try{img=await loadImage(url)}finally{}
  const size=kindSize(kind);let out=blob,w=img.naturalWidth,h=img.naturalHeight;
  if(kind==='kit'&&w===h&&w>=64&&w<=2048){const c=await fitToCanvas(img,w,h,'stretch');out=await canvasBlob(c)}
  else if(size){const sq=kind==='manager'?'cover':kind==='kit'?'stretch':'contain';const c=await fitToCanvas(img,size[0],size[1],mode||sq);out=await canvasBlob(c);w=size[0];h=size[1]}
  else if(blob.type!=='image/png'){const c=await fitToCanvas(img,w,h,'stretch');out=await canvasBlob(c)}
  URL.revokeObjectURL(url);
  const ref=await Store.putBlob(out,'image/png');const rec={id:uid(),kind,name:(name||'image').replace(/\.[a-z0-9]+$/i,'').slice(0,60),ref,w,h,size:out.size,createdAt:Date.now()};saveImage(rec);return rec;
}
function assignImage(target,imgId,viaForm){
  const [type,a,b]=target.split(':');
  if(type==='comp'){if(viaForm&&S.ui.draftComp&&S.ui.draftComp.id===a){S.ui.draftComp.emblem=imgId;return'compform'}const c=S.comps[a];if(c){c.emblem=imgId;saveComp(c)}}
  else if(type==='emblem'||type==='manager'){const t=S.teams[a];if(t){t[type==='emblem'?'emblem':'managerPhoto']=imgId;saveTeam(t)}}
  else if(type==='kit'){const t=S.teams[a];if(t&&t.kits[+b]){t.kits[+b].img=imgId;saveTeam(t)}}
  return null;
}
ACT.pickImage=el=>{
  const kind=el.dataset.kind,target=el.dataset.target;if(target.startsWith('comp:'))readCompForm();
  S.ui.pick={kind,target,back:target.startsWith('comp:')?clone(S.ui.draftComp):null};
  const imgs=Object.values(S.images).filter(i=>i.kind===kind).sort((a,b)=>b.createdAt-a.createdAt);
  const sz=kindSize(kind);
  modal(`<div class="mhead"><h2>${esc(IMG_KINDS[kind].label)}</h2></div>
  <div class="card" style="margin-bottom:12px"><label class="f">Upload a new image (PNG, JPG, WebP or SVG)<input type="file" id="pick-file" accept="image/*"></label>
  <p class="small muted" style="margin:6px 0 0">${sz?`It's resized to ${sz[0]}×${sz[1]} PNG ${kind==='kit'?'(kit textures should already use the PES 2021 strip layout)':'with transparent padding'}.`:''}</p></div>
  <h3>Or choose from your library</h3><div class="grid g4">${imgs.map(i=>`<button class="card" style="text-align:left" data-act="pickExisting" data-id="${i.id}"><div class="row">${thumb(i.ref)}<span class="small">${esc(i.name)}<br><span class="muted">${i.w}×${i.h}</span></span></div></button>`).join('')||'<p class="muted small">Nothing here yet.</p>'}</div>
  <div class="row end" style="margin-top:14px"><button data-act="pickCancel">Cancel</button></div>`,true);
  $('#pick-file').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const rec=await addImageFromBlob(f,kind,f.name);finishPick(rec.id)}catch(err){toast(err.message||'Upload failed','err')}});
};
function finishPick(id){const p=S.ui.pick;S.ui.pick=null;if(p.back)S.ui.draftComp=p.back;const r=assignImage(p.target,id,!!p.back);if(r==='compform')modal(compForm(S.ui.draftComp));else{closeModal();rerender()}}
ACT.pickExisting=el=>finishPick(el.dataset.id);
ACT.pickCancel=()=>{const p=S.ui.pick;S.ui.pick=null;if(p&&p.back){S.ui.draftComp=p.back;modal(compForm(S.ui.draftComp))}else closeModal()};

VIEWS.studio=()=>{
  const nMissing=teamsArr().filter(missCrest).length+compsArr().filter(missLogo).length;
  const tabs=[['library','Image library'],['missing','Missing emblems'+(nMissing?' ('+nMissing+')':'')],['emblem','Emblem maker'],['kit','Kit designer']];
  return `<h1>Logos &amp; kits</h1><p class="sub">Every image is stored as a PNG at the size PES 2021 imports. Assign emblems, competition logos, kit textures and manager photos to your teams, or design new ones here.</p>
  ${artPointerHTML()}
  <div class="tabs">${tabs.map(([k,l])=>`<button class="${S.ui.studioTab===k?'on':''}" data-act="studioTab" data-tab="${k}">${l}</button>`).join('')}</div>
  ${S.ui.studioTab==='library'?libraryTab():S.ui.studioTab==='missing'?missingTab():S.ui.studioTab==='emblem'?emblemTab():kitTab()}`;
};
ACT.studioTab=el=>{S.ui.studioTab=el.dataset.tab;rerender()};
function usage(){const u={};const add=(id,s)=>{if(id)(u[id]=u[id]||[]).push(s)};
  teamsArr().forEach(t=>{add(t.emblem,t.name+' emblem');add(t.managerPhoto,t.name+' manager');(t.kits||[]).forEach(k=>add(k.img,t.name+' '+k.slot))});compsArr().forEach(c=>add(c.emblem,c.name));return u}
function libraryTab(){
  const u=usage();const k=S.ui.libKind;const imgs=Object.values(S.images).filter(i=>i.kind!=='extra'&&(!k||i.kind===k)).sort((a,b)=>b.createdAt-a.createdAt);
  return `<div class="row" style="margin-bottom:12px"><select data-ch="libKind" aria-label="Image type"><option value="">All types</option>${opts(Object.entries(IMG_KINDS).map(([k,v])=>[k,v.label]),k)}</select>
   <span class="spacer"></span><label class="f" style="flex-direction:row;align-items:center;gap:8px">Upload as<select id="up-kind">${opts(Object.entries(IMG_KINDS).filter(([k])=>k!=='kitref').map(([k,v])=>[k,v.label]),k||'emblem')}</select></label>
   <label class="btn" style="display:inline-block"><input type="file" id="lib-up" accept="image/*" multiple style="display:none"><span class="chip on" style="cursor:pointer;padding:6px 12px">Upload images</span></label></div>
  <div class="infobox small" style="margin-bottom:12px">Drop several files at once. Team emblems and competition emblems keep their proportions inside a transparent square; manager photos are cropped to a square; kit textures are scaled to the strip size.</div>
  <div class="grid g3">${imgs.map(i=>{const sz=kindSize(i.kind);const bad=sz&&(i.w!==sz[0]||i.h!==sz[1]);return `<div class="card"><div class="row" style="align-items:flex-start">${thumb(i.ref,'lg')}<div style="min-width:0;flex:1">
    <div style="font-weight:600;word-break:break-word">${esc(i.name)}</div><div class="small muted">${esc(IMG_KINDS[i.kind]?IMG_KINDS[i.kind].label:i.kind)} · ${i.w}×${i.h} · ${kb(i.size||0)}</div>
    ${bad?`<div class="small" style="color:var(--warn)">Size differs from your ${sz[0]}×${sz[1]} setting</div>`:''}
    <div class="small">${u[i.id]?'Used by '+esc(u[i.id].join(', ')):'<span class="muted">Not assigned</span>'}</div></div></div>
    <div class="row" style="margin-top:8px"><button class="sm" data-act="renameImg" data-id="${i.id}">Rename</button>${bad?`<button class="sm" data-act="resizeImg" data-id="${i.id}">Fix size</button>`:''}<button class="sm" data-act="assignImg" data-id="${i.id}">Assign…</button><span class="spacer"></span><button class="sm ghost danger" data-act="delImg" data-id="${i.id}">Delete</button></div></div>`}).join('')||'<p class="muted">No images yet.</p>'}</div>`;
}
CH.libKind=el=>{S.ui.libKind=el.value;rerender()};
document.addEventListener('change',async e=>{if(e.target.id!=='lib-up')return;const kind=$('#up-kind').value;const files=[...e.target.files];let n=0;
  for(const f of files){try{await addImageFromBlob(f,kind,f.name);n++}catch(err){toast(f.name+': '+err.message,'err')}}toast('Added '+n+' image'+(n===1?'':'s'),'ok');rerender()});
ACT.renameImg=async el=>{const i=S.images[el.dataset.id];const v=await inputDialog('Rename image','Name',i.name);if(v){i.name=v.trim().slice(0,60);saveImage(i);rerender()}};
ACT.resizeImg=async el=>{const i=S.images[el.dataset.id];const b=await Store.getBlob(i.ref);const img=await loadImage(URL.createObjectURL(b));const [w,h]=kindSize(i.kind);const c=await fitToCanvas(img,w,h,i.kind==='manager'?'cover':i.kind==='kit'?'stretch':'contain');const out=await canvasBlob(c);
  const old=i.ref;i.ref=await Store.putBlob(out,'image/png');i.w=w;i.h=h;i.size=out.size;saveImage(i);Store.delBlob(old);rerender()};
ACT.delImg=async el=>{const i=S.images[el.dataset.id];const u=usage()[i.id];if(!await ask('Delete image',`Delete <b>${esc(i.name)}</b>?${u?' It is used by '+esc(u.join(', '))+'.':''} Snapshots that reference it will show it as missing.`,'Delete',true))return;
  unlinkImages(new Set([i.id]));delete S.images[i.id];Store.del('images',i.id);Store.delBlob(i.ref);rerender()};
ACT.assignImg=el=>{const i=S.images[el.dataset.id];let targets=[];
  if(i.kind==='comp')targets=compsArr().map(c=>['comp:'+c.id,c.name]);
  else if(i.kind==='emblem')targets=teamsArr().map(t=>['emblem:'+t.id,t.name]);
  else if(i.kind==='manager')targets=teamsArr().map(t=>['manager:'+t.id,t.name+' manager']);
  else if(i.kind==='kit')targets=teamsArr().flatMap(t=>(t.kits||[]).map((k,j)=>['kit:'+t.id+':'+j,t.name+' – '+k.slot]));
  if(!targets.length){toast('Nothing to assign this image type to yet','err');return}
  modal(`<div class="mhead"><h2>Assign ${esc(i.name)}</h2></div><label class="f">Use as<select id="as-t">${opts(targets)}</select></label><div class="row end" style="margin-top:14px"><button data-act="close">Cancel</button><button class="primary" data-act="assignGo" data-id="${i.id}">Assign</button></div>`)};
ACT.assignGo=el=>{assignImage($('#as-t').value,el.dataset.id);closeModal();rerender();toast('Assigned','ok')};

/* ----- Emblem maker ----- */
function defEmblem(t){const c=t&&t.colors||['#1f4fd1','#ffffff'];return{teamId:t?t.id:'',shape:'shield',div:'stripes',c1:hexOr(c[0],'#1f4fd1'),c2:hexOr(c[1],'#ffffff'),c3:'#f0c24b',ring:'#0b111b',text:t?t.short:'FCS',year:'',stars:0,stripes:5}}
ACT.emblemFor=el=>{S.ui.emblem=defEmblem(S.teams[el.dataset.team]);S.ui.studioTab='emblem';location.hash='studio';rerender()};
function emblemTab(){
  const o=S.ui.emblem=S.ui.emblem||defEmblem(S.teams[S.ui.teamId]);
  after.push(drawEmblemPreview);
  return `<div class="grid g2"><div class="card"><div class="form" id="emf">
    <label class="f">For team<select data-e="teamId"><option value="">No team</option>${opts(teamsArr().map(t=>[t.id,t.name]),o.teamId)}</select></label>
    <label class="f">Shape<select data-e="shape">${opts([['shield','Shield'],['round','Roundel'],['classic','Classic badge'],['diamond','Diamond'],['modern','Modern crest']],o.shape)}</select></label>
    <label class="f">Pattern<select data-e="div">${opts([['plain','Plain'],['stripes','Stripes'],['hoops','Hoops'],['halves','Halves'],['quarters','Quarters'],['sash','Sash'],['chevron','Chevron']],o.div)}</select></label>
    <label class="f">Stripes<input type="number" data-e="stripes" min="2" max="11" value="${o.stripes}"></label>
    <label class="f">Main colour<input type="color" data-e="c1" value="${o.c1}"></label>
    <label class="f">Second colour<input type="color" data-e="c2" value="${o.c2}"></label>
    <label class="f">Accent<input type="color" data-e="c3" value="${o.c3}"></label>
    <label class="f">Outline<input type="color" data-e="ring" value="${o.ring}"></label>
    <label class="f">Initials<input type="text" data-e="text" maxlength="4" value="${esc(o.text)}"></label>
    <label class="f">Founded year<input type="text" data-e="year" maxlength="4" value="${esc(o.year)}"></label>
    <label class="f">Stars<input type="number" data-e="stars" min="0" max="5" value="${o.stars}"></label></div>
    <div class="row" style="margin-top:14px"><button class="primary" data-act="saveEmblem">Save to library${o.teamId?' &amp; set as team emblem':''}</button></div></div>
    <div class="canvas-wrap"><canvas id="em-c" width="256" height="256" style="width:256px"></canvas></div></div>`;
}
document.addEventListener('input',e=>{const el=e.target;if(!el.closest||!el.closest('#emf')||!el.dataset.e)return;const o=S.ui.emblem;const k=el.dataset.e;o[k]=['stars','stripes'].includes(k)?+el.value:el.value;
  if(k==='teamId'&&S.teams[el.value]){Object.assign(o,defEmblem(S.teams[el.value]));rerender();return}drawEmblemPreview()});
function emblemPath(x,shape,s){const p=new Path2D();const c=s/2;
  if(shape==='round'){p.arc(c,c,s*0.46,0,Math.PI*2)}
  else if(shape==='diamond'){p.moveTo(c,s*.04);p.lineTo(s*.94,c);p.lineTo(c,s*.96);p.lineTo(s*.06,c);p.closePath()}
  else if(shape==='classic'){p.moveTo(s*.12,s*.08);p.lineTo(s*.88,s*.08);p.lineTo(s*.88,s*.5);p.bezierCurveTo(s*.88,s*.78,s*.62,s*.9,c,s*.97);p.bezierCurveTo(s*.38,s*.9,s*.12,s*.78,s*.12,s*.5);p.closePath()}
  else if(shape==='modern'){p.moveTo(s*.16,s*.06);p.lineTo(s*.84,s*.06);p.quadraticCurveTo(s*.92,s*.06,s*.92,s*.16);p.lineTo(s*.92,s*.62);p.quadraticCurveTo(s*.9,s*.84,c,s*.96);p.quadraticCurveTo(s*.1,s*.84,s*.08,s*.62);p.lineTo(s*.08,s*.16);p.quadraticCurveTo(s*.08,s*.06,s*.16,s*.06);p.closePath()}
  else{p.moveTo(c,s*.04);p.quadraticCurveTo(s*.72,s*.12,s*.92,s*.1);p.lineTo(s*.9,s*.52);p.quadraticCurveTo(s*.86,s*.8,c,s*.97);p.quadraticCurveTo(s*.14,s*.8,s*.1,s*.52);p.lineTo(s*.08,s*.1);p.quadraticCurveTo(s*.28,s*.12,c,s*.04);p.closePath()}
  return p}
function drawEmblem(x,o,s){
  x.clearRect(0,0,s,s);const path=emblemPath(x,o.shape,s);
  x.save();x.clip(path);x.fillStyle=o.c1;x.fillRect(0,0,s,s);x.fillStyle=o.c2;
  const n=clamp(o.stripes||5,2,11);
  if(o.div==='stripes'){const w=s/(n*2-1);for(let i=1;i<n*2-1;i+=2)x.fillRect(i*w,0,w,s)}
  else if(o.div==='hoops'){const h=s/(n*2-1);for(let i=1;i<n*2-1;i+=2)x.fillRect(0,i*h,s,h)}
  else if(o.div==='halves')x.fillRect(s/2,0,s/2,s);
  else if(o.div==='quarters'){x.fillRect(s/2,0,s/2,s/2);x.fillRect(0,s/2,s/2,s/2)}
  else if(o.div==='sash'){x.beginPath();x.moveTo(0,s*.15);x.lineTo(s*.2,0);x.lineTo(s,s*.8);x.lineTo(s*.8,s);x.closePath();x.fill()}
  else if(o.div==='chevron'){x.beginPath();x.moveTo(0,s*.35);x.lineTo(s/2,s*.62);x.lineTo(s,s*.35);x.lineTo(s,s*.5);x.lineTo(s/2,s*.77);x.lineTo(0,s*.5);x.closePath();x.fill()}
  // centre panel for text
  if(o.text){x.fillStyle=o.ring;x.globalAlpha=.85;const r=s*.22;x.beginPath();x.arc(s/2,s*.5,r,0,Math.PI*2);x.fill();x.globalAlpha=1;
    x.strokeStyle=o.c3;x.lineWidth=s*.018;x.stroke();
    x.fillStyle=o.c3;x.textAlign='center';x.textBaseline='middle';const len=o.text.length;x.font=`800 ${s*(len>3?.13:len>2?.16:.2)}px "Barlow Condensed", "Arial Narrow", sans-serif`;x.fillText(o.text.toUpperCase(),s/2,s*.505)}
  x.restore();
  x.lineWidth=s*.035;x.strokeStyle=o.ring;x.stroke(path);x.lineWidth=s*.012;x.strokeStyle=o.c3;x.save();x.translate(s*.035,s*.035);x.scale(.93,.93);x.stroke(emblemPath(x,o.shape,s));x.restore();
  if(o.year){x.fillStyle=o.c3;x.font=`700 ${s*.075}px "Barlow Condensed", sans-serif`;x.textAlign='center';x.fillText(o.year,s/2,s*.8)}
  for(let i=0;i<(o.stars||0);i++){const cx=s/2+(i-(o.stars-1)/2)*s*.08,cy=s*(o.shape==='round'?.18:.15);star(x,cx,cy,s*.03,o.c3)}
}
function star(x,cx,cy,r,col){x.beginPath();for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,rr=i%2?r*.45:r;x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}x.closePath();x.fillStyle=col;x.fill()}
function drawEmblemPreview(){const c=$('#em-c');if(!c)return;drawEmblem(c.getContext('2d'),S.ui.emblem,256)}
ACT.saveEmblem=async()=>{const o=S.ui.emblem;const s=S.settings.sizes.emblem;const c=document.createElement('canvas');c.width=c.height=s;drawEmblem(c.getContext('2d'),o,s);const b=await canvasBlob(c);
  const ref=await Store.putBlob(b,'image/png');const t=S.teams[o.teamId];const rec={id:uid(),kind:'emblem',name:(t?t.name:o.text)+' emblem',ref,w:s,h:s,size:b.size,createdAt:Date.now()};saveImage(rec);
  if(t){t.emblem=rec.id;saveTeam(t)}toast('Emblem saved'+(t?' and set for '+t.name:''),'ok');rerender()};

/* ----- Kit designer ----- */
function defKit(t,i){const k=t&&t.kits&&t.kits[i]||newKit('1st');const d=k.design||{};return{teamId:t?t.id:'',i:i||0,pattern:d.pattern||'plain',shirt:hexOr(k.shirt,'#1f4fd1'),second:hexOr(k.second,'#ffffff'),trim:d.trim||hexOr(k.shorts,'#ffffff'),shorts:hexOr(k.shorts,'#ffffff'),socks:hexOr(k.socks,'#ffffff'),numberColor:hexOr(k.numberColor,'#ffffff'),sponsor:k.sponsor||'',sponsorColor:d.sponsorColor||'#ffffff',number:d.number||'10',shirtName:d.shirtName||'PLAYER',collar:k.collar||'Crew neck',n:d.n||5,img:k.img||'',fromTex:!k.design&&!!k.img}}
// a kit from an option file is a texture with no colours of its own: its two main colours become the shirt and pattern colours
async function kitTexColours(o){const im=o&&o.fromTex&&S.images[o.img];if(!im)return;o.fromTex=false;
  try{const img=await loadImage(Store.url(im.ref));const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.drawImage(img,0,0,64,64);
    const d=x.getImageData(0,0,64,64).data;const h=new Map();
    for(let i=0;i<d.length;i+=4){if(d[i+3]<200)continue;const k=(d[i]>>5)<<6|(d[i+1]>>5)<<3|(d[i+2]>>5);const e=h.get(k)||{n:0,r:0,g:0,b:0};e.n++;e.r+=d[i];e.g+=d[i+1];e.b+=d[i+2];h.set(k,e)}
    const top=[...h.values()].sort((a,b)=>b.n-a.n);if(!top.length||S.ui.kit!==o)return;
    const rgb=e=>[e.r/e.n,e.g/e.n,e.b/e.n],hex=e=>'#'+rgb(e).map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
    const far=(a,b)=>{const A=rgb(a),B=rgb(b);return Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2])>70};
    o.shirt=hex(top[0]);const sec=top.find(e=>far(e,top[0]));if(sec){o.second=hex(sec);o.trim=hex(sec)}o.sampled=true;if(S.ui.view==='studio')rerender()}catch(e){}}
ACT.openKitDesigner=el=>{S.ui.kit=defKit(S.teams[el.dataset.team],+el.dataset.i);S.ui.studioTab='kit';location.hash='studio';rerender();kitTexColours(S.ui.kit)};
function kitTab(){
  const o=S.ui.kit=S.ui.kit||defKit(S.teams[S.ui.teamId],0);const t=S.teams[o.teamId];
  // the page holds the kit's own commands too (picture, colours in the game, sheet settings), which act on the open team: the
  // designer's team is the open team, and a picture chosen or removed here is the one the page shows
  if(t){S.ui.teamId=t.id;const k0=t.kits&&t.kits[o.i];if(k0&&(k0.img||'')!==(o.img||'')){o.img=k0.img||'';o.fromTex=false}}
  after.push(drawKitPreview);after.push(kaPaint);if(o.fromTex)setTimeout(()=>kitTexColours(o),0);after.push(()=>kdNumFill(o));
  // Colours are set as the game has them, red, green and blue from 0 to 63 (the user, 9 December 2026: "the kit editor still use 255
  // value RGB instead of the 63 needed for the game"). The colours the artwork is drawn from are offered only while it is drawn
  // from them: with the kit's saved image they change nothing the game shows. Numbers and name is the strip's colour in the team's file.
  const kk=kaKit(o),drawn=!(kk&&kk.img&&S.images[kk.img])||(KA.key===kaKey(o)&&KA.mode==='colours');
  const c63=(key,label)=>`<label class="f">${label}${col63HTML(`data-kd63="${key}"`,hexTo63(o[key]),label)}</label>`;
  const i=o.i,own=!!(kk&&kk.img&&S.images[kk.img]),lab=t&&kk?esc(t.name)+' · '+esc(kitLabel(t,kk.slot)):'';if(t&&kk)after.push(()=>kgFill(t));
  /* The page, top to bottom (the user, 12 December 2026: "make kit designer page has all the options and commands needed to design
     the kit or modify it. also rearrange the page"): 1 which kit, with its picture and the picture's commands; then two columns:
     left what you see (the player, the artwork with its tools, the flat preview), right what you set (the colours the game has
     for the strip, the settings of the kit sheet, the design drawn from colours). Every command of the team's Kits tab is here. */
  const sec=(title,why,body,attr='')=>`<div class="card" style="margin-bottom:12px" ${attr}><h3 style="margin:0">${title}</h3>${why?`<p class="small muted" style="margin:4px 0 8px">${why}</p>`:''}${body}</div>`;
  const kitBar=`<div class="card" style="margin-bottom:12px"><div class="row" style="gap:16px;align-items:flex-start;flex-wrap:wrap">
    <div class="form kdf" style="flex:1;min-width:260px"><label class="f">Team<select data-kd="teamId"><option value="">No team</option>${opts(teamsArr().map(x=>[x.id,x.name]),o.teamId)}</select></label>
    <label class="f">Kit<select data-kd="i">${t?opts((t.kits||[]).map((k,j)=>[j,kitLabel(t,k.slot)]),o.i):'<option value="0">1st</option>'}</select></label></div>
    ${t&&kk?`<div class="row" style="gap:12px;align-items:center">${slotThumb(t,'kit:'+OF_KIT_SLOT.indexOf(kk.slot),kk.img,'lg')}<div class="grid" style="gap:6px"><button class="sm" data-act="pickImage" data-kind="kit" data-target="kit:${t.id}:${i}">Picture: choose or upload</button>${kk.img?`<button class="sm ghost" data-act="clearKitImg" data-i="${i}">Remove the picture</button>`:''}${own?`<button class="sm" data-act="kcAgain" data-i="${i}" title="Reads the settings written on this kit's picture again (shirt and shorts colour, collar number) and sets the strip's base colour and shorts from them.">Read kit info</button>`:''}${typeof kcPicOk==='function'&&kcPicOk(kk,'one')?`<button class="sm" data-act="kcPic" data-i="${i}" title="Measures the commonest colour of the shirt and of the shorts on this kit's picture and keeps them as its shirt and shorts numbers. This kit only.">Take colours from the picture</button>`:''}</div>
     <div class="grid" style="gap:6px"><button class="sm" data-act="addKit">Add a kit</button><button class="sm ghost" data-act="tocTeam" data-id="${t.id}">Open ${esc(t.name)}</button></div></div>`:''}</div>
    <p class="small muted" style="margin:10px 0 0">${!t?'Pick a team to design one of its kits.':own?'The game shows this kit\'s picture. Change the picture under <b>Artwork</b>; set what the game adds to it (colours of the strip, name and numbers) on the right.':'This kit has no picture, so the game shows its own kit in the strip\'s colours. Draw one under <b>Design from colours</b> and save it under <b>Artwork</b>, or choose a picture.'} A full sheet in the PES 2021 layout can also be built in <a href="https://www.pesmaster.com/kit-creator/" target="_blank" rel="noopener">PES Master Kit Creator</a> (2048×2048) and uploaded here.</p></div>`;
  const design=`<div class="form kdf" id="kdf">
    ${drawn?`<label class="f">Pattern<select data-kd="pattern">${opts([['plain','Plain'],['stripes','Stripes'],['pinstripes','Pinstripes'],['hoops','Hoops'],['halves','Halves'],['sash','Sash'],['chevron','Chevron'],['fade','Fade'],['quarters','Quarters']],o.pattern)}</select></label>
    <label class="f">Stripes<input type="number" data-kd="n" min="3" max="15" value="${o.n}"></label>
    ${c63('shirt','Shirt')}${c63('second','Pattern colour')}${c63('trim','Collar &amp; cuffs')}${c63('shorts','Shorts')}${c63('socks','Socks')}
    <label class="f">Sponsor text<input type="text" data-kd="sponsor" value="${esc(o.sponsor)}"></label>${c63('sponsorColor','Sponsor colour')}`:''}
    <label class="f" id="kd-num">Numbers &amp; name${col63HTML('data-kd63="numberColor"',hexTo63(o.numberColor),'Numbers and name')}</label>
    <label class="f">Collar<select data-kd="collar">${opts(COLLARS,o.collar)}</select></label>
    <label class="f">Preview number<input type="text" data-kd="number" maxlength="2" value="${esc(o.number)}"></label>
    <label class="f">Preview name<input type="text" data-kd="shirtName" maxlength="14" value="${esc(o.shirtName)}"></label></div>
    <div class="row" style="margin-top:14px"><button class="primary" data-act="applyKit" ${t?'':'disabled'}>Save these to ${lab||'the kit'}</button><button data-act="aiKit" ${t?'':'disabled'}>Claude: suggest colours</button></div>`;
  return `${kitBar}<div class="grid g2"><div>
    ${sec('Preview','Drag with the mouse or a finger to turn the player around. Click him first, then: + and − zoom in and out, the arrow keys move him, Shift with ← or → turns him.',`<div class="canvas-wrap${KPT.open?' kpt-stick':''}" id="k3-wrap" style="background:radial-gradient(ellipse at 50% 35%,var(--panel2),var(--panel))"><canvas id="kit-3d" width="560" height="700" tabindex="0" role="img" aria-label="3D player wearing the kit. Drag to turn him around. Plus and minus zoom, the arrow keys move him, Shift with left or right arrow turns him." style="touch-action:pan-y;cursor:grab;width:min(100%,400px)"></canvas></div>`)}
     ${(()=>{const k=kaKit(o),has=!!(k&&k.img&&S.images[k.img]),mode=KA.key===kaKey(o)&&KA.mode?KA.mode:(has?'image':'colours');
      return `<div class="card" style="margin-bottom:12px"><div class="row"><h3 style="margin:0">Artwork</h3><span class="spacer"></span><label class="c small"><input type="checkbox" data-act="kaGuides" ${KA.guides?'checked':''}> Show the areas</label></div>
      <p class="small muted" style="margin:6px 0 8px">This is the kit's image, as the game uses it. The player above wears it, and changes show on him as you make them. The game adds the name and numbers itself; they are shown on the player only.</p>
      ${has?`<div class="row small" style="gap:14px;margin-bottom:8px"><label class="c"><input type="radio" name="ka-mode" data-act="kaMode" data-v="image" ${mode==='image'?'checked':''}> The kit's saved image</label><label class="c"><input type="radio" name="ka-mode" data-act="kaMode" data-v="colours" ${mode==='colours'?'checked':''}> Start again from the colours</label></div>`:'<p class="small" style="margin:0 0 8px">This kit has no image yet: the artwork is drawn from the colours on the left.</p>'}
      <div class="canvas-wrap"><canvas id="kit-art" width="1024" height="1024" role="img" aria-label="The kit image, with the elements you added" style="width:min(100%,520px);touch-action:none;cursor:move"></canvas></div>
      <div class="row" style="margin-top:10px"><label class="chip on" style="cursor:pointer;padding:7px 14px"><input type="file" id="ka-file" accept="image/*" multiple style="display:none">Add an image…</label><button class="sm" data-act="kaCrest" ${t?'':'disabled'}>Add the team crest</button></div>
      <div id="ka-panel">${kaPanelHTML()}</div><div id="ka-codes">${KA.key===kaKey(o)?kaCodesHTML():''}</div>
      <div class="row" style="margin-top:12px"><button class="primary" data-act="kaSave" ${t&&k?'':'disabled'}>Save and replace</button><button data-act="kaExport">Export PNG</button><span class="small muted">Nothing is saved until you press Save and replace.</span></div></div>`})()}
    ${sec('Front and back','A flat picture of the kit for your own use; the game does not use it.',`<div class="canvas-wrap"><canvas id="kit-c" width="900" height="560"></canvas></div><div class="row" style="margin-top:10px"><button class="sm" data-act="saveKitPreview">Save this picture to the library</button></div>`)}</div>
   <div>${t&&kk?sec('The strip in the game','',kgBox(t),`data-kit="${i}"`)+sec('Kit sheet settings','',kitSetupHTML(t,kk,i)):''}
    ${sec(drawn?'Design from colours':'Name, numbers and collar',drawn?'The artwork is drawn from these while the kit has no picture, or after <b>Start again from the colours</b> under Artwork.':'This kit is shown from its picture, so the pattern and colours are not offered: choose <b>Start again from the colours</b> under Artwork to draw it anew.',design)}</div></div>`;
}
document.addEventListener('input',e=>{const el=e.target;if(!el.closest||!el.closest('.kdf'))return;if(el.dataset.kd63){if(el.value==='')return;S.ui.kit[el.dataset.kd63]=tdHex(col63Read(el));if(el.dataset.kd63==='numberColor')S.ui.kit.numSet=true;drawKitPreview();return}if(!el.dataset.kd)return;const o=S.ui.kit;const k=el.dataset.kd;
  if(k==='teamId'){S.ui.kit=defKit(S.teams[el.value],0);rerender();kitTexColours(S.ui.kit);return}if(k==='i'){S.ui.kit=defKit(S.teams[o.teamId],+el.value);rerender();kitTexColours(S.ui.kit);return}
  o[k]=k==='n'?+el.value:el.value;drawKitPreview()});
function shirtPath(cx,y,s){const p=new Path2D();p.moveTo(cx-38*s,y);p.quadraticCurveTo(cx,y+24*s,cx+38*s,y);p.lineTo(cx+96*s,y+14*s);p.lineTo(cx+146*s,y+78*s);p.lineTo(cx+112*s,y+106*s);p.lineTo(cx+90*s,y+82*s);p.lineTo(cx+90*s,y+262*s);
  p.quadraticCurveTo(cx,y+272*s,cx-90*s,y+262*s);p.lineTo(cx-90*s,y+82*s);p.lineTo(cx-112*s,y+106*s);p.lineTo(cx-146*s,y+78*s);p.lineTo(cx-96*s,y+14*s);p.closePath();return p}
function fillPattern(x,o,X,Y,Wd,H){
  x.fillStyle=o.shirt;x.fillRect(X,Y,Wd,H);x.fillStyle=o.second;const n=clamp(o.n||5,3,15);
  if(o.pattern==='stripes'){const w=Wd/(n*2-1);for(let i=1;i<n*2-1;i+=2)x.fillRect(X+i*w,Y,w,H)}
  else if(o.pattern==='pinstripes'){for(let i=0;i<n*3;i++)x.fillRect(X+(i+.5)*Wd/(n*3),Y,2,H)}
  else if(o.pattern==='hoops'){const h=H/(n*2-1);for(let i=1;i<n*2-1;i+=2)x.fillRect(X,Y+i*h,Wd,h)}
  else if(o.pattern==='halves')x.fillRect(X+Wd/2,Y,Wd/2,H);
  else if(o.pattern==='quarters'){x.fillRect(X+Wd/2,Y,Wd/2,H*.4);x.fillRect(X,Y+H*.4,Wd/2,H*.6)}
  else if(o.pattern==='sash'){x.beginPath();x.moveTo(X+Wd*.15,Y);x.lineTo(X+Wd*.45,Y);x.lineTo(X+Wd*.85,Y+H);x.lineTo(X+Wd*.55,Y+H);x.closePath();x.fill()}
  else if(o.pattern==='chevron'){x.beginPath();x.moveTo(X,Y+H*.18);x.lineTo(X+Wd/2,Y+H*.42);x.lineTo(X+Wd,Y+H*.18);x.lineTo(X+Wd,Y+H*.3);x.lineTo(X+Wd/2,Y+H*.54);x.lineTo(X,Y+H*.3);x.closePath();x.fill()}
  else if(o.pattern==='fade'){const g=x.createLinearGradient(0,Y,0,Y+H);g.addColorStop(0,o.shirt);g.addColorStop(1,o.second);x.fillStyle=g;x.fillRect(X,Y,Wd,H)}
}
function drawKit(x,o,emblemImg){
  const Wc=900,Hc=560;x.clearRect(0,0,Wc,Hc);
  [[225,'FRONT'],[675,'BACK']].forEach(([cx,label],side)=>{
    const y=40,s=1;const p=shirtPath(cx,y,s);x.save();x.clip(p);fillPattern(x,o,cx-150,y,300,280);
    x.fillStyle=o.trim;x.beginPath();x.moveTo(cx+146,y+78);x.lineTo(cx+112,y+106);x.lineTo(cx+104,y+98);x.lineTo(cx+138,y+70);x.closePath();x.fill();
    x.beginPath();x.moveTo(cx-146,y+78);x.lineTo(cx-112,y+106);x.lineTo(cx-104,y+98);x.lineTo(cx-138,y+70);x.closePath();x.fill();x.restore();
    x.lineWidth=2;x.strokeStyle='rgba(0,0,0,.45)';x.stroke(p);
    // collar
    x.lineWidth=8;x.strokeStyle=o.trim;x.beginPath();
    if(o.collar==='V-neck'&&side===0){x.moveTo(cx-38,y);x.lineTo(cx,y+38);x.lineTo(cx+38,y)}else{x.moveTo(cx-38,y);x.quadraticCurveTo(cx,y+(side?10:24),cx+38,y)}x.stroke();
    if(o.collar==='Polo collar'&&side===0){x.fillStyle=o.trim;x.beginPath();x.moveTo(cx-40,y-2);x.lineTo(cx-6,y+22);x.lineTo(cx-30,y+30);x.closePath();x.fill();x.beginPath();x.moveTo(cx+40,y-2);x.lineTo(cx+6,y+22);x.lineTo(cx+30,y+30);x.closePath();x.fill()}
    x.textAlign='center';x.textBaseline='middle';
    if(side===0){
      if(o.sponsor){x.fillStyle=o.sponsorColor;let fs=40;x.font=`800 ${fs}px "Barlow Condensed", sans-serif`;while(x.measureText(o.sponsor.toUpperCase()).width>150&&fs>14){fs-=2;x.font=`800 ${fs}px "Barlow Condensed", sans-serif`}x.fillText(o.sponsor.toUpperCase(),cx,y+150)}
      if(emblemImg)x.drawImage(emblemImg,cx-72,y+62,36,36);else{x.fillStyle=o.trim;x.beginPath();x.arc(cx-54,y+80,14,0,Math.PI*2);x.fill()}
      x.fillStyle=o.numberColor;x.font='700 26px "Barlow Condensed", sans-serif';x.fillText(o.number,cx+54,y+82);
    }else{
      x.fillStyle=o.numberColor;x.font='700 22px "Barlow Condensed", sans-serif';x.fillText(String(o.shirtName||'').toUpperCase(),cx,y+70);
      x.font='800 110px "Barlow Condensed", sans-serif';x.fillText(o.number,cx,y+160);
    }
    // shorts
    const sy=330;x.fillStyle=o.shorts;x.beginPath();x.moveTo(cx-86,sy);x.lineTo(cx+86,sy);x.lineTo(cx+98,sy+110);x.lineTo(cx+8,sy+110);x.lineTo(cx,sy+56);x.lineTo(cx-8,sy+110);x.lineTo(cx-98,sy+110);x.closePath();x.fill();x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=2;x.stroke();
    x.fillStyle=o.trim;x.fillRect(cx-86,sy,172,8);
    if(side===0){x.fillStyle=o.numberColor;x.font='700 18px "Barlow Condensed", sans-serif';x.fillText(o.number,cx-60,sy+80)}
    // socks
    [cx-50,cx+50].forEach(sx=>{x.fillStyle=o.socks;x.fillRect(sx-16,sy+124,32,74);x.fillStyle=o.trim;x.fillRect(sx-16,sy+124,32,8);x.strokeStyle='rgba(0,0,0,.4)';x.strokeRect(sx-16,sy+124,32,74)});
    x.fillStyle='rgba(230,237,247,.6)';x.font='600 13px Barlow, sans-serif';x.fillText(label,cx,Hc-14);
  });
}
/* ----- Kit designer: a 3D player wearing the kit, turned with the mouse, a finger or the arrow keys -----
   The player is the realistic one below (kpLoad). While he loads, his place shows a loading sign; if he can't be loaded
   (no WebGL, or his files don't arrive) it says so. The old hand-drawn figure is gone (the user, 2026-11-20). */
const K3={yaw:-.55,pitch:.08,d:4.75,y:.93,x:0,o:null,em:null,drag:null,spin:0};
// the loading sign on the placeholder canvas: a turning ring and a line of text, redrawn until the player is ready
function k3Loading(){const c=$('#kit-3d');if(!c)return;const x=c.getContext('2d');if(!x)return;/* the last player, still showing while he is rebuilt */const W=c.width,H=c.height,cs=getComputedStyle(document.documentElement);
  const ink=(cs.getPropertyValue('--muted')||'#9aa7b8').trim(),acc=(cs.getPropertyValue('--accent')||'#4da3ff').trim(),bad=KP.st==='failed';
  x.clearRect(0,0,W,H);x.textAlign='center';x.textBaseline='middle';
  if(bad){c.setAttribute('aria-label','The 3D player could not be loaded');x.fillStyle=ink;x.font='600 24px Barlow, sans-serif';x.fillText('The 3D player couldn\'t be loaded',W/2,H/2-16);
    x.font='18px Barlow, sans-serif';x.fillText('Reload the page to try again. The kit image on the right is unaffected.',W/2,H/2+20);return}
  c.setAttribute('aria-label','Loading the 3D player');const t=performance.now()/1000,r=34,cy=H/2-30;
  x.lineWidth=6;x.lineCap='round';x.strokeStyle=ink;x.globalAlpha=.25;x.beginPath();x.arc(W/2,cy,r,0,Math.PI*2);x.stroke();
  x.globalAlpha=1;x.strokeStyle=acc;x.beginPath();x.arc(W/2,cy,r,t*4,t*4+Math.PI*.6);x.stroke();
  x.fillStyle=ink;x.font='600 24px Barlow, sans-serif';x.fillText('Loading the player…',W/2,cy+r+44);
  cancelAnimationFrame(K3.spin);if(KP.st==='loading')K3.spin=requestAnimationFrame(k3Loading)}
function k3Draw(o,em){K3.o=o;K3.em=em;if(!KP.st)kpLoad();try{if(kpAttach()){if(KA.flat&&KA.key===kaKey(o)){kpTextureArt(KA.flat,o);kpRender()}}else k3Loading()}catch(e){console.error(e)}}
const k3Turn=()=>{if(KP.st==='ready'&&KP.cv.isConnected)kpRender()};const k3Cv=()=>$('#kit-3d-gl')||$('#kit-3d');
/* ----- the realistic player: "Sports_Male_02" of the Microsoft Rocketbox avatar library (MIT, assets/player), drawn with
   three.js (vendor/three, loaded only when the Kit designer opens). His shirt, shorts and socks are repainted on his body
   texture from the designer. Until he has loaded his place shows a loading sign (k3Loading). ----- */
const KP={st:'',T:null,r:null,scene:null,cam:null,root:null,cv:null,tex:null,base:null,x:null,kx:null,ktex:null,kmat:null,collar:null};
let KP_NUM=[198,138,26];/* the shorts number on his body texture: across, down, size (front of the right thigh, towards its outer side: the user, 2026-12-10, "move the thigh number more to the left"; 222 was the middle of the thigh and 188 is on the side stripes) */let KP_BACK=[716,500];/* the name and the number on the back, as rows of the kit sheet (the back runs from its hem at row 48 up to the neck at row 896): the number in the middle of the back, the name above it (the user, 2026-12-10: "lower the back number along with the name ... to center the number in the back"; they were at 826 and 610) */let KP_ARMS=.72;let KP_FOLDS=2.2;// strength of the cloth folds// how far the arms come down from the model's A-pose (radians)
async function kpLoad(){if(KP.st)return;KP.st='loading';
  try{const T=KP.T=await import('../vendor/three/three.module.js');const {FBXLoader}=await import('../vendor/three/FBXLoader.js');
    const cv=KP.cv=document.createElement('canvas');cv.id='kit-3d-gl';cv.tabIndex=0;cv.setAttribute('role','img');
    cv.setAttribute('aria-label','3D player wearing the kit. Drag to turn him around. Plus and minus zoom, the arrow keys move him, Shift with left or right arrow turns him.');cv.style.cssText='touch-action:pan-y;cursor:grab;width:min(100%,400px);height:auto;aspect-ratio:4/5;display:block';
    const r=KP.r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));r.setSize(560,700,false);r.outputColorSpace=T.SRGBColorSpace;
    const scene=KP.scene=new T.Scene();const cam=KP.cam=new T.PerspectiveCamera(26,560/700,.1,50);
    scene.add(new T.HemisphereLight(0xffffff,0x80858f,1.8));const key=new T.DirectionalLight(0xffffff,2);key.position.set(2.4,2.6,3);scene.add(key);
    const rim=new T.DirectionalLight(0xffffff,.7);rim.position.set(-2.2,1.6,-2.4);scene.add(rim);
    // the model names .tga textures that aren't shipped: its two textures are set here instead
    const man=new T.LoadingManager();man.setURLModifier(u=>/\.(tga|png|jpe?g|bmp|dds)$/i.test(u)?'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==':u);
    const [fbx,base,head,folds]=await Promise.all([new FBXLoader(man).loadAsync('assets/player/player.fbx'),loadImage('assets/player/body.jpg'),new T.TextureLoader().loadAsync('assets/player/head.jpg'),new T.TextureLoader().loadAsync('assets/player/body_n.jpg?v=2').catch(()=>null)]);
    KP.base=base;head.colorSpace=T.SRGBColorSpace;
    const c=document.createElement('canvas');c.width=c.height=1024;KP.x=c.getContext('2d');KP.tex=new T.CanvasTexture(c);KP.tex.colorSpace=T.SRGBColorSpace;KP.tex.anisotropy=r.capabilities.getMaxAnisotropy();head.anisotropy=KP.tex.anisotropy;
    // the shirt reads the kit sheet itself (2048 px), through its own set of texture coordinates (kpKitUV)
    const kc=document.createElement('canvas');kc.width=kc.height=2048;KP.kx=kc.getContext('2d');KP.ktex=new T.CanvasTexture(kc);KP.ktex.colorSpace=T.SRGBColorSpace;KP.ktex.anisotropy=KP.tex.anisotropy;KP.ktex.channel=1;
    const kitMat=KP.kmat=new T.MeshStandardMaterial({map:KP.ktex,normalMap:KP_PC.bare?null:folds,/* shirtless: skin has no cloth folds */normalScale:new T.Vector2(KP_FOLDS,KP_FOLDS),roughness:.82,metalness:0});
    fbx.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;kpSplit(o);kpLoose(o);const ms=[].concat(o.material).map(m=>/head/i.test(m.name)?new T.MeshStandardMaterial({name:m.name,map:head,roughness:.7,metalness:0}):new T.MeshStandardMaterial({name:m.name,map:KP.tex,normalMap:folds,normalScale:new T.Vector2(KP_FOLDS,KP_FOLDS),roughness:.82,metalness:0}));o.material=Array.isArray(o.material)?ms:ms[0];try{kpKitUV(o,kitMat)}catch(e){console.error('3D player, shirt:',e)}});
    // arms down from the A-pose, then stand him on the ground, 1.83 tall, centred
    const bone=n=>{let b=null;fbx.traverse(o=>{if(o.isBone&&o.name===n)b=o});return b};
    fbx.updateMatrixWorld(true);[['Bip01_L_UpperArm',1],['Bip01_R_UpperArm',-1]].forEach(([n,s])=>{const b=bone(n);if(!b)return;const pq=b.parent.getWorldQuaternion(new T.Quaternion()),wq=b.getWorldQuaternion(new T.Quaternion());
      b.quaternion.copy(pq.invert().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),-s*KP_ARMS)).multiply(wq))});
    fbx.updateMatrixWorld(true);const box=new T.Box3();fbx.traverse(o=>{if(o.isSkinnedMesh){o.skeleton.update();o.computeBoundingBox();box.union(o.boundingBox.clone().applyMatrix4(o.matrixWorld))}});
    const k=1.83/(box.max.y-box.min.y);fbx.scale.setScalar(k);fbx.position.set(-(box.min.x+box.max.x)/2*k,-box.min.y*k,-(box.min.z+box.max.z)/2*k);
    const root=KP.root=new T.Group();root.add(fbx);
    const sh=new T.Mesh(new T.CircleGeometry(.5,40),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.28,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=.002;root.add(sh);scene.add(root);
    KP.st='ready';if(K3.o)k3Draw(K3.o,K3.em);kptAfter()}
  catch(e){console.error('3D player:',e);KP.st='failed';k3Loading();kptAfter()}}
// The shirt is worn like the library's long-shirted footballer (Sports_Male_03), as the user asked on 2026-11-19: it falls
// straight from the chest and hangs well down over the shorts. This model's own shirt stops at the waistband, so its body
// (found by its place in the body texture; the mesh stands along Z, in centimetres) is drawn out longer and a little looser.
// The neck opening is drawn in round the neck (the user, 2026-11-28: "make the collar tighter"): this model's shirt has a wide
// crew neck. KP_TIGHT: how much narrower the opening is, and how far its edge is lifted up the neck (centimetres); the
// shirt round it follows, less and less out to 15 cm from the middle of the neck and down to shoulder height. ONLY THE SHIRT
// MOVES (its points are known by their place in the texture): the body and the head keep their shape (the user, 2026-11-28:
// "do not change the body shape including the head").
let KP_TIGHT=[.16,1.75];// drawn in without the lift, the edge goes under the skin of the neck and the collar is lost. The first number is only used where the neck could not be measured (kpLoose)
let KP_NECK_GAP=0;// how far outside the skin of the neck the edge of the opening lies, in centimetres: flush with the skin, never inside it (the user, 2026-12-10: "i asked for a tighter collar to go up the neck not into it ... make it flush with the skin without it going inside the 3d shape"; .25 looked raised off the skin)
let KP_HEM_LEVEL=true;let KP_HEM_IN=.3;/* .8 drew the bottom of the shirt in against the shorts, which rounded its bottom corners: it hangs straight now */let KP_LOOSE=[140,96,2.2,2.6,15];// from this height, to the hem height: centimetres out at the sides, out at front and back, and down
// SMALLER TRIANGLES ROUND THE SHOULDERS (the user, 2026-12-10: "level all the horizontal lines except the top 5. keep the top
// edges untouched"): the model's shirt is made of triangles up to 12 cm across where the back and the front meet the
// shoulders, and a level line bent across the whole of any triangle that had a corner on the shoulder piece's edge, down to
// 12 cm below it. Every edge longer than KP_SPLIT[0] cm between the heights KP_SPLIT[1] and KP_SPLIT[2] is cut in two,
// KP_SPLIT[3] times over; a triangle with one, two or three cut edges becomes two, three or four, so no gap opens beside a
// triangle that is not cut. The new points take the mean of their two ends (place, normal, texture, and the bones' weights).
let KP_SPLIT=[2,124,160,3];
function kpSplit(o){const g=o.geometry;if(!g||g.index||g.userData.split||!g.attributes.position||!g.attributes.uv)return;g.userData.split=1;
  for(let round=0;round<KP_SPLIT[3];round++){const at=g.attributes,names=Object.keys(at),P=at.position,N=P.count,pk=i=>Math.round(P.getX(i)*50)+','+Math.round(P.getY(i)*50)+','+Math.round(P.getZ(i)*50);
    const len=(a,b)=>Math.hypot(P.getX(a)-P.getX(b),P.getY(a)-P.getY(b),P.getZ(a)-P.getZ(b)),cut=new Set(),ek=(a,b)=>{const x=pk(a),y=pk(b);return x<y?x+'|'+y:y+'|'+x};
    for(let i=0;i+2<N;i+=3){const z=(P.getZ(i)+P.getZ(i+1)+P.getZ(i+2))/3;if(z<KP_SPLIT[1]||z>KP_SPLIT[2])continue;[[i,i+1],[i+1,i+2],[i+2,i]].forEach(([a,b])=>{if(len(a,b)>KP_SPLIT[0])cut.add(ek(a,b))})}
    if(!cut.size)break;
    const out={};names.forEach(n=>out[n]=[]);const sw=at.skinWeight,si=at.skinIndex;
    const vert=i=>{const v={};names.forEach(n=>{const A=at[n],k=A.itemSize,r=[];for(let j=0;j<k;j++)r.push(A.array[i*k+j]);v[n]=r});return v};
    const mid=(p,q)=>{const v={};names.forEach(n=>{if(n==='skinIndex'||n==='skinWeight')return;v[n]=p[n].map((x,j)=>(x+q[n][j])/2)});
      if(si&&sw){const m=new Map();[p,q].forEach(u=>u.skinIndex.forEach((b,j)=>{const w=u.skinWeight[j]/2;if(w>0)m.set(b,(m.get(b)||0)+w)}));const L=[...m.entries()].sort((a,b)=>b[1]-a[1]).slice(0,4),t=L.reduce((s,e)=>s+e[1],0)||1;
        v.skinIndex=[0,1,2,3].map(j=>L[j]?L[j][0]:0);v.skinWeight=[0,1,2,3].map(j=>L[j]?L[j][1]/t:0)}
      if(v.normal){const l=Math.hypot(...v.normal)||1;v.normal=v.normal.map(x=>x/l)}return v};
    const emit=(...vs)=>vs.forEach(v=>names.forEach(n=>out[n].push(...v[n])));
    const groups=(g.groups.length?g.groups:[{start:0,count:N,materialIndex:0}]).map(x=>({start:x.start,count:x.count,materialIndex:x.materialIndex||0})),ng=[];let at0=0;
    groups.forEach(gr=>{const s0=at0;for(let i=gr.start;i+2<gr.start+gr.count;i+=3){let c=[vert(i),vert(i+1),vert(i+2)],ix=[i,i+1,i+2],m=[0,1,2].map(k=>cut.has(ek(ix[k],ix[(k+1)%3])));const n=m.filter(Boolean).length;
        if(n===0){emit(...c);at0+=3;continue}
        if(n===3){const ab=mid(c[0],c[1]),bc=mid(c[1],c[2]),ca=mid(c[2],c[0]);emit(c[0],ab,ca,ab,c[1],bc,ca,bc,c[2],ab,bc,ca);at0+=12;continue}
        let r=0;if(n===1)r=m.indexOf(true);else r=(m.indexOf(false)+1)%3;c=[c[r],c[(r+1)%3],c[(r+2)%3]];
        if(n===1){const ab=mid(c[0],c[1]);emit(c[0],ab,c[2],ab,c[1],c[2]);at0+=6}else{const ab=mid(c[0],c[1]),bc=mid(c[1],c[2]);emit(ab,c[1],bc,c[0],ab,bc,c[0],bc,c[2]);at0+=9}}
      ng.push({start:s0,count:at0-s0,materialIndex:gr.materialIndex})});
    const T=KP.T;names.forEach(n=>{const A=at[n],C=A.array.constructor;g.setAttribute(n,new T.BufferAttribute(new C(out[n]),A.itemSize,A.normalized))});
    g.clearGroups();if(ng.length>1||g.groups.length)ng.forEach(x=>g.addGroup(x.start,x.count,x.materialIndex));else ng.forEach(x=>g.addGroup(x.start,x.count,x.materialIndex))}
  g.computeBoundingBox();g.computeBoundingSphere()}
function kpLoose(mesh){const g=mesh.geometry,P=g.attributes.position,U=g.attributes.uv;if(!P||!U)return;const mats=[].concat(mesh.material);const [top,hem,side,fb,drop]=KP_LOOSE;const N=g.attributes.normal;
  if(!g.userData.pos0){g.userData.pos0=P.array.slice();g.userData.nrm0=N?N.array.slice():null}const A=g.userData.pos0,B=g.userData.nrm0;
  if(!g.userData.hem){const H=[];for(let i=0;i<P.count;i++){const u=U.getX(i)*1024,v=(1-U.getY(i))*1024;if(u>366&&u<656&&((v>818&&v<850)||(v>100&&v<122))&&A[i*3+2]<110)H.push([Math.atan2(A[i*3+1]+2,A[i*3]),A[i*3+2]])}
    H.sort((a,b)=>a[0]-b[0]);g.userData.hem=H}
  const HM=g.userData.hem,hz=HM.length?Math.min(...HM.map(h=>h[1])):0,hemUp=(x,y)=>{if(HM.length<4)return 0;const a=Math.atan2(y+2,x);let k=HM.findIndex(h=>h[0]>=a);const n=HM.length,q=HM[(k<0?0:k)%n],p=HM[((k<0?n:k)-1+n)%n];
    let da=q[0]-p[0],t=a-p[0];if(da<=0)da+=2*Math.PI;if(t<0)t+=2*Math.PI;return p[1]+(q[1]-p[1])*clamp(t/da,0,1)-hz};
  const GR=g.userData.groups0||(g.groups.length?g.groups:[{start:0,count:P.count,materialIndex:0}]),isHead=gr=>/head/i.test((mats[gr.materialIndex]||{}).name||''),inShirtNeck=(u,v)=>u>366&&u<656&&v>330&&v<620;
  // THE EDGE OF THE NECK OPENING LIES JUST OUTSIDE THE SKIN, ALL THE WAY ROUND (the user, 2026-12-10, asked whether to smooth the
  // ragged line where the collar meets the neck: "Yes, smooth it"). Drawn in by one amount everywhere, the edge went under the
  // skin of the neck, and the line you saw was where the two crossed: ragged. So how far the shirt is drawn in is worked out
  // round the neck, in 12 directions: where the edge is (the innermost point of the shirt), how thick the neck is at the
  // height the edge is lifted to, and the amount that puts the one KP_NECK_GAP outside the other. No point of the shirt round
  // the neck is ever left inside the neck. Only the shirt moves.
  if(!g.userData.neckFit){const NB=12,r0=new Array(NB).fill(1e9),z0=new Array(NB).fill(0),a0=new Array(NB).fill(0),skin=[],bin=(x,y)=>((Math.round(Math.atan2(y,x)/(2*Math.PI)*NB)%NB)+NB)%NB;
    GR.forEach(gr=>{const head=isHead(gr);for(let i=gr.start;i<gr.start+gr.count;i++){const x=A[i*3],y=A[i*3+1],z=A[i*3+2],r=Math.hypot(x,y);if(z<138||r>13)continue;
      if(!head&&inShirtNeck(U.getX(i)*1024,(1-U.getY(i))*1024)){const b=bin(x,y);if(r<r0[b]){r0[b]=r;z0[b]=z;a0[b]=Math.atan2(y,x)}}else skin.push([Math.atan2(y,x),z,r])}});
    // how thick the neck is in a direction at a height: the skin's own points near there, the nearest counting most
    const skinR=g.userData.skinR=(a,z)=>{let sw=0,sr=0;for(const q of skin){const dz=q[1]-z;if(dz>2||dz<-2)continue;const da=Math.atan2(Math.sin(q[0]-a),Math.cos(q[0]-a));if(da>.5||da<-.5)continue;const w=Math.exp(-da*da/.03-dz*dz/.5);sw+=w;sr+=w*q[2]}return sw>1e-3?sr/sw:0};
    let t=r0.map((r,b)=>{if(r>1e8)return KP_TIGHT[0];const R=skinR(a0[b],z0[b]+KP_TIGHT[1]);return R?clamp(1-(R+KP_NECK_GAP)/r,0,.3):KP_TIGHT[0]});
    for(let k=0;k<2;k++)t=t.map((v,b)=>(t[(b+NB-1)%NB]+2*v+t[(b+1)%NB])/4);g.userData.neckFit=t}
  const NF=g.userData.neckFit,tight=(x,y)=>{const f=((Math.atan2(y,x)/(2*Math.PI)*NF.length)%NF.length+NF.length)%NF.length,b=Math.floor(f);return NF[b]+(NF[(b+1)%NF.length]-NF[b])*(f-b)};
  GR.forEach(gr=>{if(isHead(gr))return;
    for(let i=gr.start;i<gr.start+gr.count;i++){const u=U.getX(i)*1024,v=(1-U.getY(i))*1024;const x=A[i*3],y=A[i*3+1],z=A[i*3+2];P.setXYZ(i,x,y,z);
      // shirtless, he keeps the model's own body shape: no shirt shape, no neck opening drawn in (the user, 2026-12-10: "make the body shape normal without the shirt shape")
      if(KP_PC.bare)continue;
      if(z>138&&Math.abs(x)<15&&u>366&&u<656&&v>330&&v<620){const r=Math.hypot(x,y),w=clamp((15-r)/7,0,1)*clamp((z-138)/8,0,1);if(w>0){const T=tight(x,y),zn=z+KP_TIGHT[1]*w,S=g.userData.skinR?g.userData.skinR(Math.atan2(y,x),zn):0,k=Math.max(1-T*w,S&&r?(S+KP_NECK_GAP)/r:0);/* never inside the neck */P.setXYZ(i,x*k,y*k,zn)}}
      // the part of the shorts the shirt now covers is drawn in a little, so it never shows through the shirt
      if(v<214&&(u<296||u>729)){const lo=hem-(drop||0)+2;if(z>lo){const w=Math.min(1,(z-lo)/5),yy=y+2,r=Math.hypot(x,yy)||1,d=Math.min(2.2,r*.2)*w;P.setXYZ(i,x-x/r*d,y-yy/r*d,z)}continue}
      if(u<338||u>692||v<60||v>882||z>=top||z<hem-8||(Math.abs(x)>23&&z>118))continue;const t=Math.min(1,(top-z)/(top-hem)),k=t*t*(3-2*t);const yy=y+2,r=Math.hypot(x,yy)||1;
      // looser through the body, then the last part comes back in so the hem lies close to the shorts
      const e=Math.max(0,Math.min(1,(t-.55)/.45)),f=k*(1-KP_HEM_IN*e*e*(3-2*e));// the bottom edge is level all the way round (the user, 2026-11-28: "straighten the bottom end of the t shirt"): the model's
      // own hem is 3 cm higher at the back than at the front, so each part comes down by what its own piece of the hem needs to reach
      // the lowest (hemUp: read from the hem itself, round the body)
      const lift=KP_HEM_LEVEL?hemUp(x,y):0;P.setXYZ(i,x+x/r*side*f,y+yy/r*fb*f,z-((drop||0)+lift)*k);
      // the outside of the shirt keeps facing outwards right down to the hem: the model's smooth shading turned its last
      // rows down towards the lip under the hem, which drew the hem as if it curled in under the waistband
      if(B&&v>112&&v<822&&z<hem+14&&B[i*3+2]<0){const w=Math.min(1,(hem+14-z)/8);let nx=B[i*3],ny=B[i*3+1],nz=B[i*3+2]*(1-w);const l=Math.hypot(nx,ny,nz)||1;N.setXYZ(i,nx/l,ny/l,nz/l)}}});
  P.needsUpdate=true;if(N)N.needsUpdate=true}
/* ----- The shirt on the player reads the PES kit sheet point for point (the user, 2026-11-28, from a Kit Man Cal sheet:
   "use this to perfect the 3d model of the player") -----
   The model's own shirt texture is laid out like the PES sheet (back above, front below, sleeves at the sides) but not to
   the same scale: its chest is drawn wider than its waist, its sleeves shorter, and its sleeve tops lie over its shoulders.
   Copying areas of the sheet onto it put the chest logos and the sponsor about 4 cm too high and wrapped the sleeve art
   round three quarters of the arm. So every point of the shirt now has its own place on the sheet (a second set of
   texture coordinates, uv1), worked out once from the model, and the shirt is drawn from the sheet itself:
     body     STRAIGHT, with no stretching (the user, 2026-11-28: "straighten the tshirt design from top to bottom in the
              back and front. no stretching"): one scale across everywhere (KP_PAT.sx, out to the edges of the sheet's
              panels, KP_PAT.max), and one scale down the front and one down the back (KP_PAT.rows: the back hem, the
              back and the front of the neck opening, the front hem). The hems are the sheet's own: the back's fabric starts at row 48 and the front's ends at row 1890, where the collar strip begins (a maker's tag sits about 7 cm above it). Nothing is bent round the neck, the shoulders or
              the armholes; only the strip over the top of the shoulders, between the two edges of the neck opening, has
              a scale of its own, because the model's opening lies in front of its shoulder line.
     sleeves  the cuff is the sheet's cuff (485 / 1563), all the way round the arm (rows 735 to 1165); where a sleeve
              meets the body it takes the body's place on the sheet, so a stripe runs on across the seam
   Shorts and socks stay on the model's own texture (kpTextureArt). */
const KP_PAT={sx:2.5,max:323,backTop:.1,rows:[[113,48],[467,896],[515,1040],[832,1890]],cuff:485,mid:807,half:215,cm:13,sleeve:295,sqK:1,/* sqK: the sleeve's pixels along the arm, times those round it (1: square) */lean:1,/* lean 1: the sleeve never leans to the body's place at the seam, so its squares stay straight all the way up (the user, 2026-12-10: "straiten the squares on the sleeves"; at .5 the upper half bent towards the shoulder) */top:[.9,1.6],shK:1,shDz:1,shOff:3,straight:1,keepTop:0,keepEase:0,/* keepTop 0 (the user, 2026-12-10: "straighten the vertical lines too"): no part at the top keeps the model's own columns */backZ:0,/* backZ: the height of the back's level top (cm; 0: the base of the neck at the back) *//* the shoulders band: scale (times cm), its middle row on the sheet, and from how far off the ridge (cm) it gives way to the back and the front */take:0,turn:42,twist:0};// take: how much of that the body takes (0 none, 1 all; all of it fanned the stripes out on the shoulder); turn: the sleeve's art turned round the arm, in degrees; twist: turned that much more at the cuff than at the seam// top: how far round the arm from its top line (radians) the body takes the sleeve's rows at the seam: all of it, then none// cm: pixels of the sheet to a centimetre; sleeve: how long the sheet's sleeve is, from the cuff
const kpPw=(K,v)=>{let i=1;while(i<K.length-1&&v>K[i][0])i++;const a=K[i-1],b=K[i];return a[1]+(v-a[0])*(b[1]-a[1])/(b[0]-a[0])};
function kpKitUV(mesh,kit){const g=mesh.geometry,U=g.attributes.uv,P=g.attributes.position,A=g.userData.pos0;if(!U||!A||g.index||!KP.T)return;const mats=[].concat(mesh.material);
  const groups=g.userData.groups0=(g.groups.length?g.groups:[{start:0,count:P.count,materialIndex:0}]).map(x=>({start:x.start,count:x.count,materialIndex:x.materialIndex||0}));
  const N=P.count,uu=new Float32Array(N),vv=new Float32Array(N);for(let i=0;i<N;i++){uu[i]=U.getX(i)*1024;vv[i]=(1-U.getY(i))*1024}
  // the texture's islands: triangles joined through the points they share
  const par=new Int32Array(N).map((_,i)=>i),find=a=>{while(par[a]!==a){par[a]=par[par[a]];a=par[a]}return a},seen=new Map(),on=new Uint8Array(N);
  groups.forEach(gr=>{if(!mats[gr.materialIndex]||mats[gr.materialIndex].map!==KP.tex)return;
    for(let i=gr.start;i<gr.start+gr.count;i++){on[i]=1;const k=Math.round(uu[i]*4)*8192+Math.round(vv[i]*4),j=seen.get(k);if(j===undefined)seen.set(k,i);else par[find(i)]=find(j)}
    for(let i=gr.start;i+2<gr.start+gr.count;i+=3){par[find(i+1)]=find(i);par[find(i+2)]=find(i)}});
  const isl=new Map();for(let i=0;i<N;i++){if(!on[i])continue;const r=find(i);let I=isl.get(r);if(!I)isl.set(r,I={a:1e9,b:-1e9,c:1e9,d:-1e9,ix:[]});I.ix.push(i);I.a=Math.min(I.a,uu[i]);I.b=Math.max(I.b,uu[i]);I.c=Math.min(I.c,vv[i]);I.d=Math.max(I.d,vv[i])}
  const L=[...isl.values()],body=L.find(I=>I.a>360&&I.b<662&&I.c<130&&I.d>800);if(!body)return;
  const sleeves=L.filter(I=>I.c>300&&I.d<625&&I.b-I.a>100&&((I.a>265&&I.b<415)||(I.a>610&&I.b<762)));
  const lips=L.filter(I=>I.b-I.a<25&&I.c>75&&I.d>295&&I.d<312&&((I.a>328&&I.b<358)||(I.a>668&&I.b<698)));
  const art=new Float32Array(N*2),kitv=new Uint8Array(N),put=(i,X,Y)=>{art[i*2]=X;art[i*2+1]=Y;kitv[i]=1};
  // The back goes by the player's own height, not by the rows of his texture (the user, 2026-11-28: "make the back side design
  // straight as well"): on the back those rows are not level (at armpit height they sit 4 cm lower in the middle than at the
  // sides), so a level line of the sheet came out peaked. Each point of the back takes the sheet's row for its height, evenly
  // from the hem (row 48) to the back of the neck (row 896); between the armholes the back is a little wider on the sheet
  // (KP_PAT.backTop), as it is on the player, so upright lines stay upright.
  const cx=(body.a+body.b)/2,R=KP_PAT.rows;let zh=1e9,zn=-1e9,fh=1e9,fn=-1e9;body.ix.forEach(i=>{const z=P.getZ(i),c=Math.abs(uu[i]-cx)<4;if(vv[i]<125)zh=Math.min(zh,z);if(c&&vv[i]>460&&vv[i]<470)zn=Math.max(zn,z);
    if(vv[i]>818)fh=Math.min(fh,z);if(c&&vv[i]>511&&vv[i]<519)fn=Math.max(fn,z)});
  // the front the same way (the user: "Yes, level front"): from the bottom of the collar (row 1040) down to the hem (row 1890)
  body.ix.forEach(i=>{const v=vv[i],z=P.getZ(i),back=v<470&&zn>zh,front=v>R[2][0]&&fn>fh;
    const Y=back?R[0][1]+clamp((z-zh)/(zn-zh),0,1)*(R[1][1]-R[0][1]):front?R[2][1]+clamp((fn-z)/(fn-fh),0,1)*(R[3][1]-R[2][1]):kpPw(R,v),k=back?1+KP_PAT.backTop*clamp((v-318)/29,0,1):1;
    put(i,1024+clamp((uu[i]-cx)*KP_PAT.sx*k,-KP_PAT.max,KP_PAT.max),Y)});
  // THE SHOULDERS ARE A STRAIGHT BAND (the user, 2026-12-10: "make the white shape on the shoulders straight"). Over the top of
  // the shoulders the body took its place on the sheet from the rows of the model's own texture, which curve there, so the
  // sheet's shoulder strip (rows 918 to 1018) came out as a bent, pointed shape. Now a point there takes its place from the
  // player himself: across the sheet, how far out from the middle of the neck it is (13 sheet pixels to a centimetre, as the
  // sleeve); down the sheet, how far it is over the top of the shoulder from the shoulder's ridge, towards the back (up the
  // sheet) or the front (down). The band is straight from the neck to the sleeve.
  {const cm=KP_PAT.cm*KP_PAT.shK,ridge=new Map(),wb=new Float32Array(N),bin=x=>Math.max(8,Math.min(26,Math.round(Math.abs(x))))*(x<0?-1:1);let sg=0,Y0=0;
    body.ix.forEach(i=>{const x=P.getX(i),y=P.getY(i),z=P.getZ(i);if(Math.abs(x)<7.5||Math.abs(x)>26.5||Math.abs(y)>9)return;const b=bin(x),q=ridge.get(b);if(!q||z>q.z)ridge.set(b,{y,z})});
    // the ridge is one straight line along the shoulders, front to back where the tops are on the whole (each 1 cm's own top
    // jumped from the front to the back of the shoulder, and the band zigzagged), with its height smoothed from one to the next
    {const ys=[...ridge.values()].map(q=>q.y).sort((a,b)=>a-b),y0=Y0=ys.length?ys[ys.length>>1]:0,sm=new Map();ridge.forEach((q,b)=>{let s=0,n=0;for(let k=-2;k<=2;k++){const r=ridge.get(b+k);if(r){s+=r.z;n++}}sm.set(b,{y:y0,z:s/n})});sm.forEach((q,b)=>ridge.set(b,q))}
    body.ix.forEach(i=>{const x=P.getX(i);if(Math.abs(x)>10&&P.getZ(i)>140)sg+=(art[i*2]-1024)*x});sg=sg<0?-1:1;
    // THE BACK GOES UP TO ONE LEVEL LINE AT THE BASE OF THE NECK, OVER THE TOPS OF THE SHOULDERS (the user, 2026-12-10: "make
    // the whole last upper line 100% straight arm to arm touching the neck across the middle 5 cm of it", and of the choices,
    // "Level at the neck's height"). The neck's base at the back is some 9 cm above the tops of the shoulders at the arms, so
    // a level line there runs above the body further out: the back's rows go by height alone, from the hem (row 48) to row
    // 918 at the neck's base (KP_PAT.backZ, 0 finds it), and the back covers its whole side of the body up to the ridge of
    // the shoulders, where its upper corners run on above the body. The shoulder piece starts at the ridge (row 918) and runs
    // forward at the sheet's own size (13 px to a cm, about 7.7 cm), over the top of the front, which goes on under it. Every
    // triangle an edge crosses takes rows straight from the distance to the ridge at all three corners, so both edges are
    // exactly straight (the ridge is one straight line along the shoulders); only that one ring of the back and the front bends.
    const [,ST,,SHH]=KIT_UV.shoulders,WB=SHH/cm,bX=new Float32Array(N),dd=new Float32Array(N),inB=new Uint8Array(N),has=new Uint8Array(N);
    body.ix.forEach(i=>{const x=P.getX(i),y=P.getY(i),z=P.getZ(i),q=ridge.get(bin(x));if(!q||z<q.z-14)return;
      const dy=y-q.y,d=Math.sign(dy)*Math.hypot(dy,KP_PAT.shDz*Math.max(0,q.z-z));has[i]=1;dd[i]=d-KP_PAT.shOff;bX[i]=1024+sg*x*cm;if(dd[i]<=0&&-dd[i]<=WB)inB[i]=1});
    // LOWER (the user, 2026-12-10: "good but too high, just lower"): the line between the back and the shoulder piece runs
    // KP_PAT.shOff cm behind the ridge, down the back, and the back's level top comes down with it
    const pk=i=>Math.round(P.getX(i)*20)+','+Math.round(P.getY(i)*20)+','+Math.round(P.getZ(i)*20),ring=new Set();
    body.ix.forEach(i=>{if(i%3||!(inB[i]||inB[i+1]||inB[i+2]))return;for(let k=0;k<3;k++)if(!inB[i+k])ring.add(pk(i+k))});
    let zt=-1e9;body.ix.forEach(i=>{if(P.getY(i)>Y0&&Math.abs(P.getX(i))<2.5&&(!has[i]||dd[i]>=0))zt=Math.max(zt,P.getZ(i))});if(KP_PAT.backZ)zt=KP_PAT.backZ;
    const backRow=z=>Math.min(ST-.5,R[0][1]+(z-zh)/((zt-zh)||1)*(ST-R[0][1])),isBack=i=>vv[i]<470||(vv[i]<=R[2][0]&&P.getY(i)>Y0);
    body.ix.forEach(i=>{const rg=has[i]&&ring.has(pk(i));if(inB[i]){art[i*2]=bX[i];art[i*2+1]=ST-dd[i]*cm;wb[i]=1}
      else if(has[i]&&dd[i]>0||zt>zh&&isBack(i)){art[i*2+1]=rg?ST-dd[i]*cm:backRow(P.getZ(i));wb[i]=1}else if(rg)art[i*2+1]=ST-dd[i]*cm});
    // THE BACK'S AND THE FRONT'S SQUARES ARE STRAIGHT (the user, 2026-12-10: "straighten the squares in back on front and keep
    // the skew in the top 5 cm. keep the upper lines untouched"): below the top 5 cm a point's column is its own distance
    // sideways on the player (x, the sheet's pixels to a centimetre fitted to what the model's texture gave across the middle),
    // so upright lines are straight; in the top 5 cm (KP_PAT.keepTop, measured along the skin from the shoulder piece) the
    // columns stay as they were, easing over the next KP_PAT.keepEase cm from one to the other. Rows are not touched.
    {const isF=i=>art[i*2+1]>ST+SHH,top=i=>{if(!has[i])return 99;return isF(i)?-dd[i]-WB:dd[i]},fit={b:[0,0],f:[0,0]};
      body.ix.forEach(i=>{if(inB[i])return;const x=P.getX(i),Y=art[i*2+1];if(Math.abs(x)>12||top(i)<KP_PAT.keepTop+KP_PAT.keepEase||(Y>=ST&&Y<=ST+SHH))return;const f=fit[isF(i)?'f':'b'];f[0]+=(art[i*2]-1024)*x;f[1]+=x*x});
      const kf={b:fit.b[0]/(fit.b[1]||1),f:fit.f[0]/(fit.f[1]||1)};
      if(KP_PAT.straight)body.ix.forEach(i=>{if(inB[i])return;const Y=art[i*2+1];if(Y>=ST&&Y<=ST+SHH)return;const t=top(i);if(KP_PAT.keepTop>0&&t<=KP_PAT.keepTop)return;
        const e=clamp((t-KP_PAT.keepTop)/(KP_PAT.keepEase||1e-6),0,1),w=e*e*(3-2*e),X=1024+clamp(P.getX(i)*kf[isF(i)?'f':'b'],-KP_PAT.max,KP_PAT.max);art[i*2]+=w*(X-art[i*2])})}
    body.ix.forEach(i=>{if(wb[i]>=.999)return;const Y=art[i*2+1],[,T,,H]=KIT_UV.shoulders;if(Y>T-1&&Y<T+H+1)art[i*2+1]=P.getY(i)>Y0?T-1.5:T+H+1.5})}
  sleeves.forEach(I=>{const left=I.a<512,cu=left?I.a:I.b,cX=left?KP_PAT.cuff:2048-KP_PAT.cuff;let lo=1e9,hi=-1e9;I.ix.forEach(i=>{if(Math.abs(uu[i]-cu)<5){lo=Math.min(lo,vv[i]);hi=Math.max(hi,vv[i])}});
    const vm=(lo+hi)/2,kY=KP_PAT.half/((hi-lo)/2||1);
    // ALONG THE ARM THE SLEEVE IS THE SHEET'S OWN SIZE (the user, 2026-12-10: "fix the short sleeves too, it look squeezed and
    // deformed. look at HP logo on the sleeve of Real Madrid 2nd kit"): a point's place is how far it is from the cuff on the
    // player, in centimetres, at the sheet's 13 pixels to one. Before, the sheet between the cuff and the shoulder seam was
    // spread over the whole sleeve by the model's own texture, which drew a round logo near the cuff up to four times as
    // long as it was wide. This model's sleeve is longer than the sheet's, so at the top it runs a few centimetres past the
    // shoulder seam's place on the sheet: a stripe along the shoulder still runs on across the seam.
    let c0=[0,0,0],c1=[0,0,0],n0=0,n1=0;I.ix.forEach(i=>{if(Math.abs(uu[i]-cu)<5){n0++;c0[0]+=P.getX(i);c0[1]+=P.getY(i);c0[2]+=P.getZ(i)}});
    // the seam: the sleeve's points that sit on a point of the body take that point's place on the sheet
    const seam=[];I.ix.forEach(i=>{if(seam.some(s=>Math.abs(s.v-vv[i])<.5&&Math.abs(s.u-uu[i])<.5))return;let best=-1,bd=.09;
      for(const j of body.ix){if((vv[j]<468)!==(vv[i]<vm))continue;const dx=A[j*3]-A[i*3],dy=A[j*3+1]-A[i*3+1],dz=A[j*3+2]-A[i*3+2],d=dx*dx+dy*dy+dz*dz;if(d<bd){bd=d;best=j}}
      if(best>=0){seam.push({v:vv[i],u:uu[i],X:art[best*2],Y:art[best*2+1],i,b:best});n1++;c1[0]+=P.getX(i);c1[1]+=P.getY(i);c1[2]+=P.getZ(i)}});
    seam.sort((a,b)=>a.v-b.v);if(seam.length<4||!n0)return;c0=c0.map(v=>v/n0);c1=c1.map(v=>v/n1);const ax=c1.map((v,j)=>v-c0[j]),al=Math.hypot(...ax)||1,far=i=>Math.max(0,((P.getX(i)-c0[0])*ax[0]+(P.getY(i)-c0[1])*ax[1]+(P.getZ(i)-c0[2])*ax[2])/al);
    seam.forEach(q=>q.t=far(q.i));
    const at=v=>{let k=1;while(k<seam.length-1&&v>seam[k].v)k++;const a=seam[k-1],b=seam[k],t=clamp((v-a.v)/((b.v-a.v)||1),0,1);return{u:a.u+(b.u-a.u)*t,X:a.X+(b.X-a.X)*t,Y:a.Y+(b.Y-a.Y)*t,t:a.t+(b.t-a.t)*t}};
    // round the arm it is the sheet's own size too. The sleeve's top line is the one that meets the body where the body shows
    // the sheet's shoulder line (row KP_PAT.mid), so a stripe along the shoulder runs on down the sleeve. The half of the sleeve
    // nearer the shoulder (from KP_PAT.lean of the way up) leans smoothly towards the body's place at the seam, where this
    // model shows the shoulder's stripes narrower than the sheet draws them. Tried and dropped: leaning evenly all the way
    // (squeezed a sleeve logo sideways), leaning only in the last 6 cm (tangled the stripes), not leaning (the stripes
    // doubled in width at the seam), the middle of the cuff as the top (a step in the stripes).
    // THE SHEET'S MIDDLE ROW IS A STRAIGHT LINE ON THE PLAYER, from one cuff over the shoulders to the other (the user,
    // 2026-12-10: "turn it around the arm to align the 3 white lines. the image takes the shape from one end of one hand to
    // the other end of the other hand straight across the shoulders"): round the arm a point's place is its real angle round
    // the arm, counted from the line that runs straight down the arm from where the body shows the middle row at the seam.
    // The model's own texture, used before, lies about 4 cm further forward at the cuff than at the shoulder.
    const bk=j=>Math.round(uu[j]*4)*8192+Math.round(vv[j]*4);
    const A1=ax.map(v=>v/al),e1r=[-A1[2]*A1[0],-A1[2]*A1[1],1-A1[2]*A1[2]],l1=Math.hypot(...e1r)||1,e1=e1r.map(v=>v/l1),e2=[A1[1]*e1[2]-A1[2]*e1[1],A1[2]*e1[0]-A1[0]*e1[2],A1[0]*e1[1]-A1[1]*e1[0]];
    const ang=(x,y,z)=>{const r=[x-c0[0],y-c0[1],z-c0[2]];return Math.atan2(r[0]*e2[0]+r[1]*e2[1]+r[2]*e2[2],r[0]*e1[0]+r[1]*e1[1]+r[2]*e1[2])},turn=a=>Math.atan2(Math.sin(a),Math.cos(a));
    let top=vm,th0=0;for(let k=1;k<seam.length;k++){const a=seam[k-1],b=seam[k];if((a.Y-KP_PAT.mid)*(b.Y-KP_PAT.mid)<=0&&a.Y!==b.Y&&Math.abs((a.v+b.v)/2-vm)<(hi-lo)/4){const w=(KP_PAT.mid-a.Y)/(b.Y-a.Y);top=a.v+(b.v-a.v)*w;th0=ang(...[0,1,2].map(j=>{const g=j?(j<2?'getY':'getZ'):'getX';return P[g](a.i)+(P[g](b.i)-P[g](a.i))*w}));break}}
    // which way round the arm the sheet runs (towards the front is down the sheet), read off the model's own texture
    let sg=0;I.ix.forEach(i=>{const r=turn(ang(P.getX(i),P.getY(i),P.getZ(i))-th0);if(Math.abs(r)<1.5)sg+=Math.sign((vv[i]-top)*r)});sg=sg<0?-1:1;
    const raw=i=>{let r=turn(ang(P.getX(i),P.getY(i),P.getZ(i))-th0);const e=sg*Math.sign(vv[i]-top);/* under the arm, where the art's two edges meet, a point is on the side its own patch is on */if(Math.abs(r)>Math.PI/2&&Math.abs(vv[i]-top)>(hi-lo)/4&&Math.sign(r)!==e)r+=e*2*Math.PI;return sg*r};
    // THE SLEEVE GOES ROUND THE WHOLE ARM AND ITS TWO EDGES MEET IN THE ARMPIT (the user, 2026-12-10: "make the sleeves wrap around
    // the whole arm and meet in the armpit"): the top line of the arm is the sheet's row KP_PAT.mid, and going round the arm
    // either way the sleeve's piece runs out to its own top and bottom edges (KIT_UV) exactly under the arm
    const [,SY,,SH]=KIT_UV[left?'sleeveL':'sleeveR'],round=r=>{r=clamp(r,-Math.PI,Math.PI);return r<0?r/Math.PI*(KP_PAT.mid-SY-1):r/Math.PI*(SY+SH-1-KP_PAT.mid)};
    // the body's place at the seam is looked up by that same angle (by the model's texture it was 4 cm out at the cuff, and the
    // stripes bent on their way to the seam): the line straight down the arm from the body's middle row keeps the middle row
    // AT THE TOP OF THE SHOULDER THE BODY TAKES THE SLEEVE'S PLACE ON THE SHEET, not the other way round (the user, 2026-12-10,
    // of the three shoulder stripes after the sleeve was turned: "still. nothing changed"): the body's two points at the top of
    // the seam had rows of the back and of the front (790 and 1017, 5 cm apart on the player), so the stripes were pinched to
    // a third of their width right at the seam. Those points now have the rows the sleeve has there, so the stripes cross
    // the seam at the sheet's own width; round towards the armpit the body keeps its own rows.
    seam.forEach(q=>{const r=raw(q.i),w0=clamp((Math.abs(r)-KP_PAT.top[0])/(KP_PAT.top[1]-KP_PAT.top[0]),0,1),w=(1-w0*w0*(3-2*w0))*KP_PAT.take;if(w<=0)return;const Y=q.Y+w*(KP_PAT.mid+round(r+KP_PAT.turn*Math.PI/180)-q.Y),k=bk(q.b);
      body.ix.forEach(j=>{if(bk(j)===k)art[j*2+1]=Y});q.Y=Y});
    // SQUARES STAY SQUARE ON THE SLEEVE (the user, 2026-12-10: "make the grid squares on the sleeves square"): round the arm the
    // sleeve's whole piece goes once round (SH pixels for the arm's girth there), so along the arm it takes the same pixels to
    // a centimetre: the arm's girth is measured every centimetre from the cuff (the middle of its points' distances from the
    // arm's line), and a point's place along the sheet is the sum of those, from the cuff up to it
    const rad=i=>{const v=[P.getX(i)-c0[0],P.getY(i)-c0[1],P.getZ(i)-c0[2]],t=v[0]*A1[0]+v[1]*A1[1]+v[2]*A1[2];return Math.hypot(v[0]-t*A1[0],v[1]-t*A1[1],v[2]-t*A1[2])};
    const RB=[];I.ix.forEach(i=>{const b=Math.round(far(i));(RB[b]=RB[b]||[]).push(rad(i))});
    const GR=[];for(let b=0;b<RB.length;b++){const a=RB[b];GR[b]=a&&a.length?a.sort((x,y)=>x-y)[a.length>>1]:(GR[b-1]||5)}
    const KB=GR.map((r,b)=>{let s=0,n=0;for(let k=-1;k<=1;k++)if(GR[b+k]){s+=GR[b+k];n++}return (SH-2)/(2*Math.PI*(s/n||5))*KP_PAT.sqK}),CB=[0];for(let b=1;b<=KB.length;b++)CB[b]=CB[b-1]+(KB[b-1]+(KB[b]||KB[b-1]))/2;
    const along=d=>{const b=Math.max(0,Math.floor(d)),w=d-b;if(b>=CB.length-1)return CB[CB.length-1]+(d-(CB.length-1))*(KB[KB.length-1]||KP_PAT.cm);return CB[b]+(CB[b+1]-CB[b])*w};
    const ring=seam.map(q=>({r:raw(q.i),Y:q.Y,t:q.t})).sort((a,b)=>a.r-b.r),atR=r=>{let k=1;while(k<ring.length-1&&r>ring[k].r)k++;const a=ring[k-1],b=ring[k],w=clamp((r-a.r)/((b.r-a.r)||1),0,1);return{Y:a.Y+(b.Y-a.Y)*w,t:a.t+(b.t-a.t)*w}};
    I.ix.forEach(i=>{const r=raw(i),B=atR(r),d=far(i),q=KP_PAT.lean>=1?0:clamp((d/(B.t||1)-KP_PAT.lean)/(1-KP_PAT.lean),0,1),e=clamp((Math.abs(r)-KP_PAT.top[0])/((KP_PAT.top[1]-KP_PAT.top[0])||1),0,1),/* only over the top of the arm: underneath, the sleeve keeps its own place all the way to the armpit */f=q*q*(3-2*q)*(1-e*e*(3-2*e)),Yc=KP_PAT.mid+round(r+(KP_PAT.turn+KP_PAT.twist*(1-clamp(d/(B.t||1),0,1)))*Math.PI/180);put(i,cX+(left?1:-1)*Math.min(along(d),KP_PAT.sleeve),Yc+f*(B.Y-Yc))})});
  // the edge of the neck opening, in order round the neck: the collar is drawn along it (kpCollar)
  {const cnt=new Map(),key=i=>Math.round(uu[i]*4)*8192+Math.round(vv[i]*4),inN=i=>uu[i]>465&&uu[i]<560&&vv[i]>455&&vv[i]<525,T3=new Set(body.ix);
    for(let i=0;i+2<N;i+=3){if(!T3.has(i))continue;[[i,i+1],[i+1,i+2],[i+2,i]].forEach(([a,b])=>{const ka=key(a),kb=key(b),k=ka<kb?ka+'|'+kb:kb+'|'+ka,e=cnt.get(k);if(e)e.n++;else cnt.set(k,{n:1,a,b})})}
    const pts=new Map();cnt.forEach(e=>{if(e.n===1&&inN(e.a)&&inN(e.b))[e.a,e.b].forEach(i=>pts.set(key(i),i))});const E=[...pts.values()];KP.collar=null;
    if(E.length>=6){const n=E.length,c=E.reduce((a,i)=>[a[0]+art[i*2]/n,a[1]+art[i*2+1]/n],[0,0]),ang=i=>Math.atan2(art[i*2+1]-c[1],art[i*2]-c[0]);E.sort((a,b)=>ang(a)-ang(b));
      // round the opening from the middle of the back (the top of the opening on the sheet), by the sheet's left to the front
      let s=0;E.forEach((i,k)=>{const y=art[i*2+1],x=Math.abs(art[i*2]-c[0]);if(y<c[1]&&x<Math.abs(art[E[s]*2]-c[0])||art[E[s]*2+1]>=c[1])s=k});
      let R3=E.map((_,k)=>{const i=E[((s-k)%n+n)%n];return[P.getX(i),P.getY(i),P.getZ(i)]});
      // THE COLLAR IS ROUND ON THE PLAYER, NOT ON THE SHEET (the user, 2026-12-10: "the collar still doesn't look round"): the edge
      // of the opening is taken as it lies on him, its corners rounded off, and every point of the shirt near it is given how
      // far it is from that line (centimetres) and how far round the neck (0 to 1). kpCollar draws the piece by those two.
      for(let r=0;r<2;r++)R3=R3.flatMap((p,k)=>{const q=R3[(k+1)%R3.length];return[[0,1,2].map(j=>p[j]*.75+q[j]*.25),[0,1,2].map(j=>p[j]*.25+q[j]*.75)]});
      const m=R3.length,len=R3.map((p,k)=>Math.hypot(...[0,1,2].map(j=>R3[(k+1)%m][j]-p[j]))),cum=[0];len.forEach((l,k)=>cum.push(cum[k]+l));const T=cum[m]||1,zl=Math.min(...R3.map(p=>p[2]))-14;
      const near=([x,y,z])=>{if(z<zl)return null;let bd=1e9,bu=0;
        for(let k=0;k<m;k++){const a=R3[k],q=R3[(k+1)%m],ex=q[0]-a[0],ey=q[1]-a[1],ez=q[2]-a[2],t=clamp(((x-a[0])*ex+(y-a[1])*ey+(z-a[2])*ez)/((len[k]*len[k])||1),0,1),d=Math.hypot(x-a[0]-ex*t,y-a[1]-ey*t,z-a[2]-ez*t);if(d<bd){bd=d;bu=(cum[k]+len[k]*t)/T}}
        return bd<14?[bu,bd]:null};
      // a patch of the shirt is cut into 16 smaller ones first: the distance from a curved line is not even across a big patch,
      // and the band's outer edge came out in scallops
      const tris=[],mid=(a,b)=>a.map((v,j)=>(v+b[j])/2),cut=(q,g,lv)=>{const t=q.map(near);if(t.some(v=>!v)||Math.min(t[0][1],t[1][1],t[2][1])>KP_COLLAR[1])return;
        if(lv){const q2=[mid(q[0],q[1]),mid(q[1],q[2]),mid(q[2],q[0])],g2=[mid(g[0],g[1]),mid(g[1],g[2]),mid(g[2],g[0])];
          [[0,0,2],[1,1,0],[2,2,1]].forEach(([c,a,b])=>cut([q[c],q2[a],q2[b]],[g[c],g2[a],g2[b]],lv-1));cut(q2,g2,lv-1);return}
        const wrap=Math.max(t[0][0],t[1][0],t[2][0])-Math.min(t[0][0],t[1][0],t[2][0])>.5;// a patch across the join at the back of the neck
        tris.push({p:g,t:t.map(v=>[wrap&&v[0]<.5?v[0]+1:v[0],v[1]])})};
      for(let i=0;i+2<N;i+=3){if(!T3.has(i))continue;const J=[i,i+1,i+2];cut(J.map(j=>[P.getX(j),P.getY(j),P.getZ(j)]),J.map(j=>[art[j*2],art[j*2+1]]),2)}
      if(tris.length)KP.collar=tris}}
  // the inside of a cuff: the cuff's own colour
  lips.forEach(I=>{const left=I.a<512;I.ix.forEach(i=>put(i,left?KP_PAT.cuff+8:2048-KP_PAT.cuff-8,KP_PAT.mid))});
  const uv1=new Float32Array(N*2);for(let i=0;i<N;i++){uv1[i*2]=art[i*2]/2048;uv1[i*2+1]=1-art[i*2+1]/2048}g.setAttribute('uv1',new KP.T.BufferAttribute(uv1,2));
  // the shirt's triangles become a group of their own, drawn with the kit sheet
  const order=[],shirt=[],out=[];groups.forEach(gr=>{const s0=order.length;for(let i=gr.start;i+2<gr.start+gr.count;i+=3)(kitv[i]&&kitv[i+1]&&kitv[i+2]?shirt:order).push(i,i+1,i+2);if(order.length>s0)out.push([s0,order.length-s0,gr.materialIndex])});
  if(!shirt.length)return;g.setIndex(new KP.T.BufferAttribute(new Uint32Array(order.concat(shirt)),1));g.clearGroups();out.forEach(x=>g.addGroup(x[0],x[1],x[2]));g.addGroup(order.length,shirt.length,mats.length);mesh.material=mats.concat(kit)}
/* ----- Kit designer artwork: the kit's image itself (PES 2021 kit layout, 2048 px), edited in place -----
   The artwork starts from the kit's saved image, or is drawn from the designer's colours when the kit has none (or when the
   user chooses to). Imported elements (a sponsor logo, a maker's mark, any image) are layers on top: moved, resized and
   turned on the sheet, and shown on the 3D player as they change. "Save and replace" flattens the artwork into a new kit
   image for the kit; "Export" downloads it. Nothing is stored until then. */
const KA={key:'',mode:'',base:null,imgId:null,flat:null,layers:[],sel:null,guides:true,drag:null,job:0,codes:null};
const kaKey=o=>o.teamId+':'+o.i;
const kaKit=o=>{const t=S.teams[o.teamId];return t&&t.kits&&t.kits[o.i]||null};
const kaLayer=()=>KA.layers.find(l=>l.id===KA.sel)||null;
async function kaEnsure(o){const job=++KA.job;const key=kaKey(o),k=kaKit(o),has=!!(k&&k.img&&S.images[k.img]);
  if(KA.key!==key){KA.key=key;KA.layers=[];KA.sel=null;KA.mode=has?'image':'colours';KA.base=null;KA.imgId=null}
  if(KA.mode==='image'&&!has)KA.mode='colours';
  try{
    if(KA.mode==='image'){if(!KA.base||KA.imgId!==k.img){const b=await Store.getBlob(S.images[k.img].ref);if(job!==KA.job)return;if(!b)throw new Error('the kit image could not be read');
        const u=URL.createObjectURL(b);let im;try{im=await loadImage(u)}finally{URL.revokeObjectURL(u)}if(job!==KA.job)return;
        const c=document.createElement('canvas');c.width=c.height=2048;c.getContext('2d').drawImage(im,0,0,2048,2048);KA.base=c;KA.imgId=k.img}}
    else{const c=await kitTextureCanvas(S.teams[o.teamId],{shirt:o.shirt,second:o.second,shorts:o.shorts,socks:o.socks,sponsor:o.sponsor,numberColor:o.numberColor,design:{pattern:o.pattern,n:o.n,trim:o.trim,sponsorColor:o.sponsorColor}});if(job!==KA.job)return;KA.base=c;KA.imgId=null}
  }catch(e){if(job!==KA.job)return;console.error(e);if(KA.mode==='image'){KA.mode='colours';toast('The kit image could not be opened: '+e.message+'. Showing the colours instead.','err');return kaEnsure(o)}}
  KA.codes=KA.mode==='image'&&KA.base?kitCodes(KA.base):null;kaCodesShow();kaCompose()}
// the settings written on the sheet for the game (kitCodes, app-images.js), under the artwork
function kaCodesHTML(){const c=KA.codes,k=K3.o&&kaKit(K3.o);if(!c)return'';const sw=a=>a?`<span style="display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid var(--line);vertical-align:-2px;background:${kitCodeHex(a)}"></span> `:'';
  const same=k&&k.codes&&JSON.stringify(k.codes)===JSON.stringify(c);
  return `<div class="small" style="margin-top:10px"><b>Written on the sheet for PES 2021:</b> ${[c.jersey&&sw(c.jersey)+'shirt colour R '+c.jersey[0]+', G '+c.jersey[1]+', B '+c.jersey[2],c.collar&&'collar '+c.collar,c.shorts&&sw(c.shorts)+'shorts colour R '+c.shorts[0]+', G '+c.shorts[1]+', B '+c.shorts[2]].filter(Boolean).join(' · ')}.
    <span class="muted">These are the kit's settings in the game's Edit mode (colours 0 to 63).</span> ${k?(same?'<span class="muted">Kept with this kit.</span>':'<button class="sm" data-act="kaCodes">Keep with this kit</button>'):''}</div>`}
function kaCodesShow(){const p=$('#ka-codes');if(p)p.innerHTML=kaCodesHTML()}
ACT.kaCodes=()=>{const o=S.ui.kit,t=o&&S.teams[o.teamId],k=o&&kaKit(o);if(!t||!k||!KA.codes){toast('Pick a team and a kit first','err');return}k.codes=KA.codes;saveTeam(t);toast('Kept with '+kaName(o)+': '+kitCodeText(KA.codes),'ok');kaCodesShow()};
// base + layers -> the flat artwork, then the sheet and the 3D player are redrawn
function kaCompose(){if(!KA.base)return;const c=KA.flat||(KA.flat=document.createElement('canvas'));if(c.width!==2048)c.width=c.height=2048;const x=c.getContext('2d');
  x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,2048,2048);x.drawImage(KA.base,0,0,2048,2048);x.imageSmoothingQuality='high';
  KA.layers.forEach(L=>{x.save();x.translate(L.x,L.y);x.rotate(L.rot*Math.PI/180);x.globalAlpha=L.alpha;x.drawImage(L.img,-L.w/2,-L.h/2,L.w,L.h);x.restore()});
  kaPaint();if(K3.o)k3Draw(K3.o,K3.em)}
const KA_AREAS=[['back','Back'],['front','Front'],['sleeveL','Short sleeve'],['sleeveR','Short sleeve'],['longL','Long sleeve'],['longR','Long sleeve'],['socksL','Sock'],['socksR','Sock'],['shortsL','Shorts, left'],['shortsR','Shorts, right'],['collar','Collar'],['shoulders','Shoulders'],['captain','Captain']];
function kaPaint(){const c=$('#kit-art');if(!c||!KA.flat)return;const x=c.getContext('2d'),s=c.width/2048;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.drawImage(KA.flat,0,0,c.width,c.height);
  if(KA.guides){x.lineWidth=1.5;x.font='600 13px Barlow, sans-serif';x.textBaseline='top';KA_AREAS.forEach(([r,l])=>{const [X,Y,W,H]=KIT_UV[r];x.strokeStyle='rgba(0,0,0,.55)';x.setLineDash([6,4]);x.strokeRect(X*s+.5,Y*s+.5,W*s,H*s);x.strokeStyle='rgba(255,255,255,.8)';x.lineDashOffset=5;x.strokeRect(X*s+.5,Y*s+.5,W*s,H*s);x.lineDashOffset=0;x.setLineDash([]);
      const tw=x.measureText(l).width;x.fillStyle='rgba(0,0,0,.6)';x.fillRect(X*s+4,Y*s+4,tw+8,18);x.fillStyle='#fff';x.fillText(l,X*s+8,Y*s+6)})}
  const L=kaLayer();if(L){x.save();x.translate(L.x*s,L.y*s);x.rotate(L.rot*Math.PI/180);x.strokeStyle='#3ea6ff';x.lineWidth=2;x.strokeRect(-L.w*s/2,-L.h*s/2,L.w*s,L.h*s);x.fillStyle='#3ea6ff';x.fillRect(L.w*s/2-7,L.h*s/2-7,14,14);x.restore()}}
// the selected element's controls (drawn without redrawing the page, so the canvases stay)
function kaPanelHTML(){const L=kaLayer();if(!KA.layers.length)return '<p class="small muted" style="margin:8px 0 0">No added elements yet. Add a sponsor logo, a maker\'s mark or any image, then drag it into place on the sheet.</p>';
  return `<div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">${KA.layers.map(l=>`<button type="button" class="chip ${l.id===KA.sel?'on':''}" data-act="kaSel" data-id="${l.id}">${esc(l.name)}</button>`).join('')}</div>
  ${L?`<div class="grid g2" style="gap:8px;margin-top:8px"><label class="f">Size<input type="range" min="20" max="1400" value="${Math.round(L.w)}" data-in="kaL" data-k="w" aria-label="Size of ${esc(L.name)}"></label>
    <label class="f">Turn<input type="range" min="-180" max="180" value="${L.rot}" data-in="kaL" data-k="rot" aria-label="Turn ${esc(L.name)}"></label>
    <label class="f">See-through<input type="range" min="10" max="100" value="${Math.round(L.alpha*100)}" data-in="kaL" data-k="alpha" aria-label="Opacity of ${esc(L.name)}"></label>
    <div class="row" style="align-items:end;gap:6px"><button class="sm" data-act="kaPut" data-to="front">Centre on front</button><button class="sm" data-act="kaPut" data-to="back">On back</button><button class="sm ghost" data-act="kaTop">Bring to top</button><button class="sm ghost danger" data-act="kaDel">Remove</button></div></div>`
    :'<p class="small muted" style="margin:8px 0 0">Tap an element on the sheet, or its name above, to move, resize or turn it.</p>'}`}
function kaPanel(){const p=$('#ka-panel');if(p)p.innerHTML=kaPanelHTML()}
function kaAdd(img,name,at){const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;const w=Math.min(300,iw)||200;const [X,Y,W,H]=KIT_UV[at||'front'];
  const L={id:uid(),img,name:String(name||'image').replace(/\.[a-z0-9]+$/i,'').slice(0,24),x:X+W/2,y:Y+H*.3,w,h:w*ih/iw,rot:0,alpha:1,ar:ih/iw};KA.layers.push(L);KA.sel=L.id;kaCompose();kaPanel()}
document.addEventListener('change',async e=>{if(!e.target||e.target.id!=='ka-file')return;const fs=[...e.target.files];e.target.value='';
  for(const f of fs){try{const u=URL.createObjectURL(f);const im=await loadImage(u);kaAdd(im,f.name)}catch(err){toast(f.name+' could not be read as an image','err')}}});
ACT.kaCrest=async()=>{const o=S.ui.kit,t=o&&S.teams[o.teamId];const em=t&&await kitCrest(t);if(!em){toast('This team has no crest image yet','err');return}kaAdd(em,'Crest')};
ACT.kaSel=el=>{KA.sel=el.dataset.id;kaPaint();kaPanel()};
ACT.kaDel=()=>{KA.layers=KA.layers.filter(l=>l.id!==KA.sel);KA.sel=null;kaCompose();kaPanel()};
ACT.kaTop=()=>{const L=kaLayer();if(!L)return;KA.layers=KA.layers.filter(l=>l!==L).concat(L);kaCompose();kaPanel()};
ACT.kaPut=el=>{const L=kaLayer();if(!L)return;const [X,Y,W,H]=KIT_UV[el.dataset.to];L.x=X+W/2;L.y=el.dataset.to==='back'?Y+H*.55:Y+H*.3;L.rot=el.dataset.to==='back'?180:0;kaCompose();kaPanel()};
ACT.kaGuides=el=>{KA.guides=el.checked;kaPaint()};
ACT.kaMode=el=>{KA.mode=el.dataset.v;KA.base=null;KA.imgId=null;if(S.ui.kit)kaEnsure(S.ui.kit);S.ui.keepScroll=true;rerender()};
IN.kaL=el=>{const L=kaLayer();if(!L)return;const k=el.dataset.k,v=+el.value;if(k==='w'){L.w=v;L.h=v*L.ar}else if(k==='rot')L.rot=v;else L.alpha=v/100;kaCompose()};
// dragging on the sheet: an element moves; its corner handle resizes it
const kaPt=(c,e)=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*2048,(e.clientY-r.top)/r.height*2048]};
const kaLocal=(L,p)=>{const a=-L.rot*Math.PI/180,dx=p[0]-L.x,dy=p[1]-L.y;return[dx*Math.cos(a)-dy*Math.sin(a),dx*Math.sin(a)+dy*Math.cos(a)]};
document.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('#kit-art');if(!c)return;const p=kaPt(c,e);const sel=kaLayer();let hit=null,mode='move';
  if(sel){const q=kaLocal(sel,p);if(Math.abs(q[0]-sel.w/2)<36&&Math.abs(q[1]-sel.h/2)<36){hit=sel;mode='size'}}
  if(!hit)for(let i=KA.layers.length-1;i>=0;i--){const L=KA.layers[i],q=kaLocal(L,p);if(Math.abs(q[0])<=L.w/2+10&&Math.abs(q[1])<=L.h/2+10){hit=L;break}}
  const was=KA.sel;KA.sel=hit?hit.id:null;if(hit){KA.drag={id:hit.id,mode,p,x:hit.x,y:hit.y,w:hit.w,d:Math.hypot(p[0]-hit.x,p[1]-hit.y)||1,pid:e.pointerId};try{c.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()}
  kaPaint();if(was!==KA.sel)kaPanel()});
document.addEventListener('pointermove',e=>{const d=KA.drag;if(!d||e.pointerId!==d.pid)return;const c=$('#kit-art'),L=KA.layers.find(l=>l.id===d.id);if(!c||!L)return;const p=kaPt(c,e);
  if(d.mode==='move'){L.x=clamp(d.x+p[0]-d.p[0],0,2048);L.y=clamp(d.y+p[1]-d.p[1],0,2048)}else{L.w=clamp(d.w*Math.hypot(p[0]-L.x,p[1]-L.y)/d.d,20,1800);L.h=L.w*L.ar}kaCompose()});
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,()=>{if(!KA.drag)return;const sz=KA.drag.mode==='size';KA.drag=null;if(sz)kaPanel()}));
async function kaBlob(){const k=K3.o&&kaKit(K3.o);const im=k&&k.img&&S.images[k.img];const size=clamp(KA.mode==='image'&&im&&im.w===im.h&&im.w?im.w:(S.settings.sizes.kit||2048),64,2048);
  if(size===2048)return canvasBlob(KA.flat);const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(KA.flat,0,0,size,size);return canvasBlob(c)}
const kaName=o=>{const t=S.teams[o.teamId],k=kaKit(o);return (t?t.name+' ':'')+(k?k.slot:'kit')};
ACT.kaSave=async()=>{const o=S.ui.kit,t=o&&S.teams[o.teamId],k=o&&kaKit(o);if(!t||!k||!KA.flat){toast('Pick a team and a kit first','err');return}
  if(!await ask('Save and replace the kit image?',`<b>${esc(kaName(o))}</b> will use this artwork${KA.layers.length?', with its '+KA.layers.length+' added element'+(KA.layers.length===1?'':'s')+' made part of the image':''}. ${k.img&&S.images[k.img]?'The image it has now stays in the image library, so you can put it back.':''}`,'Save and replace'))return;
  try{await miniBusy('Saving the kit image…',async()=>{const b=await kaBlob();const rec=await addImageFromBlob(b,'kit',kaName(o));assignImage('kit:'+t.id+':'+o.i,rec.id);
      const c=document.createElement('canvas');c.width=c.height=2048;c.getContext('2d').drawImage(KA.flat,0,0);KA.base=c;KA.imgId=rec.id;KA.mode='image';KA.layers=[];KA.sel=null;o.img=rec.id});toast('Saved: '+kaName(o)+' now uses this image','ok');rerender()}
  catch(e){toast('Not saved: '+e.message,'err')}};
ACT.kaExport=async()=>{const o=S.ui.kit;if(!o||!KA.flat)return;try{const b=await kaBlob();const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=kaName(o).replace(/[^\w .-]+/g,'_')+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}catch(e){toast('Export failed: '+e.message,'err')}};
/* The collar is its own piece of the sheet: the strip under the front (KIT_UV.collar; the user, 2026-11-28: "the collar line
   color and type is drawn in to bottom of image"; 2026-12-10: "make the collar read its piece from the image and apply properly
   around the neck"). The whole piece is read, every row from its own left end to its own right end (a maker may draw it
   tapered: kpCollarPiece), and laid ONCE round the neck opening: its middle at the middle of the BACK, its two ends meeting at
   the middle of the front (seen in the game, docs/GAME_TESTS.md 58, 11 December 2026: a block painted on the middle of the
   piece showed at the back of the neck; before that the preview had it the other way round), its bottom row at the edge of the opening and its top row where the collar meets the shirt. It is
   a band of one width ON THE PLAYER (kpKitUV works out, for every point of the shirt near the opening, how far it is from
   the edge and how far round the neck: KP.collar), so it comes out round whatever shape that band has on the sheet. It lies
   over whatever the sheet has there, so the opening cuts the design without moving it. */
let KP_COLLAR=[.4,1.55];// where the collar band lies on the player, in centimetres out from the edge of the neck opening: the very edge is drawn in against the neck, so the piece starts a little out from it
function kpCollarPiece(art){const [sx,sy,sw,sh]=KIT_UV.collar,M=12,W=sw+2*M,max=Math.round(sw*.15);let d;try{d=art.getContext('2d').getImageData(sx-M,sy,W,sh).data}catch(e){return null}
  const far=(i,j)=>Math.abs(d[i]-d[j])+Math.abs(d[i+1]-d[j+1])+Math.abs(d[i+2]-d[j+2])>60,c=document.createElement('canvas');c.width=sw;c.height=sh;const k=c.getContext('2d');
  // a row ends where it stops looking like the sheet beside the piece; a row that looks like it all along is the whole width
  for(let y=0;y<sh;y++){const r=y*W*4,lo=r+8,ro=r+(W-3)*4;let l=M,q=W-M-1;while(l<M+max&&!far(r+l*4,lo))l++;if(l>=M+max)l=M;while(q>W-M-1-max&&!far(r+q*4,ro))q--;if(q<=W-M-1-max)q=W-M-1;
    k.drawImage(art,sx-M+l,sy+y,q-l+1,1,0,y,sw,1)}
  return c}
// one three-cornered patch of a picture, drawn so that its corners t land on the corners p
function kpTri(k,img,p,t){const [[x0,y0],[x1,y1],[x2,y2]]=p,[[u0,v0],[u1,v1],[u2,v2]]=t,den=(u1-u0)*(v2-v0)-(u2-u0)*(v1-v0);if(Math.abs(den)<1e-6)return;
  const a=((x1-x0)*(v2-v0)-(x2-x0)*(v1-v0))/den,b=((y1-y0)*(v2-v0)-(y2-y0)*(v1-v0))/den,c=((x2-x0)*(u1-u0)-(x1-x0)*(u2-u0))/den,e=((y2-y0)*(u1-u0)-(y1-y0)*(u2-u0))/den;
  const gx=(x0+x1+x2)/3,gy=(y0+y1+y2)/3,out=([x,y])=>{const l=Math.hypot(x-gx,y-gy)||1;return[x+(x-gx)/l*.9,y+(y-gy)/l*.9]};// a hair bigger, so no line shows between two patches
  k.save();k.beginPath();p.map(out).forEach((q,i)=>i?k.lineTo(q[0],q[1]):k.moveTo(q[0],q[1]));k.closePath();k.clip();k.setTransform(a,b,c,e,x0-a*u0-c*v0,y0-b*u0-e*v0);k.drawImage(img,0,0);k.restore()}
function kpCollar(k,art){const C=KP.collar;if(!C)return;const src=kpCollarPiece(art);if(!src)return;const sw=src.width,sh=src.height,[E,W]=KP_COLLAR,TOP=Math.ceil(sh*(14-W)/(W-E))+4,BOT=Math.ceil(sh*E/(W-E))+4;
  // the piece twice side by side (u runs from the middle of the back, so half a piece on: the join of its two ends is at the front), nothing above it (the shirt shows beyond the band)
  // and its bottom row again below it (the edge itself never shows the sheet under it)
  const c=document.createElement('canvas');c.width=sw*2;c.height=TOP+sh+BOT;const x=c.getContext('2d');[0,sw].forEach(X=>{x.drawImage(src,X,TOP);x.drawImage(src,0,sh-1,sw,1,X,TOP+sh,sw,BOT)});
  const y=d=>TOP+sh*(1-(d-E)/(W-E));C.forEach(T=>kpTri(k,c,T.p,T.t.map(([u,d])=>[(u+.5)*sw,y(d)])));k.setTransform(1,0,0,1,0,0)}
// the artwork on the realistic player: the shirt is drawn from the sheet itself (kpKitUV); the shorts and socks go to their
// places on his body texture.
// The PES 2021 kit sheet (2048 px), as the user set out on 2026-11-20 from a real kit:
//  - middle column: the back above the neck opening (upside down, its hem at the top) and the front below it;
//  - the band left and right of the neck opening: the shoulders, running out and down into the SHORT sleeves;
//  - the bar under the front: the colour of the bottom (inside) of the shirt;
//  - top left and right: the LONG sleeves, worn over the short ones in cold-weather games (not on this player);
//  - top left corner strip: the captain's armband (not shown on this player);
//  - the sides: socks;
//  - bottom corners: the left and the right leg of the shorts, each lying on its side: the waistband runs down the edge
//    nearest the middle of the sheet, the hem down the outer edge, and the seam across the middle is the side seam, so a
//    logo drawn beside it is turned a quarter on the sheet and stands upright at the player's side.
function kpTextureArt(art,o){const x=KP.x;if(!x)return;const F='"Barlow Condensed", sans-serif';x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.imageSmoothingQuality='high';x.drawImage(KP.base,0,0,1024,1024);
  const U=KIT_UV;const put=(r,dx,dy,dw,dh)=>{const [X,Y,W,H]=U[r];x.drawImage(art,X,Y,W,H,dx,dy,dw,dh)};
  // shorts: across the sheet is down the leg (waistband at the inner edge), down the sheet is round the leg
  {const sy=1178,sh=704,sw=612;
    x.save();x.beginPath();x.rect(0,0,294,212);x.clip();{const sx=18;x.transform(0,-212/sw,294/sh,0,-294*sy/sh,212*(sx+sw)/sw);x.drawImage(art,0,0)}x.restore();
    x.save();x.beginPath();x.rect(731,0,293,212);x.clip();{const sx=1418;x.transform(0,212/sw,-293/sh,0,731+293+293*sy/sh,-212*sx/sw);x.drawImage(art,0,0)}x.restore()}
  put('socksL',0,322,272,266);put('socksR',752,322,272,266);
  // the shirt: the sheet as it is. The game adds the name and numbers itself; they are shown here as it would: on the
  // back (upside down on the sheet, like the back itself), and on the shorts
  {const k=KP.kx;k.setTransform(1,0,0,1,0,0);k.globalAlpha=1;kpPieces(k,art);if(!KP_PC.bare||KP_PC.back.on){
    k.save();k.translate(1024,0);k.rotate(Math.PI);k.textAlign='center';k.textBaseline='middle';k.fillStyle=o.numberColor;const nm=String(o.shirtName||'').toUpperCase();
    let fs=84;k.font=`700 ${fs}px ${F}`;while(k.measureText(nm).width>440&&fs>18){fs-=2;k.font=`700 ${fs}px ${F}`}k.fillText(nm,0,-KP_BACK[0]);k.font=`800 330px ${F}`;k.fillText(o.number,0,-KP_BACK[1]);k.restore()}KP.ktex.needsUpdate=true}
  x.textAlign='center';x.textBaseline='middle';x.fillStyle=o.numberColor;x.font=`700 ${KP_NUM[2]}px ${F}`;x.fillText(o.number,KP_NUM[0],KP_NUM[1]);
  // the shorts in the shirt's shadow
  if(!KP_PC.bare)[[0,294],[731,293]].forEach(([X,w])=>{const g=x.createLinearGradient(0,0,0,50);g.addColorStop(0,'rgba(0,0,0,.5)');g.addColorStop(.5,'rgba(0,0,0,.18)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X,0,w,50)});
  // the inside of the collar
  x.fillStyle='rgba(10,12,16,.82)';x.beginPath();x.ellipse(511,494,30,20,0,0,7);x.fill();
  KP.tex.needsUpdate=true}
function kpRender(){if(KP.st!=='ready')return;KP.root.rotation.y=K3.yaw;const d=K3.d,p=K3.pitch;KP.cam.position.set(K3.x,K3.y+d*Math.sin(p),d*Math.cos(p));KP.cam.lookAt(K3.x,K3.y,0);KP.r.render(KP.scene,KP.cam)}
// the realistic player takes the simple one's place in the page once he is ready
function kpAttach(){if(KP.st!=='ready')return false;const old=$('#kit-3d');if(old&&old!==KP.cv&&old.parentNode)old.parentNode.replaceChild(KP.cv,old);return !!KP.cv.isConnected}
document.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('#kit-3d,#kit-3d-gl');if(!c)return;K3.drag={x:e.clientX,y:e.clientY,id:e.pointerId};c.style.cursor='grabbing';try{c.setPointerCapture(e.pointerId)}catch(_){}});
document.addEventListener('pointermove',e=>{const d=K3.drag;if(!d||e.pointerId!==d.id)return;K3.yaw+=(e.clientX-d.x)*.012;K3.pitch=clamp(K3.pitch+(e.clientY-d.y)*.006,-.15,Math.max(.5,K3.pitch));/* a view from above, set in the 3D player settings, is kept */d.x=e.clientX;d.y=e.clientY;k3Turn()});
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,()=>{if(!K3.drag)return;K3.drag=null;const c=k3Cv();if(c)c.style.cursor='grab'}));
document.addEventListener('keydown',e=>{if(!e.target||!/^kit-3d(-gl)?$/.test(e.target.id||''))return;const k=e.key;if(e.ctrlKey||e.metaKey||e.altKey)return;
  // + and - zoom, the arrows move him in the picture, Shift with left or right turns him (the user, 2026-12-10: "let me zoom in and out using + and -, and move the object using arrows")
  const st=K3.d*.03;if(k==='+'||k==='=')K3.d=clamp(K3.d*.9,.4,8);else if(k==='-'||k==='_')K3.d=clamp(K3.d/.9,.4,8);
  else if(e.shiftKey&&(k==='ArrowLeft'||k==='ArrowRight'))K3.yaw+=k==='ArrowLeft'?-.2:.2;
  else if(k==='ArrowLeft')K3.x=clamp(K3.x+st,-1.5,1.5);else if(k==='ArrowRight')K3.x=clamp(K3.x-st,-1.5,1.5);else if(k==='ArrowUp')K3.y=clamp(K3.y-st,-.3,2.2);else if(k==='ArrowDown')K3.y=clamp(K3.y+st,-.3,2.2);else return;
  e.preventDefault();['d','x','y'].forEach(n=>K3[n]=Math.round(K3[n]*100)/100);['v.yaw','v.d','v.y','v.x'].forEach(kptSync);k3Turn()});
async function drawKitPreview(){const c=$('#kit-c');if(!c)return;const o=S.ui.kit;const t=S.teams[o.teamId];let em=null;
  if(t&&t.emblem&&S.images[t.emblem]){try{em=await loadImage(Store.url(S.images[t.emblem].ref))}catch(e){}}drawKit(c.getContext('2d'),o,em);k3Draw(o,em);kaEnsure(o)}
// The numbers colour goes into the team's file (the squad number's and the name print's font colour, team.det.nums and .names, of this kit's strip), when the game lets this team's strips change
// and only when it was typed here: a colour Claude suggested or the file's own is never written by Apply.
ACT.applyKit=async()=>{const o=S.ui.kit;const t=S.teams[o.teamId];if(!t)return;const k=t.kits[o.i];if(!k)return;
  const x=await kdStrip(o),num=!!(x&&!x.lock&&o.numFile&&o.numSet&&[kgSet(t,x.F,x.s.id,'num',hexTo63(o.numberColor)),kgSet(t,x.F,x.s.id,'name',hexTo63(o.numberColor))].some(Boolean));
  Object.assign(k,{shirt:o.shirt,second:o.second,shorts:o.shorts,socks:o.socks,numberColor:o.numberColor,collar:o.collar,sponsor:o.sponsor,design:{pattern:o.pattern,trim:o.trim,sponsorColor:o.sponsorColor,number:o.number,shirtName:o.shirtName,n:o.n}});saveTeam(t);toast('Kit colours saved to '+t.name+' '+kitLabel(t,k.slot)+(num?'. The colour of the squad number and name is written into the team’s file by the next export':''),'ok')};
ACT.saveKitPreview=async()=>{const c=$('#kit-c');const b=await canvasBlob(c);const o=S.ui.kit;const t=S.teams[o.teamId];const ref=await Store.putBlob(b,'image/png');
  saveImage({id:uid(),kind:'kitref',name:(t?t.name+' '+((t.kits[o.i]||{}).slot||''):'Kit')+' preview',ref,w:c.width,h:c.height,size:b.size,createdAt:Date.now()});toast('Preview saved to the library','ok')};

/* THE 3D PLAYER'S SETTINGS, ON THE PAGE (the user, 2026-12-10: "give me all the variables you're working with on the kit
   building in a webpage and let me do it myself"). Every number the player is built from has a slider under him in the Kit
   designer. A change shows at once (numbers, view) or after he is rebuilt (shape, and where the shirt reads the sheet). The
   changed values are kept in this browser only (localStorage 'pes21.kitPlayer'): they are not part of the project and nothing
   is exported from them. "Copy the values" gives them as text, to be made the defaults in this file. */
/* THE SHIRTLESS PLAYER, DRESSED PIECE BY PIECE (the user, 2026-12-10: "make the 3d player shirtless and let's apply the
   shapes piece by piece using every shape that is bordered with the dashed lines individually. start with the shoulder
   stripes and sleeves"). With "Shirtless" on, the shirt is skin (the colour of the model's own forearm) and only the pieces of
   the kit sheet that are switched on are laid on him, each one its own dashed area of the sheet (KIT_UV), and each one can be
   moved, turned and sized on its own, to see where it sits on the player. Off, the whole sheet is laid on him as before. */
// the shirt is five pieces (the user, 2026-12-10: "we have to have 5 shapes for the shirt, front, back, shoulder, left and right sleeves. delete every other piece")
const KP_PIECES=[['front','Front','#2f7bff'],['back','Back','#1fb36b'],['shoulders','Shoulders','#ff8a00'],['sleeveL','Left sleeve','#e8265e'],['sleeveR','Right sleeve','#9b4dff']];
const KP_PC={bare:0,tint:0,grid:0,gridPx:26,skin:null}/* dressed again, no colours or grid (the user, 2026-12-10: "lower the arms. remove the colors and grids. remove all parameters. restore the collar") */;// grid: square lines over every piece, gridPx apart on the sheet (26 = 2 cm), to see how each shape is skewed on him (the user, 2026-12-10: "show me a crossing 1:1 lines on all pieces to see how the shapes skew");// tint: each piece in its own colour, the kit faint over it (the user, 2026-12-10: "make every piece in a unique color")
KP_PIECES.forEach(([id])=>{KP_PC[id]={on:1,x:0,y:0,r:0,s:100}});// all five pieces on, so the colours and the grid show on the whole shirt
function kpSkin(){if(KP_PC.skin)return KP_PC.skin;try{const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');x.drawImage(KP.base,40,232,210,50,0,0,8,8);const d=x.getImageData(0,0,8,8).data;let r=0,g=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2]}const n=d.length/4;KP_PC.skin=`rgb(${r/n|0},${g/n|0},${b/n|0})`}catch(e){return '#c8977a'}return KP_PC.skin}
function kpPieces(k,art){k.setTransform(1,0,0,1,0,0);k.globalAlpha=1;k.clearRect(0,0,2048,2048);
  if(!KP_PC.bare){k.drawImage(art,0,0,2048,2048);kpCollar(k,art);return}
  k.fillStyle=kpSkin();k.fillRect(0,0,2048,2048);
  KP_PIECES.forEach(([id,,col])=>{const P=KP_PC[id];if(!P.on)return;
    const [X,Y,W,H]=KIT_UV[id];k.save();k.translate(X+W/2+P.x,Y+H/2+P.y);k.rotate(P.r*Math.PI/180);k.scale(P.s/100,P.s/100);
    k.beginPath();k.rect(-W/2,-H/2,W,H);k.clip();if(KP_PC.tint){k.fillStyle=col;k.fillRect(-W/2,-H/2,W,H);k.globalAlpha=.35}k.drawImage(art,X,Y,W,H,-W/2,-H/2,W,H);k.globalAlpha=1;
    // the squares start at the piece's own top left corner; every fifth line is thicker, to count by
    if(KP_PC.grid){const G=Math.max(4,KP_PC.gridPx);k.strokeStyle='rgba(0,0,0,.8)';for(let n=0;n*G<=W+.5;n++){k.lineWidth=n%5?2:5;k.beginPath();k.moveTo(-W/2+n*G,-H/2);k.lineTo(-W/2+n*G,H/2);k.stroke()}for(let n=0;n*G<=H+.5;n++){k.lineWidth=n%5?2:5;k.beginPath();k.moveTo(-W/2,-H/2+n*G);k.lineTo(W/2,-H/2+n*G);k.stroke()}}
    k.restore()})}
const KPT={open:false,again:false,timer:0,old:null,def:{}};
const kptA=(a,i)=>[()=>a[i],v=>{a[i]=v}],kptO=(o,k)=>[()=>o[k],v=>{o[k]=v}];
// id, label, lowest, highest, step, [get, set], what a change needs: 'view' a new picture, 'draw' the kit drawn again, 'model' the player rebuilt
const KP_VARS=[
 ['View (not saved)'],
 ['v.d','Distance (smaller is closer)',.4,8,.05,kptO(K3,'d'),'view'],['v.y','Height looked at (m)',-.3,2.2,.01,kptO(K3,'y'),'view'],['v.x','Moved sideways (m)',-1.5,1.5,.01,kptO(K3,'x'),'view'],['v.pitch','From above',-.4,1.5,.01,kptO(K3,'pitch'),'view'],['v.yaw','Turned',-3.15,3.15,.01,kptO(K3,'yaw'),'view'],
 ['Shirtless, dressed piece by piece'],
 ['pc.bare','Shirtless, with his own body shape: only the pieces switched on below (0 no, 1 yes)',0,1,1,kptO(KP_PC,'bare'),'model'],
 ['pc.tint','Each piece in its own colour (0 no, 1 yes)',0,1,1,kptO(KP_PC,'tint'),'draw'],['#legend'],
 ['pc.grid','Square grid on every piece (0 no, 1 yes)',0,1,1,kptO(KP_PC,'grid'),'draw'],['pc.gridPx','Grid squares (sheet pixels; 13 is 1 cm)',6,130,1,kptO(KP_PC,'gridPx'),'draw'],
 ['pc.front.on','Front: on (1) or off (0)',0,1,1,kptO(KP_PC.front,'on'),'draw'],
 ['pc.front.x','Front: move across the sheet (pixels)',-300,300,1,kptO(KP_PC.front,'x'),'draw'],['pc.front.y','Front: move down the sheet (pixels)',-300,300,1,kptO(KP_PC.front,'y'),'draw'],
 ['pc.front.r','Front: turn (degrees)',-180,180,.5,kptO(KP_PC.front,'r'),'draw'],['pc.front.s','Front: size (%)',30,250,1,kptO(KP_PC.front,'s'),'draw'],
 ['pc.back.on','Back: on (1) or off (0)',0,1,1,kptO(KP_PC.back,'on'),'draw'],
 ['pc.back.x','Back: move across the sheet (pixels)',-300,300,1,kptO(KP_PC.back,'x'),'draw'],['pc.back.y','Back: move down the sheet (pixels)',-300,300,1,kptO(KP_PC.back,'y'),'draw'],
 ['pc.back.r','Back: turn (degrees)',-180,180,.5,kptO(KP_PC.back,'r'),'draw'],['pc.back.s','Back: size (%)',30,250,1,kptO(KP_PC.back,'s'),'draw'],
 ['pc.shoulders.on','Shoulders: on (1) or off (0)',0,1,1,kptO(KP_PC.shoulders,'on'),'draw'],
 ['pc.shoulders.x','Shoulders: move across the sheet (pixels)',-300,300,1,kptO(KP_PC.shoulders,'x'),'draw'],['pc.shoulders.y','Shoulders: move down the sheet (pixels)',-300,300,1,kptO(KP_PC.shoulders,'y'),'draw'],
 ['pc.shoulders.r','Shoulders: turn (degrees)',-180,180,.5,kptO(KP_PC.shoulders,'r'),'draw'],['pc.shoulders.s','Shoulders: size (%)',30,250,1,kptO(KP_PC.shoulders,'s'),'draw'],
 ['pc.sleeveL.on','Left sleeve: on (1) or off (0)',0,1,1,kptO(KP_PC.sleeveL,'on'),'draw'],
 ['pc.sleeveL.x','Left sleeve: move across the sheet (pixels)',-300,300,1,kptO(KP_PC.sleeveL,'x'),'draw'],['pc.sleeveL.y','Left sleeve: move down the sheet (pixels)',-300,300,1,kptO(KP_PC.sleeveL,'y'),'draw'],
 ['pc.sleeveL.r','Left sleeve: turn (degrees)',-180,180,.5,kptO(KP_PC.sleeveL,'r'),'draw'],['pc.sleeveL.s','Left sleeve: size (%)',30,250,1,kptO(KP_PC.sleeveL,'s'),'draw'],
 ['pc.sleeveR.on','Right sleeve: on (1) or off (0)',0,1,1,kptO(KP_PC.sleeveR,'on'),'draw'],
 ['pc.sleeveR.x','Right sleeve: move across the sheet (pixels)',-300,300,1,kptO(KP_PC.sleeveR,'x'),'draw'],['pc.sleeveR.y','Right sleeve: move down the sheet (pixels)',-300,300,1,kptO(KP_PC.sleeveR,'y'),'draw'],
 ['pc.sleeveR.r','Right sleeve: turn (degrees)',-180,180,.5,kptO(KP_PC.sleeveR,'r'),'draw'],['pc.sleeveR.s','Right sleeve: size (%)',30,250,1,kptO(KP_PC.sleeveR,'s'),'draw'],
 ['Shoulders'],
 ['pat.shK','Shoulders: size on the player (1 is the sheet\'s 13 pixels to a centimetre)',.5,1.8,.01,kptO(KP_PAT,'shK'),'model'],
 ['pat.straight','Back and front: straight squares (1) or the model\'s own (0)',0,1,1,kptO(KP_PAT,'straight'),'model'],['pat.keepTop','Back and front: keep the model\'s own columns in the top (cm)',0,20,.5,kptO(KP_PAT,'keepTop'),'model'],['pat.keepEase','… easing into straight over (cm)',0,10,.5,kptO(KP_PAT,'keepEase'),'model'],['pat.shOff','Shoulders: line with the back, this far behind the ridge (cm)',0,8,.1,kptO(KP_PAT,'shOff'),'model'],['pat.backZ','Back: height of its level top (cm; 0 finds it)',0,160,.5,kptO(KP_PAT,'backZ'),'model'],['pat.shDz','Shoulders: count the drop of the shoulder in the distance from the ridge (0 front to back only, 1 along the skin)',0,1,.01,kptO(KP_PAT,'shDz'),'model'], ['Sleeves'],
 ['pat.turn','Turn the art round the arm (degrees)',-90,90,.5,kptO(KP_PAT,'turn'),'model'],['pat.twist','Turn it more at the cuff than at the shoulder (degrees)',-90,90,.5,kptO(KP_PAT,'twist'),'model'],
['pat.sqK','Sleeve along the arm, against round it (1 keeps squares square)',.5,2,.01,kptO(KP_PAT,'sqK'),'model'],['pat.cm','Sheet pixels to a centimetre (shoulders)',6,22,.1,kptO(KP_PAT,'cm'),'model'],
 ['pat.sleeve','Length of the sheet\'s sleeve from the cuff (pixels)',120,480,1,kptO(KP_PAT,'sleeve'),'model'],['pat.cuff','Cuff: column of the sheet',400,560,1,kptO(KP_PAT,'cuff'),'model'],
 ['pat.mid','Top line of the sleeve: row of the sheet',860,1040,1,kptO(KP_PAT,'mid'),'model'],
 ['pat.lean','Where the sleeve starts leaning to the shoulder\'s place (0 cuff, 1 never)',0,1,.01,kptO(KP_PAT,'lean'),'model'],
 ['pat.take','Shoulder takes the sleeve\'s rows at the seam (0 none, 1 all)',0,1,.01,kptO(KP_PAT,'take'),'model'],['pat.top0','… and the top of the sleeve leans to the shoulder fully, this far round the arm from its top (radians)',0,3.14,.01,kptA(KP_PAT.top,0),'model'],['pat.top1','… not at all from here',0,3.14,.01,kptA(KP_PAT.top,1),'model'],
 ['Shirt body on the sheet'],
 ['pat.sx','Scale across',1,4.5,.01,kptO(KP_PAT,'sx'),'model'],['pat.max','Widest from the middle (pixels)',150,420,1,kptO(KP_PAT,'max'),'model'],['pat.backTop','Top of the back',0,1,.01,kptO(KP_PAT,'backTop'),'model'],
 ['pat.r01','Back hem: row of the sheet',0,300,1,kptA(KP_PAT.rows[0],1),'model'],['pat.r11','Back of the neck: row of the sheet',700,1000,1,kptA(KP_PAT.rows[1],1),'model'],['pat.r21','Front of the neck: row of the sheet',940,1240,1,kptA(KP_PAT.rows[2],1),'model'],['pat.r31','Front hem: row of the sheet',1600,2048,1,kptA(KP_PAT.rows[3],1),'model'],
 ['pat.r00','Back hem: row of the model\'s texture',0,300,1,kptA(KP_PAT.rows[0],0),'model'],['pat.r10','Back of the neck: row of the model\'s texture',300,500,1,kptA(KP_PAT.rows[1],0),'model'],['pat.r20','Front of the neck: row of the model\'s texture',480,700,1,kptA(KP_PAT.rows[2],0),'model'],['pat.r30','Front hem: row of the model\'s texture',700,1024,1,kptA(KP_PAT.rows[3],0),'model'],
 ['Collar and neck'],
 ['col.0','Collar band starts (cm from the edge of the opening)',0,3,.05,kptA(KP_COLLAR,0),'model'],['col.1','Collar band ends (cm from the edge)',.5,8,.05,kptA(KP_COLLAR,1),'model'],
 ['neck.gap','Edge of the opening off the skin (cm)',0,1.5,.01,[()=>KP_NECK_GAP,v=>{KP_NECK_GAP=v}],'model'],['tight.1','Edge lifted up the neck (cm)',0,5,.05,kptA(KP_TIGHT,1),'model'],['tight.0','Opening drawn in where the neck can\'t be measured',0,.3,.005,kptA(KP_TIGHT,0),'model'],
 ['Shirt shape and pose'],
 ['loose.0','Looser from this height (cm)',100,160,.5,kptA(KP_LOOSE,0),'model'],['loose.1','Hem height (cm)',70,120,.5,kptA(KP_LOOSE,1),'model'],['loose.2','Out at the sides (cm)',0,10,.1,kptA(KP_LOOSE,2),'model'],['loose.3','Out at front and back (cm)',0,10,.1,kptA(KP_LOOSE,3),'model'],['loose.4','Longer by (cm)',0,30,.5,kptA(KP_LOOSE,4),'model'],
 ['hem.in','Hem drawn in',0,1.5,.05,[()=>KP_HEM_IN,v=>{KP_HEM_IN=v}],'model'],['hem.level','Level hem (0 no, 1 yes)',0,1,1,[()=>KP_HEM_LEVEL?1:0,v=>{KP_HEM_LEVEL=!!v}],'model'],
 ['arms','Arms down from the model\'s pose (radians)',0,1.3,.01,[()=>KP_ARMS,v=>{KP_ARMS=v}],'model'],['folds','Cloth folds',0,6,.1,[()=>KP_FOLDS,v=>{KP_FOLDS=v}],'model'],
 ['Name and numbers'],
 ['back.0','Name on the back: row of the sheet',300,880,1,kptA(KP_BACK,0),'draw'],['back.1','Number on the back: row of the sheet',100,860,1,kptA(KP_BACK,1),'draw'],
 ['num.0','Shorts number: across',100,300,1,kptA(KP_NUM,0),'draw'],['num.1','Shorts number: down',40,212,1,kptA(KP_NUM,1),'draw'],['num.2','Shorts number: size',8,70,1,kptA(KP_NUM,2),'draw']];
const kptVar=id=>KP_VARS.find(v=>v[0]===id&&v.length>1),kptSaved=v=>v[6]!=='view';
// ONLY THE SLEEVES' SETTINGS ARE SHOWN (the user, 2026-12-10: "give me all parameters that can adjust the sleeves in the page and
// let me continue myself. remove the other parameters. put a text box below to copy the parameters and give it to you to
// apply"): the rest still apply as built (and as stored in this browser) but are not on the page. Under the sliders a box
// holds every sleeve value as text, kept up to date, to copy and hand over.
const KPT_SHOW=v=>/^pat\.(turn|twist|sqK|cm|sleeve|cuff|mid|lean|take|top0|top1)$|^pc\.sleeve[LR]\./.test(v[0]);
const kptShown=(v,i)=>{if(v.length>1)return KPT_SHOW(v);if(v[0]==='#legend')return false;for(let j=i+1;j<KP_VARS.length;j++){const w=KP_VARS[j];if(w.length<2&&w[0]!=='#legend')return false;if(w.length>1&&KPT_SHOW(w))return true}return false};
const kptSleeves=()=>{const o={};KP_VARS.forEach(v=>{if(v.length>1&&KPT_SHOW(v))o[v[0]]=v[5][0]()});return JSON.stringify(o)};
KP_VARS.forEach(v=>{if(v.length>1)KPT.def[v[0]]=v[5][0]()});
/* THE SETTINGS ARE OFF THE PAGE (the user, 2026-12-10: "remove all parameters"): the values are the built-in ones; what a
   browser had stored from the panel is dropped (the user's collar, neck and shirt-width values were made the defaults first) */
try{localStorage.removeItem('pes21.kitPlayer')}catch(e){}
const kptChanged=()=>{const o={};KP_VARS.forEach(v=>{if(v.length>1&&kptSaved(v)&&v[5][0]()!==KPT.def[v[0]])o[v[0]]=v[5][0]()});return o};
const kptStore=()=>{try{const o=kptChanged();if(Object.keys(o).length)localStorage.setItem('pes21.kitPlayer',JSON.stringify(o));else localStorage.removeItem('pes21.kitPlayer')}catch(e){}};
function kptHTML(){const n=Object.keys(kptChanged()).length;
  return `<details class="card" id="kpt" style="margin-bottom:12px" ${KPT.open?'open':''}><summary style="cursor:pointer"><b>3D player settings</b> <span class="small muted" id="kpt-n">${n?n+' changed':'all as built'}</span></summary>
  <p class="small muted" style="margin:8px 0">Every number the sleeves are built from. Move a slider or type a value: the player follows (shape and sleeve changes take a moment while he is rebuilt). Your values stay in this browser only and change nothing in the project or the export.</p>
  <div class="row" style="margin-bottom:8px;gap:6px"><button class="sm" data-act="kptView" data-v="front">Front</button><button class="sm" data-act="kptView" data-v="back">Back</button><button class="sm" data-act="kptView" data-v="left">Left side</button><button class="sm" data-act="kptView" data-v="right">Right side</button><button class="sm" data-act="kptView" data-v="top">From above</button><button class="sm" data-act="kptView" data-v="shoulder">Shoulder close-up</button><button class="sm" data-act="kptView" data-v="all">Whole player</button></div>
  ${KP_VARS.filter(kptShown).map(v=>{if(v[0]==='#legend')return `<div class="row small" style="gap:12px;margin:4px 0 6px">${KP_PIECES.map(([,n,c])=>`<span><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${c};vertical-align:-1px;margin-right:4px"></span>${esc(n)}</span>`).join('')}</div>`;if(v.length<2)return `<h4 style="margin:12px 0 4px">${esc(v[0])}</h4>`;const [id,label,lo,hi,st,g]=v,val=g[0](),ch=kptSaved(v)&&val!==KPT.def[id];
    return `<div class="row small" style="gap:8px;align-items:center;margin:2px 0;flex-wrap:nowrap"><label for="kpt-${id}" style="flex:1 1 46%;min-width:0">${esc(label)}</label><input type="range" id="kpt-${id}" data-kpt="${id}" min="${lo}" max="${hi}" step="${st}" value="${val}" style="flex:1 1 34%;min-width:60px"><input type="number" data-kpt="${id}" step="${st}" value="${val}" aria-label="${esc(label)}" style="flex:0 0 78px;width:78px"><button class="sm" data-act="kptOne" data-v="${id}" title="Back to ${KPT.def[id]}" aria-label="Put ${esc(label)} back to ${KPT.def[id]}" style="visibility:${ch?'visible':'hidden'}">↺</button></div>`}).join('')}
  <label for="kpt-out" class="small" style="display:block;margin-top:12px"><b>The sleeves' values</b>: copy them and paste them to Claude to make them the defaults</label>
  <textarea id="kpt-out" class="small" readonly rows="4" style="width:100%;margin-top:4px;font-family:monospace" onfocus="this.select()">${esc(kptSleeves())}</textarea>
  <div class="row" style="margin-top:8px"><button data-act="kptCopy">Copy the values</button><button data-act="kptReset">Put everything back</button></div></details>`}
function kptSync(id){const v=kptVar(id);if(!v)return;const val=v[5][0]();document.querySelectorAll('[data-kpt="'+id+'"]').forEach(el=>{if(el!==document.activeElement)el.value=val});
  const b=document.querySelector('[data-act="kptOne"][data-v="'+id+'"]');if(b)b.style.visibility=kptSaved(v)&&val!==KPT.def[id]?'visible':'hidden';
  const n=Object.keys(kptChanged()).length,s=$('#kpt-n');if(s)s.textContent=n?n+' changed':'all as built';const o=$('#kpt-out');if(o)o.value=kptSleeves()}
function kptApply(kind){if(kind==='view'){kpRender();return}kptStore();if(kind==='draw'){if(K3.o)k3Draw(K3.o,K3.em);return}clearTimeout(KPT.timer);KPT.timer=setTimeout(kpReload,350)}
function kptSet(id,val){const v=kptVar(id);if(!v||!isFinite(val))return;v[5][1](+val);kptSync(id);kptApply(v[6])}
// The player is built again from the settings. The one on the page stays until the new one is ready (kpAttach puts the new
// one in its place), then its drawing context is given back: a browser allows only a few of them.
function kpReload(){if(KP.st==='loading'){KPT.again=true;return}if(KP.st!=='ready'&&KP.st!=='failed')return;
  if(KP.cv){KP.cv.id='kit-3d';KPT.old=KP.r}KP.st='';KP.collar=null;kpLoad()}
function kptAfter(){const r=KPT.old;KPT.old=null;if(r){try{r.dispose();r.forceContextLoss()}catch(e){}}if(KPT.again){KPT.again=false;kpReload()}}
document.addEventListener('input',e=>{const el=e.target;if(!el.dataset||!el.dataset.kpt||el.value==='')return;kptSet(el.dataset.kpt,+el.value)});
document.addEventListener('toggle',e=>{if(e.target&&e.target.id==='kpt'){KPT.open=e.target.open;const w=$('#k3-wrap');if(w)w.classList.toggle('kpt-stick',KPT.open)}},true);// while the settings are open the player stays in view above them, smaller
ACT.kptOne=el=>{const id=el.dataset.v;kptSet(id,KPT.def[id]);document.querySelectorAll('[data-kpt="'+id+'"]').forEach(i=>i.value=KPT.def[id])};
ACT.kptReset=()=>{let model=false;KP_VARS.forEach(v=>{if(v.length<2)return;if(v[5][0]()!==KPT.def[v[0]]){if(v[6]==='model')model=true;v[5][1](KPT.def[v[0]])}kptSync(v[0])});kptStore();kpRender();if(model)kpReload();else if(K3.o)k3Draw(K3.o,K3.em);toast('The 3D player is back as built')};
ACT.kptCopy=()=>{const t=kptSleeves(),o=$('#kpt-out');if(o){o.value=t;o.select()}
  (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Copied the sleeves\' values')).catch(()=>toast('Select the text in the box and copy it'))};
ACT.kptView=el=>{const V={front:[0,.08,4.75,.93],back:[Math.PI,.08,4.75,.93],left:[-1.57,.08,4.75,.93],right:[1.57,.08,4.75,.93],top:[0,1.35,2.2,1.4],shoulder:[K3.yaw,.35,1.1,1.4],all:[K3.yaw,.08,4.75,.93]}[el.dataset.v];if(!V)return;[K3.yaw,K3.pitch,K3.d,K3.y]=V;K3.x=0;['v.yaw','v.pitch','v.d','v.y','v.x'].forEach(kptSync);kpRender()};
