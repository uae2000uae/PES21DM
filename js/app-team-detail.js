// PES 2021 Option Studio: Detailed Settings of a team (Teams → a team → Team info → Detailed Settings).
// The parts are one program in one global scope, loaded in order by index.html; this part comes before js/app-boot.js.
"use strict";
/* ================= Detailed Settings (the user, 7 December 2026) =================
   "add all known customizations in the system in team edit in additional popup page called Detailed Settings."
   What the game's Edit → Teams menu sets and the studio knows the place of in a team file (TED.DET, app-team-files.js): team
   colours, each strip's base colour, the starting eleven, captain and kick takers, rival teams, banners.

   - Every value shown is read from the team's own starting file (teamFileInfo): the file the team is written from, which for a
     new team is the file of the code it took over. Nothing is a placeholder.
   - Only what you change is kept, in team.det, and only that is written over the starting file (TED.detWrite and the team
     sheet in TED.build): "any data that is not provided by the app must remain as per the base file that the new team took
     over". A value set back to the file's own is dropped from team.det, so the team counts as untouched again.
   - team.det is part of what the team's file holds (ofHash): a team with any is written again by the next export, First
     install and Changes only alike.
   - A colour is the game's: red, green and blue, each 0 to 63 (all 63 white, all 0 black).
   - Linked colours: team colour 1 IS the base colour of the outfield 1st strip, team colour 2 that of the outfield 3rd strip.
     One control sets both. A team without a 3rd strip has team colour 2 on its own. Files where the two differ today (most
     option files have them apart) are left as they are until you set the colour.
   - A team whose file leaves its main strips to the game (byte 14816 = 1, TED.detail().own false) is not offered colours:
     the game keeps them (the user, 7 December 2026: "they cannot change in the game. the locked teams (fixed by PES) have
     some things that can change not the colors or the names"). Its rival teams, banners, starting eleven and captain are
     offered: the game took them from a file on 7 December 2026 (docs/GAME_TESTS.md 47, T13 and T14).
   - A team that is otherwise untouched is not built again for a setting: its own file's bytes get only the settings
     (TED.detPatch, ofPlan).
   - Colours a source gave the team as web colours (Live update, Claude, TheSportsDB, an import: team.colors) are turned into
     game colours here, once per value (team.detHex), through the same linked controls.
   team.det: {c1:[r,g,b], c2:[r,g,b], strips:{<strip ID>:[r,g,b]}, shorts, socks, names, nums, chests, snums:{<strip ID>:[r,g,b]} (shorts, socks and the four font colours), marks:{<strip ID>:{name:0|1, chest:0|1, snum:0|1|2}} (whether each marking shows), rivals:[code,code,code], banners:[4 texts],
              xi:[11 player ids or null, by turn], roles:{cap|pk|lfk|sfk|fk2|lck|rck: player id}} */
const TD_FILE=new Map();// team id -> {key, f}: the starting file's values, read once per file
// a kit's name as the team's own file has it (kitPlaceLabel until the file is read; the page is drawn again once it is)
const KIT_WARM=new Set();
function kitLabel(t,slot){const k=OF_KIT_SLOT.indexOf(slot);if(k<0||!t)return kitPlaceLabel(slot);const info=teamFileInfo(t);if(!info)return kitPlaceLabel(slot);
  const c=TD_FILE.get(t.id);if(c&&c.key===info.key){const s=c.f.strips.find(z=>z.k===k);return s?TED.stripName(s.id):kitPlaceLabel(slot)}
  const w=t.id+'|'+info.key;if(!KIT_WARM.has(w)){KIT_WARM.add(w);tdFile(t).then(f=>{if(f&&S.ui.teamId===t.id&&f.strips.some(z=>z.id!==KIT_PLACE_ID[z.k]))rerender()}).catch(()=>{})}
  return kitPlaceLabel(slot)}
async function tdFile(t){const info=teamFileInfo(t);if(!info)return null;const c=TD_FILE.get(t.id);if(c&&c.key===info.key)return c.f;
  const f=TED.detail(TED.decrypt(TED.unb64(await info.load())));f.kind=info.kind;
  if(info.kind==='generic')f.banners=['','','',''];// a generic template's banners are another team's: cleared when it is written
  f.seedable=kitSeedable(t,info);TD_FILE.set(t.id,{key:info.key,f});return f}
// what a kit with no picture starts from where the file's values are another club's (TED.kitSeed): shown and written alike
const tdSeed=(t,F)=>F&&F.seedable&&F.own?TED.kitSeed(t,F.strips):null;
const tdSame=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const tdHex=c=>'#'+c.map(v=>Math.round(v*255/63).toString(16).padStart(2,'0')).join('');
/* A COLOUR PICKER ON EVERY COLOUR BOX (the user, 2026-12-10: "add color picker for all color boxes, finding the required values
   for the system till the provided value boxes"): the colour square beside the game's three boxes (red, green, blue, 0 to 63)
   is the browser's own colour picker. A colour picked there is turned into the game's nearest values (hexTo63) and written
   into the three boxes, which then do what typing in them does: live while picking, saved when the picker is closed. The
   square follows the boxes when they are typed in (pick63Set). */
const pick63=(c,label,cls,size,attrs)=>`<input type="color" class="pick63 ${cls||''}" value="${tdHex(c||[0,0,0])}" ${attrs||''} title="Pick a colour: the boxes take the game's nearest values (0 to 63)" aria-label="${esc(label)}: pick a colour" style="width:${size||22}px;height:${size||22}px">`;
const pick63Set=(el,c)=>{if(!el)return;const h=typeof c==='string'?c:tdHex(c);if(el.tagName==='INPUT')el.value=h;else el.style.background=h};
const pick63Box=el=>el.closest('.c63,.tdc,.kc63');
document.addEventListener('input',e=>{const p=e.target;if(!p.classList||!p.classList.contains('pick63'))return;const box=pick63Box(p);if(!box)return;const c=hexTo63(p.value);
  box.querySelectorAll('input[data-j]:not(.pick63)').forEach(i=>{i.value=c[+i.dataset.j]});if(p.dataset.ch)return;
  const first=box.querySelector('input[type=number][data-j="0"]');if(first)first.dispatchEvent(new Event('input',{bubbles:true}))});
document.addEventListener('change',e=>{const p=e.target;if(!p.classList||!p.classList.contains('pick63')||p.dataset.ch)return;const box=pick63Box(p);if(!box)return;
  const first=box.querySelector('input[type=number][data-j="0"]');if(first)first.dispatchEvent(new Event('change',{bubbles:true}))});
const hexTo63=h=>[1,3,5].map(i=>Math.round(parseInt(String(h).slice(i,i+2),16)*63/255));
const tdStrip=(F,id)=>F.strips.find(s=>s.id===id)||null;
const tdLinked=key=>key==='c1'?0:key==='c2'?2:null;// the strip a team colour is the base colour of
// the value in force: what you set, else the file's
function tdVal(t,F,key){const d=t.det||{},sd=tdSeed(t,F)||{};if(key==='c1'||key==='c2')return d[key]||sd[key]||F[key];if(key==='back')return d[key]||F[key];const id=+key.slice(6),s=tdStrip(F,id);return (d.strips||{})[id]||(id===0&&d.c1)||(id===2&&d.c2)||(sd.strips||{})[id]||(s?s.base:[0,0,0])}
function tdTidy(t){const d=t.det;if(!d)return;['strips','shorts','socks','names','nums','chests','snums'].forEach(k=>{if(d[k]&&!Object.keys(d[k]).length)delete d[k]});if(d.marks){Object.keys(d.marks).forEach(id=>{if(!d.marks[id]||!Object.keys(d.marks[id]).length)delete d.marks[id]});if(!Object.keys(d.marks).length)delete d.marks}if(d.xi&&!d.xi.some(Boolean))delete d.xi;
  if(d.roles&&!Object.keys(d.roles).length)delete d.roles;if(!Object.keys(d).length)delete t.det}
// set one colour; a team colour and its strip go together
// rivals and banners of a team the game fixes are not kept either (TED.detWrite writes none there)
/* What the ledger of game rules (js/app-ledger.js) forbids here, with its reason: colours for a team whose file leaves its
   strips to the game (the ledger's sign row; F.own is how that sign is read from the file), and anything a row locks for
   this team, its league or its kind (gameRule). Every section of the popup asks this, nothing else. */
function tdLock(t,F,what){if(what==='tcolours'&&!F.own){if((ledgerSignRow('gameStrips','tcolours')||{}).a!=='n')return'';return 'This team plays in the game\'s own strips: the game keeps its colours and strips for itself'+'.'}
  return typeof teamRuleLock==='function'?teamRuleLock(t,what):''}
const tdLockNote=why=>`<p class="small muted" style="margin:0">${esc(why)}</p>`;
function tdSetCol(t,F,key,c){c=detClean(c);if(c&&key==='back'){const d=t.det=t.det||{};if(tdSame(F.back,c))delete d.back;else d.back=c;tdTidy(t);return true}if(!c||tdLock(t,F,'tcolours'))return false;const d=t.det=t.det||{};d.strips=d.strips||{};
  const strip=(id,v)=>{const s=tdStrip(F,id);if(!s)return;if(tdSame(s.base,v))delete d.strips[id];else d.strips[id]=v};
  if(key==='c1'||key==='c2'){const id=tdLinked(key);if(tdSame(F[key],c))delete d[key];else d[key]=c;strip(id,c);
    t.colors=Array.isArray(t.colors)&&t.colors.length>=2?t.colors.slice(0,2):['#1f4fd1','#ffffff'];t.colors[key==='c1'?0:1]=tdHex(c);t.detHex=t.colors.join('|').toLowerCase()}
  else{const id=+key.slice(6);if(id===0)return tdSetCol(t,F,'c1',c);if(id===2)return tdSetCol(t,F,'c2',c);strip(id,c)}
  tdTidy(t);return true}
const tdSave=(t,label)=>{tdTidy(t);histLabel(label,'Detailed Settings',()=>saveTeam(t))};
// what a team's settings hold, in words (history, the Team info tab)
function detText(d){if(!d||typeof d!=='object')return'';const out=[],c=a=>a.join('/');
  if(d.c1)out.push('team colour 1 '+((d.strips||{})[0]?'and 1st strip ':'')+c(d.c1));if(d.c2)out.push('team colour 2 '+c(d.c2));
  Object.entries(d.strips||{}).forEach(([id,a])=>{if((+id===0&&d.c1)||(+id===2&&d.c2))return;out.push(TED.stripName(+id)+' base colour '+c(a))});
  [['shorts','shorts'],['socks','socks'],['names','name print'],['nums','squad number'],['chests','chest number'],['snums','shorts number']].forEach(([k,l])=>Object.entries(d[k]||{}).forEach(([id,a])=>out.push(TED.stripName(+id)+' '+l+' '+c(a))));
  Object.entries(d.marks||{}).forEach(([id,m])=>Object.entries(m).forEach(([k,v])=>out.push(TED.stripName(+id)+' '+KGM_LBL[k].toLowerCase()+' '+KGM_OPT[k][v].toLowerCase())));
  if(d.xi)out.push('starting eleven ('+d.xi.filter(Boolean).length+' chosen)');const r=Object.keys(d.roles||{});if(r.length)out.push(r.map(k=>TED.DET.ROLE_LBL[k]||k).join(', ').toLowerCase());
  if(d.back)out.push('sponsor backdrop '+c(d.back));if(d.spFix)out.push('sponsor boards repaired');if(d.rivals)out.push('rival teams');if(d.banners)out.push('banners');return out.join(' · ')}

/* ---- the popup ---- */
const TD={id:null,F:null};
const tdTeam=()=>S.teams[TD.id];
function tdColRow(t,F,key,label,note){const v=tdVal(t,F,key),fileV=key.startsWith('strip')?tdStrip(F,+key.slice(6)).base:F[key],id=tdLinked(key),ls=id==null?null:tdStrip(F,id);
  const set=!!(t.det&&((t.det[key])||(key.startsWith('strip')&&(t.det.strips||{})[+key.slice(6)])||(ls&&(t.det.strips||{})[id])));
  const bar=(j,n)=>`<label class="row" style="gap:8px;flex-wrap:nowrap;align-items:center"><span style="width:44px">${n}</span><input type="range" min="0" max="63" step="1" value="${v[j]}" data-in="tdColLive" data-ch="tdCol" data-j="${j}" style="flex:1;min-width:120px" aria-label="${esc(label)}: ${n}"><input type="number" min="0" max="63" step="1" value="${v[j]}" data-in="tdColLive" data-ch="tdCol" data-j="${j}" style="width:64px" aria-label="${esc(label)}: ${n}, 0 to 63"></label>`;
  return `<div class="card tdc" data-key="${key}" style="padding:10px"><div class="row" style="align-items:center;gap:10px">${pick63(v,label,'tdsw',34)}
    <div><b>${esc(label)}</b><div class="small muted">In the file: ${fileV.join(' / ')}${note?' · '+esc(note):''}</div></div><span class="spacer"></span>
    <span class="tag t-upd tdset" ${set?'':'hidden'}>Changed</span><button class="sm ghost tdreset" data-act="tdColReset" data-key="${key}" ${set?'':'hidden'}>As in the file</button></div>
    <div class="grid" style="gap:4px;margin-top:8px">${bar(0,'Red')}${bar(1,'Green')}${bar(2,'Blue')}</div>${tdSheetUse(t,F,key)}</div>`}
// the shirt colour a kit sheet carries for this strip (app-kit-codes.js), offered, never taken by itself
function tdSheetUse(t,F,key){const id=key==='c1'?0:key==='c2'?2:+key.slice(6),s=tdStrip(F,id);if(!s)return'';const k=(t.kits||[]).find(z=>z.slot===OF_KIT_SLOT[s.k]),a=k&&k.codes&&detClean(k.codes.jersey);
  if(!a||tdSame(a,tdVal(t,F,key)))return'';return `<div class="small" style="margin-top:6px"><button class="sm" data-act="tdColUse" data-key="${key}" data-c="${a.join(',')}">Use the kit sheet's shirt colour, ${a.join(' / ')}</button></div>`}
function tdColours(t,F){
  const cl=tdLock(t,F,'tcolours');if(cl)return `<div class="row" style="gap:14px;align-items:center"><span><span class="sw" style="background:${tdHex(F.c1)}"></span> Team colour 1: ${F.c1.join(' / ')}</span><span><span class="sw" style="background:${tdHex(F.c2)}"></span> Team colour 2: ${F.c2.join(' / ')}</span></div>
    <p class="small muted" style="margin:6px 0 0">${esc(cl)} They can't be changed here.</p>`;
  const s0=tdStrip(F,0),s2=tdStrip(F,2),apart=(a,s)=>s&&!tdSame(a,s.base)?'the strip has '+s.base.join(' / ')+', setting it here sets both':'';
  const rows=[tdColRow(t,F,'c1',s0?'Team colour 1 and Outfield 1st base colour':'Team colour 1',apart(F.c1,s0)),
    tdColRow(t,F,'c2',s2?'Team colour 2 and Outfield 3rd base colour':'Team colour 2',s2?apart(F.c2,s2):'this team has no 3rd strip')];
  F.strips.filter(s=>s.id!==0&&s.id!==2).forEach(s=>rows.push(tdColRow(t,F,'strip:'+s.id,TED.stripName(s.id)+' base colour','')));
  return `<p class="small muted" style="margin:0 0 8px">The game's colours: red, green and blue, each 0 to 63. All 63 is white, all 0 is black.</p><div class="grid g2">${rows.join('')}</div>`}
const tdByPid=(t,pid)=>pid?(t.players||[]).find(p=>p.ted&&+p.ted.pid===+pid)||null:null;
const tdPl=p=>p.name+' ('+p.pos+(p.number?', no. '+p.number:'')+')';
function tdLineup(t,F){{const w=tdLock(t,F,'tsheet');if(w)return tdLockNote(w)}const ps=(t.players||[]).slice().sort((a,b)=>TED.POS.indexOf(a.pos)-TED.POS.indexOf(b.pos)||String(a.name).localeCompare(String(b.name)));
  if(!ps.length)return '<p class="small muted" style="margin:0">This team has no players in the studio: its squad stays as the game has it.</p>';
  const d=t.det||{},asFile=p=>'As the file has it: '+(p?p.name:'he has left, so the studio picks');
  const sel=(attr,cur,fileP,list)=>`<select ${attr}><option value="">${esc(asFile(fileP))}</option>${opts(list.map(p=>[p.id,tdPl(p)]),cur||'')}</select>`;
  const xi=F.form.map((pos,k)=>`<label class="f">${k+1}. ${esc(pos||'Player')}${sel(`data-ch="tdXi" data-k="${k}"`,(d.xi||[])[k],tdByPid(t,F.sheet[k]),k===0?ps.filter(p=>p.pos==='GK'):ps)}</label>`).join('');
  const roles=['cap','pk','lfk','sfk','fk2','lck','rck'].map(r=>`<label class="f">${esc(TED.DET.ROLE_LBL[r])}${sel(`data-ch="tdRole" data-r="${r}"`,(d.roles||{})[r],tdByPid(t,F.roles[r]),ps)}</label>`).join('');
  return `<p class="small muted" style="margin:0 0 8px">The eleven who start, in the order of the formation's positions. The first is the goalkeeper, and only goalkeepers are offered there. The bench follows in the file's order.</p>
    <div class="form">${xi}</div><h4 style="margin:12px 0 6px">Captain and kick takers</h4><div class="form">${roles}</div>`}
function tdRivals(t,F){{const w=tdLock(t,F,'trivals');if(w)return tdLockNote(w)}const cur=(t.det&&t.det.rivals)||F.rivals,me=+t.gameId;
  const L=teamsArr().filter(x=>+x.gameId&&!x.sameAs&&!x.noCode&&+x.gameId!==me&&(typeof codePlaced!=='function'||codePlaced('team',x))).map(x=>[+x.gameId,x.name]).sort((a,b)=>String(a[1]).localeCompare(String(b[1])));const have=new Set(L.map(x=>x[0]));
  const extra=[...new Set([...cur,...F.rivals])].filter(c=>c&&!have.has(c)).map(c=>[c,(pesTeamName(c)||'Team code '+c)+' (not in this project)']);
  return `<div class="form">${[0,1,2].map(i=>`<label class="f">Rival ${i+1}<select data-ch="tdRival" data-i="${i}"><option value="0">None</option>${opts(extra.concat(L),cur[i]||0)}</select></label>`).join('')}</div>`}
function tdBanners(t,F){{const w=tdLock(t,F,'tbanners');if(w)return tdLockNote(w)}const cur=(t.det&&t.det.banners)||F.banners;
  return `<div class="form">${[0,1,2,3].map(i=>`<label class="f">Banner ${i+1}<input type="text" maxlength="15" data-ch="tdBan" data-i="${i}" value="${esc(cur[i]||'')}" style="text-transform:uppercase"></label>`).join('')}</div>
    <p class="small muted" style="margin:6px 0 0">Up to 15 letters each, in capitals, as the game writes them.</p>`}
function tdHTML(t,F){const sec=(h,body)=>`<div style="margin-top:14px"><h3 style="margin:0 0 8px">${h}</h3>${body}</div>`;
  const src={own:'its own team file','option file':'the option file’s file for its code',builtin:'the built-in file for its code',generic:'the generic template it is written from'}[F.kind]||'its team file';
  return `<div class="mhead"><h2>Detailed Settings: ${esc(t.name)}</h2></div>
    <p class="small muted" style="margin:0">Read from ${esc(src)}. Only what you change here is written over it; everything else stays as that file has it. Changes save as you make them, and the team's file is written again in the next export.</p>
    ${sec('Colours',tdColours(t,F))}${sec('Starting eleven',tdLineup(t,F))}${sec('Sponsor boards',tdColRow(t,F,'back','Backdrop colour behind the sponsor boards','')+'<p class="small muted" style="margin:6px 0 0">The colour of the board the sponsor pictures sit on. The pictures themselves are on Sponsors &amp; press room.</p>')}${sec('Rival teams',tdRivals(t,F))}${sec('Banners',tdBanners(t,F))}
    <div class="row end" style="margin-top:16px"><span class="muted small" id="td-state">${t.det?'Changed: '+esc(detText(t.det)):'Nothing changed: this team\'s file is as its starting file.'}</span><span class="spacer"></span><button class="primary" data-act="close">Done</button></div>`}
const tdDraw=()=>{const t=tdTeam();if(t&&TD.F)modal(tdHTML(t,TD.F),true)};
const tdState=()=>{const t=tdTeam(),el=document.getElementById('td-state');if(t&&el)el.textContent=t.det?'Changed: '+detText(t.det):'Nothing changed: this team\'s file is as its starting file.'};
ACT.teamDetailOpen=async el=>{const t=S.teams[el.dataset.id||S.ui.teamId];if(!t)return;
  if(t.sameAs){toast('This is a cup copy of a team: open its league copy to set these','err');return}
  let F=null;try{F=await tdFile(t)}catch(e){toast('The team file could not be read: '+(e.message||e),'err');return}
  if(!F){toast('This team has no team file yet: give it a code on Game codes first, so it has a file to start from','err');return}
  TD.id=t.id;TD.F=F;S.ui.onClose=()=>{TD.id=null;TD.F=null;rerender()};tdDraw()};
// the bars: live while dragging (swatch and the number beside), kept on release
function tdRowVal(row,el){if(el){const j=el.dataset.j,v=Math.max(0,Math.min(63,Math.round(+el.value)||0));row.querySelectorAll('[data-j="'+j+'"]').forEach(x=>{if(x!==el||String(x.value)!==String(v))x.value=v})}
  return [0,1,2].map(j=>+row.querySelector('input[type=range][data-j="'+j+'"]').value)}
IN.tdColLive=el=>{const row=el.closest('.tdc');if(!row)return;pick63Set(row.querySelector('.tdsw'),tdRowVal(row,el))};
function tdRowMark(row,t){const key=row.dataset.key,id=tdLinked(key),d=t.det||{};const set=!!(d[key]||(key.startsWith('strip')&&(d.strips||{})[+key.slice(6)])||(id!=null&&(d.strips||{})[id]));
  row.querySelector('.tdset').hidden=!set;row.querySelector('.tdreset').hidden=!set}
CH.tdCol=el=>{const t=tdTeam(),row=el.closest('.tdc');if(!t||!row||!TD.F)return;const c=tdRowVal(row,el);pick63Set(row.querySelector('.tdsw'),c);
  if(tdSame(c,tdVal(t,TD.F,row.dataset.key)))return;tdSetCol(t,TD.F,row.dataset.key,c);tdSave(t,'Colour set in Detailed Settings');tdRowMark(row,t);tdState()};
ACT.tdColReset=el=>{const t=tdTeam();if(!t||!TD.F)return;const key=el.dataset.key,F=TD.F;
  if(key==='c1'||key==='c2'){const d=t.det||{};delete d[key];if(d.strips)delete d.strips[tdLinked(key)];t.colors=(t.colors||['#1f4fd1','#ffffff']).slice(0,2);t.colors[key==='c1'?0:1]=tdHex(F[key]);t.detHex=t.colors.join('|').toLowerCase()}
  else if(key==='back'){if(t.det)delete t.det.back}
  else if(t.det&&t.det.strips)delete t.det.strips[+key.slice(6)];
  tdSave(t,'Colour set back to the file\'s in Detailed Settings');tdDraw()};
ACT.tdColUse=el=>{const t=tdTeam();if(!t||!TD.F)return;tdSetCol(t,TD.F,el.dataset.key,el.dataset.c.split(',').map(Number));tdSave(t,'Kit sheet colour used in Detailed Settings');tdDraw()};
CH.tdXi=el=>{const t=tdTeam();if(!t)return;const d=t.det=t.det||{},k=+el.dataset.k,xi=Array.from({length:11},(_,i)=>(d.xi||[])[i]||null);
  if(el.value)xi.forEach((v,i)=>{if(v===el.value)xi[i]=null});xi[k]=el.value||null;d.xi=xi;tdSave(t,'Starting eleven set in Detailed Settings');tdDraw()};
CH.tdRole=el=>{const t=tdTeam();if(!t)return;const d=t.det=t.det||{};d.roles=d.roles||{};if(el.value)d.roles[el.dataset.r]=el.value;else delete d.roles[el.dataset.r];
  tdSave(t,(TED.DET.ROLE_LBL[el.dataset.r]||'Role')+' set in Detailed Settings');tdState()};
CH.tdRival=el=>{const t=tdTeam();if(!t||!TD.F)return;const L=[...document.querySelectorAll('#modal [data-ch=tdRival]')].map(x=>+x.value||0);
  if(+el.value&&L.filter(v=>v===+el.value).length>1){toast('That team is already one of the rivals','err');tdDraw();return}
  const d=t.det=t.det||{};if(tdSame(L,TD.F.rivals))delete d.rivals;else d.rivals=L;tdSave(t,'Rival teams set in Detailed Settings');tdState()};
CH.tdBan=el=>{const t=tdTeam();if(!t||!TD.F)return;el.value=banClean(el.value);const L=[...document.querySelectorAll('#modal [data-ch=tdBan]')].map(x=>banClean(x.value));
  const d=t.det=t.det||{};if(tdSame(L,TD.F.banners.map(banClean)))delete d.banners;else d.banners=L;tdSave(t,'Banners set in Detailed Settings');tdState()};

/* ---- the Team info tab: the button, and the team's real colours beside its name ---- */
function tdInfoHTML(t){return `<div class="card" style="margin-top:12px;padding:12px"><div class="row" style="align-items:center"><div><b>Detailed Settings</b>
    <div class="small muted" id="td-sum" data-team="${esc(t.id)}">${t.det?'Changed: '+esc(detText(t.det)):'Team colours, strip base colours, starting eleven, captain and kick takers, rival teams and banners, as the game\'s Edit menu has them.'}</div></div>
    <span class="spacer"></span><button class="primary" data-act="teamDetailOpen" data-id="${esc(t.id)}">Detailed Settings…</button></div></div>`}
// the two team colours in force (yours, else the file's), drawn when the file has been read
function tdSwatches(t){setTimeout(async()=>{try{const F=await tdFile(t);const el=document.getElementById('td-sw');if(!F||!el||el.dataset.team!==t.id)return;
    el.innerHTML=['c1','c2'].map(k=>{const c=tdVal(t,F,k);return `<span class="sw" title="Team colour ${k==='c1'?1:2}: ${c.join(' / ')}" style="background:${tdHex(c)}"></span>`}).join(' ')}catch(e){}},0);
  return `<span id="td-sw" data-team="${esc(t.id)}"></span>`}

/* ---- web colours from the sources become game colours ---- */
const TD_SOON=new Set();
function tdFromColours(id){if(TD_SOON.has(id))return;TD_SOON.add(id);setTimeout(async()=>{TD_SOON.delete(id);try{const t=S.teams[id];if(!t||t.sameAs)return;
    const c=t.colors,key=Array.isArray(c)?c.join('|').toLowerCase():'';if(!key||t.detHex===key||c.length<2||!c.slice(0,2).every(isHex)||key==='#1f4fd1|#ffffff')return;
    const F=await tdFile(t);if(S.teams[id]!==t||!F)return;const hex=c.slice(0,2);
    if(!tdLock(t,F,'tcolours')){tdSetCol(t,F,'c1',hexTo63(hex[0]));tdSetCol(t,F,'c2',hexTo63(hex[1]))}
    t.colors=hex;t.detHex=key;// the web colours stay as the source gave them; the game colours are in team.det
    if(!tdLock(t,F,'tcolours')&&t.det)tdSave(t,'Team colours from its sources turned into game colours');else{S.teams[t.id]=t;Store.put('teams',t)}
    if(S.ui.teamId===id&&S.ui.view==='teams'&&!TD.id)rerender()}catch(e){console.warn('team colours',e)}},600)}
{const _on=window.__onSaveTeam;window.__onSaveTeam=t=>{if(_on)_on(t);try{if(t&&!t.sameAs&&Array.isArray(t.colors)&&t.colors.length>=2&&t.detHex!==t.colors.join('|').toLowerCase()&&t.colors.join('|').toLowerCase()!=='#1f4fd1|#ffffff')tdFromColours(t.id)}catch(e){}}}

/* ================= Kits tab and kit designer: a strip's colours as the game has them =================
   The user, 9 December 2026: "in kits tab in team edit, show the right colors under each kit and remove the rest. make sure the
   edit kit also has the right colors and remove the un-editable colors by the system. also, the number color is important ...
   find it and link it", and "the kit editor still use 255 value RGB instead of the 63 needed for the game".
   A kit card shows the colours the game's Edit, Strip lets you set on a strip with a pasted image, as its strip has them in the
   team's file with what you set on top: Base Colour (team.det.strips, the same value as Detailed Settings) and the Font Colour
   of Name Print, Squad Number, Chest Number and Shorts Number (team.det.names, .nums, .chests, .snums), each red, green and
   blue from 0 to 63. Shorts and socks are offered too (team.det.shorts, .socks): the user, 10 December 2026, "you can edit
   shorts and socks and shoes regardless if it shows or not. similar to the shirt". The kit sheet's shirt and shorts colours
   (app-kit-codes.js, read whenever a kit's picture changes) are offered beside the base and shorts colour. A team the game keeps the strips of shows them without controls. The web colours a kit used to show
   (shirt, 2nd, shorts, socks, numbers) are gone from the card: they were the studio's drawing colours, not the game's. */
const KG=[['base','Base colour'],['shorts','Shorts'],['socks','Socks'],['name','Name print'],['num','Squad number'],['chest','Chest number'],['snum','Shorts number']],KG_AT={shorts:'shorts',socks:'socks',name:'names',num:'nums',chest:'chests',snum:'snums'};
/* Whether each marking shows (team.det.marks: {<strip ID>: {name, chest, snum}}, only what differs from the file): Name print and
   Chest number shown or off, Shorts number left, right or off, as the game's Edit, Strip, Markings has them (TED.MARK, GAME_TESTS 59). */
const KGM_LBL={name:'Name print',chest:'Chest number',snum:'Shorts number'},KGM_OPT={name:['Off','Shown'],chest:['Off','Shown'],snum:['Off','Left','Right']},KGM_ORDER={name:[1,0],chest:[1,0],snum:[1,2,0]};
const kgmVal=(t,s,k)=>{const m=((t.det||{}).marks||{})[s.id];return m&&m[k]!=null?m[k]:s.marks[k]};
const kgmIsSet=(t,s,k)=>{const m=((t.det||{}).marks||{})[s.id];return !!m&&m[k]!=null};
function kgmSet(t,F,id,k,v){v=markClean(k,v);const s=tdStrip(F,id);if(v==null||!s||!KGM_LBL[k]||tdLock(t,F,'tcolours'))return false;
  const d=t.det=t.det||{},M=d.marks=d.marks||{},m=M[id]=M[id]||{};if(s.marks[k]===v)delete m[k];else m[k]=v;tdTidy(t);return true}
const kgmHTML=(t,s)=>`<div style="margin:8px 0 2px"><b>Markings shown</b> <span class="muted">(Edit, Strip, Markings: Display; left and right are the player's own thigh)</span></div><div class="grid" style="gap:6px;margin:6px 0">${Object.keys(KGM_LBL).map(k=>{const v=kgmVal(t,s,k),set=kgmIsSet(t,s,k);
  return `<div class="row" style="gap:8px;align-items:center"><span style="width:128px">${KGM_LBL[k]}</span><select data-ch="kgMark" data-id="${s.id}" data-k="${k}" aria-label="${KGM_LBL[k]}: display" style="width:auto">${KGM_ORDER[k].map(o=>`<option value="${o}" ${o===v?'selected':''}>${KGM_OPT[k][o]}</option>`).join('')}</select><span class="tag t-upd kgset" ${set?'':'hidden'}>Changed</span><button class="sm ghost kgset" data-act="kgMarkReset" data-id="${s.id}" data-k="${k}" title="In the file: ${KGM_OPT[k][s.marks[k]]}" ${set?'':'hidden'}>As in the file</button></div>`}).join('')}</div>`;
const kgVal=(t,F,s,w)=>w==='base'?tdVal(t,F,'strip:'+s.id):((t.det||{})[KG_AT[w]]||{})[s.id]||((tdSeed(t,F)||{})[KG_AT[w]]||{})[s.id]||s[w];
const kgSeeded=(t,F,s,w)=>{const sd=tdSeed(t,F);return !!sd&&!kgIsSet(t,s,w)&&!!(w==='base'?sd.strips[s.id]:(sd[KG_AT[w]]||{})[s.id])};
const kgIsSet=(t,s,w)=>{const d=t.det||{};return w==='base'?!!((d.strips||{})[s.id]||(s.id===0&&d.c1)||(s.id===2&&d.c2)):!!(d[KG_AT[w]]||{})[s.id]};
function kgSet(t,F,id,w,c){if(w==='base')return tdSetCol(t,F,'strip:'+id,c);c=detClean(c);const s=tdStrip(F,id);if(!c||!s||tdLock(t,F,'tcolours'))return false;
  const d=t.det=t.det||{},m=d[KG_AT[w]]=d[KG_AT[w]]||{};if(tdSame(s[w],c))delete m[id];else m[id]=c;tdTidy(t);return true}
const kgSw=c=>`<span class="kgsw" style="display:inline-block;width:14px;height:14px;border-radius:3px;border:1px solid var(--line);vertical-align:-3px;background:${tdHex(c)}"></span>`;
// three boxes of 0 to 63 with their swatch: the one colour control of the Kits tab and the kit designer
const col63HTML=(attrs,c,label)=>`<span class="c63">${pick63(c,label,'kgsw')}${[0,1,2].map(j=>`<input type="number" min="0" max="63" step="1" ${attrs} data-j="${j}" value="${c[j]}" style="width:58px" aria-label="${esc(label)}: ${['red','green','blue'][j]}, 0 to 63">`).join('')}</span>`;
const col63Read=el=>{const box=el.closest('.c63');const c=[0,1,2].map(j=>{const i=box.querySelector('input[data-j="'+j+'"]'),v=Math.max(0,Math.min(63,Math.round(+i.value)||0));if(String(i.value)!==String(v))i.value=v;return v});pick63Set(box.querySelector('.kgsw'),c);return c};
const kgBox=t=>`<div class="small kitg" data-team="${esc(t.id)}" style="margin-top:10px"><span class="muted">Reading the team file…</span></div>`;
function kgHTML(t,F,k){if(t.sameAs)return '<span class="muted">This is a cup copy of the team: its colours are set on its league copy.</span>';if(!F)return '<span class="muted">This team has no team file yet, so the game has no colours for this kit. Give the team a code on Game codes first.</span>';
  const s=F.strips.find(z=>z.k===OF_KIT_SLOT.indexOf(k.slot));if(!s)return '<span class="muted">The team\'s file has no strip in this place yet, so there are no colours to set. The strip is written with the next export.</span>';
  const lock=tdLock(t,F,'tcolours'),head=`<b>Colours in the game</b> <span class="muted">(Edit, Strip: Base Colour, Shorts, Socks, and the Font Colour of each marking; red, green, blue, each 0 to 63)</span>`;
  if(lock)return `${head}<div class="grid" style="gap:6px;margin:6px 0">${KG.map(([w,l])=>`<div>${kgSw(s[w])} ${l}: ${s[w].join(' / ')}</div>`).join('')}${Object.keys(KGM_LBL).map(k=>`<div>${KGM_LBL[k]}: ${KGM_OPT[k][s.marks[k]].toLowerCase()}</div>`).join('')}</div><span class="muted">${esc(lock)} They can't be changed here.</span>`;
  const sheet=k.codes&&detClean(k.codes.jersey),sheetS=k.codes&&detClean(k.codes.shorts);
  return `${head}<div class="grid" style="gap:6px;margin:6px 0">${KG.map(([w,l])=>{const v=kgVal(t,F,s,w),set=kgIsSet(t,s,w);
    return `<div class="row" style="gap:8px;align-items:center"><span style="width:128px">${l}</span>${col63HTML(`data-ch="kgCol" data-id="${s.id}" data-w="${w}"`,v,l)}${w==='shorts'&&set&&k.shortsAuto===v.join()?'<span class="muted">from the kit sheet</span>':''}${w==='base'&&set&&k.baseAuto===v.join()?'<span class="muted">from the kit sheet</span>':''}${kgSeeded(t,F,s,w)?'<span class="muted">from the kit\'s colours</span>':''}<span class="tag t-upd kgset" ${set?'':'hidden'}>Changed</span><button class="sm ghost kgset" data-act="kgReset" data-id="${s.id}" data-w="${w}" title="In the file: ${s[w].join(' / ')}" ${set?'':'hidden'}>As in the file</button></div>`}).join('')}</div>${kgmHTML(t,s)}
    ${sheet&&!tdSame(sheet,kgVal(t,F,s,'base'))?`<button class="sm" data-act="kgUse" data-id="${s.id}" data-w="base" data-c="${sheet.join(',')}">Use the kit sheet's shirt colour as the base colour, ${sheet.join(' / ')}</button> `:''}${sheetS&&!tdSame(sheetS,kgVal(t,F,s,'shorts'))?`<button class="sm" data-act="kgUse" data-id="${s.id}" data-w="shorts" data-c="${sheetS.join(',')}">Use the kit sheet's shorts colour, ${sheetS.join(' / ')}</button> `:''}<span class="muted">${s.id===0?'The base colour of this strip is also team colour 1. ':s.id===2?'The base colour of this strip is also team colour 2. ':''}Written into the team's file by the next export.${k.img?'':' This kit has no picture, so the game shows its own kit in these colours: no picture is drawn. The shirt\'s design and collar stay as the file has them.'}</span>`}
// The kit sheet's shorts colour, set for the kit's strip by itself (app-kit-codes.js, the kitCodes job). Not where the game keeps the
// team's strips, not for a cup copy, and never over a shorts colour you set: k.shortsAuto is the value this put there, and a
// value that is not that one is yours. Returns true when the team's settings changed.
async function kgShortsAuto(t,k){const c=k.codes&&!k.codes.unsure&&detClean(k.codes.shorts);if(!c||t.sameAs)return false;let F=null;try{F=await tdFile(t)}catch(e){}
  if(!F||tdLock(t,F,'tcolours'))return false;const s=F.strips.find(z=>z.k===OF_KIT_SLOT.indexOf(k.slot));if(!s)return false;
  const cur=((t.det||{}).shorts||{})[s.id];if(cur&&cur.join()!==k.shortsAuto)return false;
  const was=JSON.stringify(cur||null);kgSet(t,F,s.id,'shorts',c);k.shortsAuto=c.join();return was!==JSON.stringify(((t.det||{}).shorts||{})[s.id]||null)}
// The socks colour measured on the kit's picture, set for the kit's strip by itself, as the shorts colour is (the user, 12 December
// 2026: "the point is to make all available colors editable"). Never over a socks colour you set: k.socksAuto is what this put there.
async function kgSocksAuto(t,k){const c=k.codes&&!k.codes.unsure&&detClean(k.codes.socks);if(!c||t.sameAs)return false;let F=null;try{F=await tdFile(t)}catch(e){}
  if(!F||tdLock(t,F,'tcolours'))return false;const s=F.strips.find(z=>z.k===OF_KIT_SLOT.indexOf(k.slot));if(!s)return false;
  const cur=((t.det||{}).socks||{})[s.id];if(cur&&cur.join()!==k.socksAuto)return false;
  const was=JSON.stringify(cur||null);kgSet(t,F,s.id,'socks',c);k.socksAuto=c.join();return was!==JSON.stringify(((t.det||{}).socks||{})[s.id]||null)}
/* The kit sheet's shirt colour, set as the base colour of the kit's strip by itself, as the shorts colour is (the user, 12
   December 2026: "Al Ittihad have kits with written color codes but none of the values got updated"; until then it was only
   a button under the kit). Never over a base colour you set: k.baseAuto is the value this put there. The 1st strip's base
   colour is team colour 1 and the 3rd's team colour 2, so those follow. */
async function kgBaseAuto(t,k){const c=k.codes&&!k.codes.unsure&&detClean(k.codes.jersey);if(!c||t.sameAs)return false;let F=null;try{F=await tdFile(t)}catch(e){}
  if(!F||tdLock(t,F,'tcolours'))return false;const s=F.strips.find(z=>z.k===OF_KIT_SLOT.indexOf(k.slot));if(!s)return false;
  const d=t.det||{},cur=(d.strips||{})[s.id]||(s.id===0&&d.c1)||(s.id===2&&d.c2)||null;if(cur&&cur.join()!==k.baseAuto)return false;
  const was=kgVal(t,F,s,'base').join();kgSet(t,F,s.id,'base',c);k.baseAuto=c.join();return was!==kgVal(t,F,s,'base').join()}
async function kgFill(t){let F=null;try{F=await tdFile(t)}catch(e){}if(S.ui.teamId!==t.id)return;
  document.querySelectorAll('.kitg').forEach(el=>{if(el.dataset.team!==t.id)return;const k=(t.kits||[])[+el.closest('[data-kit]').dataset.kit];if(k)el.innerHTML=kgHTML(t,F,k)})}
const kgCtx=async()=>{const t=S.teams[S.ui.teamId];if(!t||t.sameAs)return null;let F=null;try{F=await tdFile(t)}catch(e){}return F?{t,F}:null};
CH.kgCol=async el=>{const c=col63Read(el),x=await kgCtx();if(!x)return;const id=+el.dataset.id,w=el.dataset.w,s=tdStrip(x.F,id);if(!s||tdSame(c,kgVal(x.t,x.F,s,w)))return;
  if(!kgSet(x.t,x.F,id,w,c))return;tdSave(x.t,'Kit colour set on the Kits tab');
  // no redraw: the next of the three boxes keeps the cursor; the row is marked in place
  const row=el.closest('.row'),set=kgIsSet(x.t,s,w);if(row)row.querySelectorAll('.kgset').forEach(e=>{e.hidden=!set})};
CH.kgMark=async el=>{const x=await kgCtx();if(!x)return;const id=+el.dataset.id,k=el.dataset.k,s=tdStrip(x.F,id);if(!s)return;
  if(!kgmSet(x.t,x.F,id,k,+el.value)){el.value=String(kgmVal(x.t,s,k));return}tdSave(x.t,KGM_LBL[k]+' display set on the Kits tab');
  const row=el.closest('.row'),set=kgmIsSet(x.t,s,k);if(row)row.querySelectorAll('.kgset').forEach(e=>{e.hidden=!set})};
ACT.kgMarkReset=async el=>{const x=await kgCtx();if(!x)return;const m=((x.t.det||{}).marks||{})[+el.dataset.id];if(m)delete m[el.dataset.k];
  tdSave(x.t,KGM_LBL[el.dataset.k]+' display set back to the file\'s on the Kits tab');S.ui.keepScroll=true;rerender()};
ACT.kgReset=async el=>{const x=await kgCtx();if(!x)return;const {t,F}=x,id=+el.dataset.id,w=el.dataset.w,d=t.det||{};
  if(w!=='base'){if(d[KG_AT[w]])delete d[KG_AT[w]][id]}
  else{const key=id===0?'c1':id===2?'c2':'';if(d.strips)delete d.strips[id];if(key){delete d[key];t.colors=(t.colors||['#1f4fd1','#ffffff']).slice(0,2);t.colors[key==='c1'?0:1]=tdHex(F[key]);t.detHex=t.colors.join('|').toLowerCase()}}
  tdSave(t,'Kit colour set back to the file\'s on the Kits tab');S.ui.keepScroll=true;rerender()};
ACT.kgUse=async el=>{const x=await kgCtx();if(!x)return;if(kgSet(x.t,x.F,+el.dataset.id,el.dataset.w||'base',el.dataset.c.split(',').map(Number))){tdSave(x.t,'Kit sheet colour used on the Kits tab');S.ui.keepScroll=true;rerender()}};
// the kit designer: the strip of the kit it has open, and its numbers colour from the team's file (once per opened kit)
async function kdStrip(o){const t=S.teams[o.teamId],k=t&&(t.kits||[])[o.i];if(!t||!k||t.sameAs)return null;let F=null;try{F=await tdFile(t)}catch(e){}if(!F)return null;
  const s=F.strips.find(z=>z.k===OF_KIT_SLOT.indexOf(k.slot));return s?{t,F,s,lock:tdLock(t,F,'tcolours')}:null}
async function kdNumFill(o){const x=await kdStrip(o);if(S.ui.kit!==o)return;const row=document.getElementById('kd-num');
  if(x&&!o.numFile){o.numFile=true;o.numberColor=tdHex(kgVal(x.t,x.F,x.s,'num'));if(typeof drawKitPreview==='function'&&S.ui.view==='studio')drawKitPreview()}
  if(!row)return;const c=hexTo63(o.numberColor);
  if(!x||x.lock)row.innerHTML=`Numbers &amp; name<span>${kgSw(c)} ${x?c.join(' / '):'shown on the preview only'}</span><span class="small muted">${x?esc(x.lock)+' It can\'t be changed.':'This kit has no strip in the team\'s file yet.'}</span>`;
  else row.querySelectorAll('input').forEach(i=>{i.value=c[+i.dataset.j]}),pick63Set(row.querySelector('.kgsw'),o.numberColor)}
