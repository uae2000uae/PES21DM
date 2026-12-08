// PES 2021 Option Studio: Settings → Hidden and remembered (the user, 2026-11-29).
// The parts are one program in one global scope, loaded in order by index.html; this file only defines, nothing runs at load.
"use strict";
/* ================= EVERYTHING KEPT TO HIDE OR SKIP THINGS LATER IS SHOWN AND EDITABLE IN SETTINGS =================
   The user, 2026-11-29: "everything that the app holds for future filtration must be visible and editable by the user in
   Settings." Every mark a command leaves so that a list, a check or a look-up leaves something out next time is one kind below,
   with what it holds, a Remove per entry (the thing comes back where it was hidden) and Remove all. A new command that keeps
   such a mark adds its kind to HID_KINDS, nowhere else.
     ofdrop    team files deleted at a code with two files        Health check → Two files for one team code  settings.ofDrop
     ofimgdrop pictures deleted at an image name with two         Health check → Two pictures for one image name  settings.ofImgDrop
     simname   pairs marked "Different clubs"                     Health check → Similarly named teams     settings.simNameOk
     namesok   players marked "Different players" in a squad      Health check → Duplicates                team.namesOk
     orphan    option-file images ignored or left out             Health check → Images left out          settings.ofOrphan
     orkind    option-file images given a kind by hand            Health check → Images left out          settings.ofOrKind
     sqlook    IDs already looked up in eFootball for a squad     Cases of "---" in squad list             settings.sqLooked
     bldis     the new-baseline notice dismissed                  Overview                                 settings.blDismissed
     pf, dp, nl  answers of look-ups kept in this browser, by season (their team, his team, its league)    localStorage */
const hidTeam=id=>(S.teams[id]||{}).name||'a team no longer in the project';
const hidAns=(store,save,label)=>({list:()=>Object.entries(store()).map(([k,r])=>({key:k,label:label(k,r)})),rm:k=>{delete store()[k];save()},clr:()=>{const o=store();Object.keys(o).forEach(k=>delete o[k]);save()}});
const HID_KINDS=[
  {k:'ofdrop',t:'Team files deleted (Two files for one team code)',w:'Health check → Two files for one team code: the file kept at each code is the one in use; these are no longer listed or used. Remove one to list its code there again.',
   list:()=>Object.entries(S.settings.ofDrop||{}).map(([k,v])=>({key:k,label:(v&&v.file||k)+' · code '+(v&&v.code)+(v&&v.kept?' · kept '+v.kept:'')})),
   rm:k=>{delete (S.settings.ofDrop||{})[k];saveSettings()},clr:()=>{S.settings.ofDrop={};saveSettings()}},
  {k:'ofimgdrop',t:'Pictures deleted (Two pictures for one image name)',w:'Health check → Two pictures for one image name → Keep selected: these pictures are no longer listed or used. Remove one to list its image name there again.',
   list:()=>Object.entries(S.settings.ofImgDrop||{}).map(([k,v])=>({key:k,label:(v&&v.name||k)+(v&&v.size?' · '+kb(v.size):'')+(v&&v.kept?' · kept the '+kb(v.kept)+' picture':'')})),
   rm:k=>{delete (S.settings.ofImgDrop||{})[k];saveSettings()},clr:()=>{S.settings.ofImgDrop={};saveSettings()}},
  {k:'simname',t:'Pairs marked "Different clubs"',w:'Health check → Similarly named teams leaves these pairs out. Remove one to list it there again.',
   list:()=>Object.keys(S.settings.simNameOk||{}).map(k=>{const nm=id=>{const t=S.teams[id];return t?t.name+(+t.gameId?' ('+t.gameId+')':''):hidTeam(id)};
     return {key:k,label:k.split('|').map(nm).join(' and ')}}),
   rm:k=>{delete (S.settings.simNameOk||{})[k];saveSettings()},clr:()=>{S.settings.simNameOk={};saveSettings()}},
  {k:'namesok',t:'Players marked "Different players"',w:'Two players of one name in a squad, marked as two people: the duplicate check leaves them out.',
   list:()=>teamsArr().flatMap(t=>(t.namesOk||[]).map(n=>({key:t.id+'|'+n,label:t.name+': '+n}))),
   rm:k=>{const [id,...n]=k.split('|'),t=S.teams[id],nm=n.join('|');if(!t)return;t.namesOk=(t.namesOk||[]).filter(x=>x!==nm);saveTeam(t)},
   clr:()=>teamsArr().forEach(t=>{if((t.namesOk||[]).length){t.namesOk=[];saveTeam(t)}})},
  {k:'orphan',t:'Option-file images ignored or left out',w:'Health check → Images left out of the export does not list these again. "Left out" also keeps them out of every export.',
   list:()=>Object.entries(S.settings.ofOrphan||{}).map(([k,v])=>({key:k,label:k.replace(/^[^|]*\|/,'').split('/').pop()+(v==='del'?' (left out of every export)':' (ignored)')})),
   rm:k=>{delete (S.settings.ofOrphan||{})[k];saveSettings()},clr:()=>{S.settings.ofOrphan={};saveSettings()}},
  {k:'orkind',t:'Option-file images given a kind by hand',w:'The kind you told the studio an image is (crest, kit …), used when it is allocated.',
   list:()=>Object.entries(S.settings.ofOrKind||{}).map(([k,v])=>({key:k,label:k.replace(/^[^|]*\|/,'').split('/').pop()+': '+v})),
   rm:k=>{delete (S.settings.ofOrKind||{})[k];saveSettings()},clr:()=>{S.settings.ofOrKind={};saveSettings()}},
  {k:'sqlook',t:'IDs already looked up in eFootball',w:'IDs no team file holds, looked up once for a broken squad: they are not looked up again.',
   list:()=>Object.entries(S.settings.sqLooked||{}).map(([k,v])=>({key:k,label:'ID '+k+(v===1?': found in eFootball':': not in eFootball')})),
   rm:k=>{delete (S.settings.sqLooked||{})[k];saveSettings()},clr:()=>{S.settings.sqLooked={};saveSettings()}},
  {k:'bldis',t:'Dismissed notice: a newer baseline',w:'The notice that a newer baseline option file is on the site is not shown for this one.',
   list:()=>S.settings.blDismissed?[{key:'x',label:'Package '+S.settings.blDismissed}]:[],rm:()=>{delete S.settings.blDismissed;saveSettings()},clr:()=>{delete S.settings.blDismissed;saveSettings()}},
  Object.assign({k:'pf',t:'Look-up answers: the team a player plays for',w:'Kept in this browser for season '+'%s'+': Transferred players: the game has them in another team\'s file uses them to suggest a team.'},
    hidAns(()=>pfStore(),()=>pfSave(),(k,r)=>{const f=typeof findPlayer==='function'&&findPlayer(k);return (f?f.p.name+' ('+f.t.name+')':'a player')+': '+(r.note||r.club||'no answer')})),
  Object.assign({k:'dp',t:'Look-up answers: the club of a player in two teams',w:'Kept in this browser for season %s: Same player in two teams uses them to suggest a club.'},
    hidAns(()=>dpStore(),()=>dpSave(),(k,r)=>k.split('|')[0]+': '+(r.note||r.club||'no answer'))),
  Object.assign({k:'nl',t:'Look-up answers: the league of a team',w:'Kept in this browser for season %s: Teams without a league uses them to suggest a league.'},
    hidAns(()=>nlStore(),()=>nlSave(),(k,r)=>hidTeam(k)+': '+(r.note||r.league||'no answer')))];
function hiddenHTML(){const rows=HID_KINDS.map(K=>{let L=[];try{L=K.list()}catch(e){}return{K,L}});const n=rows.reduce((a,x)=>a+x.L.length,0);
  return `<h2>Hidden and remembered</h2><p class="sub" style="margin-top:-4px">What the studio keeps so that a list, a check or a look-up leaves something out or answers from memory next time. ${n?'Remove an entry and it comes back where it was hidden.':'Nothing is kept now.'}</p>
   <div class="grid g2">${rows.map(({K,L})=>`<div class="card"><div class="row" style="align-items:baseline"><h3 style="margin:0">${esc(K.t)} <span class="muted small">(${L.length})</span></h3><span class="spacer"></span>${L.length?`<button class="sm ghost" data-act="hidClr" data-k="${K.k}">Remove all</button>`:''}</div>
     <p class="small muted" style="margin:4px 0 8px">${esc(K.w.replace('%s',S.settings.season))}</p>
     ${L.length?`<details${L.length<=6?' open':''}><summary class="small" style="cursor:pointer">Show ${L.length===1?'it':'all '+L.length}</summary><div class="tw" style="max-height:260px;margin-top:6px"><table><tbody>${L.slice(0,500).map(x=>`<tr><td class="small">${esc(x.label)}</td><td style="width:1%"><button class="sm" data-act="hidRm" data-k="${K.k}" data-v="${esc(x.key)}" aria-label="Remove ${esc(x.label)}">Remove</button></td></tr>`).join('')}</tbody></table></div>${L.length>500?`<p class="small muted">and ${L.length-500} more: Remove all clears them too</p>`:''}</details>`:'<p class="small muted" style="margin:0">Nothing kept.</p>'}</div>`).join('')}</div>`}
ACT.hidRm=el=>{const K=HID_KINDS.find(x=>x.k===el.dataset.k);if(!K)return;K.rm(el.dataset.v);Store.rev++;toast('Removed: it comes back where it was hidden','ok');rerender()};
ACT.hidClr=async el=>{const K=HID_KINDS.find(x=>x.k===el.dataset.k);if(!K)return;const n=K.list().length;if(!n)return;
  if(!await ask('Remove all '+n+'?',`<b>${esc(K.t)}</b>: all ${n} come back where they were hidden. Nothing else in your project changes.`,'Remove all'))return;K.clr();Store.rev++;toast(n+' removed','ok');rerender()};
// the section goes after "This project" on the Settings page
{const _s=VIEWS.settings;VIEWS.settings=(...a)=>{const h=_s(...a),at=h.indexOf('<h2>Copy and move</h2>');let x='';try{x=hiddenHTML()}catch(e){console.error(e)}return at<0?h+x:h.slice(0,at)+x+h.slice(at)}}
