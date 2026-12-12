// PES 2021 Option Studio, part 6 of 14: Health check and its layout, pool leagues, cup participants.
// The parts are one program in one global scope, loaded in order by index.html; a later part may wrap what an earlier one defined.
"use strict";
/* ================= v2: health checks & cleanup ================= */
// a competition for national teams: the World Cup, those the international search made, or one named like it
// ("euro" alone also matched the Europa League, and "national" the English National League, so the words are exact)
const isNationalComp=c=>!!c&&(!!c.worldCup||!!c.intl||(/national teams?|nations|world cup|\beuros?\b|european championship|copa am[eé]rica|africa cup|afcon|asian cup|gold cup/i.test(c.name)&&!/club world/i.test(c.name)));
const CUP_RE=/(play-?offs?|\bschaal\b|\bpiala\b|ascenso|\bcup\b|\bcopa\b|pokal|coupe|beker|ta[cç]a\b|\bkupa|shield|super ?cup|supercopa|supercoppa|superta[cç]a|champions league|champions cup|europa league|conference league|libertadores|sudamericana|club world|nations league|asian cup|africa cup|world cup|troph|des champions|community shield|legend)/i;
const isCupComp=c=>!!c&&!c.gameLeague&&(c.type==='Cup'||/(champions league|champions cup|europa league|conference league|libertadores|sudamericana|club world)/i.test(c.name));
function findCupDuplicates(){const out=[];const leagueTeams=teamsArr().filter(t=>{const c=S.comps[t.compId];return !isCupComp(c)});
  teamsArr().forEach(t=>{const c=S.comps[t.compId];if(!isCupComp(c)||isNationalComp(c))return;let best=null,bs=0;
    leagueTeams.forEach(l=>{if(l.id===t.id)return;const sc=nameScore(t.name,l.name);if(sc>bs){bs=sc;best=l}});if(best&&bs>=0.8)out.push({cup:t,league:best,score:bs,comp:c})});return out}
function healthIssues(){const issues=[];const add=(sev,cat,msg,act)=>issues.push({sev,cat,msg,act});
  teamsArr().forEach(t=>{const ps=t.players||[];const c=S.comps[t.compId];const nat=isNationalComp(c);
    if(ps.length>40)add('err','Squad size',`${t.name} has ${ps.length} players; the game allows 40`,{a:'openTeam',id:t.id});
    else if(ps.length&&ps.length<18)add('warn','Squad size',`${t.name} has only ${ps.length} players`,{a:'openTeam',id:t.id});
    if(ps.length&&!ps.some(p=>p.pos==='GK'))add('err','Goalkeepers',`${t.name} has no goalkeeper`,{a:'openTeam',id:t.id});
    const nums={};ps.forEach(p=>{if(p.number)(nums[p.number]=nums[p.number]||[]).push(p.name)});const dup=Object.entries(nums).filter(([n,a])=>a.length>1);
    if(dup.length)add('warn','Shirt numbers',`${t.name}: ${dup.map(([n,a])=>'#'+n+' '+a.join(' & ')).join('; ')}`,{a:'fixNumbers',id:t.id,label:'Renumber'});
    const noNum=ps.filter(p=>!p.number).length;if(noNum)add('info','Shirt numbers',`${t.name}: ${noNum} players without a number`,{a:'fixNumbers',id:t.id,label:'Give numbers'});
    const longN=ps.filter(nameTooLong);if(longN.length)issues.push({sev:'warn',cat:'Names',msg:`${t.name}: ${longN.length} name${longN.length===1?'':'s'} too long for the game (${longN.slice(0,3).map(p=>{const s=shortenNames(p);return esc0(s.from)+' → '+esc0(s.to)}).join(', ')}${longN.length>3?', …':''})`,acts:[{a:'fixNames',id:t.id,label:'Shorten names'},{a:'openTeam',id:t.id,label:'Open'}]});
    if(!t.emblem&&!ofGameCrest(t))add('info','Images',`${t.name} has no emblem`,{a:'openTeamImg',id:t.id});// the game's own crest isn't a gap
    if(!SHORT_OK.test(t.short||''))issues.push({sev:'warn',cat:'Team info',msg:`${t.name}: short name ${t.short?'"'+t.short+'"':'is empty and'} should be 3 letters`,acts:[{a:'fixShort',id:t.id,label:'Use '+short3(t)},{a:'openTeamInfo',id:t.id,label:'Edit'}]});
    const un=ps.filter(unrated).length;if(un)add('info','Ratings',`${t.name}: ${un} unrated players`,{a:'efFill',id:t.id,label:'Live update'});
    // national teams are never listed here: they belong to the World Cup, which always has every one (the user, 2026-11-29:
    // "Team details → Competition, must not include national teams")
    if(inNoComp(t)&&!clubNoLeague(t)&&!isNationalTeam(t))add('info','Competitions',`${t.name} isn't in a competition`,{a:'openTeamInfo',id:t.id})});
  // two different players on one game ID: the game keeps the one in the part it imports last
  try{sharedIds().forEach(({id,a})=>{const last=a[a.length-1],tie=a.length>1&&gameOrder(a[a.length-2].t)===gameOrder(last.t)&&!samePerson(a[a.length-2].p.name,last.p.name);
    const people=[];a.slice().reverse().forEach(x=>{if(!people.some(y=>samePerson(y.p.name,x.p.name)))people.push(x)});
    // one of them is the game's own player under that ID but is not linked to the record, because the other uses it in the studio
    // (Fabio Depaoli and Luca Caldirola on 111175): the row says whose ID it is, and he is the first to keep it
    const own=sharedOwner({id,a});if(own){const k=people.findIndex(x=>samePerson(x.p.name,own.p.name));if(k>0)people.unshift(...people.splice(k,1))}
    const rec=own&&pcGame().get(id),club=rec&&rec.files[0]&&rec.files[0].club,users=people.filter(x=>!own||!samePerson(x.p.name,own.p.name)).map(x=>esc0(x.p.name)).join(' and ');
    issues.push({sev:'warn',cat:'Shared game IDs',msg:`${a.map(x=>esc0(x.p.name)+' ('+x.t.name+')').join(' and ')} are on one game ID, ${id}, but ${people.length===2?'are two different players':'are '+people.length+' different players'}. ${own?'The game\'s player under that ID is '+esc0(own.p.name)+(club?', in '+club+'\'s file':'')+', so the ID is his, but '+users+(people.length>2?' use':' uses')+' it in the studio, and the export leaves '+esc0(own.p.name)+' out until he has it back':'The game has one player there: '+(tie?'their team files are in the same part, so which one it ends with depends on the order it imports them':'it ends with '+esc0(last.p.name)+', whose team file it imports last')}`,
    acts:people.map(x=>({a:'sharedKeep',id:x.t.id+'|'+x.p.id,label:'Keep it with '+x.p.name}))})})}catch(e){}
  // players no game file has: the same finding as the export notes, one row per player with the code he can take (Game codes → Players)
  try{const np=NEW_IDS_TESTED&&S.settings.ofNewPlayers;const F=noFileFind();/* a team whose check did not finish is said, never passed over in silence (the user, 12 December 2026) */if(F.failed)issues.push({sev:'warn',cat:'Not in the game',msg:`${F.failed} team${F.failed===1?'':'s'} could not be checked for players the game doesn't have: a team file did not load. The export checks them again when it writes the files; here they are tried again within a minute`,acts:[{a:'nfRetry',label:'Check again'}]});if(F.bad.length){const have=pcReady(),ready=!F.scan&&have;if(!have&&nfOn())pcLoadAll();const P=ready?pcPlan():new Map();
    const SH=new Map(sharedIds().map(s=>[s.id,s.a]));
    F.bad.forEach(([t,L])=>{const by=new Map((t.players||[]).map(p=>[p.id,p]));L.forEach(x=>{const p=by.get(x.id);if(!p)return;const s=P.get(p.id),id=t.id+'|'+p.id;const hasId=pcHasId(p);// with a real ID: "no game file has him"; with none, or only the studio's placeholder: "has no game ID"
      const head=`${t.name}: ${esc0(p.name)}${p.pos?' ('+p.pos+')':''}: ${hasId?(o=>'the game has him under ID '+o.pid+(o.files[0]&&o.files[0].club?', in '+o.files[0].club+'\'s file':'')+', not in this team\'s')(pcOwnRec(p)):'has no game ID'}, so ${np?'the game refuses the team file that lists him':'the export leaves him out'}`;
      // a player WITH an ID is never offered another player's ID (the user, 2026-11-21): his team is looked up, and the record he
      // has there is linked; only his own record or his club record (a national team) is suggested straight away
      // The game has him in another team's file (the user, 2026-11-21). The team listing him is known, so the row offers at once:
      // Move to this team (the transfer: he leaves the original team and keeps his record), Keep in the original team (he leaves
      // this one), Find his current team (the look-up; its answer only decides which of the two comes first, or adds a third team).
      if(hasId&&!pcMay(p,s)){const r=pfStore()[p.id],g=ready?pfSug(t,p,r):null,own=pcOwnRec(p);
        // WHERE THE GAME HAS HIM, SAID RIGHT (the user, 2026-11-29, Jonas Wind of SPORTING BRAGA: "the game has him under ID 122035,
        // in DENMARK's file ... Keep in VFL WOLFSBURG. international players can be in their league and international squad. what
        // does VFL Wolfsburg have to do with anything?"). His entry 122035 is in DENMARK's file AND in VFL WOLFSBURG's, and the
        // studio's VFL WOLFSBURG squad still lists him: that club is the conflict, his country never is. The row named the first
        // file, a national team's. Now it names the club that still lists him in the studio (else the club file that holds him),
        // and says his national team's squad is fine: club and country share one ID.
        const natIds=typeof natGameIds==='function'?natGameIds():new Set(),files=own?own.files:[],clubF=files.filter(f=>!natIds.has(f.team)),natF=files.filter(f=>natIds.has(f.team));
        const holdT=g&&g.h&&g.h.t&&!isNationalTeam(g.h.t)===!isNationalTeam(t)?g.h.t:null;
        const orig=holdT?holdT.name:clubF[0]?clubF[0].club:'his original team';
        const natNote=natF.length&&!isNationalTeam(t)?' He is in '+natF.map(f=>f.club).join(' and ')+'\'s squad too, which is fine: club and country share one ID.':'';
        const where=own?`${t.name}: ${esc0(p.name)}${p.pos?' ('+p.pos+')':''}: the game has him under ID ${own.pid} at ${holdT?holdT.name:clubF[0]?clubF[0].club:files[0]?files[0].club:'another team'}${holdT?', and '+holdT.name+' still lists him in the studio':clubF.length?' in its option-file squad':''}. A player is in one club's squad at a time, so ${np?'the game refuses the team file that lists him here':'the export leaves him out of this team'} until one of the two lets him go.${natNote}`:head;
        // A DIFFERENT player is on his record (the user, 2026-11-28, Anthony Lopes of Angers SCO and Marcos Lavín of Académico de
        // Viseu on 40990): that is two different players on one game ID, and the row says so. The game's player under that ID is
        // this one (pcOwnRec: his name is on the record), so the ID is his: "Keep it with <him>" gives it back and the other
        // player takes a free ID of his own. The holder's team is not "his original team", so no "Keep in <that team>" here.
        const two=!!(g&&g.kind==='held'&&!samePerson(g.h.p.name,p.name));
        // listed once: when the two are already a row under Different players on one game ID (both linked to the record), not here too
        if(two&&SH.get(g.g.pid)&&SH.get(g.g.pid).some(x=>x.p.id===p.id))return;
        const note=(r?' '+esc0(r.note||'')+'.':'')+(g&&g.kind==='none'?' '+esc0(g.why)+'.':'');
        const head2=two?`${t.name}: ${esc0(p.name)}${p.pos?' ('+p.pos+')':''} and ${esc0(g.h.p.name)} (${g.h.t.name}) are two different players on one game ID, ${g.g.pid}. The game's player under that ID is ${esc0(p.name)}${own&&own.files[0]&&own.files[0].club?', in '+own.files[0].club+'\'s file':''}, so the ID is his, but ${esc0(g.h.p.name)} uses it in the studio. Until he has it back, ${np?'the game refuses the team file that lists him':'the export leaves him out'}`:'';
        const T=r&&r.club&&!r.err?pfTeam(t,r):null,third=T&&T.id!==t.id&&!(g&&g.h&&g.h.t.id===T.id)&&norm(T.name)!==norm(orig)?[{a:'pfMove',id,label:'Move to '+T.name}]:[];
        // his record is in his country's file (or his club's, for a national team's row): club and country share one ID in the game
        // (1,264 IDs of the 2026-27 file are in both a national team's file and a club's), so he is kept in both on that ID
        const natRec=(h=>!!h&&isNationalTeam(h.t)!==isNationalTeam(t))(own&&pcHeld().get(own.pid));
        const move=!g||g.kind==='none'?null:g.kind==='link'?{a:'pfLink',id,label:natRec?'Keep in both teams':'Move to this team'}:{a:'pfReplace',id,label:two?'Keep it with '+p.name:'Move to this team'};
        const keep={a:'pfRemove',id,label:natRec||two?'Remove from this team':'Keep at '+orig+' (remove from here)'},// a national team is not "the original team" of a club player
find={a:'pfFind',id,label:r?'Look up again':'Find his current team'};
        const there=third.length||(g&&g.plays==='there')||(T&&norm(T.name)===norm(orig));// the look-up says he does not play here
        // a team added to the project (the option file has no team file of its own for it): its squad is the new one, so the player
        // moved here. Move to this team is then the suggested action that Apply all suggested actions runs (the user, 2026-11-28);
        // never Replace (a different player on his record) or Keep in both teams, and not when a look-up says he plays elsewhere
        // (2026-11-28, later the same day: "there is no apply suggested actions to all or find their teams") every row's suggested
        // action runs in Apply all, for any team: Move to this team / Keep in both teams when nothing says he plays elsewhere,
        // Keep in <original team> when a look-up says he plays there. Not in the group run: two different players on one ID
        // (Keep it with …), Move to <a third team> (a team is picked in a dialog), and a row with nothing to go by.
        {const first=third.length||two?null:move?(there?keep:move):null;if(first)first.bulk=true}
        issues.push({sev:np?'err':'warn',cat:'Not in the game',msg:(two?head2:where)+note,acts:[...third,...(move?(there&&!two?[keep,move]:[move,keep]):[keep]),find]});return}
      issues.push({sev:np?'err':'warn',cat:'Not in the game',msg:`${head}${s?'. Suggested: '+esc0(pcWhyNote(s,t)):ready?'. No free player code is left for him: delete a team or competition you don\'t want to make room (Make room)':''}`,
        acts:[...(s?[{a:'pcGive',id,label:pcWhy(s)}]:ready?[{a:'pcRoomOpen',id,label:'Make room'}]:[]),{a:'pcOpen',id,label:'Game codes'}]})})})}}catch(e){}
  // players holding game IDs in a team that has no game ID (orphIds): Should fix, with Take their IDs off (N): frees K
  try{orphIds().forEach(({t,ps,used,same,other})=>{const n=ps.length,fr=n-used;issues.push({sev:'warn',cat:'Game IDs',msg:`${t.name}: ${hcPl(n,'player')} hold${n===1?'s':''} ${n===1?'a game ID':'game IDs'} the game has, but the team has no game ID of its own, so the game never has ${n===1?'him':'them'} here. ${same?hcPl(same,'ID')+' '+(same===1?'is':'are')+' used by the same player at a team in the game. ':''}${other.length?hcPl(other.length,'ID')+' '+(other.length===1?'is':'are')+' on a different player at a team in the game: '+other.slice(0,4).map(o=>esc0(o.p.name)+"'s "+o.id+' is on '+esc0(o.h.p.name)+' ('+o.h.t.name+')').join('; ')+(other.length>4?'; and '+(other.length-4)+' more':'')+'. ':''}Freeing makes ${fr?hcPl(fr,'ID'):'no ID'} available`,
    // the command is named for what it does, with what it frees; when it frees nothing, giving the team an ID is the first fix
    acts:(f=>fr?f:[f[1],f[0],f[2]])([{a:'orphFree',id:t.id,label:(n===1?'Take his ID off':'Take their IDs off ('+n+')')+(fr?': frees '+fr:': frees none')},{a:'hcCodes',id:t.id,label:'Give the team an ID'},{a:'openTeam',id:t.id,label:'Open'}])})})}catch(e){}
  // a team filed under one league on a code of another: the game lists a team by its code, so it plays in the code's league
  try{if(S.settings.ofPkg&&PES21_TEAMS)teamsArr().forEach(t=>{if(t.sameAs||t.noCode||!+t.gameId)return;const k=teamLeagueKey(t),l=slotLeagueOf(t.gameId);if(!k||!l||k===l)return;
    issues.push({sev:'warn',cat:'Game IDs',msg:`${t.name}: is filed under ${compName(t.compId)}, but its code, ${t.gameId}, is a code of ${csLeagueName(l)} in the game, so the game lists the team there${codeFixedWhy('team',+t.gameId,t)?(gbOrig(t)?'. The game keeps that ID for its own team, '+gbOrig(t).name+', which is in your project: it can take its ID back':'. The game keeps that ID for its own team, so it can\'t be released'):''}`,acts:[gbOrig(t)?{a:'gbOne',id:t.id,label:'Give '+t.gameId+' back to '+gbOrig(t).name}:null,codeFixedWhy('team',+t.gameId,t)?null:{a:'wlFree',id:t.id,label:'Release the ID'},{a:'hcCodes',id:t.id,label:'Game codes'},{a:'openTeam',id:t.id,label:'Open'}].filter(Boolean)})})}catch(e){}
  // a name or crest the project holds that the game keeps for itself (the export's note, one row each, with the same fix as Game codes; the user, 12 December 2026)
  try{if(typeof ruleKept==='function'){const K=ruleKept();[...K.T,...K.C].forEach(([a,b])=>{const team=Array.isArray(a.players),what=[b.name!==a.name?'the name '+esc0(a.name)+' (the game shows '+esc0(b.name)+')':'',a.emblem&&!b.emblem?'a '+(team?'crest':'logo'):''].filter(Boolean).join(' and ');
    issues.push({sev:'info',cat:'Game name',msg:`${a.name}: the project holds ${what} the game keeps for itself. The export writes it as the project has it, and the game shows its own`,acts:[{a:'ruleGiveBack',id:a.id,label:'Leave to the game…'},{a:'hcCodes',id:a.id,label:'Game codes'}]})})}}catch(e){}
  // a team on a code whose name the game fixes, under another name: it is expected to play under the game's name (nameFixed)
  try{if(S.settings.ofPkg){if(!PES21_TEAMS){if(!S.ui.pesTeamsLoading){S.ui.pesTeamsLoading=true;pes21Teams().then(()=>{S.ui.pesTeamsLoading=false;if(S.ui.view==='health')rerender()})}}
    else if(pcReady())teamsArr().forEach(t=>{if(t.sameAs||t.noCode||!+t.gameId||!nameFixed(t.gameId))return;const pn=pesTeamName(t.gameId);if(!fxNameDiffers(pn,t.name))return;// the same club under a longer or shorter name (S.C. Braga, SPORTING BRAGA) is not another name
      const sure=nameFixed(t.gameId)===2;
      issues.push({sev:'info',cat:'Game name',msg:`${t.name}: its code, ${t.gameId}, is ${esc0(pn)}'s in the game, ${sure?'and the game fixes that team\'s name. Expect this team to play with its own players under the name '+esc0(pn):'and the game may fix that team\'s name. It may play with its own players under the name '+esc0(pn)+': check it in the game'}`,acts:[{a:'hcCodes',id:t.id,label:'Game codes'},{a:'openTeam',id:t.id,label:'Open'}]})})}}catch(e){}
  return issues}
function findDuplicatePlayers(){const by=new Map();teamsArr().forEach(t=>{if(isNationalTeam(t)||t.sameAs||t.noCode)return;(t.players||[]).forEach(p=>{const k=p.ted&&p.ted.pid?'id:'+p.ted.pid:'n:'+norm(p.name)+'|'+(p.age||'');(by.get(k)||by.set(k,[]).get(k)).push({p,t})})});
  return [...by.values()].filter(a=>a.length>1&&new Set(a.map(x=>x.t.id)).size>1&&!idShared(a))}
// both kept until the project changes (keepList): the Health check page asked for them on every redraw, findDuplicatePlayers twice,
// and findCupDuplicates compares every cup team's name with every league team's
findCupDuplicates=keepList(findCupDuplicates);findDuplicatePlayers=keepList(findDuplicatePlayers);
// Two players on one game ID are one player only when their names share a word (initials aside): "K. GHANNAM" and "Khalid
// Al-Ghannam" are one man; "M. SAMUELSEN" and "MARC GUIU" are two, put on one record by the option file (2026-11-21).
// spellings differ ("Abdullah Alkhaibari", "A. Al-Khaibari"): a word of 4 letters or more of one name found in the other, run together, is enough
// name particles are not a shared word (2026-11-29: "Yasser Al-Shammari" and "Saud Al-Rashed", "Rakan Al-Harbi" and "NASSER AL
// GHAMDI" were one player by "Al", so Same player in two teams offered them a free ID each instead of Different players on one ID)
const NAME_PARTICLES=new Set(['al','el','ad','as','at','ar','an','bin','ibn','ben','bint','abu','de','da','do','dos','das','di','du','del','della','dei','van','von','der','den','la','le','los','las','mc','mac','st','jr']);
const samePerson=(a,b)=>{const ws=s=>norm(s).split(' ').filter(w=>w.length>1&&!NAME_PARTICLES.has(w));const A=ws(a),B=ws(b),jA=A.join(''),jB=B.join('');
  return A.some(w=>B.includes(w)||(w.length>=4&&jB.includes(w)))||B.some(w=>w.length>=4&&jA.includes(w))};
const idShared=a=>!!(a[0].p.ted&&a[0].p.ted.pid)&&a.some(x=>!samePerson(a[0].p.name,x.p.name));
// the game imports the option file's parts in order (WEPES/1 … 7), so on a shared game ID it ends with the player of the last part
// the order the game reads team files ticked together in: file-name order, the last one winning (tested; DATABASE_RULES 5a)
const _GORD={n:-1,m:null};const gameOrder=t=>{if(_GORD.n!==Store.rev||!_GORD.m){const T=teamsArr();const fs=[...new Set(T.map(x=>(S.teds[x.id]||{}).file).filter(Boolean))].sort((a,b)=>a.toLowerCase().localeCompare(b.toLowerCase()));_GORD.m=new Map(fs.map((f,i)=>[f,i]));_GORD.n=Store.rev}const f=t&&(S.teds[t.id]||{}).file;return f&&_GORD.m.has(f)?_GORD.m.get(f):1e6+1};
// RULE (the user, 2026-11-28: "different players with same ID must have its own sub heading ... we offer them new IDs or free IDs.
// i should already have that in the health check elsewhere"): every pair of different players on one game ID is listed here, once,
// under Game IDs → Different players on one game ID, with Keep it with … and Allocate free IDs. That includes the player the
// game has under the ID (its record carries his name, pcOwnRec) who is not linked to it because another player uses it in the
// studio: before, he was a row of "Players the game has in another team's file" with other commands.
const sharedLinked=(p,id)=>!!(p.ted&&+p.ted.pid===id);
// kept until dataKey moves: one health check asked for it several times, and each read every player of every team
let _SHID={k:'',v:null};
function sharedIds(){const d=dataKey();if(_SHID.k===d&&_SHID.v)return _SHID.v.slice();const v=sharedIdsMake();_SHID={k:dataKey()===d?d:'',v};return v.slice()}
function sharedIdsMake(){const by=new Map(),rdy=pcReady();teamsArr().forEach(t=>{if(t.sameAs||!teamHasGameId(t))return;(t.players||[]).forEach(p=>{let id=p.ted&&+p.ted.pid;
    if(!id&&rdy&&!p.codeOff&&validGameId(p.gameId)){const o=pcOwnRec(p);id=o?o.pid:0}if(!id)return;(by.get(id)||by.set(id,[]).get(id)).push({p,t})})});
  return [...by.entries()].filter(([id,a])=>a.length>1&&a.some(x=>sharedLinked(x.p,id))&&a.some(x=>!samePerson(a[0].p.name,x.p.name))).map(([id,a])=>({id,a:a.slice().sort((x,y)=>gameOrder(x.t)-gameOrder(y.t))}))}
// take the game ID off a player: he keeps his place in the squad and goes to "Players no game file has" for a code of his own
function codeOff(t,p){if(!p.codeWas)p.codeWas={gameId:p.gameId||'',ted:p.ted?clone(p.ted):null};p.ted=null;p.gameId='';delete p.codeSet;p.codeOff=true;NOFILE.delete(t.id);PCV++;saveTeam(t)}
// the players the ID is taken off: everyone who is not the keeper (his own club or country copy keeps it too)
const sharedOthers=(S2,keep)=>S2.a.filter(o=>!samePerson(o.p.name,keep.p.name));
// take the ID off the others and give each a free player ID straight away; with none left, Make room opens
// the game's own player under the ID, when he is in the group without being linked to the record: the ID is his
const sharedOwner=S2=>{if(!pcReady()||S2.a.every(x=>sharedLinked(x.p,S2.id)))return null;const g=pcGame().get(S2.id);return g&&S2.a.find(x=>!sharedLinked(x.p,S2.id)&&samePerson(g.name,x.p.name))||null};
// who keeps the ID when all are done at once: that player, else the one the game ends with (the team file it imports last)
const sharedKeeper=S2=>sharedOwner(S2)||S2.a[S2.a.length-1];
const sharedNeed=()=>sharedIds().reduce((n,S2)=>n+sharedOthers(S2,sharedKeeper(S2)).length,0);
async function sharedApply(list,label){const others=list.flatMap(x=>x.others);if(!others.length)return;
  // nothing is taken off anyone unless every one of them can have a free ID: otherwise they would be left with none
  for(let i=0;i<3&&nfTeams().some(t=>!noFileOf(t));i++)await noFileScan(true);await pcLoadAll();
  {const free=pcFreeCount();if(free!==null&&free<others.length){toast((free?'Only '+free+' free ID'+(free===1?' is':'s are'):'No free ID is')+' left for '+others.length+' player'+(others.length===1?'':'s')+'. Nothing was changed: make room first.','err');ACT.pcRoomOpen();return}}
  await takeSnapshot('Before '+label,true);histLabel(label,'Health',()=>{others.forEach(o=>codeOff(o.t,o.p));
    // a keeper who was not linked to the record (the game's own player under the ID) is linked to it now
    let gave=false;list.forEach(x=>{if(!sharedLinked(x.keep.p,x.id)){const g=pcGame().get(x.id);if(g){pcGive(x.keep.t,x.keep.p,{g,why:'found'});gave=true}}});if(gave)pcFlush()});
  const r=await histLabelAsync('Free IDs allocated: '+label,'Health',()=>codesFor(o=>others.some(x=>x.p.id===o.p.id)));
  toast(`${list.length===1?'Game ID '+list[0].id+' stays with '+list[0].keep.p.name+'. ':''}${r.n} player${r.n===1?'':'s'} now ${r.n===1?'has':'have'} a player ID of ${r.n===1?'his':'their'} own${r.left?'; '+r.left+' still need one: no free ID is left':''}`,r.left?'':'ok');
  rerender();if(r.left)ACT.pcRoomOpen()}
ACT.sharedKeep=async el=>{const x=pcFind(el.dataset.id);if(!x)return;const S2=sharedIds().find(s=>s.a.some(o=>o.p.id===x.p.id&&o.t.id===x.t.id));if(!S2){toast('That has changed: nothing to do','ok');rerender();return}const id=S2.id;
  await sharedApply([{id,keep:x,others:sharedOthers(S2,x)}],'Game ID '+id+' kept with '+x.p.name)};
// all of them: each ID stays with the player the game ends with (the team file it imports last), the others get free IDs
ACT.sharedAll=async()=>{const L=sharedIds().map(S2=>{const keep=sharedKeeper(S2);return{id:S2.id,keep,others:sharedOthers(S2,keep)}}).filter(x=>x.others.length);if(!L.length){toast('No game ID is shared by different players','ok');return}const n=L.reduce((a,x)=>a+x.others.length,0);
  if(!await ask('Allocate free IDs to '+n+' players?',`On each of <b>${L.length}</b> shared game ID${L.length===1?'':'s'} the ID stays with the player the game has there (the one whose name is on its team-file entry when he is not tied to it, else the one whose team file it imports last), and the other <b>${n}</b> player${n===1?'':'s'} each take an available player ID of ${n===1?'his':'their'} own:<ul class="small">${L.slice(0,12).map(x=>`<li>${x.id}: kept by <b>${esc(x.keep.p.name)}</b> (${esc(x.keep.t.name)}); a free ID for ${x.others.map(o=>esc(o.p.name)+' ('+esc(o.t.name)+')').join(', ')}</li>`).join('')}${L.length>12?`<li>… and ${L.length-12} more</li>`:''}</ul>If no ID is left for some, Make room opens. A snapshot is taken first.`,'Allocate '+n))return;
  await sharedApply(L,L.length+' shared game IDs: free IDs allocated to '+n+' players')};
/* ----- Linked to a different game record than his game ID: a new ID (the user, 2026-11-28: "offer to give a new ID for each and
   for all") -----
   The other fix beside "Use the game ID": the player lets go of both, the record he is linked to and the game ID he shows, and takes
   a free player ID the game has, as the shared-ID fix does (codeOff, then codesFor). Nothing is taken off anyone unless every one of
   them can have a free ID; with too few, nothing changes and Make room opens. */
const mislinkOf=t=>(t&&!t.sameAs&&teamHasGameId(t)?t.players||[]:[]).filter(p=>p.ted&&+p.ted.pid&&+p.gameId&&+p.ted.pid!==+p.gameId).map(p=>({t,p}));
const mislinkAll=()=>teamsArr().flatMap(mislinkOf);
// THE NAME CHECK (the user, 2026-11-28: "does the system check if this is the same player?", "add the name check and the new
// button"). Which of the two is his, by the names on the game's entries (needs the team files read):
//   own    the team-file entry carries his name: he is tied to his own entry and only the ID shown is wrong
//   given  the entry is a free ID he was allocated in the studio (codeSet): the tie is deliberate, the ID shown is wrong
//          (on the day of the rule, 4 of 5 such players were this: an allocated entry, and a source's number back on him)
//   id     the game has him, by name, under the ID shown and not under the entry: the tie is wrong
//   none   neither is his
// own and given: Use the team-file ID (his game ID becomes the entry's). id: Use the game ID. none: Allocate a free ID.
function mislinkKind(p){const G=pcGame(),e=G.get(+p.ted.pid),g=pcRealId(p.gameId)&&G.get(+p.gameId);
  if(e&&samePerson(e.name,p.name))return'own';if(e&&p.codeSet)return'given';if(g&&samePerson(g.name,p.name))return'id';return'none'}
const mislinkNone=L=>L.filter(o=>mislinkKind(o.p)==='none');
ACT.mislinkFile=el=>{const t=healthTeam(el);if(!t)return hcGone();if(!pcReady()){toast(pcNoFileWhy()||'Still reading the team files: try again in a moment','err');return}
  const L=mislinkOf(t).filter(o=>{const k=mislinkKind(o.p);return k==='own'||k==='given'});if(!L.length){toast('Nothing to change in '+t.name,'ok');rerender();return}
  histLabel('Use the team-file ID: '+t.name,'Health',()=>{L.forEach(o=>{o.p.gameId=+o.p.ted.pid});NOFILE.delete(t.id);saveTeam(t)});PCV++;
  toast(t.name+': '+hcPl(L.length,'player')+' now show'+(L.length===1?'s':'')+' the ID of '+(L.length===1?'his':'their')+' team-file entry ('+L.slice(0,3).map(o=>o.p.name+' '+o.p.ted.pid).join(', ')+(L.length>3?', …':'')+')','ok');rerender()};
async function mislinkApply(L,label){const why=pcNoFileWhy();if(why){toast(why,'err');return}
  for(let i=0;i<3&&nfTeams().some(t=>!noFileOf(t));i++)await noFileScan(true);await pcLoadAll();
  L=mislinkNone(L.filter(o=>S.teams[o.t.id]===o.t&&mislinkOf(o.t).some(x=>x.p===o.p)));if(!L.length){toast('Nothing left to change','ok');rerender();return}
  {const free=pcFreeCount();if(free!==null&&free<L.length){toast((free?'Only '+free+' free ID'+(free===1?' is':'s are'):'No free ID is')+' left for '+hcPl(L.length,'player')+'. Nothing was changed: make room first.','err');ACT.pcRoomOpen();return}}
  await takeSnapshot('Before '+label,true);histLabel(label,'Health',()=>L.forEach(o=>codeOff(o.t,o.p)));
  const r=await histLabelAsync('Free IDs allocated: '+label,'Health',()=>codesFor(o=>L.some(x=>x.p.id===o.p.id)));
  toast(`${hcPl(r.n,'player')} now ${r.n===1?'has':'have'} a player ID of ${r.n===1?'his':'their'} own${r.left?'; '+r.left+' still need one: no free ID is left':''}`,r.left?'':'ok');
  rerender();if(r.left)ACT.pcRoomOpen()}
const mislinkList=L=>`<ul class="small">${L.slice(0,12).map(o=>`<li><b>${esc(o.p.name)}</b> (${esc(o.t.name)}): game ID ${esc(o.p.gameId)}, team-file entry ${esc(o.p.ted.pid)}</li>`).join('')}${L.length>12?`<li>… and ${L.length-12} more</li>`:''}</ul>`;
const mislinkAsk=L=>ask('Allocate '+(L.length===1?'a free ID to '+L[0].p.name:'free IDs to '+L.length+' players')+'?',`${L.length===1?'This player lets':'Each of these players lets'} go of both, the team-file entry he is tied to and the game ID he shows, and takes a free player ID the game has. He keeps his place in the squad and his details.${mislinkList(L)}Use this when neither is his. When the game has him under his game ID, <b>Use the game ID</b> is the fix instead. If no ID is left for some, nothing changes and Make room opens. A snapshot is taken first.`,L.length===1?'Allocate a free ID':'Allocate '+L.length);
ACT.mislinkNew=async el=>{const t=healthTeam(el);if(!t)return hcGone();{const why=pcNoFileWhy();if(why){toast(why,'err');return}}if(!pcReady())await pcLoadAll();const L=mislinkNone(mislinkOf(t));if(!L.length){toast('No player of '+t.name+' needs a free ID: use the other buttons on the row','ok');rerender();return}
  if(!await mislinkAsk(L))return;await mislinkApply(L,t.name+': '+(L.length===1?'a free ID allocated to '+L[0].p.name:'free IDs allocated to '+L.length+' players'))};
ACT.mislinkNewAll=async()=>{{const why=pcNoFileWhy();if(why){toast(why,'err');return}}if(!pcReady())await pcLoadAll();const L=mislinkNone(mislinkAll());if(!L.length){toast('No player here needs a free ID: for each, either the team-file entry or the game ID is his','ok');rerender();return}
  if(!await mislinkAsk(L))return;await mislinkApply(L,'Free IDs allocated to '+hcPl(L.length,'player')+' whose ID differed from their team-file')};
/* ----- Players with a game ID in a team that has none (the user, 2026-11-28: "search for players with IDs their team has no IDs.
   and offer to free them. give it should fix status") -----
   A team with no game ID is not in the game, yet its players go on holding the game IDs they carry (pcHeld), so no other player
   can be given them. Listed: such a team's players whose ID is one the game has (a record in the option file's team files); a
   number only a source gave him holds nothing and is not listed. Teams kept out of the game (no code) are not listed: their
   players' IDs are free already. Take their IDs off takes the ID off each player (codeOff: he keeps his place and details, and is
   never linked back by name); the IDs are free codes again. When the team gets a game ID later, its players are listed as
   needing one and take free IDs then. Needs the option file's team files read. */
// Every such player is listed (the user, 2026-11-28: "i want those to show here as well"), and the row says how many of the IDs
// a player of a team in the game uses too: those stay taken whoever lets go of them here, so freeing them makes nothing
// available ("i used it and freed 930 IDs, the app still shows that i have none available": on the project of that day, 925 of
// the IDs were used by players of teams in the game, 667 of them the same man at his option-file club). `used` counts them.
// Who uses it there is said too (the user, 2026-11-28, on the 258 IDs that are on a different player: "i don't see this in
// health check!"): `same` counts the IDs the same man uses at a team in the game (he is one player, to be moved here once this
// team has an ID), `other` lists the IDs a DIFFERENT player uses there ([{p, h:{t,p}, id}]: two players on one ID, which the
// other game ID checks cannot show while this team is left out of them). used = same + other.length.
function orphIds(){if(!S.settings.ofPkg)return[];if(!pcReady()){if(nfOn())pcLoadAll();return[]}const G=pcGame(),out=[],live=new Map();
  const ids=p=>[p.ted&&+p.ted.pid,validGameId(p.gameId)?+p.gameId:0].filter(id=>id&&G.has(id));
  // a player linked to the record comes before one who only carries the number
  teamsArr().forEach(t=>{if(!t.sameAs&&!t.noCode&&teamHasGameId(t))(t.players||[]).forEach(p=>ids(p).forEach(id=>{const c=live.get(id);if(!c||(!(c.p.ted&&+c.p.ted.pid===id)&&p.ted&&+p.ted.pid===id))live.set(id,{t,p})}))});
  teamsArr().forEach(t=>{if(t.sameAs||t.noCode||t.parked||teamHasGameId(t))return;
    const ps=(t.players||[]).filter(p=>ids(p).length);if(!ps.length)return;let same=0;const other=[];
    ps.forEach(p=>{const I=ids(p);if(!I.every(id=>live.has(id)))return;const id=I[0],h=live.get(id);samePerson(h.p.name,p.name)?same++:other.push({p,h,id})});
    out.push({t,ps,same,other,used:same+other.length})});return out}
async function orphApply(L,label){L=L.map(x=>({t:x.t,ps:x.ps.filter(p=>S.teams[x.t.id]===x.t&&(x.t.players||[]).includes(p))})).filter(x=>x.ps.length);const n=L.reduce((a,x)=>a+x.ps.length,0);if(!n){toast('Nothing left to free','ok');rerender();return}
  await takeSnapshot('Before '+label,true);
  histLabel(label,'Health',()=>L.forEach(({t,ps})=>{ps.forEach(p=>{if(!p.codeWas)p.codeWas={gameId:p.gameId||'',ted:p.ted?clone(p.ted):null};p.ted=null;p.gameId='';delete p.codeSet;p.codeOff=true});NOFILE.delete(t.id);saveTeam(t)}));PCV++;
  const used=L.reduce((a,x)=>a+(x.used||0),0);
  toast(hcPl(n,'game ID')+' taken off players in '+hcPl(L.length,'team')+': '+hcPl(n-used,'ID')+' free now'+(used?', '+used+' still used by players of teams in the game':''),'ok');rerender()}
const orphAsk=(L,n)=>{const used=L.reduce((a,x)=>a+(x.used||0),0);return ask('Take the game ID off '+hcPl(n,'player')+'?',`<p><b>${hcPl(n-used,'ID')}</b> will be free afterwards.${used?` The other <b>${used}</b> ${used===1?'is':'are'} also used by a player of a team that is in the game, so ${used===1?'it stays':'they stay'} taken; taking ${used===1?'it':'them'} off here only removes the link that would let the player be moved to this team with his own team-file entry later.`:''}</p><ul class="small">${L.slice(0,12).map(x=>`<li><b>${esc(x.t.name)}</b>: ${hcPl(x.ps.length,'player')}${x.used?', '+x.used+' also used in the game':''}</li>`).join('')}${L.length>12?`<li>… and ${L.length-12} more</li>`:''}</ul>${L.length===1?'This team has':'These teams have'} no game ID, so the game does not have ${n===1?'this player':'these players'} there. The game ID is taken off ${n===1?'him':'each of them'}: he keeps his place in the squad and his details, and the ID becomes a free one that another player can take. If the team gets a game ID later, its players are listed as needing an ID and take free ones then. To keep ${n===1?'his ID':'their IDs'} instead, give the team a game ID on Game codes. A snapshot is taken first.`,'Take '+n+' off (frees '+(n-used)+')',!(n-used))};
ACT.orphFree=async el=>{const t=healthTeam(el);if(!t)return hcGone();const L=orphIds().filter(x=>x.t.id===t.id);if(!L.length){toast('Nothing to free in '+t.name,'ok');rerender();return}
  const n=L[0].ps.length;if(!await orphAsk(L,n))return;await orphApply(L,t.name+': '+hcPl(n,'game ID')+' freed')};
ACT.orphFreeAll=async()=>{const L=orphIds();if(!L.length){toast('No player holds a game ID in a team without one','ok');return}
  const n=L.reduce((a,x)=>a+x.ps.length,0);if(!await orphAsk(L,n))return;await orphApply(L,hcPl(n,'game ID')+' freed in '+hcPl(L.length,'team')+' with no game ID')};
// ONE NAME, Allocate free IDs, and one wording for every command that gives players IDs the game already has (the user,
// 2026-11-28: "use the same title for the command: Allocate free IDs. only use New IDs when the studio makes up IDs"). "New ID"
// is kept for an ID the studio makes up, which is locked until game test 25 (NEW_IDS_TESTED).
// ONE WORDING for every header command that gives players IDs (the user, 2026-11-28: "Different players on one game ID offers New
// player IDs for all (3 players) while there is none. keep it consistent in other places too, same wording"):
//   <command> (N): K free                    enough free IDs: the command runs
//   <command> (N): K free, make room  /  none free, make room      too few: the button opens Make room
//   <command> (N): counting free IDs         while the team files are still being read
// No "players" and no "only" in the button (the user, 2026-11-28); the tooltip says players.
// K is always the same number: the game's player IDs no player of a team in the game holds (pcFreeCount). The free IDs are one
// pool for all these commands, so each states the pool, not a share of it.
function idBtn(act,cmd,need,free,tip,cls='sm primary'){const who=hcPl(need,'player');
  if(free!==null&&free<need)return `<button class="sm primary" data-act="pcRoomOpen" title="${esc(who+' each need a free ID, and the game has '+(free||'none')+' free. Delete teams or competitions you don\'t want to free more.')}">${esc(cmd)} (${need}): ${free||'none'} free, make room</button>`;
  return `<button class="${cls}" data-act="${act}" title="${esc(tip+' Free IDs now: '+(free===null?'being counted':free)+'.')}">${esc(cmd)} (${need}): ${free===null?'counting free IDs':free+' free'}</button>`}
/* ----- A team with no ID, in a competition that is known: use one of the competition's free IDs (the user, 2026-11-28: "add
   use available competition IDs for all and for each ... for the teams that competition of is known") -----
   The competition is known when the team is filed under a league the game has (teamLeagueKey). Its free IDs are the league's
   free codes (leagueFreeCodes: a licensed team's code is never offered). Each team gets one, the suggested one first
   (codeSuggest), and no two teams the same; a league with fewer free IDs than teams serves them in name order and the rest
   are told there is none left. Using it is the Game codes allocation: a snapshot, the code is the team's (codeAssign) and the
   team takes over the players at that code (pcTeamTake). Needs the game's team list and the option file's team files read. */
function tidPlan(){const out=new Map();out.ready=false;if(!S.settings.ofPkg||typeof PES21_TEAMS==='undefined'||!PES21_TEAMS||!pcReady())return out;out.ready=true;
  const free=new Map(),used=new Set();
  teamsArr().forEach(t=>{if(t.sameAs||t.noCode||t.parked||+t.gameId||teamFileInfo(t))return;const key=teamLeagueKey(t);if(!key)return;
    if(!free.has(key))free.set(key,leagueFreeCodes(key));const L=free.get(key).filter(e=>!used.has(e.id));if(!L.length)return;
    const s=codeSuggest(t,L),e=s&&s.e.id?s.e:L[0];used.add(e.id);out.set(t.id,{code:e.id,key})});
  return out}
async function tidApply(L){let n=0;const bad=[];
  for(const {t,code,key} of L){if(!S.teams[t.id]||+t.gameId||!leagueFreeCodes(key).some(x=>x.id===code)||codeFixedWhy('team',code,null)){bad.push(t.name);continue}
    histLabel(t.name+' takes ID '+code+' of '+csLeagueName(key),'Health',()=>codeAssign('team',t,code));try{await pcTeamTake(t)}catch(e){console.error(e)}n++;await actProg(n+bad.length,L.length)}
  return{n,bad}}
/* ----- A team with no ID whose league is full: replace a team of the league (the user, 2026-11-29: "for teams with no place left
   in their league, Pick an ID must offer to replace this team with one that already has an ID in the same league. This issue
   should be tagged as information") -----
   The teams that can give their place up: holding an ID of that league, not a cup copy, not kept out of the game, and not on an
   ID the game fixes (its own team under its own name: codeFixedWhy). Those filed under another competition come first: they
   are in the league in the game only by their ID. The one picked is kept in the studio with its players, out of the game
   (noCode, parked: as Take ID off does), its ID goes to the code book, and the team with no ID takes it and the players at it. */
function tidSwapCands(t){const key=teamLeagueKey(t);if(!key)return[];
  return teamsArr().filter(x=>x!==t&&!x.sameAs&&!x.noCode&&!x.parked&&+x.gameId&&slotLeagueOf(+x.gameId)===key&&!teamFixed(x)&&!codeFixedWhy('team',+x.gameId,x))
    .sort((a,b)=>(a.compId===t.compId)-(b.compId===t.compId)||String(a.name).localeCompare(String(b.name)))}
ACT.tidSwap=async el=>{const t=healthTeam(el);if(!t)return hcGone();await fixedReady();const L=tidSwapCands(t),c=S.comps[t.compId];
  if(!L.length){modal(`<div class="mhead"><h2>No place for ${esc(t.name)} in ${esc(compName(t.compId))}</h2></div><p>Every place of ${esc(compName(t.compId))} in the game is held by a team the game keeps under its own name, so none can be replaced. ${esc(t.name)} stays in the studio with no place in the game.</p><div class="row end"><button data-act="close">Close</button><button data-act="hcCodes" data-id="${t.id}">Open Game codes</button></div>`);return}
  const pick=await new Promise(res=>{S.ui.askRes=res;modal(`<div class="mhead"><h2>A place for ${esc(t.name)} in ${esc(compName(t.compId))}</h2></div>
    <p class="small">Every place of ${esc(compName(t.compId))} in the game is held. Pick the team ${esc(t.name)} replaces: that team is kept in the studio with its players, out of the game and of every export, and ${esc(t.name)} takes its ID and the players at it. Teams the game keeps under their own names are not listed. A snapshot is taken first.</p>
    <select id="tid-pick" size="${Math.min(12,L.length+1)}" style="width:100%" aria-label="The team to replace">${L.map((x,i)=>`<option value="${x.id}"${i===0?' selected':''}>ID ${x.gameId} · ${esc(x.name)} · ${(x.players||[]).length} players${x.compId===t.compId?'':' · filed under '+esc(compName(x.compId)||'no competition')}</option>`).join('')}</select>
    <div class="row end" style="margin-top:12px"><button data-act="askNo">Cancel</button><button class="primary" data-act="tidSwapOk">Replace it</button></div>`)});
  const x=pick&&S.teams[pick];if(!x)return;const code=+x.gameId;
  if(!tidSwapCands(t).includes(x)){toast('That place was taken meanwhile: nothing changed','err');rerender();return}
  await takeSnapshot('Before '+t.name+' replaces '+x.name,true);
  histLabel(t.name+' replaces '+x.name+' on ID '+code,'Health',()=>{codeRecord('team',x);x.gameId='';x.noCode=true;x.codeSet=true;x.parked=true;saveTeam(x);codeAssign('team',t,code)});
  let pn='';try{pn=await pcTeamTake(t)}catch(e){console.error(e)}
  toast(t.name+' now has ID '+code+' of '+compName(t.compId)+'; '+x.name+' is kept in the studio, out of the game'+(pn||''),'ok');rerender()};
/* ----- Teams with no ID in no league of the game: delete them (the user, 2026-11-29) -----
   The same delete as on a team's page: asked first, a snapshot, the team with its players, its cup copies and its links. They
   hold no ID, so no code is freed. */
const nogList=()=>{const TID=tidPlan();if(!TID.ready)return[];return teamsArr().filter(t=>!t.sameAs&&!t.noCode&&!t.parked&&!+t.gameId&&!teamFileInfo(t)&&!teamLeagueKey(t)&&!TID.get(t.id)&&!clubNoLeague(t))};
async function nogDrop(L,label){const pl=L.reduce((n,t)=>n+(t.players||[]).length,0);
  if(!await ask(label,`<ul class="small">${L.slice(0,15).map(t=>`<li><b>${esc(t.name)}</b> · ${esc(compName(t.compId)||'no competition')} · ${hcPl((t.players||[]).length,'player')}</li>`).join('')}${L.length>15?`<li>… and ${L.length-15} more</li>`:''}</ul>${L.length===1?'It is':'They are'} deleted with ${hcPl(pl,'player')} and any cup copies. ${L.length===1?'It holds':'They hold'} no game ID, so no code is freed. A snapshot is taken first so you can restore ${L.length===1?'it':'them'}.`,'Delete '+(L.length===1?'':L.length),true))return;
  await takeSnapshot('Before deleting '+hcPl(L.length,'team')+' in no league of the game',true);histLabel('Health check: '+hcPl(L.length,'team')+' in no league of the game deleted','Health',()=>nlDrop(L));
  toast(hcPl(L.length,'team')+' deleted','ok');rerender()}
ACT.nogDel=async el=>{const t=healthTeam(el);if(!t)return hcGone();await nogDrop([t],'Delete '+t.name+'?')};
ACT.nogDelAll=async()=>{await fixedReady();const L=nogList();if(!L.length){toast('No team here to delete','ok');return}await nogDrop(L,'Delete '+hcPl(L.length,'team')+' in no league of the game?')};
/* ----- Teams on another league's ID: release the ID (the user, 2026-11-29: "add a command to release the ID from all and keep it
   free") -----
   The same as "— Free —" on Game codes: the ID goes into the code book as a free code of its own league (for a team of that league
   to take), and the team keeps its place in the studio with its players and no ID (Game codes → Files with no Codes, where only
   codes of its own league are offered). An ID the game keeps for its own team is never released (codeFixedWhy). */
const wlList=()=>teamsArr().filter(t=>!t.sameAs&&!t.noCode&&+t.gameId&&teamLeagueKey(t)&&slotLeagueOf(t.gameId)&&teamLeagueKey(t)!==slotLeagueOf(t.gameId)&&!codeFixedWhy('team',+t.gameId,t));
async function wlRelease(L,label){L=L.filter(t=>wlList().includes(t));if(!L.length){toast('No ID here can be released now','ok');rerender();return}
  if(!await ask(label,`<ul class="small">${L.slice(0,15).map(t=>`<li><b>${esc(t.name)}</b>: ID ${esc(t.gameId)} of ${esc(csLeagueName(slotLeagueOf(t.gameId)))} (filed under ${esc(compName(t.compId))})</li>`).join('')}${L.length>15?`<li>… and ${L.length-15} more</li>`:''}</ul>Each ID is released and kept free for a team of its own league (Game codes → Free codes). ${L.length===1?'The team keeps':'The teams keep'} ${L.length===1?'its':'their'} place in the studio with ${L.length===1?'its':'their'} players and no ID: ${L.length===1?'it is':'they are'} out of the game until given an ID of ${L.length===1?'its':'their'} own league (Game codes → Files with no Codes). A snapshot is taken first.`,'Release '+(L.length===1?'':L.length),true,true))return;
  await takeSnapshot('Before releasing '+hcPl(L.length,'ID'),true);
  histLabel(label.replace(/\?$/,''),'Health',()=>L.forEach(t=>{codeRecord('team',t);t.gameId='';t.noCode=true;t.codeSet=true;saveTeam(t)}));PCV++;
  toast(hcPl(L.length,'ID')+' released and kept free','ok');rerender()}
/* ----- A code the game keeps, given to the wrong club: back to its own team (the user, 2026-11-29: "only if you can give them
   back to the original team", then "yes, give them back") -----
   The automatic team-file step (before its fix the same day) put new clubs on codes the game keeps for its own team (Académico de
   Viseu on Olympique Lyonnais' 181). When that own team is in the project (matched by the game's name for the code), it takes the
   code back: it is filed under the code's league (slotComp), takes the code (codeAssign) and its players are placed on it
   (pcTeamTake); the ID it held before goes to the code book as a free code. The club that had the code keeps its players with no
   ID, as a team with no ID of its league (its generated team file is dropped, so the health check lists it and the automatic
   step can give it a free code of its own league). */
function gbOrig(x){if(!x||x.sameAs||x.noCode||!+x.gameId||!codeFixedWhy('team',+x.gameId,x)||!teamLeagueKey(x)||teamLeagueKey(x)===slotLeagueOf(x.gameId))return null;const pn=pesTeamName(x.gameId);if(!pn)return null;
  return teamsArr().find(o=>o!==x&&!o.sameAs&&isNationalTeam(o)===isNationalTeam(x)&&+o.gameId!==+x.gameId&&(norm(o.name)===norm(pn)||nameScore(o.name,pn)>=0.85))||null}
const gbList=()=>teamsArr().filter(x=>gbOrig(x));
async function gbApply(L,label){L=L.filter(x=>gbOrig(x));if(!L.length){toast('No code here can be given back now','ok');rerender();return}
  const P=L.map(x=>({x,o:gbOrig(x),code:+x.gameId,key:slotLeagueOf(x.gameId)}));
  if(!await ask(label,`<ul class="small">${P.slice(0,15).map(g=>`<li><b>${esc(g.o.name)}</b> takes ${g.code} back from <b>${esc(g.x.name)}</b>: it moves into ${esc(csLeagueName(g.key))}${+g.o.gameId?', and its ID '+esc(g.o.gameId)+' becomes a free code':''}</li>`).join('')}</ul>Each team that gets its code back takes over the players at it. The club that loses the code keeps its players with no ID: the health check then offers it a free code of its own league, if one is free. A snapshot is taken first.`,'Give '+(P.length===1?'it':P.length)+' back',false,true))return;
  await takeSnapshot('Before giving '+hcPl(P.length,'code')+' back',true);
  for(const g of P){histLabel(g.o.name+' takes '+g.code+' back from '+g.x.name,'Health',()=>{
      const c=slotComp(g.key,S.settings.ofPkg&&S.settings.ofPkg.id);if(c)g.o.compId=c.id;codeAssign('team',g.o,g.code);
      // the club that lost it: no ID, still a team of its league, its made-up file dropped
      delete g.x.noCode;g.x.gameId='';if(S.teds[g.x.id]&&S.teds[g.x.id].generated){delete S.teds[g.x.id];Store.del('teds',g.x.id)}saveTeam(g.x)});
    try{await pcTeamTake(g.o)}catch(e){console.error(e)}}
  PCV++;toast(hcPl(P.length,'code')+' given back to '+(P.length===1?P[0].o.name:'their own teams'),'ok');rerender()}
ACT.gbOne=async el=>{const x=healthTeam(el);if(!x)return hcGone();await fixedReady();const o=gbOrig(x);await gbApply([x],o?'Give '+x.gameId+' back to '+o.name+'?':'Give the code back?')};
ACT.gbAll=async()=>{await fixedReady();const L=gbList();await gbApply(L,'Give '+hcPl(L.length,'code')+' back to their own teams?')};
ACT.wlFree=async el=>{const t=healthTeam(el);if(!t)return hcGone();await fixedReady();await wlRelease([t],'Release ID '+t.gameId+' from '+t.name+'?')};
ACT.wlFreeAll=async()=>{await fixedReady();const L=wlList();await wlRelease(L,'Release '+hcPl(L.length,'ID')+'?')};
ACT.tidSwapOk=el=>{const v=($('#tid-pick')||{}).value;if(!v){toast('Pick a team first','err');return}askAnswer(el,v)};
ACT.tidUse=async el=>{const t=healthTeam(el);if(!t)return hcGone();await fixedReady();const u=tidPlan().get(t.id);if(!u){toast(compName(t.compId)+' has no free ID for '+t.name+' now: pick one on Game codes','err');rerender();return}
  await takeSnapshot('Before giving ID '+u.code+' to '+t.name,true);const r=await tidApply([{t,code:u.code,key:u.key}]);
  toast(r.n?t.name+' now has ID '+u.code+' of '+compName(t.compId)+', and takes over the players at that ID':'That ID was taken meanwhile: nothing changed',r.n?'ok':'err');rerender()};
ACT.tidUseAll=async()=>{await fixedReady();const P=tidPlan(),L=[...P].map(([id,u])=>({t:S.teams[id],code:u.code,key:u.key})).filter(x=>x.t).sort((a,b)=>String(a.t.name).localeCompare(String(b.t.name)));
  if(!L.length){toast('No team here is in a competition with a free ID','ok');return}
  const by=new Map();L.forEach(x=>{const c=compName(x.t.compId);by.set(c,(by.get(c)||0)+1)});
  if(!await ask('Use '+hcPl(L.length,'available competition ID')+'?',`<ul class="small">${L.slice(0,15).map(x=>`<li><b>${esc(x.t.name)}</b> takes ID ${x.code} of ${esc(compName(x.t.compId))}</li>`).join('')}${L.length>15?`<li>… and ${L.length-15} more</li>`:''}</ul>Each team takes a free ID of the competition it is filed under, and takes over the players at that ID. Teams whose competition has no free ID left are not changed. A snapshot is taken first.`,'Use '+L.length,false,true))return;
  await takeSnapshot('Before giving '+hcPl(L.length,'team')+' an available competition ID',true);const r=await tidApply(L);
  toast(hcPl(r.n,'team')+' now '+(r.n===1?'has':'have')+' an ID of '+(by.size===1?[...by.keys()][0]:'their competition')+(r.bad.length?'. '+r.bad.length+' not changed (the ID was taken meanwhile): '+r.bad.slice(0,5).join(', '):''),r.bad.length?'':'ok');rerender()};
// Health check page. The plain answer first (is it ready for the game?), one button for the safe fixes, then the issues in sections
// that open and close, grouped by problem or by team, each with why it matters and its fix first. Suggestions stay out of the way.
const HC_SEV={err:'Must fix',warn:'Should fix',info:'Suggestion',note:'Information'};
const HC_SQ=['Squad size','The game allows up to 40 players. A playable team needs 15 or more.'];
const HC_CAT={'Duplicate players':['Players listed twice','A team can list each player only once. Most copies come from older eFootball pulls that included special cards, whose IDs don\'t fit the game.'],
  'Game IDs':['Game IDs','Every team, competition and player needs an ID the game knows, so its file replaces the right one.'],
  'Shirt numbers':['Shirt numbers','Each number can be worn by one player per team.'],
  'Squads':HC_SQ,'Squad size':HC_SQ,
  'Goalkeepers':['Goalkeepers','Every team needs at least one goalkeeper. One is enough for the game. The fix looks the team up: the free sources first, then Claude for what they don\'t have; the result waits in Process and Review.'],
  'Player data':['Missing player details','Players without age, height, nationality or ratings get default values in the game. "Random fill" is the last resort: made-up but realistic values for only what is missing.'],
  'Names':['Names too long','The game cuts names over 60 bytes and shirt names over 16 letters. "Shorten names" shortens them the usual way: F. AL-BURAIKAN, L. NICOLAS, C. TAYLOR.'],
  'Images':['Crests and flags','A team without a crest shows a blank badge in the menus.'],
  'Team info':['Team details','Short names are always 3 letters in the game.'],
  'Ratings':['Unrated players','Unrated players play with default ratings.'],
  'Competitions':['Teams outside a competition',''],
  'Shared game IDs':['Different players on one game ID','The option file put two different players on one game ID. The game has one player per ID, so whichever team file it imports last decides who he is, at both teams. Keep the ID with one of them; the other keeps his place in the team and needs a code of his own (Players no game file has).'],
  'Not in the game':['Players no game file has','A team file can only list players the game already has: the game never creates a player from a team file, and refuses a team that lists one it doesn\'t have. So the export leaves these players out. The fix gives each one the code of a player the game has that no team uses any more (one you deleted or replaced): he is written over that player, keeping that player\'s look. Game codes → Players shows every code and lets you choose.']};
const hcCat=c=>HC_CAT[c]||[c,''];
const hcActs=i=>i.acts||(i.act?[i.act]:[]);
const hcPl=(n,w,ws)=>n+' '+(n===1?w:(ws||w+'s'));
function hcSubject(i){const a=hcActs(i)[0];const id=a&&String(a.id||'').split('|')[0];if(S.teams[id])return{id,name:S.teams[id].name,sub:compName(S.teams[id].compId)};if(S.comps[id])return{id,name:S.comps[id].name,sub:'Competition'};return{id:'',name:'General',sub:''}}
function hcMsg(i,sj){let m=i.msg;const n=sj.name;if(n&&m.startsWith(n+': '))m=m.slice(n.length+2);else if(n&&m.startsWith(n+' ')&&!/^and /.test(m.slice(n.length+1)))m=m.slice(n.length+1);return m.charAt(0).toUpperCase()+m.slice(1)}
// team id → 'running' / 'queued' for the fixes in progress, built once per redraw: hundreds of queued fixes and rows must not
// each scan every job and every player
let HC_FIXMAP=null;
function hcFixMap(){if(HC_FIXMAP)return HC_FIXMAP;const m=HC_FIXMAP=new Map();queueMicrotask(()=>{HC_FIXMAP=null});
  const js=jobsArr().filter(j=>j.autoApply&&(j.status==='queued'||j.status==='running'));if(!js.length)return m;
  const pt=new Map();Object.values(S.teams).forEach(t=>(t.players||[]).forEach(p=>{if(!pt.has(p.id))pt.set(p.id,t.id)}));
  js.forEach(j=>{[j.teamId,...(j.teamIds||[]),...(j.ids||[]).map(id=>pt.get(id))].forEach(id=>{if(id&&m.get(id)!=='running')m.set(id,j.status)})});return m}
const hcFixing=id=>id?hcFixMap().get(id)||null:null;
const hcLastHTML=id=>{const fx=hcFixing(id);if(fx)return `<div class="small" style="color:var(--accent)">${fx==='running'?'Being fixed now…':'Fix queued: it runs in turn'}</div>`;const L=typeof HC_LAST!=='undefined'&&id&&HC_LAST[id];return L&&L.text?`<div class="small muted">Last fix, ${esc(new Date(L.at).toLocaleString([],{dateStyle:'short',timeStyle:'short'}))}: ${esc(L.text)}</div>`:''};
const hcBtns=i=>hcActs(i).map((a,k)=>`<button class="sm${k===0&&a.label&&a.label!=='Open'?' primary':''}" data-act="${a.a}" data-id="${a.id}">${esc(a.label||'Open')}</button>`).join('');
// the fixes that are safe to run on every squad at once: duplicate entries and shirt numbers
/* ----- Health check layout (rule book "Health check layout", 2026-11-21) -----
   Every problem has a key, a level and a fixed place: group → sub-group. Levels: Must fix, Should fix, Suggestion, Information.
   Only teams and competitions in the game (with a code) are checked; what has no code is listed under "Files not in the game". */
const HC_IS=(cat,re)=>i=>i.cat===cat&&(!re||re.test(i.msg));
const HC_PROBLEMS=[// [key, level (null: not shown), test]
  ['big','err',HC_IS('Squad size',/allows 40/)],['none','err',HC_IS('Squads',/has no players/)],['few','warn',HC_IS('Squads')],['gk','err',HC_IS('Goalkeepers')],
  ['numdup','err',HC_IS('Shirt numbers',/#\d/)],['',null,HC_IS('Shirt numbers')],// a missing number is listed once, under Missing details
  ['dupent','err',HC_IS('Duplicate players',/duplicate entr/)],
  ['',null,HC_IS('Duplicate players',/too long for the game \(special/)],// eFootball pulls and option-file imports no longer take such IDs
  ['sameteam','info',HC_IS('Duplicate players',/two players named/)],['samename','info',HC_IS('Duplicate players')],
  ['shareteam','err',HC_IS('Game IDs',/share in-game team ID/)],['wrongleague','warn',HC_IS('Game IDs',/is a code of /)],
  ['',null,HC_IS('Game IDs',/its team file is for game team/)],// the team ID is set on Game codes only, so it can't differ
  ['orphid','warn',HC_IS('Game IDs',/but the team has no game ID of its own/)],
  ['noplace','note',HC_IS('Game IDs',/every place of .* in the game is held/)],['nolgid','info',HC_IS('Game IDs',/is not filed under a league the game has/)],
  ['noteamid','err',HC_IS('Game IDs',/no in-game team ID/)],['',null,HC_IS('Game IDs',/has no code: it went/)],
  ['mislink','warn',HC_IS('Game IDs',/game ID different than in (his|their) team-file/)],['replaces','note',HC_IS('Game IDs',/replaces the in-game team/)],
  ['noplid','err',HC_IS('Game IDs',/no game ID; team files/)],
  ['',null,HC_IS('Game IDs',/is a cup copy of/)],['',null,HC_IS('Game IDs',/has no competition file/)],
  ['noplid','err',HC_IS('Not in the game',/: has no game ID, so /)],['notingame','err',HC_IS('Not in the game',/the game refuses/)],['nfwait','warn',HC_IS('Not in the game',/could not be checked/)],['leftout','warn',HC_IS('Not in the game')],['sharedid','warn',HC_IS('Shared game IDs')],
  ['gaps','warn',HC_IS('Player data')],['longname','warn',HC_IS('Names')],['unrated','warn',HC_IS('Ratings')],
  ['short','warn',HC_IS('Team info')],['keptname','info',HC_IS('Game name',/the game keeps for itself/)],['fixedname','info',HC_IS('Game name')],['nocomp','info',HC_IS('Competitions')],
  ['nocrest','warn',HC_IS('Images',/has no emblem$/)],['flag','info',HC_IS('Images')]];
// [group, why it matters, [[sub-group, [problem keys and x: sections]]]]
const HC_LAYOUT=[
  ['Team size','The game allows up to 40 players in a team. A playable team needs 15 or more, and at least one goalkeeper.',[['Too many players',['big']],['Too few players',['none','few']],['Goalkeeper',['gk']]]],
  ['Game IDs','Every team and player needs an ID the game knows, so its file replaces the right one.',[// Team IDs, split by the kind of issue (the user, 2026-11-29: "split Team IDs group into multiple groups by the type of issue")
    ['Teams sharing one ID',['shareteam']],['Teams with no ID',['noteamid']],['Teams intended for the game with no ID',['x:nocodefix']],['Teams with no place left in their league',['noplace']],
    ['Teams not in any league of the game',['nolgid']],["Teams on another league's ID",['wrongleague']],['Teams replacing a game team',['replaces']],['Players with no game ID',['noplid']],["Players' ID different than in their team-file",['mislink']],['Transferred players: the game has them in another team\'s file',['notingame','leftout']],['Teams that could not be checked',['nfwait']],['Different players on one game ID',['sharedid']],['Players with an ID in a team that has none',['orphid']],['Same name',['sameteam','samename']]]],
  ['Player details','Problems in the players\' own details.',[['Missing ratings',['unrated']],['Missing details',['gaps']],['Names',['longname']],['Shirt numbers',['numdup']],['Duplicates',['dupent','x:dp']]]],
  ['Team details','Problems in the teams\' own details.',[['Short name',['short']],['Name in the game',['fixedname']],['Names and crests the game keeps',['keptname']],['Competition',['nocomp']],['League',['x:nolg']],['Teams not on their league\'s list',['x:srclist']],['Copies of league teams',['x:cups','x:pool']],['Similarly named teams',['x:simname']]]],
  ['Crests and flags','A team without a crest shows a blank badge in the menus.',[['Crests',['nocrest']],['Flags',['flag']]]],
  ['Kits','Each kit\'s shirt and shorts colour for the game\'s Edit mode, read from its picture.',[['Kits with no colours',['x:kitcodes']]]],
  ['Competition details','Problems with the competitions themselves.',[['Leagues with no teams',['x:comps']],["Teams that don't belong in their league",['x:leftplace']],['League size in the game',['x:leaguesize']]]],
  ['Teams, competitions and their files','Why the number of teams and competitions is not the number of team and competition files in an export.',[['Competitions with no competition file',['x:owncomps']]]],
  ['International teams','National players and the teams they play for. In the game a player has one ID, shared by his team and his country.',[['National players in no team',['x:natfree']],['Added to a team from a national team',['x:natadd']]]],
  // the squad places the game may show as "---", a group of their own (the user, 2026-11-29: "move all these into a new group")
  ['Cases of "---" in squad list','Places in a squad list that the game shows as an empty "---" row, or may: a team file whose players it cannot show, and players on IDs the option-file maker created (test 25 decides which of those show).',[['Teams with players missing from their team file',['x:sqentry']],['Teams with players with no name',['x:sqnoname']],['Team files the export writes again',['x:sqrewrite']],['Teams with players on created IDs from the option file',['x:mdfile']],['Teams with players the studio gave a created ID',['x:mdgiven']],['Teams with players whose ID the studio changed to a created one',['x:mdswap']]]],
  ['Option files','Files and pictures of your option files: one file per team code, one picture per image name, and images a file names that no option file has.',[['One team code, the same file twice',['x:twosame']],['One team code, an older and a newer file',['x:twover']],['One team code, two different teams',['x:twodiff']],['Two pictures for one image name',['x:twopics']],['Sponsor boards the game does not show',['x:spnum']],['Images the option file doesn\'t have',['x:miss']]]],
  ['Files not in the game','Teams and competitions kept in the studio without a code. They are not checked and not exported until they get a code on Game codes.',[['Without a code',['x:nocode']]]],
  ['Other','',[['Other',['other']]]]];
// why each problem matters, shown above its rows
const PF_WHY='"Move to this team" is the transfer: he leaves the team the game has him at and plays here, on the same ID, so he keeps his face and details. "Keep at …" is the opposite: he stays where the game has him and leaves this team. "Find his current team" looks it up when you are not sure, in the free sources first and then with Claude, and puts the right choice first. "Transfer all" runs "Move to this team" for every row where it is the first choice; a row whose look-up says he plays elsewhere is left for you. Why he is not given a new ID: he would then be in the game twice, still at his old team under his own ID and here under an ID that carries another player\'s face and details. Moving him keeps one player on one ID. A player who is in his club and his country\'s squad is not a problem: the two share one ID. When the row says two different players are on one game ID, "Keep it with …" gives the ID back to the player the game has under it, and the other player takes a free ID of his own.';
const HC_WHY={gk:'One goalkeeper is enough for the game. The fix looks the team up: the free sources first, then Claude for what they don\'t have; the result waits in Process and Review.',
  none:'The fix looks the team up: the free sources first, then Claude; the result waits in Process and Review.',
  numdup:'Each number can be worn by one player per team.',
  dupent:'A team can list each player only once.',
  samename:'Two players of one team with the same name and different game IDs: one player twice, or two different players.',
  nolgid:'A suggestion: these teams have no ID and are not filed under a league the game has (a cup, a pool, no competition, or a league that is not one of the game\'s), so there is no league they could take an ID from. If you don\'t want them, delete them; otherwise file them under a league of the game on the team page.',
  noplace:'Information: these teams have no ID, and every place of their league in the game is held. A league has a fixed set of team IDs, so a team joins it only by taking one. "Pick an ID" lists the teams of the league that can give theirs up: the one you pick is kept in the studio with its players, out of the game, and this team takes its ID and the players at it. In a league the game fixes, none can be replaced.',
  noteamid:'A team that never had an ID: no team file can be written for it. Pick one of the available IDs on Game codes. When the team\'s competition is known and has a free ID, "Use available competition ID" gives it one here; the header button does it for every such team.',
  replaces:'A team PES 2021 doesn\'t have was given another team\'s place automatically.',
  wrongleague:'The league a team plays in is its team code and nothing else: every code of the game belongs to one league for good (tested in the game on 22 November 2026, in every league). These teams are filed under one league in the studio but sit on a code of another, so the game lists them in the other league. Give each a free code of its own league on Game codes, where only that league\'s codes are offered; if none is free, a team of that league has to give its code up first. Or file the team under the league its code belongs to.',
  notingame:'Each player here is in two squads under one game ID: this team lists him, and the game still has him at another team. Mostly these are transfers: the squad was updated here, and the team he left still holds his entry in its team file. A player is in one club\'s file at a time, so until one of the two lets him go, the game refuses the team file that lists him here. '+PF_WHY,
  leftout:'Each player here is in two squads under one game ID: this team lists him, and the game still has him at another team. Mostly these are transfers: the squad was updated here, and the team he left still holds his entry in its team file. A player is in one club\'s file at a time, so until one of the two lets him go, the export leaves him out of this team\'s file. '+PF_WHY,
  noplid:'Players with no game ID: new players, and players whose only number comes from a source (eFootball) or was made up by the studio, which the game doesn\'t know. A team file can only list players the game already has, so the fix gives each one the ID of a player the game has that no team uses any more. With no ID left, Make room opens.',
  nocomp:'A team that is in no competition and is not meant to be in a league.',
  orphid:'These teams have no game ID, so they are not in the game, but their players still carry game IDs the game has. Each row says who else uses those IDs: the same player at a team in the game (he is one man, and moves here with his team-file entry once this team has an ID), a different player at a team in the game (two players on one ID: it shows under Different players on one game ID once this team has an ID), or nobody. Only the last kind becomes available. "Take their IDs off" takes the IDs off the players here (each keeps his place and details) and says how many that frees; when it frees none, giving the team an ID is the fix. Or give the team a game ID on Game codes, and its players keep theirs.',
  sharedid:'Two different players are on one game ID: the option file put them there, or one was given an ID that is another player\'s in the game. The game has one player per ID. Keep the ID with one of them (the player whose name is on the team-file entry comes first); the others keep their place and take a free ID of their own at once. "Allocate free IDs" in the header does every row in one step.',
  gaps:'Players without age, height, weight or nationality get default values in the game. "Random fill" is the last resort: made-up but realistic values for only what is missing.',
  mislink:'A player has two things that should agree: the game ID shown on him in the studio, and the entry in a team file he is written over when you export (each entry is one of the players the game has, with its own ID). Here they differ: his game ID is one number, but he is tied to the team-file entry of another. The export follows the team-file entry, so he would go into the game under a different ID than the studio shows. Each row says, by the names on the entries, which of the two is his, and offers the fix for it. "Use the team-file ID": the entry is his own, or the free ID he was allocated, so the ID shown becomes the entry\'s. "Use the game ID": the game has him under the ID shown, so the tie is dropped. "Allocate a free ID": neither is his, so he lets go of both and takes a free ID the game has.',
  unrated:'Unrated players play with default ratings.',
  longname:'The game cuts names over 60 bytes and shirt names over 16 letters. "Shorten names" shortens them the usual way: F. AL-BURAIKAN, L. NICOLAS, C. TAYLOR.',
  short:'Short names are always 3 letters in the game.',
  keptname:'The ✕ marks on Game codes → What can change say what the game keeps for itself. The project holds a name or crest for these all the same, so the export writes it and the game shows its own instead. "Leave to the game" lists them all, asks first, and takes the name back to the game\'s and the crest off the team; the pictures stay in your image library.',
  nfwait:'A team file did not load, so the players of these teams could not be compared with what the game has. Nothing is wrong with the teams as far as is known; they are only unchecked.',
  fixedname:'The game fixes the name of its licensed teams: such a team shows the game\'s own name whatever its team file says, with the players the file gives it (tested in the game, 22 November 2026). These teams sit on such a code under another name, so the game is expected to show the old name. To have the new name show, give the team the code of a team the game does not fix (Game codes marks the fixed ones). A team is taken as fixed when the option file keeps the game\'s own crest for it, and as "may be fixed" when nearly every team of its league in the game is such a team.'};
// teams and competitions kept without a code
// no ID, and not kept out of the game: it is meant for the game, so it is a Should fix (the user, 12 December 2026); the same test
// as ofPlan's note. The ones kept out of the game (parked) stay Information under Files not in the game.
const hcNoCodeLost=x=>!x.parked&&(!Array.isArray(x.players)||(x.players.length&&!x.ruleKeepSquad));
const hcNoCode=()=>({teams:teamsArr().filter(t=>!t.sameAs&&t.noCode).sort((a,b)=>String(a.name).localeCompare(String(b.name))),comps:compsArr().filter(c=>c.noCode).sort((a,b)=>String(a.name).localeCompare(String(b.name)))});
function hcNoCodeHTML(Z,lv){const row=(kind,name,sub,tab,id)=>hcRow(lv||'note',esc(name),esc(kind+' · '+sub),`<button class="sm" data-act="hcCodes" data-tab="${tab}" data-id="${id}">Game codes</button>`,{tip:name});
  if(!Z.teams.length&&!Z.comps.length)return '<p class="why">Everything in the studio has a code.</p>';
  return `${lv==='warn'?'<p class="why">These are meant for the game but have no ID, so the export leaves them out. Give each an ID on Game codes, or keep it out of the game there.</p>':''}<div class="hc-rows">${Z.comps.map(c=>row('Competition',c.name,hcPl(teamsArr().filter(t=>t.compId===c.id).length,'team'),'comp',c.id)).join('')}${Z.teams.map(t=>row('Team',t.name,(compName(t.compId)||'No competition')+' · '+hcPl((t.players||[]).length,'player'),'team',t.id)).join('')}</div>`}
ACT.hcCodes=el=>{S.ui.codeTab=el.dataset.tab||'team';location.hash='codes'};
/* ----- Option files: one file per code, one picture per name (docs/DATABASE_RULES.md 5a; the user, 2026-11-23) -----
   The option files are read as files and their links. Where two files hold one team code, the last by file name is used until you
   pick another here (it is then read again from that file); where one image name has two pictures, the first found is used until
   you pick another (every image of that name then shows the one you picked). */
const ofReadNow=()=>{if(OF_RD.r)return OF_RD.r;if(!S.ui.ofRdLoading&&S.settings.ofPkg){S.ui.ofRdLoading=true;ofRead().then(()=>{if(S.ui.view==='health')rerender()}).catch(()=>{}).finally(()=>{S.ui.ofRdLoading=false})}return null};
const ofTwoFiles=()=>{const R=ofReadNow();return R?ofCodeClashes(R):[]};
const ofTwoPics=()=>{const R=ofReadNow();return R?ofImgClashes(R):[]};
// Team files whose squad the game can't show whole (the user, 2026-11-24: "---" rows, and the game glitches when one is picked).
// In the file used for each code: a squad place whose player has no record in the file, a filled place the squad order table
// leaves out (drawn as "---", see TED.build), and players with no name. The export writes the first two kinds again from the
// studio's players (places with no record dropped, the order table rebuilt: ofPlan, ofBadCodes); names need filling in.
function ofBadSquads(R){R=R||ofReadNow();if(!R)return[];const out=[];
  for(const [code,L] of R.T){const f=ofPickOf(L,'ofPick'),P=f.P,ids=P.assignIds||[],rec=new Set(P.players.map(p=>p.pid)),ord=new Set(P.order||[]);
    const filled=ids.map((x,i)=>x?i:-1).filter(i=>i>=0);
    const noRec=filled.filter(i=>!rec.has(ids[i])).map(i=>ids[i]),notOrd=P.order?filled.filter(i=>rec.has(ids[i])&&!ord.has(i)):[];
    // a player with no name in the option file is a problem only while the project's team still has him without a name: once
    // he is named there, or gone from the squad (Live Update brings the real squad, with its own IDs), the export writes the
    // team again from the project's players (ofHash covers them) and he isn't in it nameless. The option file itself never
    // changes, so it alone can't say (the user, 2026-11-25: Chiangrai United updated online with Live Update, still listed)
    const hasNm=s=>!!String(s||'').replace(/[-–—_.\s]/g,'');const t=sqTeam(code);
    const still=p=>!t||(t.players||[]).some(q=>(+q.gameId===+p.pid||(q.ted&&+q.ted.pid===+p.pid))&&!hasNm(q.name));
    const noName=P.players.filter(p=>!hasNm(p.name)&&still(p));
    if(noRec.length||notOrd.length||noName.length)out.push({code,f,noRec,notOrd,noName})}
  return out.sort((a,b)=>String(a.f.P.team.name).localeCompare(String(b.f.P.team.name)))}
// the codes the export writes again rather than copy: a place with no player, or a place the squad list leaves out, once the user
// is written again by every export (ofBadCodes: every broken file, no mark kept since 2026-11-29).
// REPAIR THE SQUAD (the user, 2026-11-25: "the empty places are actually players in the game but do not show on the team list.
// removing the line was a last resort"). A place whose player has no record in the file is, in order:
//   have  his ID is already a player of this squad (the place is a second line for him): the rebuilt file lists him once
//   fill  the game has his record in his club's file (or, for a club, in his country's): he is added to the squad from that
//         record, club and country sharing one ID (DATABASE_RULES 6.7d, the other way round)
//   held  only another team of the same kind holds him (two clubs can't share a player): not added
//   made  an ID the option file's maker created: docs/GAME_TESTS.md 25 decides
//   look  no team file holds him: looked up by his ID in eFootball, the answer waits in Process and Review; until a file has
//         his record his place is left out (the last resort)
const sqTeam=code=>teamsArr().find(y=>!y.sameAs&&+y.gameId===code)||null;
function sqPlanNow(x){const t=sqTeam(x.code),o={x,t,have:[],fill:[],held:[],made:[],look:[]};if(!t||!pcReady())return o;
  const G=pcGame(),N=natGameIds(),nat=isNationalTeam(t);
  x.noRec.forEach(id=>{if((t.players||[]).some(p=>+p.gameId===id||(p.ted&&+p.ted.pid===id))){o.have.push(id);return}
    if(isEditId(id)){o.made.push(id);return}
    const g=G.get(id),fs=g?g.files.filter(f=>f.team!==x.code):[];const f=fs.find(f=>N.has(f.team)!==nat);
    if(f)o.fill.push({id,f,name:g.name});else if(fs.length)o.held.push({id,f:fs[0],name:g.name});else o.look.push(id)});
  return o}
// one player added from the record another team's file has of him; the squad's own player keeps his number when it is free
async function sqFill(t,e){const P=TED.parse(TED.unb64(await tedTemplateBytes({ref:e.f.ref})));const tp=P.players.find(q=>q.pid===e.id);if(!tp||(t.players||[]).length>=40)return null;
  const src=sqTeam(e.f.team),own=src&&(src.players||[]).find(q=>(q.ted&&+q.ted.pid===e.id)||+q.gameId===e.id);
  const base=own?clone(own):tedPlayerToStudio(tp,e.f.team);const used=new Set((t.players||[]).map(q=>+q.number)),n=+base.number;
  ['codeOff','codeSet','codeWas'].forEach(k=>delete base[k]);
  const q=normPlayer(Object.assign(base,{id:uid(),gameId:e.id,ted:{pid:e.id,team:e.f.team,slot:tp.slot},number:n>=1&&n<=99&&!used.has(n)?n:''}));
  t.players=(t.players||[]).concat([q]);return q}
// the players no file holds: who they are in eFootball, as additions waiting in Process and Review (asked once per ID)
async function sqLookUp(plans){const seen=S.settings.sqLooked||(S.settings.sqLooked={});const want=new Map();
  plans.forEach(pl=>pl.look.forEach(id=>{if(!seen[id]&&pl.t)want.set(id,pl.t.id)}));if(!want.size)return{asked:0,found:0};
  let ef;try{ef=await efPlayersByIds([...want.keys()],new AbortController().signal,{soft:true})}catch(e){return{asked:want.size,found:0,err:e.message||String(e)}}
  const inc={};let found=0;
  want.forEach((tid,id)=>{const r=ef.get(id);seen[id]=r?1:2;if(!r)return;const T=inc[tid]||(inc[tid]=clone(S.teams[tid]));if(T.players.length>=40)return;
    const q=normPlayer(Object.assign(efPlayer(r,isNationalTeam(T)),{id:uid(),gameId:id}));const used=new Set(T.players.map(z=>+z.number));if(used.has(+q.number))q.number='';T.players.push(q);found++});
  saveSettings();
  if(found)finishBatch(batchFromData({teams:inc,comps:{}},{title:'Repair the squad: '+hcPl(found,'player')+' found in eFootball by ID',source:'eFootball',removeMissing:false,teamScope:Object.keys(inc)}));
  return{asked:want.size,found}}
async function sqRepair(codes){if(!pcReady()){toast('Reading the team files…','');await pcLoadAll()}
  const mk=()=>ofBadSquads().filter(x=>sqFixable(x)&&codes.includes(x.code)).map(sqPlanNow);let plans=mk();
  if(!plans.length){toast('No team file here needs a repair','ok');return}
  const cnt=k=>plans.reduce((s,pl)=>s+pl[k].length,0);const nf=cnt('fill'),nl=plans.reduce((s,pl)=>s+pl.look.filter(id=>!(S.settings.sqLooked||{})[id]).length,0);
  const dup=plans.reduce((s,pl)=>s+pl.have.length+pl.x.notOrd.length,0),rest=cnt('held')+cnt('made');
  const li=[];plans.forEach(pl=>pl.fill.forEach(e=>li.push(`<li><b>${esc(e.name)}</b> joins ${esc(pl.t.name)} from ${esc(e.f.club||('code '+e.f.team))}'s file</li>`)));
  const msg=[nf?`${hcPl(nf,'player')} the game has ${nf===1?'is':'are'} added to the squad from the entry ${nf===1?'his':'their'} other team's file holds:<ul style="margin:6px 0;padding-left:18px">${li.slice(0,10).join('')}${li.length>10?'<li>and '+(li.length-10)+' more</li>':''}</ul>`:'',
    dup?`${hcPl(dup,'squad line')} the game can't draw ${dup===1?'is':'are'} put right: a player listed twice is listed once, and the squad list is rebuilt so it shows every player.`:'',
    nl?` ${hcPl(nl,'player')} no team file holds ${nl===1?'is':'are'} looked up in eFootball by ID; what is found waits in Process and Review, and until a team file has an entry for ${nl===1?'him':'them'} the place is left out.`:'',
    rest?` ${hcPl(rest,'place')} can't be filled (held by another club, or on an ID the option file's maker created) and ${rest===1?'is':'are'} left out.`:'',
    ` Every export writes ${plans.length===1?'this team file':'these team files'} again, repaired, whether or not you repair the squad here. A snapshot is taken first, and the added players can be undone from the change history.`].join('');
  if(!await ask(plans.length===1?'Repair '+plans[0].x.f.P.team.name+'\'s squad?':'Repair '+plans.length+' squads?',msg,'Repair'))return;
  await takeSnapshot('Before repairing squads',true);
  plans=mk();let added=0;const failed=[];// worked out again on the data as it is now, so nobody is added twice
  await histLabelAsync('Repair the squad'+(plans.length===1?': '+plans[0].x.f.P.team.name:' ('+plans.length+' teams)'),'Health',async()=>{
    for(const pl of plans){if(!pl.fill.length)continue;let n=0;
      for(const e of pl.fill){try{if(await sqFill(pl.t,e))n++;else failed.push(e.name)}catch(err){console.error(err);failed.push(e.name)}}
      if(n){saveTeam(pl.t);added+=n}}});
  if(S.ui.tocSt){delete S.ui.tocSt.full;delete S.ui.tocSt.changes}
  const lk=nl?await sqLookUp(plans):{asked:0,found:0};
  toast([`${hcPl(plans.length,'squad')} repaired`,added?`${hcPl(added,'player')} added from ${added===1?'his':'their'} other team's file`:'',
    lk.asked?(lk.err?'eFootball could not be reached: '+lk.err:`${lk.found} of ${hcPl(lk.asked,'player')} found in eFootball (Process and Review)`):'',
    failed.length?'not added: '+failed.join(', '):''].filter(Boolean).join('; ')+'.',failed.length||lk.err?'err':'ok');rerender()}
const sqFixable=x=>x.noRec.length||x.notOrd.length;
// every export writes again each team file the option file has broken (no mark: the user, 2026-11-29)
const ofBadCodes=R=>new Set(ofBadSquads(R).filter(sqFixable).map(x=>x.code));
/* REPAIRED FOR REAL, WITH NO MARK KEPT (the user, 2026-11-29: "i want to remove the whole filter from the system and ACTUALLY
   repair the files"; before, Repair the squad set a mark (settings.sqFix) that made the export write the file again and hid it
   from the health check, and removing the mark "undid" the repair).
   1 Every export writes again, from the project's players, each team file the option file has broken (a place with no entry, a
     player listed twice, a place the squad list leaves out): each player listed once, the squad list rebuilt, a place no file has
     an entry for left out (ofBadCodes, ofPlan). Nothing to press and nothing kept.
   2 The health check judges the file the next export writes, not the option file's copy, with one function for the count, the
     rows and the header button (sqStill):
       entry   players the option file put in this squad that the export leaves out, while the squad is still the option file's
               (a squad changed since, by Repair or Live update, is the project's own): Repair the squad adds those the game has
               in another team's file (a real change to the squad) and looks up in eFootball those no file has
       noname  a player of the squad with no name still goes out as "---": listed until he has one (Live update)
   A double line or a left-out place is put right by the export itself, so it has no row. */
const SQ_KINDS={entry:'Teams with players missing from their team file',noname:'Teams with players with no name'};
const SQ_WHY={entry:'The option file lists players in these squads that it has no entry for in the team file, so the game shows "---" for them. Every export now writes these team files again, repaired, and leaves those places out. <b>Repair the squad</b> keeps the players instead: one the game has in another team\'s file (his club\'s or his country\'s) is added to the squad from that entry, and one no team file has is looked up in eFootball by his ID (the answer waits in Process and Review). Once the squad is changed, it is the project\'s own and is not listed here.',
  noname:'These squads have players with no name: the game shows them as "---". <b>Live update</b> brings in the team\'s real squad (free sources first, then Claude; the result goes to Process and Review): when you apply it, the new players take the game IDs of the players who left.'};
// what the next export still gets wrong for one broken file of the option file, by kind
function sqStill(x){const t=sqTeam(x.code),o={entry:[],noname:[],t,canAdd:0,look:0};if(!t)return o;
  if(x.noName.length)o.noname.push(hcPl(x.noName.length,'player')+' with no name');
  const orig=!!(t.of&&typeof ofHash==='function'&&t.of.hash===ofHash(t));
  if(orig&&x.noRec.length){if(!pcReady()){o.entry.push(hcPl(x.noRec.length,'player')+' with no entry in this file (ID '+x.noRec.join(', ')+')');return o}
    const pl=sqPlanNow(x),lk=S.settings.sqLooked||{};const look=pl.look.filter(id=>!lk[id]);o.canAdd=pl.fill.length;o.look=look.length;
    if(pl.fill.length||look.length){pl.fill.forEach(e=>o.entry.push(e.name+' ('+e.id+') is in the game, in '+(e.f.club||'code '+e.f.team)+"'s file: Repair adds him"));
      look.forEach(id=>o.entry.push('ID '+id+' is in no team file: Repair looks him up in eFootball'));
      pl.held.forEach(e=>o.entry.push(e.name+' ('+e.id+') plays for '+(e.f.club||'code '+e.f.team)+': left out, two clubs can\'t share a player'));
      if(pl.made.length)o.entry.push(hcPl(pl.made.length,'place')+' on an ID the option file\'s maker created: left out (ID '+pl.made.join(', ')+')')}}
  return o}
const sqStillOf=(L,kind)=>L.filter(x=>sqStill(x)[kind].length);
function sqHTML(L,kind){if(!L.length)return S.ui.ofRdLoading?'<p class="why">Reading the option files…</p>':'<p class="why">No team has this issue.</p>';
  return `<p class="why">${SQ_WHY[kind]}</p>
   <div class="hc-rows">${L.map(x=>{const o=sqStill(x),t=o.t;
     const b=(kind==='entry'?`<button class="sm primary" data-act="sqFix" data-code="${x.code}" title="Adds the players the game has from their other team's file, and looks up in eFootball those no file has. Asks first.">Repair the squad</button>`:'')
       +(t&&(kind==='noname'||!o.canAdd)?`<button class="sm${kind==='noname'?' primary':''}" data-act="teamLive" data-id="${t.id}" title="Replaces the squad with ${esc(t.name)}'s real one: free sources first, then Claude. Asks first.">Live update</button>`:'')
       +(t?`<button class="sm" data-act="openTeam" data-id="${t.id}">Open</button>`:'');
     return hcRow('info',t?esc(t.name):esc(x.f.P.team.name),'Code '+x.code+' · '+esc(x.f.file)+' · '+esc(o[kind].join(' · ')),b,t?{subject:t.id,tip:t.name}:{})}).join('')}</div>`}
const sqRepairHead=L=>L.length?`<button class="sm primary" data-act="sqFixAll" title="Repairs every squad listed here: adds the players the game has from their other team's file, and looks up in eFootball those no file has. Asks first.">Repair the squads (${L.length})</button>`:'';
ACT.sqFix=async el=>sqRepair([+el.dataset.code]);
ACT.sqFixAll=async()=>sqRepair(sqStillOf(ofBadSquads(),'entry').map(x=>x.code));
// Squads that may show "---": players on an ID the option file's maker created (bit 30 or 31 set). Some of them show in the game
// (Zechiël, Beelen and Watanabe at Feyenoord, 2026-11-24 photos), some don't (Nico González and Khusanov at Man City, Rafa Marín
// at Villarreal), so the game test decides (docs/GAME_TESTS.md 25); until then they are listed, with no fix.
/* PLAYERS ON CREATED IDS, BY HOW THEY GOT THERE (the user, 2026-11-29, after the 143 were traced: "you did not split those").
   file    the ID is in the team's own option-file team file: it came with the option file (its maker created it)
   given   the studio gave it to a player who had no ID (Allocate free IDs): the free entry it took was a created one
   swap    the studio put it in place of an ID he had (a number only a source gave, a game ID, or another created one):
           Allocate free IDs after his own ID was taken off, Use the team-file ID, Keep it with …
   A player the studio set (codeSet) keeps what he had before in codeWas: that tells given from swap. */
const mdKind=p=>{if(!(p.codeSet&&p.codeWas))return'file';const w=+p.codeWas.gameId||+(p.codeWas.ted&&p.codeWas.ted.pid)||0;return w?'swap':'given'};
const MD_KINDS={file:'Teams with players on created IDs from the option file',given:'Teams with players the studio gave a created ID',swap:'Teams with players whose ID the studio changed to a created one'};
const MD_WHY={file:'These players came with the option file on IDs its maker created (1073741824 and up), not IDs from the game.',
  given:'These players had no game ID, and the studio gave each a free entry of the option file (Allocate free IDs). The free entries it took are ones the option file\'s maker created (1073741824 and up), not the game\'s own.',
  swap:'These players had an ID (a number only a source gave, a game ID, or another created one), and the studio put a created one in its place (1073741824 and up): Allocate free IDs after his own ID was taken off, Use the team-file ID, or Keep it with …. The ID he had is shown.'};
function mayDash(kind){return teamsArr().filter(t=>!t.sameAs&&!t.noCode&&!isNationalTeam(t)).map(t=>({t,ps:(t.players||[]).filter(p=>{const id=+(p.ted&&p.ted.pid)||+p.gameId;return id&&isEditId(id)&&pcRealId(id)&&(!kind||mdKind(p)===kind)})})).filter(x=>x.ps.length).sort((a,b)=>b.ps.length-a.ps.length||String(a.t.name).localeCompare(String(b.t.name)))}
function mayDashHTML(L,kind){if(!L.length)return '<p class="why">No player is on an ID the option file\'s maker created.</p>';
  if(kind)return `<p class="why">${MD_WHY[kind]} Some of them show in the game by name and some show as "---". Which ones work is not known yet: game test 25 decides, and the fix follows from it. Nothing to do here until then.</p>
   <div class="hc-rows">${L.map(x=>hcRow('info',esc(x.t.name),esc(hcPl(x.ps.length,'player')+': '+x.ps.map(p=>p.name+(kind==='swap'?' (was '+(p.codeWas.gameId||(p.codeWas.ted&&p.codeWas.ted.pid)||'?')+')':'')).join(', ')),`<button class="sm" data-act="openTeam" data-id="${x.t.id}">Open</button>`,{subject:x.t.id,tip:x.t.name})).join('')}</div>`;
  return `<p class="why">These players are on IDs the option file's maker created (1073741824 and up), not IDs from the game. Some of them show in the game by name and some show as "---" (Man City's Nico González and Khusanov, Villarreal's Rafa Marín). Which ones work is not known yet: game test 25 decides, and the fix follows from it. Nothing to do here until then.</p>
   <div class="hc-rows">${L.map(x=>hcRow('note',esc(x.t.name),esc(hcPl(x.ps.length,'player')+': '+x.ps.map(p=>p.name).join(', ')),`<button class="sm" data-act="openTeam" data-id="${x.t.id}">Open</button>`,{subject:x.t.id,tip:x.t.name})).join('')}</div>`}function ofFileCounts(){if(!S.settings.ofPkg)return null;const T=teamsArr().filter(t=>!t.sameAs),C=compsArr();const hasCed=c=>!!(c.of||(c.ced&&c.ced.b64&&!c.noCode));
  return{teams:T.length,ted:T.filter(t=>t.of||S.teds[t.id]).length,comps:C.length,ced:C.filter(hasCed).length,own:C.filter(c=>!hasCed(c)&&typeof ofGameComp==='function'&&ofGameComp(c)).length}}
const FILE_COLS='grid-template-columns:minmax(160px,1.1fr) minmax(200px,1.6fr) auto';
function ofTwoHTML(L){if(!L.length)return S.ui.ofRdLoading?'<p class="why">Reading the option files…</p>':'<p class="why">Every team code has one team file.</p>';
  return `<p class="why">These team codes have more than one team file in your option files. The file in use is kept: the last by file name (the game reads files ticked together in file-name order, the last one winning; a file has no date of its own), or the one you picked. <b>Keep … , delete the other</b> deletes the other file from your project: it is no longer listed or used, and images only it names are removed from the project, never an image the kept file or any other file names. The option file itself is not changed, and the other file's players still count as players the game has. To keep another file, pick it and <b>Use this file</b> first. To bring a deleted file back, remove it in Settings → Hidden and remembered.</p>
   <div class="hc-rows">${L.map(x=>{const t=teamsArr().find(y=>!y.sameAs&&+y.gameId===x.code);const sel=`<select id="ofpick-${x.code}" aria-label="File for code ${x.code}">${x.files.map(f=>`<option value="${esc(f.src+'|'+f.file)}" ${f===x.use?'selected':''}>${esc(f.file)} · ${esc(f.P.team.name)} · ${f.P.players.length} players${f.srcName&&f.src!==(S.settings.ofPkg||{}).id?' · '+esc(f.srcName):''}</option>`).join('')}</select>`;
     return hcRow('warn',t?esc(t.name):'Code '+x.code,'Code '+x.code+' · used: <b>'+esc(x.use.file)+'</b><div style="margin-top:4px">'+sel+'</div>',`<span style="display:grid;gap:4px;justify-items:end"><button class="sm primary" data-act="ofKeepOne" data-code="${x.code}" title="${esc('Keeps '+x.use.file+', the file in use, and deletes '+x.files.filter(f=>f!==x.use).map(f=>f.file).join(', ')+' from your project')}">Keep ${esc(x.use.file)}, delete the other${x.files.length>2?'s':''}</button><button class="sm" data-act="ofPickTeam" data-code="${x.code}">Use this file</button></span>`,t?{subject:t.id,tip:t.name}:{})}).join('')}</div>`}
/* ----- Keep the file in use, delete the other (the user, 2026-11-29: "Two files for one team code: offer to keep the latest and
   delete the other. be careful not to delete images the kept file depends on", then "tag this should fix") -----
   "The latest" is the file in use: your pick, else the last by file name, the one the game itself keeps (files have no date).
   Packages are read-only, so the other file is deleted from the project, not from the option file: settings.ofDrop[ref] marks it,
   and ofPickOf / ofCodeClashes (so the build, the export and the coded copy) never use or list it again. Its players still count
   as players the game has (pcFileList is left alone: players may hold IDs from it). A team built from the deleted file is read
   again from the kept one (asked first). Image records go only when (a) they refer to the option file (o:, never an upload),
   (b) the deleted file names them, (c) no remaining team or competition file, no team's own names, no studio-made file and no
   name given on Game codes names them, and (d) nothing in the project uses them (impDropImages checks usage()).
   Reviewed the same day (independent reviewers): the kept file is NOT pinned in settings.ofPick (a pin would make an option file
   imported later lose that code on rebuild); the file in use is chosen among the newest option file's files only (ofCodeClashes),
   and a clash whose file in use is not one of its files is left alone; a team that is read again keeps its old image records
   (an undo from the change history can point back at them); restoring a snapshot clears the mark of any file a restored team
   is built from (the snapshot doesn't hold settings). */
const ofNameRefs=(R,names,out)=>{(names||[]).forEach(n=>{const x=n&&ofImgOf(R,n);if(x)out.add(x.ref)});return out};
const ofFileNames=f=>{const n=f&&f.names;return n?[n.emblem,n.stadium,n.sp1,n.sp2,n.sp3,n.manager,...(n.kits||[])].filter(Boolean):[]};
function ofDropImgIds(R,dropped){const keep=new Set();
  R.T.forEach(L=>L.forEach(f=>{if(!ofIsDropped(f))ofNameRefs(R,ofFileNames(f),keep)}));R.C.forEach(L=>L.forEach(f=>ofNameRefs(R,[f.C&&f.C.emblemFile],keep)));
  teamsArr().forEach(t=>{ofNameRefs(R,ofFileNames(t.of),keep);const d=(S.teds||{})[t.id];if(d){ofNameRefs(R,ofFileNames(d),keep);ofNameRefs(R,[d.emblemFile],keep)}});
  compsArr().forEach(c=>ofNameRefs(R,[c.of&&c.of.names&&c.of.names.emblem,c.ced&&c.ced.emblemFile],keep));
  Object.values(S.settings.imgCodes||{}).forEach(v=>ofNameRefs(R,[v&&v.name],keep));
  const gone=new Set();dropped.forEach(f=>ofNameRefs(R,ofFileNames(f),gone));keep.forEach(r=>gone.delete(r));
  return Object.values(S.images).filter(i=>isOfRef(i.ref)&&gone.has(i.ref)).map(i=>i.id)}
async function ofKeepApply(list,label){const R=OF_RD.r;if(!R)return;list=list.filter(x=>x&&x.files&&x.files.length>1);if(!list.length){toast('Nothing to do: every code has one file now','ok');rerender();return}
  list=list.filter(x=>x.files.includes(x.use));// never delete every file of the newest option file
  const plan=list.map(x=>{const t=teamsArr().find(y=>!y.sameAs&&+y.gameId===x.code);const drop=x.files.filter(f=>f!==x.use);const reread=!!(t&&(S.teds[t.id]||{}).ref&&drop.some(f=>f.ref===S.teds[t.id].ref));return{x,t,drop,reread}});
  const nDrop=plan.reduce((a,p)=>a+p.drop.length,0),nRe=plan.filter(p=>p.reread).length;
  if(!await ask(label,`<ul class="small">${plan.slice(0,15).map(p=>`<li>Code ${p.x.code}${p.t?' (<b>'+esc(p.t.name)+'</b>)':''}: keep <b>${esc(p.x.use.file)}</b>, delete ${p.drop.map(f=>esc(f.file)).join(', ')}${p.reread?' · the team is read again from the kept file (your changes to it are replaced)':''}</li>`).join('')}${plan.length>15?`<li>… and ${plan.length-15} more</li>`:''}</ul>${nRe?`<p><b>${hcPl(nRe,'team is','teams are')} read again from the kept file</b>: your changes to ${nRe===1?'it':'them'} are replaced.</p>`:''}The deleted file${nDrop===1?' is':'s are'} no longer listed or used; the option file itself is not changed. Images only ${nDrop===1?'it names':'they name'} are removed from the project; an image the kept file or any other file names stays. To bring a file back, remove it in Settings → Hidden and remembered. A snapshot is taken first.`,'Delete '+hcPl(nDrop,'team file'),true,true))return;
  await takeSnapshot('Before '+label.replace(/\?$/,''),true);let k=0;
  histLabel(label.replace(/\?$/,''),'Health',()=>{const D=S.settings.ofDrop||(S.settings.ofDrop={});
    plan.forEach(p=>{p.drop.forEach(f=>{D[f.ref]={code:p.x.code,file:f.file,src:f.src,srcName:f.srcName||'',kept:p.x.use.file,at:Date.now()}});
      if(p.reread){const img=ofImgMaker(R);ofTeamFromFile(p.t,p.x.use,img,p.x.code);p.t.players.forEach(normPlayer);saveTeam(p.t)}});
    saveSettings();k=plan.length});
  // a team read again keeps its old image records: an undo from the change history may point back at them
  const ids=ofDropImgIds(R,plan.filter(p=>!p.reread).flatMap(p=>p.drop));const before=ids.filter(id=>S.images[id]).length;impDropImages(ids);const nImg=before-ids.filter(id=>S.images[id]).length;
  if(S.ui.tocSt){delete S.ui.tocSt.full;delete S.ui.tocSt.changes}PCV++;
  toast(hcPl(nDrop,'team file')+' deleted; '+hcPl(k,'code')+' now '+(k===1?'has':'have')+' one file'+(nImg?'; '+hcPl(nImg,'image record')+' only '+(nDrop===1?'it':'they')+' named went':''),'ok');rerender()}
// a snapshot doesn't hold settings: restoring one clears the mark of any deleted file a restored team is built from
{const _sr=ACT.snapRestore;ACT.snapRestore=async el=>{await _sr(el);const D=S.settings.ofDrop;if(!D)return;let ch=false;
  Object.values(S.teds||{}).forEach(d=>{if(d&&d.ref&&D[d.ref]){delete D[d.ref];ch=true}});if(ch){saveSettings();rerender()}}}
ACT.ofKeepOne=async el=>{const code=+el.dataset.code;const R=ofReadNow();if(!R)return;let x=ofCodeClashes(R).find(y=>y.code===code);if(!x){toast('Code '+code+' has one file now','ok');rerender();return}
  {const k=el.dataset.keep&&x.files.find(f=>f.ref===el.dataset.keep);if(k)x=Object.assign({},x,{use:k})}
  await ofKeepApply([x],'Keep '+x.use.file+' and delete the other file for code '+code+'?')};
ACT.ofKeepAll=async()=>{const R=ofReadNow();if(!R)return;const L=ofCodeClashes(R);await ofKeepApply(L,'Keep the file in use for '+hcPl(L.length,'code')+' and delete the others?')};
/* Two files for one team code, in three kinds, each a Must fix with its own offer (the user, 7 December 2026: "make subgroups";
   "offer to delete all duplicates"; "offer to delete the older version"; "if the same league, offer a code from the available
   league codes. if non available offer to delete the team or replace another from the same league"; "those are all a must fix").
   same: the files are byte for byte one file. ver: one team, two files; the newer is the one the option file's ZIP dates
   later (manifest mt), and when no date tells them apart the file in use is kept. diff: the files are two teams (their names
   differ). A code is one place of one league of the game, so both teams are of that league whatever folder the maker filed
   them in: the one not in use is offered a free code of the league (settings.ofFileCode: its file is read at that code from
   then on, and a team is made from it now), else to be deleted, or to take the code of another team of the league, which
   is deleted with its file. */
const ofTwoKind=x=>x.files.every(f=>f.b64===x.files[0].b64)?'same':new Set(x.files.map(f=>norm(f.P.team.name))).size>1?'diff':'ver';
function ofTwoNewer(x){if(x.files.some(f=>!f.mt))return null;const top=x.files.map(f=>f.mt).sort().pop(),L=x.files.filter(f=>f.mt===top);return L.length===1?L[0]:null}
const ofTwoWait=()=>S.ui.ofRdLoading?'<p class="why">Reading the option files…</p>':'';
const ofTwoWho=x=>{const t=teamsArr().find(y=>!y.sameAs&&+y.gameId===x.code);return{t,name:t?esc(t.name):esc(x.use.P.team.name),o:t?{subject:t.id,tip:t.name}:{}}};
function ofTwoSameHTML(L){if(!L.length)return ofTwoWait()||'<p class="why">No team code has the same file twice.</p>';
  return `<p class="why">The option file holds the same team file twice under two names. The game keeps one team per code, so one copy is enough. Deleting the copy removes it from your project only; the option file itself is not changed.</p>
   <div class="hc-rows">${L.map(x=>{const w=ofTwoWho(x);return hcRow('err',w.name,'Code '+x.code+' · '+x.files.map(f=>esc(f.file)).join(' = '),`<button class="sm" data-act="ofKeepOne" data-code="${x.code}">Delete the duplicate</button>`,w.o)}).join('')}</div>`}
function ofTwoVerHTML(L){if(!L.length)return ofTwoWait()||'<p class="why">No team code has an older and a newer file.</p>';
  return `<p class="why">One team, two files with different squads. The game keeps one team per code. The newer file is the one the option file dates later; where the dates are the same, the file in use (the last by file name, as the game reads them) is kept. If the team is being read from the older file, it is read again from the newer one and your changes to it are replaced.</p>
   <div class="hc-rows">${L.map(x=>{const w=ofTwoWho(x),nw=ofTwoNewer(x),keep=nw||x.use;return hcRow('err',w.name,'Code '+x.code+' · '+x.files.map(f=>(f===keep?'<b>':'')+esc(f.file)+(f===keep?'</b>':'')+' ('+f.P.players.length+' players'+(f.mt?', '+esc(f.mt.slice(0,10)):'')+')').join(' · ')+(nw?'':' · no date tells them apart'),
     `<button class="sm" data-act="ofKeepOne" data-code="${x.code}" data-keep="${esc(keep.ref)}">Keep ${esc(keep.file)}, delete the older</button>`,w.o)}).join('')}</div>`}
/* The offers follow the pool rules (the user, 12 December 2026: "make sure it offers the right alternative based on the new
   rules"): a pool takes a club of its continent only, so a file of another continent is not offered a code of the pool the
   clash is in, nor a team of it to replace; and a team with no free code in its league can be sent to the pool of its own
   continent. A file's continent is its country number's: the continent of the national team that carries the same number in
   the option files read. A number no national team has gives none, and then nothing is stopped. */
function ofFileCont(R,f){if(!R||!f||!f.b64)return{c:'',n:0};if(!R._cc){R._cc=new Map();R.T.forEach((L,code)=>{const lk=slotLeagueOf(code);if(!/^national-teams-/.test(lk)||!LEAGUE_CONT[lk])return;
    L.forEach(g=>{try{const n=TED.readNum(TED.decrypt(TED.unb64(g.b64)),TED.TEAM+14,2);if(n&&!R._cc.has(n))R._cc.set(n,LEAGUE_CONT[lk])}catch(e){}})})}
  let n=0;try{n=TED.readNum(TED.decrypt(TED.unb64(f.b64)),TED.TEAM+14,2)}catch(e){}return{c:R._cc.get(n)||'',n}}
const ofContPool=c=>Object.keys(POOL_CONT).find(k=>POOL_CONT[k]===c)||'';
function ofTwoDiffHTML(L){const R=OF_RD.r;if(!L.length)return ofTwoWait()||'<p class="why">No team code is held by two different teams.</p>';
  return `<p class="why">Two different teams are written on one team code. A code is one place in one league of the game, so the game can have only one of them: the file in use (the last by file name) wins and the other team is not in the game. Give the other team a free code of the same league, or delete its file, or let it take the place of another team of that league. A pool takes clubs of its own continent only, so a team of another continent is offered the pool of its own; and a team whose league has no free code can be sent to its continent's pool.</p>
   <div class="hc-rows">${L.map(x=>{const w=ofTwoWho(x),key=slotLeagueOf(x.code),free=key?leagueFreeCodes(key):[],lg=key?csLeagueName(key):'';
     const others=x.files.filter(f=>f!==x.use).map(f=>{const nm=esc(f.P.team.name),id='oftwo-'+x.code+'-'+fnv(f.ref);
       const fc=ofFileCont(R,f),pc=POOL_CONT[key]||'',far=!!(pc&&fc.c&&fc.c!==pc),own=fc.c?ofContPool(fc.c):'',ownFree=own&&own!==key?leagueFreeCodes(own):[],ownName=own?csLeagueName(own):'';
       const poolOffer=ownFree.length&&(far||!free.length)?`<select id="${id}p" aria-label="A free code of ${esc(ownName)} for ${nm}">${ownFree.map(e=>`<option value="${e.id}">${e.id}${e.from?' · was '+esc(e.from):''}</option>`).join('')}</select><button class="sm${far?' primary':''}" data-act="ofOtherCode" data-code="${x.code}" data-ref="${esc(f.ref)}" data-sel="${id}p" title="A pool takes a team only when you send it there">Send ${nm} to ${esc(ownName)}</button>`:'';
       if(far)return `<div style="margin-top:6px"><b>${nm}</b> <span class="small muted">(${esc(f.file)}, ${f.P.players.length} players)</span><div class="small" style="margin-top:4px">Its file carries a country of ${esc(CONT_LBL[fc.c])} (number ${fc.n}), and ${esc(lg)} takes clubs of ${esc(CONT_LBL[pc])} only: the game refuses it on any code of this pool.${ownFree.length?'':own?' '+esc(ownName)+' has no free code.':' The game has no pool for '+esc(CONT_LBL[fc.c])+'.'}</div><div class="row" style="gap:6px;margin-top:4px;flex-wrap:wrap">${poolOffer}<button class="sm" data-act="ofKeepOne" data-code="${x.code}" data-keep="${esc(x.use.ref)}">Delete ${nm}'s file</button></div></div>`;
       const rep=key?teamsArr().filter(t=>!t.sameAs&&!t.noCode&&+t.gameId!==x.code&&slotLeagueOf(t.gameId)===key&&!teamFixed(t)).sort((a,b)=>String(a.name).localeCompare(String(b.name))):[];
       return `<div style="margin-top:6px"><b>${nm}</b> <span class="small muted">(${esc(f.file)}, ${f.P.players.length} players)</span><div class="row" style="gap:6px;margin-top:4px;flex-wrap:wrap">${free.length
         ?`<select id="${id}" aria-label="A free code of ${esc(lg)} for ${nm}">${free.map(e=>`<option value="${e.id}">${e.id}${e.from?' · was '+esc(e.from):''}</option>`).join('')}</select><button class="sm primary" data-act="ofOtherCode" data-code="${x.code}" data-ref="${esc(f.ref)}" data-sel="${id}">Give ${nm} this code</button>`
         :`<span class="small muted">${key?'No code of '+esc(lg)+' is free.':'The league of this code is not known yet.'}</span>${rep.length?`<select id="${id}" aria-label="A team of ${esc(lg)} for ${nm} to replace">${rep.map(t=>`<option value="${esc(t.id)}">${esc(t.name)} (${esc(t.gameId)})</option>`).join('')}</select><button class="sm danger" data-act="ofOtherReplace" data-code="${x.code}" data-ref="${esc(f.ref)}" data-sel="${id}">Replace that team with ${nm}</button>`:''}`}
         ${poolOffer}<button class="sm" data-act="ofKeepOne" data-code="${x.code}" data-keep="${esc(x.use.ref)}">Delete ${nm}'s file</button></div></div>`}).join('');
     return hcRow('err',w.name,'Code '+x.code+(lg?' · '+esc(lg):'')+' · in the game: <b>'+esc(x.use.P.team.name)+'</b> ('+esc(x.use.file)+')'+others,`<button class="sm" data-act="ofKeepOne" data-code="${x.code}" data-keep="${esc((x.files.find(f=>f!==x.use)||x.use).ref)}" title="Keeps the other team on this code and deletes this one's file">Keep the other team here instead</button>`,w.o)}).join('')}</div>`}
ACT.ofDupAll=async()=>{const R=ofReadNow();if(!R)return;const L=ofCodeClashes(R).filter(x=>ofTwoKind(x)==='same');await ofKeepApply(L,'Delete the duplicate file of '+hcPl(L.length,'code')+'?')};
ACT.ofOlderAll=async()=>{const R=ofReadNow();if(!R)return;const L=ofCodeClashes(R).filter(x=>ofTwoKind(x)==='ver').map(x=>Object.assign({},x,{use:ofTwoNewer(x)||x.use}));await ofKeepApply(L,'Keep the newer file for '+hcPl(L.length,'code')+' and delete the older?')};
async function ofOtherPlace(code,ref,newCode,rep){const R=ofReadNow();if(!R)return;const x=ofCodeClashes(R).find(y=>y.code===code),f=x&&x.files.find(z=>z.ref===ref);if(!f||f===x.use){toast('Code '+code+' has one team now','ok');rerender();return}
  if(!newCode){toast('Choose first','err');return}const nm=f.P.team.name,lg=csLeagueName(slotLeagueOf(newCode));
  {const nk=slotLeagueOf(newCode),fc=ofFileCont(R,f),pc=POOL_CONT[nk]||'';if(pc&&fc.c&&fc.c!==pc){toast(lg+' takes clubs of '+CONT_LBL[pc]+' only, and '+nm+'\'s file carries a country of '+CONT_LBL[fc.c]+': the game would refuse it','err');return}
    if(nk!==slotLeagueOf(code)&&!(pc&&fc.c===pc)){toast('That code is not of the same league, nor of the pool of '+nm+'\'s continent','err');return}}
  if(teamsArr().some(t=>!t.sameAs&&!t.noCode&&+t.gameId===newCode&&!(rep&&t.id===rep.id))){toast('Code '+newCode+' is held by a team now','err');rerender();return}
  if(!await ask(rep?'Replace '+rep.name+' with '+nm+'?':'Give '+nm+' the code '+newCode+'?',(rep?`<b>${esc(rep.name)}</b> and its ${(rep.players||[]).length} players are deleted from your project, with its team file, and <b>${esc(nm)}</b> takes its code, ${newCode}, in ${esc(lg)}.`:`<b>${esc(nm)}</b> becomes a team of your project on code ${newCode} in ${esc(lg)}, read from ${esc(f.file)}.`)+` In the game it plays in the place of the team that code has now. Its file is read at this code from now on, also when the project is built again. It reaches the game when you export and import. A snapshot is taken first.`,rep?'Replace':'Give the code',!!rep))return;
  await takeSnapshot('Before '+nm+' takes code '+newCode,true);
  histLabel(nm+' takes code '+newCode+(rep?', replacing '+rep.name:''),'Health',()=>{const FC=S.settings.ofFileCode||(S.settings.ofFileCode={}),holder=teamsArr().find(t=>!t.sameAs&&+t.gameId===code),compId=rep?rep.compId:slotLeagueOf(newCode)!==slotLeagueOf(code)?slotComp(slotLeagueOf(newCode),S.settings.ofPkg&&S.settings.ofPkg.id).id:(holder?holder.compId:'');
    if(rep){const D=S.settings.ofDrop||(S.settings.ofDrop={});(R.T.get(newCode)||[]).forEach(g=>{D[g.ref]={code:newCode,file:g.file,src:g.src,srcName:g.srcName||'',kept:f.file,at:Date.now()}});dropTeam(rep)}
    FC[f.ref]=newCode;saveSettings();const nt=newTeam({compId,kits:[]});ofTeamFromFile(nt,f,ofImgMaker(R),newCode);nt.players.forEach(normPlayer);saveTeam(nt)});
  OF_RD.r=null;PCV++;if(S.ui.tocSt){delete S.ui.tocSt.full;delete S.ui.tocSt.changes}
  toast(nm+' is on code '+newCode+' now'+(rep?', in place of '+rep.name:'')+'. Export and import the option file to see it in the game.','ok');rerender()}
ACT.ofOtherCode=el=>{const s=document.getElementById(el.dataset.sel);return ofOtherPlace(+el.dataset.code,el.dataset.ref,s?+s.value:0,null)};
ACT.ofOtherReplace=el=>{const s=document.getElementById(el.dataset.sel),rep=s&&S.teams[s.value];if(!rep){toast('Choose a team first','err');return}return ofOtherPlace(+el.dataset.code,el.dataset.ref,+rep.gameId,rep)};
// Whose picture is it (the user, 2026-12-08: "also add the team name for each file"): the teams and competitions whose file names this
// image name; a picture stored in the folder of one of those files is that team's. With no such file, the folder it is stored in.
const ofPicDir=ref=>{const p=String(ref||'').split('|').pop().split('/');p.pop();return p};
function ofPicWho(R,x){const key=x.name.toLowerCase(),who=[];
  R.T.forEach(L=>L.forEach(f=>{if(ofIsDropped(f)||!ofFileNames(f).some(n=>String(n).toLowerCase()===key))return;const t=teamsArr().find(y=>!y.sameAs&&+y.gameId===+f.code);who.push({name:t?t.name:(f.P&&f.P.team&&f.P.team.name)||f.file,dir:ofPicDir(f.ref).join('/')})}));
  R.C.forEach(L=>L.forEach(f=>{if(String((f.C&&f.C.emblemFile)||'').toLowerCase()!==key)return;const c=compsArr().find(y=>+y.gameId===+f.code||(y.of&&y.of.file===f.file));who.push({name:c?c.name:(f.C&&f.C.name)||f.file,dir:ofPicDir(f.ref).join('/')})}));
  const all=[...new Set(who.map(w=>w.name))];
  return{all,of:p=>{const d=ofPicDir(p.ref),ds=d.join('/');const own=[...new Set(who.filter(w=>w.dir&&(ds===w.dir||ds.startsWith(w.dir+'/'))).map(w=>w.name))];return own.length?own.join(', '):'in '+(d.slice(-2).join('/')||'the option file')}}}
function ofPicsHTML(L){if(!L.length)return S.ui.ofRdLoading?'<p class="why">Reading the option files…</p>':'<p class="why">Every image name has one picture.</p>';
  return `<p class="why">These image names stand for more than one picture in your option files. The game keeps one image per name, so every team or competition file naming it shows the same picture. Tick the picture to keep and press <b>Keep selected</b>: the other picture is deleted from your project (the option file itself is not changed).</p>
   <div class="hc-rows">${(R=>L.map(x=>{const W=R?ofPicWho(R,x):{all:[],of:()=>''};return hcRow('note',esc(x.name),`<div class="small muted" style="margin-bottom:4px">${W.all.length?'Named by '+esc(W.all.slice(0,6).join(', '))+(W.all.length>6?' and '+(W.all.length-6)+' more':''):'No team or competition file names it'}</div><div class="row" style="gap:10px;flex-wrap:wrap">${x.pics.map((p,i)=>`<label class="c" style="align-items:center"><input type="radio" name="ofimg-${esc(x.name)}" value="${esc(p.ref)}" ${p===x.use?'checked':''}> <img class="thumb" src="${esc(ofUrl(p.ref))}" alt="" loading="lazy"> <span class="small"><b>${esc(W.of(p))}</b><br><span class="muted">${kb(p.size)}</span></span></label>`).join('')}</div>`,`<button class="sm" data-act="ofPickImg" data-name="${esc(x.name)}" title="Keeps the ticked picture for this image name and deletes the other from your project. Asks first.">Keep selected</button>`)}).join(''))(OF_RD.r)}</div>`}
ACT.ofPickTeam=async el=>{const code=+el.dataset.code;const sel=$('#ofpick-'+code);const v=sel&&sel.value;const R=OF_RD.r;if(!R||!v)return;const f=(R.T.get(code)||[]).find(x=>x.src+'|'+x.file===v);if(!f)return;
  const t=teamsArr().find(x=>!x.sameAs&&+x.gameId===code);
  if(!await ask('Use '+f.file+' for code '+code+'?',`The team at code ${code}${t?' (<b>'+esc(t.name)+'</b>)':''} is read again from <b>${esc(f.file)}</b>: its name, players and the images that file names. Changes you made to this team are replaced. A snapshot is taken first.`,'Use this file'))return;
  if(t)await takeSnapshot('Before reading code '+code+' from '+f.file,true);
  (S.settings.ofPick||(S.settings.ofPick={}))[code]=v;saveSettings();
  if(t){const img=ofImgMaker(R);histLabel('Code '+code+' read from '+f.file,'Edit',()=>{ofTeamFromFile(t,f,img,code);t.players.forEach(normPlayer);saveTeam(t)})}
  if(S.ui.tocSt){delete S.ui.tocSt.full;delete S.ui.tocSt.changes}toast('Code '+code+' now uses '+f.file,'ok');rerender()};
ACT.ofPickImg=async el=>{const name=el.dataset.name;const R=OF_RD.r;if(!R)return;const x=ofImgClashes(R).find(y=>y.name.toLowerCase()===name.toLowerCase());if(!x){toast(name+' has one picture now','ok');rerender();return}
  const r=document.querySelector(`input[name="ofimg-${CSS.escape(name)}"]:checked`);const want=r&&x.pics.find(p=>p.ref===r.value);if(!want){toast('Tick the picture to keep first','err');return}const drop=x.pics.filter(p=>p.ref!==want.ref);
  if(!await ask('Keep the selected picture of '+name+'?',`<div class="row" style="gap:10px;align-items:center;margin-bottom:8px"><img class="thumb" src="${esc(ofUrl(want.ref))}" alt=""> <span>Kept: ${kb(want.size)}</span></div>The other ${drop.length===1?'picture of this name is':drop.length+' pictures of this name are'} deleted from your project: no longer listed or used, and every image that showed ${drop.length===1?'it':'one'} shows the kept picture. The option file itself is not changed. To bring ${drop.length===1?'it':'them'} back, remove ${drop.length===1?'it':'them'} in Settings → Hidden and remembered.`,'Keep selected',true))return;
  const D=S.settings.ofImgDrop||(S.settings.ofImgDrop={});drop.forEach(p=>{D[p.ref]={name:x.name,size:p.size,kept:want.size,at:Date.now()}});(S.settings.ofImgPick||(S.settings.ofImgPick={}))[name.toLowerCase()]=want.ref;saveSettings();const refs=new Set(drop.map(p=>p.ref));let n=0;
  histLabel('Image name '+name+': selected picture kept, the other deleted','Health',()=>Object.values(S.images).forEach(i=>{if(refs.has(i.ref)){i.ref=want.ref;i.size=want.size;saveImage(i);n++}}));
  if(S.ui.tocSt){delete S.ui.tocSt.full;delete S.ui.tocSt.changes}
  toast(name+': the selected picture is kept, '+hcPl(drop.length,'other picture')+' deleted'+(n?'; '+hcPl(n,'image')+' now '+(n===1?'shows':'show')+' the kept one':''),'ok');rerender()};function ofOwnCompsHTML(L){const f=ofFileCounts();if(!L.length)return '<p class="why">Every competition has a competition file.</p>';
  return `<p class="why">The project has <b>${f.comps}</b> competitions and writes <b>${f.ced}</b> competition files: these ${L.length} are the game's own competitions, which the option file has no file for. Their teams are written; the competitions themselves stay as the game has them.</p>
   <div class="hc-rows">${L.map(c=>hcRow('note',esc(c.name),esc([c.type||'',c.country].filter(Boolean).join(' · ')),compEditLocked(c)?'':`<button class="sm" data-act="editComp" data-id="${c.id}">Open</button>`,{tip:c.name})).join('')}</div>`}
/* ----- International teams (Information; rule book "International teams") -----
   free:  players of a national team whose ID no team (club) of the project uses: the game has them in their country only
   added: players of a team whose ID the game has only in a national team's file: added to the team in the studio, and written
          from the record they share with their country (natShareRec) */
let _NATL={k:'',v:null};
function natLists(){const k=Store.rev+'|'+PCV+'|'+pcReady()+'|'+Object.keys(S.teams).length;if(_NATL.k===k&&_NATL.T===S.teams)return _NATL.v;
  const idOf=p=>+(p.ted&&p.ted.pid)||(pcRealId(p.gameId)?+p.gameId:0),nat=[],by=new Map(),free=[],added=[];
  teamsArr().forEach(t=>{if(t.sameAs||t.noCode)return;if(isNationalTeam(t)){nat.push(t);return}(t.players||[]).forEach(p=>{const id=idOf(p);if(id)(by.get(id)||by.set(id,[]).get(id)).push({t,p,id})})});
  nat.forEach(t=>(t.players||[]).forEach(p=>{const id=idOf(p);if(id&&!by.has(id))free.push({t,p,id})}));
  if(pcReady())by.forEach((L,id)=>L.forEach(x=>{const g=natOnlyRec(x.p,id);if(g)added.push(Object.assign({from:g.files[0].club},x))}));
  const srt=(a,b)=>String(a.t.name).localeCompare(String(b.t.name))||String(a.p.name).localeCompare(String(b.p.name));
  const v={free:free.sort(srt),added:added.sort(srt)};_NATL={k,T:S.teams,v};return v}
const NAT_COLS='grid-template-columns:minmax(150px,1.2fr) minmax(130px,1fr) 110px auto';
function natFreeHTML(L){if(!L.length)return '<p class="why">Every national player with an ID is also in a team.</p>';const lim=150;
  return `<p class="why">These players are in a national team, and no team of the project has a player on their ID: the game has them in their country only. <b>Add to a team</b> puts a copy of the player in the team you pick, on the same ID, and leaves him in his national team.</p>
   <div class="hc-rows">${L.slice(0,lim).map(x=>hcRow('note',`<button type="button" class="hc-link" data-act="tocPlayer" data-id="${x.p.id}" title="Open ${esc(x.p.name)}">${esc(x.p.name)}</button>`+(x.p.pos?' <span class="small muted">'+esc(x.p.pos)+'</span>':''),esc(x.t.name)+' · ID '+x.id,`<button class="sm" data-act="natAdd" data-id="${x.t.id}|${x.p.id}">Add to a team</button>`,{tip:x.p.name})).join('')}</div>
   ${L.length>lim?`<p class="why">… and ${L.length-lim} more. Type a player or country in "Find a team or problem" to narrow the list.</p>`:''}`}
function natAddHTML(L){if(!pcReady())return '<p class="why">Reading the game\'s team files…</p>';if(!L.length)return '<p class="why">No team has a player the game knows only from a national team.</p>';
  return `<p class="why">These players are in a team, but the game has their ID only in a national team's file: they were added to the team in the studio. The export writes them into the team's file from the entry they share with their country.</p>
   <div class="hc-rows">${L.map(x=>hcRow('note',esc(x.p.name)+(x.p.pos?' <span class="small muted">'+esc(x.p.pos)+'</span>':''),esc(x.t.name)+' · from '+esc(x.from)+' · ID '+x.id,`<button class="sm" data-act="openTeam" data-id="${x.t.id}">Open</button><button class="sm" data-act="pfRemove" data-id="${x.t.id}|${x.p.id}">Remove from the team</button>`,{tip:x.p.name})).join('')}</div>`}
// a national player joins a team as well: a copy on the same ID, linked to the record in his country's file
ACT.natAdd=el=>{const x=pcFind(el.dataset.id);if(!x)return;S.ui.natAdd=el.dataset.id;
  const L=teamsArr().filter(t=>!t.sameAs&&!t.noCode&&!isNationalTeam(t)).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  modal(`<div class="mhead"><h2>Add ${esc(x.p.name)} to a team</h2></div><p>A copy of him joins the team you pick, on the same game ID, with the details he has in <b>${esc(x.t.name)}</b>. He stays in his national team.</p>
   <label class="small muted" for="nat-add-to">Team</label><select id="nat-add-to" style="width:100%;margin:4px 0 14px">${L.map(t=>`<option value="${t.id}">${esc(t.name)}${compName(t.compId)?' · '+esc(compName(t.compId)):''} (${(t.players||[]).length})</option>`).join('')}</select>
   <div class="row end"><button data-act="close">Cancel</button><button class="primary" data-act="natAddGo">Add</button></div>`)};
ACT.natAddGo=()=>{const x=pcFind(S.ui.natAdd),sel=$('#nat-add-to'),T=sel&&S.teams[sel.value];if(!x||!T)return;const id=+(x.p.ted&&x.p.ted.pid)||+x.p.gameId;
  if((T.players||[]).length>=40){toast(T.name+' already has 40 players, the most the game allows','err');return}
  if((T.players||[]).some(q=>+(q.ted&&q.ted.pid)===id||+q.gameId===id)){toast(T.name+' already has a player on that ID','err');return}closeModal();
  histLabel(x.p.name+' of '+x.t.name+' added to '+T.name,'Health',()=>{const p=clone(x.p);p.id=uid();p.gameId=id;p.ted={pid:id,team:(x.p.ted&&+x.p.ted.team)||+x.t.gameId||0,slot:-1};delete p.codeSet;delete p.codeWas;
    if(p.number&&(T.players||[]).some(q=>+q.number===+p.number))p.number='';T.players=[...(T.players||[]),p];NOFILE.delete(T.id);PCV++;saveTeam(T)});
  toast(x.p.name+' added to '+T.name+'; he stays in '+x.t.name,'ok');rerender()};
// cups in the game that no team plays in
// No group for cups (the user, 2026-11-29: "Cups with no teams ... change it to cups with teams", then "Remove the group"): the
// game fills every cup from the leagues' teams itself, so there is nothing about a cup's teams to fix here.
/* ----- Teams that don't belong in their league (the user, 12 December 2026: "two teams from Indonesian remained in Roshn league ...
   the health check is supposed to know what team does not belong to the league it sets in") -----
   A league in the game is a fixed set of team codes. A code of a project league's place in the game that no team of the project
   holds gets no file in the export, so the game keeps whoever is there. Listed when the option file put a team on that code
   (its file is what the game has there: PERSITA TANGERANG on 2401 in the league the project plays the Roshn Saudi League in);
   a code the option file has no file for is the game's own team of that league and is not listed. null while still reading. */
function hcLeftPlaces(){if(!S.settings.ofPkg)return[];if(!PES21_TEAMS){if(!S.ui.pesTeamsLoading){S.ui.pesTeamsLoading=true;pes21Teams().then(()=>{S.ui.pesTeamsLoading=false;if(S.ui.view==='health')rerender()})}return null}
  const R=ofReadNow(),P=csPlan();if(!R||!P)return null;const held=new Set(teamsArr().filter(t=>!t.sameAs&&!t.noCode&&+t.gameId).map(t=>+t.gameId));const out=[];
  // a code the game moves to the pool at the size the league is set to is not in the league any more (hcLeagueSizes)
  const gone=new Set();Object.keys(LEAGUE_DROP).forEach(k=>leagueGone(k).forEach(id=>gone.add(id)));
  // the "Other Teams" pools are left out (the user, 12 December 2026): a pool is not a league a team belongs to
  P.leagues.filter(r=>r.home&&!r.c.noCode&&!POOL_CONT[r.home]&&!(typeof isOtherPool==='function'&&isOtherPool(r.c))).forEach(r=>PES21_TEAMS.filter(x=>x.league===r.home&&!held.has(+x.id)&&!gone.has(+x.id)).forEach(x=>{const L=R.T.get(+x.id)||[];const f=L.length?ofPickOf(L,'ofPick'):null;const name=f&&f.P&&f.P.team&&f.P.team.name;if(!name)return;
    const own=teamsArr().find(t=>!t.sameAs&&norm(t.name)===norm(name)&&(t.noCode||!+t.gameId));out.push({c:r.c,code:+x.id,name,own})}));
  return out.sort((a,b)=>String(a.c.name).localeCompare(String(b.c.name))||a.code-b.code)}
/* ----- League size in the game (the user, 12 December 2026: "Keep those IDs to know exactly what teams get into other Asia
   pool so that when we have a certain number of teams for the new league, those IDs will be the last to be given") -----
   A league the game lets be made smaller gives up fixed codes, two per step (LEAGUE_DROP). For a league of n teams the size to
   set in the game is n rounded up to an even number between the smallest and the largest; the codes that leave at that size
   should be the ones no team holds. A team on a code that leaves, while a code that stays is free, is listed with a button
   that opens A code for (codeGive: the code that stays is suggested). null while the game's team list is still being read. */
function hcLeagueSizes(){if(!PES21_TEAMS)return null;const out=[];
  Object.keys(LEAGUE_DROP).forEach(key=>{const D=LEAGUE_DROP[key],c=compsArr().find(x=>x.gameLeague===key&&!isCupComp(x));if(!c||c.noCode)return;
    const T=teamsArr().filter(t=>!t.sameAs&&!t.noCode&&+t.gameId&&slotHomeOf(t.gameId)===key);if(!T.length)return;
    const size=leagueSizeOf(key),gone=leagueGone(key),want=leagueSizeFor(key,T.length).size,held=new Map(T.map(t=>[+t.gameId,t]));
    const stay=PES21_TEAMS.filter(x=>x.league===key&&!gone.includes(+x.id)&&!held.has(+x.id)&&!codeFixedWhy('team',+x.id,null)).map(x=>+x.id).sort((a,b)=>codeGiveSort({id:a},{id:b}));
    const on=gone.filter(id=>held.has(id)).map(id=>({id,t:held.get(id)}));
    out.push({c,key,n:T.length,size,want,gone,stay,on,max:D.max,min:D.min,pool:D.pool,known:D.out.length>0})});return out}
const hcLeagueSizeWarn=x=>x.on.length+(x.size!==x.want?1:0);
function hcLeagueSizeHTML(L){if(!L)return '<p class="why">Reading PES 2021\'s league list…</p>';if(!L.length)return '<p class="why">Your project has none of the three leagues whose size is chosen in the game.</p>';
  const pool=x=>{const p=compsArr().find(c=>c.gameLeague===x.pool);return p?p.name:csLeagueName(x.pool)};
  return `<p class="why">The game lets these leagues be set to 20, 18, 16 or 14 teams. Choose here the number you set in the game. A league made smaller gives up codes to its pool, two per step and always the same ones; the studio then counts those codes as the pool's.</p>
   <div class="hc-rows">${L.map(x=>{const more=x.max-x.size;
     const msg='Your project has '+x.n+' team'+(x.n===1?'':'s')+' on this league\'s codes'+(x.size!==x.want?'; '+x.want+' teams is the size that fits':'')
       +(x.gone.length?'. At '+x.size+' teams the game moves code'+(x.gone.length===1?' ':'s ')+x.gone.join(', ')+' to '+pool(x):'')
       +(more&&!x.known?'. At '+x.size+' teams the game moves '+more+' teams to '+pool(x)+'; which codes is not known for this league yet, so all its codes stay listed in it':'');
     return hcRow(x.size!==x.want?'warn':'note',esc(x.c.name)+' <span class="small muted">number of teams in the game</span>',esc(msg),leagueSizeSel(x.key),{tip:x.c.name})
      +x.on.map(o=>hcRow('warn',esc(o.t.name)+' <span class="small muted">in '+esc(x.c.name)+'</span>',esc('Its code '+o.id+' has gone to '+pool(x)+' at '+x.size+' teams, so the game shows it there'+(x.stay.length?'. Free code'+(x.stay.length===1?' that stays: ':'s that stay: ')+x.stay.join(', '):'. No code that stays is free')),x.stay.length?`<button class="sm primary" data-act="codeGive" data-kind="team" data-x="${o.t.id}">Give it a code that stays</button>`:'',{tip:o.t.name})).join('')}).join('')}</div>`}
function hcLeftHTML(L){if(!L)return '<p class="why">Reading the option files…</p>';if(!L.length)return '<p class="why">Every team the game shows in your leagues is in your project.</p>';
  return `<p class="why">The game still shows these teams in a league of your project, but they are not in that league in your project. The option file put them there, and no team of your project has their code, so the export does not replace them. To replace one, give its code to a team of that league on <b>Game codes</b>. No file can hide or remove a team from a league.</p>
   <div class="hc-rows">${L.map(x=>hcRow('warn',esc(x.name)+' <span class="small muted">in '+esc(x.c.name)+'</span>',esc('Code '+x.code+'. The game still shows it in this league'+(x.own?'. In your project '+x.own.name+(x.own.parked?' is kept out of the game':' has no code'):'')),`<button class="sm" data-act="hcCodes" data-tab="team">Game codes</button>`,{tip:x.name})).join('')}</div>`}
VIEWS.health=()=>{const f=S.ui.hf=Object.assign({sev:'needs',q:''},S.ui.hf||{});if(!['needs','err','warn','info','note','all'].includes(f.sev))f.sev='needs';
  const open=S.ui.hfOpen||(S.ui.hfOpen={}),more=S.ui.hfMore||(S.ui.hfMore={});
  const iss=healthIssues(),cups=findCupDuplicates().filter(x=>!twinDone(x.cup,x.league)),dpAll=findDuplicatePlayers(),dp=dpAll.filter(a=>a.filter(x=>!isNationalTeam(x.t)).length>1);
  const q=norm(f.q);
  const vis=sv=>f.sev==='all'||(f.sev==='needs'?(sv==='err'||sv==='warn'):sv===f.sev);
  // the sections that are lists of their own, each with one level
  const cupHTML=cups.length?`<p class="why">In PES, cups use the league teams. These teams are copies under a cup. <b>Update from …</b> gives a cup's team that has a code of its own the league team's details, kits, crest and players, each player with an ID of his own. <b>Merge</b> removes the copy instead: the league team is kept, takes over anything it is missing, and is listed as a participant of the cup. A snapshot is saved first.</p>
   <div class="row" style="margin:0 14px 6px"><label class="c small"><input type="checkbox" data-act="mgAll" ${S.ui.mgOff&&S.ui.mgOff.size?'':'checked'}> Tick all for Merge</label></div><div class="hc-rows">
   ${cups.map(x=>hcRow('info',esc(x.cup.name)+' <span class="small muted">in '+esc(x.comp.name)+'</span>','A copy of <b>'+esc(x.league.name)+'</b> ('+esc(compName(x.league.compId))+') · players '+(x.cup.players||[]).length+' → '+(x.league.players||[]).length,cupOwnCode(x.cup)?`<button class="sm primary" data-act="twinUpdate" data-id="${x.cup.id}">Update from ${esc(x.league.short||x.league.name)}</button>`:'',{lead:`<input type="checkbox" data-act="mgOne" data-id="${x.cup.id}" ${S.ui.mgOff&&S.ui.mgOff.has(x.cup.id)?'':'checked'} aria-label="Merge ${esc(x.cup.name)}">`,tip:x.cup.name})).join('')}</div>
   <div class="row" style="padding:12px 14px"><button data-act="mergeDups">Merge ${hcPl(cups.length-(S.ui.mgOff?S.ui.mgOff.size:0),'team')} instead</button></div>`:'<p class="why">No cup copies found.</p>';
  const cupUp=cups.filter(x=>cupOwnCode(x.cup)).length;const tw=poolTwins();const nl=noLeagueTeams().filter(t=>!t.noCode),ec=emptyComps().filter(c=>!c.noCode);const MS=S.settings.ofPkg?msList():[];const Z=hcNoCode(),ZL={teams:Z.teams.filter(hcNoCodeLost),comps:Z.comps.filter(hcNoCodeLost)},ZK={teams:Z.teams.filter(t=>!hcNoCodeLost(t)),comps:Z.comps.filter(c=>!hcNoCodeLost(c))};
  const SL=typeof srcListAll==='function'?srcListAll():[];
  const X={'x:dp':{t:'Same player in two teams',lv:'warn',n:dp.length,html:dpSectionHTML(dp),btns:dpHeadBtns(dp)},
    'x:srclist':{t:'Teams not on their league\'s list',lv:'warn',n:SL.length,html:typeof srcListHTML==='function'?srcListHTML(SL):''},
    'x:nolg':{t:'Teams without a league',lv:'warn',n:nl.length,html:noLeagueHTML(nl),btns:(()=>{const st=nlStore(),todo=nl.filter(t=>!st[t.id]||st[t.id].down).length,put=nl.filter(t=>nlSug(t)).length;
      return (todo?`<button class="sm primary" data-act="nlFindAll" title="Looks up the league of every team here: the free sources first, then Claude. Nothing changes until you put a team in the league found.">Find their leagues (${todo})</button>`:'')+(put?`<button class="sm primary" data-act="nlPutAll">Put ${put} in the league found</button>`:'')+(nl.length?`<button class="sm danger" data-act="nlDelAll" title="Deletes the teams listed here, with their players. A game ID a team holds is kept as a free code. Asks first and takes a snapshot.">Delete them (${nl.length})…</button>`:'')})()},
    'x:cups':{t:'Cup copies',lv:'info',n:cups.length,html:cupHTML,btns:cupUp?`<button class="sm primary" data-act="twinAll" data-kind="cup">Update all ${cupUp} from their league teams</button>`:''},
    'x:pool':{t:'Pool teams with a league namesake',lv:'note',n:tw.length,html:poolTwinsHTML(tw)||'<p class="why">No pool team has a namesake in an added league.</p>',btns:tw.length?`<button class="sm primary" data-act="twinAll">Update all ${tw.length} from their league teams</button>`:''},
    'x:comps':{t:'Leagues with no teams',lv:'warn',n:ec.length,html:emptyCompsHTML(),btns:ec.length?`<button class="sm primary" data-act="ecFindAll" title="Looks up the teams of every league with no teams, free sources first. Results go to Process and Review.">Apply all suggested actions (${ec.length})</button>`:''},
    'x:miss':{t:'Images the option file doesn\'t have',lv:'note',n:MS.length,html:msHTML(MS),btns:msHeadBtns(MS),off:!S.settings.ofPkg},
    'x:leaguesize':(L=>{const w=(L||[]).reduce((n,x)=>n+hcLeagueSizeWarn(x),0);return{t:'League size in the game',lv:w?'warn':'note',n:w||(L||[]).length,html:hcLeagueSizeHTML(L)}})(hcLeagueSizes()),
    'x:leftplace':(L=>({t:"Teams that don't belong in their league",lv:'warn',n:L?L.length:0,html:hcLeftHTML(L)}))(hcLeftPlaces()),
    'x:nocode':{t:'Without a code',lv:'note',n:ZK.teams.length+ZK.comps.length,html:hcNoCodeHTML(ZK)},
    'x:nocodefix':{t:'Teams intended for the game with no ID',lv:'warn',n:ZL.teams.length+ZL.comps.length,html:hcNoCodeHTML(ZL,'warn')}};
  {const L=typeof kcBareList==='function'?kcBareList():[];X['x:kitcodes']={t:'Kits with no colours',lv:'info',/* Suggestion (the user, 8 December 2026) */n:L.length,html:L.length||typeof kcBareHTML==='function'?kcBareHTML(L):'',btns:L.length?`<button class="sm" data-act="kcPicAll" title="Measures the shirt and shorts colours on each kit's own picture. Asks first; one undo step.">Take colours from the remaining ${hcPl(L.reduce((s,x)=>s+x.kits.length,0),'kit')}</button>`:''}}
  {const L=typeof simNamePairs==='function'?simNamePairs():[];X['x:simname']={t:'Similarly named teams',lv:'info',n:L.length,html:typeof simNameHTML==='function'?simNameHTML(L):''}}
  if(S.settings.ofPkg){const two=ofTwoFiles(),pics=ofTwoPics(),own=compsArr().filter(c=>!(c.of||(c.ced&&c.ced.b64&&!c.noCode))&&ofGameComp(c)).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
    const bad=ofBadSquads(),md=mayDash();Object.keys(SQ_KINDS).forEach(k=>{const L=sqStillOf(bad,k);X['x:sq'+k]={t:SQ_KINDS[k],lv:'info',/* the whole group is a Suggestion (the user, 2026-11-29) */n:L.length,html:sqHTML(L,k),btns:k==='entry'?sqRepairHead(L):''}});{/* the export's note "its team file is written again", in its place (the user, 12 December 2026): nothing to press, so Information */const L=bad.filter(sqFixable).map(x=>[x,sqTeam(x.code)]).filter(([x,t])=>t&&!t.noCode);
      X['x:sqrewrite']={t:'Team files the export writes again',lv:'note',n:L.length,html:L.length?`<p class="why">The option file has these team files broken, so the game cannot show the whole squad. Every export writes them again from the project's players: each player listed once, the squad list rebuilt, and a place no file has an entry for left out. There is nothing to press.</p><div class="hc-rows">${L.map(([x,t])=>hcRow('note',esc(t.name),esc([x.noRec.length?hcPl(x.noRec.length,'place')+' with no entry in the file':'',x.notOrd.length?hcPl(x.notOrd.length,'place')+' the squad list leaves out':''].filter(Boolean).join(', ')+': written again by the export'),'',{subject:t.id,tip:t.name})).join('')}</div>`:'<p class="why">'+(S.ui.ofRdLoading?'Reading the option files…':'The option file has no broken team file.')+'</p>'}}
    Object.keys(MD_KINDS).forEach(k=>{const L=mayDash(k);X['x:md'+k]={t:MD_KINDS[k],lv:'info',n:L.length,html:mayDashHTML(L,k)}});
    {const K={same:[],ver:[],diff:[]};two.forEach(x=>K[ofTwoKind(x)].push(x));
      X['x:twosame']={t:'One team code, the same file twice',lv:'err',n:K.same.length,html:ofTwoSameHTML(K.same),btns:K.same.length?`<button class="sm primary" data-act="ofDupAll" title="Deletes the second copy for every code here from your project. Asks first and takes a snapshot.">Delete all duplicates (${K.same.length})</button>`:''};
      X['x:twover']={t:'One team code, an older and a newer file',lv:'err',n:K.ver.length,html:ofTwoVerHTML(K.ver),btns:K.ver.length?`<button class="sm primary" data-act="ofOlderAll" title="For every code here: keeps the newer file and deletes the older from your project. Asks first and takes a snapshot.">Delete the older versions (${K.ver.length})</button>`:''};
      X['x:twodiff']={t:'One team code, two different teams',lv:'err',n:K.diff.length,html:ofTwoDiffHTML(K.diff)}}
    X['x:twofiles']={off:true,t:'Two files for one team code',lv:'warn',/* Should fix (the user, 2026-11-29) */n:two.length,html:ofTwoHTML(two),btns:two.length?`<button class="sm primary" data-act="ofKeepAll" title="For every code here: keeps the file in use and deletes the others from your project. Asks first and takes a snapshot.">Keep the files in use, delete the others (${two.length})</button>`:''};
    X['x:twopics']={t:'Two pictures for one image name',lv:'note',n:pics.length,html:ofPicsHTML(pics)};
    {const sp=spBroken();X['x:spnum']={t:'Sponsor boards the game does not show',lv:'warn',n:sp.length,html:spBrokenHTML(sp),btns:sp.length?`<button class="sm primary" data-act="spFixAll" title="Writes the missing numbers and marks over each team's own file in the next export. Nothing else of the team changes, and it can be undone from the history.">Repair all ${sp.length}</button>`:''}}
    X['x:owncomps']={t:'Competitions with no competition file',lv:'note',n:own.length,html:ofOwnCompsHTML(own)}}
  {const NL=natLists(),hit=L=>q?L.filter(x=>norm(x.p.name).includes(q)||norm(x.t.name).includes(q)):L,A=hit(NL.free),B=hit(NL.added);
    X['x:natfree']={t:'National players in no team',lv:'note',n:A.length,html:natFreeHTML(A),qhit:!!q&&A.length>0};
    X['x:natadd']={t:'Added to a team from a national team',lv:'note',n:B.length,html:natAddHTML(B),qhit:!!q&&B.length>0}}
  const N={err:0,warn:0,info:0,note:0};iss.forEach(i=>N[i.sev]++);Object.values(X).forEach(x=>{if(!x.off)N[x.lv]+=x.n});
  // 1. the answer
  const st=N.err?'err':N.warn?'warn':'ok';
  const big=N.err?`${hcPl(N.err,'problem')} must be fixed before you export`:N.warn?'Your files will work, but some things should be fixed':'Everything checks out. Ready for the game.';
  const small=[N.err&&N.warn?hcPl(N.warn,'more thing')+' should be fixed':'',N.info?hcPl(N.info,'suggestion'):'',N.note?N.note+' for your information':''].filter(Boolean).join(' · ');
  const fixN=jobsArr().filter(j=>j.autoApply&&(j.status==='queued'||j.status==='running')).length;
  const fixing=fixN?`<div class="card" role="status" style="margin-bottom:10px;border-color:var(--accent)"><b>${hcPl(fixN,'fix','fixes')} in progress.</b> <span class="small muted">Each result goes to <a href="#review">Process and Review</a>; an issue clears once you apply its result there. Closing or reloading the page is fine: the fixes carry on when you open the studio again.</span>${S.ui.ai.running?'':' <button class="sm primary" data-act="qResume">Continue now</button>'}</div>`:'';
  const status=fixing+`<div class="card hc-status ${st==='err'?'bad':st==='warn'?'warn':'good'}" role="status"><span class="sev ${st}">${st==='err'?'Not ready':st==='warn'?'Almost ready':'Ready'}</span>
    <div class="txt"><div class="big">${big}</div>${small?`<div class="small muted">${small}</div>`:''}</div></div>`;
  // 2. the levels
  const tile=(k,n,l)=>`<button class="hc-tile${f.sev===k?' on':''}" data-act="hcSev" data-sev="${k}" aria-pressed="${f.sev===k}"><div class="n" style="color:${k==='err'?'var(--bad)':k==='warn'?'var(--warn)':k==='info'?'var(--info)':k==='note'?'var(--muted)':'var(--text)'}">${n}</div><div class="l">${l}</div></button>`;
  const tiles=`<div class="hc-tiles">${tile('err',N.err,'Must fix')}${tile('warn',N.warn,'Should fix')}${tile('info',N.info,'Suggestions')}${tile('note',N.note,'Information')}${tile('all',N.err+N.warn+N.info+N.note,'Everything')}</div>`;
  const shown=f.sev==='needs'?'Showing what to fix.':`Showing ${f.sev==='all'?'everything':f.sev==='note'?'information':HC_SEV[f.sev].toLowerCase()+' items'}. <button class="sm" data-act="hcSev" data-sev="needs">Back to what to fix</button>`;
  const bar=`<div class="row" style="margin-bottom:10px"><input type="search" placeholder="Find a team or problem" value="${esc(f.q)}" data-in="hcQ" aria-label="Find a team or problem" style="min-width:240px"><span data-load role="status" aria-live="polite"></span>
    <span class="spacer"></span><span class="small muted">${shown}</span></div>`;
  // 3. groups → sub-groups → rows
  let list=iss.map(i=>Object.assign({},i,{s:hcSubject(i)})).filter(i=>vis(i.sev));
  if(q)list=list.filter(i=>norm(i.s.name).includes(q)||norm(i.msg).includes(q));
  const chips=c=>['err','warn','info','note'].map(sv=>c[sv]?`<span class="sev ${sv}" title="${HC_SEV[sv]}">${c[sv]}</span>`:'').join('');
  const subHTML=(g,[title,keys])=>{const a=list.filter(i=>keys.includes(i.k));const parts=keys.filter(k=>X[k]).map(k=>X[k]).filter(x=>!x.off&&vis(x.lv)&&(x.n>0||f.sev==='all')&&(!q||x.qhit||norm(x.t).includes(q)||norm(g).includes(q)));
    if(!a.length&&!parts.length)return null;const hk='s:'+g+'|'+title;const c={err:0,warn:0,info:0,note:0};a.forEach(i=>c[i.sev]++);parts.forEach(x=>c[x.lv]+=x.n);
    const isOpen=open[hk]!==undefined?open[hk]:(c.err>0||!!q);const lim=more[hk]?a.length:40;(S.ui.hcGroups||(S.ui.hcGroups={}))[hk]=a;const trN=keys.includes('notingame')?hcTransferList(a).length:0;const nb=hcBulkList(a).length;
    const rfT=new Set(a.filter(i=>i.k==='gaps').map(i=>i.s.id).filter(id=>S.teams[id])).size,rrT=new Set(a.filter(i=>i.k==='unrated').map(i=>i.s.id).filter(id=>S.teams[id])).size;// Random fill for every team in the sub-group: the last resort
    const pcN=a.filter(i=>hcActs(i).some(x=>x.a==='pcGive')).length;const pcNone=!pcN&&a.some(i=>(i.k==='notingame'||i.k==='leftout'||i.k==='noplid')&&hcActs(i).some(x=>x.a==='pcRoomOpen'));const pcNoN=pcNone?a.filter(i=>hcActs(i).some(x=>x.a==='pcRoomOpen')).length:0;const shN=a.filter(i=>i.k==='sharedid').length;const pfN=a.filter(i=>hcActs(i).some(x=>x.a==='pfFind'&&x.label!=='Look up again')).length,pfA=pfN?0:a.filter(i=>hcActs(i).some(x=>x.a==='pfFind')).length;
    // the shared-ID fix gives each other player a free ID the game has: with fewer free IDs than players, it says so and offers Make room
    const tidN=a.some(i=>i.k==='noteamid')?tidPlan().size:0,nogN=a.filter(i=>i.k==='nolgid').length,wlN=a.some(i=>i.k==='wrongleague')?wlList().length:0,gbN=a.some(i=>i.k==='wrongleague')?gbList().length:0;
    const orL=a.some(i=>i.k==='orphid')?orphIds():[],orN=orL.reduce((n,x)=>n+x.ps.length,0),orF=orN-orL.reduce((n,x)=>n+x.used,0);
    const shNeed=shN?sharedNeed():0,shFree=shN?pcFreeCount():null;
    const msN=a.some(i=>i.k==='mislink')&&pcReady()?mislinkNone(mislinkAll()).length:0,msFree=msN?pcFreeCount():null;// only the players neither is his
    const hb=(shN?idBtn('sharedAll','Allocate free IDs',shNeed,shFree,'Each game ID stays with the player the game has there; every other player takes a free ID the game has.'):'')
      +(gbN?`<button class="sm primary" data-act="gbAll" title="Every code here that the game keeps for its own team, when that team is in your project: it takes the code back, and the club that had it keeps its players with no ID. Asks first and takes a snapshot.">Give the codes back (${gbN})</button>`:'')
      +(wlN?`<button class="sm" data-act="wlFreeAll" title="Releases the ID of every team listed here and keeps it free for a team of its own league; the teams keep their players and have no ID. Asks first and takes a snapshot.">Release all IDs (${wlN})</button>`:'')
      +(nogN?`<button class="sm danger" data-act="nogDelAll" title="Deletes every team listed here, with its players. Asks first and takes a snapshot.">Delete them all (${nogN})</button>`:'')
      +(tidN?`<button class="sm primary" data-act="tidUseAll" title="Every team here whose competition is known takes one of that competition's free IDs, and takes over the players at that ID. Asks first and takes a snapshot.">Use available competition IDs (${tidN})</button>`:'')
      +(orN?`<button class="sm${orF?' primary':''}" data-act="orphFreeAll" title="Takes the game ID off every player listed here; each keeps his place and details. Only an ID no player of a team in the game uses becomes free: ${orF} of ${orN} here. Asks first and takes a snapshot.">Take the IDs off all (${orN}): frees ${orF||'none'}</button>`:'')
      +(msN?idBtn('mislinkNewAll','Allocate free IDs',msN,msFree,'Every player whose game ID is different than in his team-file lets go of both and takes a free ID the game has. Asks first and takes a snapshot.','sm'):'')
      +(trN?`<button class="sm primary" data-act="hcBulk" data-tr="1" data-hk="${esc(hk)}" title="Runs Move to this team for every row here where it is the first choice: each player leaves the team the game has him at and plays for the team listing him, on the same ID. Rows with another first choice (Keep in both teams, Keep it with …, a look-up that says he plays elsewhere) are left for you. Asks first and takes a snapshot.">Transfer all (${trN})</button>`:'')
      +(pfA?`<button class="sm" data-act="pfFindAgain" data-hk="${esc(hk)}" title="Every player here has an answer already. This looks all of them up again: the free sources first, then Claude. Nothing changes until you apply an answer in his row.">Find their teams again (${pfA})</button>`:'')
      +(pfN?`<button class="sm primary" data-act="pfFindAll" title="Looks up the team each of these players plays for: the free sources first, then Claude. Nothing changes until you apply an answer in his row.">Find their teams (${pfN})</button>`:'')
      +(pcN?idBtn('pcAllocAll','Allocate free IDs',pcN,pcFreeCount(),'Gives every player without an ID a free ID the game has, each the one suggested in his row.'):pcNone?(fr=>fr!==null&&fr>=pcNoN?`<button class="sm primary" data-act="pcRoomOpen" title="The free IDs are suggested to players in other rows of the health check, so none is left for these. Delete teams or competitions you don't want to free more.">Allocate free IDs (${pcNoN}): ${fr} free, suggested to others; make room</button>`:idBtn('pcAllocAll','Allocate free IDs',pcNoN,fr,''))(pcFreeCount()):'')
      +(nb?`<button class="sm primary" data-act="hcBulk" data-hk="${esc(hk)}" title="Runs the first fix of every row in this sub-group">Apply all suggested actions (${nb})</button>`:'')
      +(rfT?`<button class="sm" data-act="randomFillAll" data-hk="${esc(hk)}" title="Last resort: made-up but realistic values for only what is missing">Random fill all (${hcPl(rfT,'team')})</button>`:'')+(rrT?`<button class="sm" data-act="randomRateAll" data-hk="${esc(hk)}" title="Last resort: made-up ratings at each team\'s level, for the unrated players only">Random fill all (${hcPl(rrT,'team')})</button>`:'')+parts.map(x=>x.btns||'').join('');
    const whys=[...new Set(a.map(i=>i.k))].map(k=>HC_WHY[k]).filter(Boolean).map(w=>`<p class="why">${esc(w)}</p>`).join('');
    const rows=a.slice(0,lim).map(i=>hcRow(i.sev,esc(i.s.name),esc(hcMsg(i,i.s))+hcLastHTML(i.s.id),hcBtns(i),{tip:i.s.name,subject:i.s.id})).join('');
    const multi=parts.length+(a.length?1:0)>1;
    const body=whys+(a.length?`<div class="hc-rows">${rows}${a.length>lim?hcMoreRow(a.length-lim,`<button class="sm" data-act="hcMore" data-hk="${esc(hk)}">Show all ${a.length}</button>`):''}</div>`:'')
      +parts.map(x=>(multi||x.t!==title?`<div class="hc-part"><span class="sev ${x.lv}" title="${HC_SEV[x.lv]}"><span class="sr">${HC_SEV[x.lv]}</span></span> <b>${esc(x.t)}</b> <span class="small muted">${x.n||'none'}</span></div>`:'')+x.html).join('');
    return{c,html:`<details class="hc-sub" data-hk="${esc(hk)}" ${isOpen?'open':''}><summary><span class="t">${esc(title)}</span>${hb?`<span class="hc-hacts">${hb}</span>`:''}<span class="hc-count">${chips(c)||'<span class="small muted">none</span>'}</span></summary>${body}</details>`}};
  const grpHTML=([g,why,subs])=>{const S2=subs.map(sb=>subHTML(g,sb)).filter(Boolean);if(!S2.length)return '';const c={err:0,warn:0,info:0,note:0};S2.forEach(x=>Object.keys(c).forEach(k=>c[k]+=x.c[k]));
    const hk='g:'+g,isOpen=open[hk]!==undefined?open[hk]:true;
    return `<details class="hc-grp" data-hk="${esc(hk)}" ${isOpen?'open':''}><summary><span class="t">${esc(g)}</span><span class="hc-count">${chips(c)||'<span class="small muted">none</span>'}</span></summary>${why?`<p class="why">${esc(why)}</p>`:''}${S2.map(x=>x.html).join('')}</details>`};
  const body=HC_LAYOUT.map(grpHTML).join('')||`<div class="card"><p class="small" style="margin:0">${q?'Nothing matches “'+esc(f.q)+'”.':f.sev==='needs'?'Nothing to fix.'+(N.info||N.note?' There '+(N.info+N.note===1?'is ':'are ')+(N.info?hcPl(N.info,'suggestion'):'')+(N.info&&N.note?' and ':'')+(N.note?N.note+' for your information':'')+'.':''):'Nothing here.'}</p></div>`;
  // 4. more checks: the tools
  const tool=(act,label,txt)=>`<div class="hc-tool"><p class="small">${txt}</p><button class="sm" data-act="${act}">${label}</button></div>`;
  // one tool only: every other one repeated a group's own button (Apply all suggested actions)
  const toolsHTML=`<div style="padding:4px 14px 10px">${tool('kcAll','Measure kit colours again','For every kit picture of every team: measures the shirt, shorts and socks colours on the picture again and sets the strip\'s base colour, shorts and socks from them. Numbers typed by hand and colours you set stay.')}${tool('kmAll','Generate missing kits','For every team without an Outfield 1st, 2nd, 3rd or Goalkeeper\'s 1st kit: adds it with no picture, in the team\'s colours (the 3rd in the second team colour), so the game shows its own kit in those colours. Kits a team has are not changed.')}${efAvailable()?tool('fifaAll','Live update','For every national team of yours in the newest World Cup: FIFA\'s official team, with new players rated from EA SPORTS FC. Results go to Process and Review.'):'<p class="small muted">The World Cup pull needs the studio\'s server (start.bat or the website).</p>'}</div>`;
  const tOpen=open['x:tools']!==undefined?open['x:tools']:false;
  return `<h1>Health check</h1><p class="sub">Checks the teams and competitions in the game for anything the game will reject or that's easy to miss, and fixes most of it in one click.</p>
  ${status}${tiles}${bar}${body}
  <h2>More checks</h2><details class="hc-grp" data-hk="x:tools" ${tOpen?'open':''}><summary><span class="t">Tools for every team</span></summary>${toolsHTML}</details>`};
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.classList&&(d.classList.contains('hc-grp')||d.classList.contains('hc-sub'))&&d.dataset.hk){(S.ui.hfOpen||(S.ui.hfOpen={}))[d.dataset.hk]=d.open}},true);
ACT.hcSev=el=>{const f=S.ui.hf;f.sev=f.sev===el.dataset.sev&&el.dataset.sev!=='needs'?'needs':el.dataset.sev;rerender()};
ACT.hcMore=el=>{(S.ui.hfMore||(S.ui.hfMore={}))[el.dataset.hk]=true;rerender()};
IN.hcQ=el=>{S.ui.hf.q=el.value;clearTimeout(S.ui.hcq);S.ui.hcq=setTimeout(()=>{rerender();const i=$('[data-in=hcQ]');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},250)};
// Which team or competition the game shows for this one, so you know what to open in Edit mode. The option file the project is
// built from is the one installed in the game, so its file at the same game ID is the answer. PES's own default teams never come
// into it: with an option file in use, a hand-typed "replaces" name is ignored.
function inGameTeam(t){if(!t)return'';const r=S.teds[t.id];if(t.of&&r&&!r.generated&&r.origName)return r.origName;
  if(!S.settings.ofPkg)return t.gameSlot||'';const id=+t.gameId;if(!id)return'';
  const o=teamsArr().find(x=>x.of&&+x.gameId===id&&S.teds[x.id]&&!S.teds[x.id].generated&&S.teds[x.id].origName);return o?S.teds[o.id].origName:''}
const CED_NAME=new WeakMap();
function inGameComp(c){if(!c)return'';const d=c.ced;if(d&&!d.generated&&d.b64){if(!d.origName&&!CED_NAME.has(d)){let n='';try{n=CED.parse(TED.unb64(d.b64)).name||''}catch(e){}CED_NAME.set(d,n)}
    const n=d.origName||CED_NAME.get(d);if(n)return n}
  return S.settings.ofPkg?'':(c.gameSlot||'')}
// ---- Competition Structure: who plays in which league in the game ----
// RULE (rule book, "Leagues in the game"): competition files hold no teams and a team file keeps its club's own team slot, which
// PES 2021 places in a league. Which clubs play in a league is set by hand in the game: Edit → Competition Structure (option
// files ship "league order" pictures for it). The studio's leagues are the season's line-up; this guide lists, league by league,
// the clubs to move in there, where each one sits in the game now (the league of its team slot, from PES Master's PES 2021 list).
const CS_NAME={'english-league':'English League','english-2nd-division':'English 2nd Division','spanish-league':'Spanish League','spanish-2nd-division':'Spanish 2nd Division','peu-league':'PEU League (fictional)','pla-league':'PLA League (fictional)','pas-league':'PAS League (fictional)','other-european-teams':'Other European teams','other-teams-latin-america':'Other Latin American teams','other-teams-asia':'Other Asian teams'};
const csLeagueName=k=>CS_NAME[k]||String(k||'').split('-').map(w=>w?w[0].toUpperCase()+w.slice(1):w).join(' ');
const csSlotLeague=t=>{const L=PES21_TEAMS;if(!L||!t||!+t.gameId)return '';const x=L.find(y=>y.id===+t.gameId);return x?x.league:''};
// a league's own place in the game: the league most of its clubs' slots are in
function csHome(c,ts){const n={};ts.forEach(t=>{const k=csSlotLeague(t);if(k)n[k]=(n[k]||0)+1});const top=Object.entries(n).sort((a,b)=>b[1]-a[1])[0];return top?top[0]:''}
function csPlan(){if(!PES21_TEAMS){pes21Teams().then(()=>{if(/^#(health|optionfile|teams)/.test(location.hash))rerender()});return null}
  // national teams play in no league (Competition Structure is for clubs)
  const leagues=compsArr().filter(c=>!isCupComp(c)&&!c.worldCup).map(c=>({c,ts:teamsArr().filter(t=>t.compId===c.id&&!t.sameAs&&!isNationalTeam(t))})).filter(r=>r.ts.length);
  leagues.forEach(r=>{r.home=csHome(r.c,r.ts);r.moves=r.ts.filter(t=>{const k=csSlotLeague(t);return k&&r.home&&k!==r.home}).map(t=>({t,from:csSlotLeague(t)}))});
  const homeOf=new Map(leagues.filter(r=>r.home).map(r=>[r.home,r]));leagues.forEach(r=>r.moves.forEach(m=>{m.fromComp=homeOf.get(m.from)||null}));
  return{leagues,total:leagues.reduce((a,r)=>a+r.moves.length,0)}}
function csMoveNote(t){const P=csPlan();if(!P)return '';const r=P.leagues.find(r=>r.moves.some(m=>m.t.id===t.id));if(!r)return '';const m=r.moves.find(m=>m.t.id===t.id);
  return `<p class="small" style="margin:6px 0 0"><span class="tag t-mov">Competition Structure</span> In the game ${esc(t.name)} sits in ${esc(m.fromComp?m.fromComp.c.name:csLeagueName(m.from))}. Move it to ${esc(r.c.name)} in Edit → Competition Structure; no game file can do it.</p>`}
function slotGuideHTML(){const P=csPlan();if(!P)return '<p class="small muted">Reading PES 2021\'s league list…</p>';
  return `<details ${P.total?'open':''}><summary style="cursor:pointer;font-weight:700">Competition Structure in the game${P.total?` <span class="tag t-mov">${P.total} move${P.total===1?'':'s'}</span>`:''}</summary>
    <p class="small" style="margin:6px 0">Which teams play in a league is set in the game, not by any file: <b>Edit → Competition Structure</b>. Importing the team files leaves each team in the league of its own team slot. Make these moves after importing, league by league (the option file's league-order pictures show the same). Swap a team in with the team moving out to keep each league's size.</p>
    <div class="grid g2" style="margin-top:8px">${P.leagues.map(({c,ts,home,moves})=>{const cg=inGameComp(c);const out=P.leagues.flatMap(r=>r.moves.filter(m=>m.fromComp&&m.fromComp.c.id===c.id).map(m=>({t:m.t,to:r.c})));
      return `<div class="card" style="padding:10px"><b>${esc(c.name)}</b>${cg&&norm(cg)!==norm(c.name)?` <span class="muted small">(in-game: ${esc(cg)})</span>`:''}${home?` <span class="muted small">· ${esc(csLeagueName(home))} in PES 2021</span>`:''}
        ${moves.length?`<div class="small" style="margin-top:4px"><b>Move in (${moves.length}):</b> ${moves.map(m=>`${esc(m.t.name)} <span class="muted">from ${esc(m.fromComp?m.fromComp.c.name:csLeagueName(m.from))}</span>`).join(' · ')}</div>`:''}
        ${out.length?`<div class="small" style="margin-top:2px"><b>Move out (${out.length}):</b> ${out.map(o=>`${esc(o.t.name)} <span class="muted">to ${esc(o.to.name)}</span>`).join(' · ')}</div>`:''}
        <div class="small muted" style="margin-top:4px">${ts.length} teams: ${ts.map(t=>esc(t.name)).join(' · ')}</div></div>`}).join('')}</div></details>`}
function csText(){const P=csPlan();if(!P||!P.total)return '';return `
COMPETITION STRUCTURE (Edit > Competition Structure in PES 2021)
Which teams play in a league is set in the game, not by any file. After importing, move these teams:
${P.leagues.filter(r=>r.moves.length).map(r=>`${r.c.name}: move in ${r.moves.map(m=>m.t.name+' (from '+(m.fromComp?m.fromComp.c.name:csLeagueName(m.from))+')').join(', ')}`).join('\n')}
`}
ACT.openTeam=el=>{S.ui.teamId=el.dataset.id;S.ui.teamTab='squad';location.hash='teams'};
ACT.openTeamImg=el=>{S.ui.teamId=el.dataset.id;S.ui.teamTab='images';location.hash='teams'};
ACT.openTeamInfo=el=>{S.ui.teamId=el.dataset.id;S.ui.teamTab='info';location.hash='teams'};
function renumber(t){const used=new Set();const pref={GK:[1,12,13,99],CB:[4,5,3,15,6],LB:[3,2,23],RB:[2,22],DMF:[6,16,18],CMF:[8,14,16],LMF:[11,7],RMF:[7,17],AMF:[10,20],LWF:[11,7,19],RWF:[7,17,21],SS:[10,9],CF:[9,19,20]};
  const ps=(t.players||[]).slice().sort((a,b)=>ovr(b)-ovr(a));const keep=new Set();ps.forEach(p=>{if(p.number&&!used.has(+p.number)){used.add(+p.number);keep.add(p.id)}});
  ps.forEach(p=>{if(keep.has(p.id))return;let n=(pref[p.pos]||[]).find(x=>!used.has(x));if(!n){n=1;while(used.has(n)&&n<99)n++}used.add(n);p.number=n})}
// Names the game cuts: a name over 60 bytes, a shirt name over 16 letters. Shortened the way a kit man would:
//   FIRAS AL-BURAIKAN → F. AL-BURAIKAN (first name to its initial; AL-, EL-, ABU-, BEN-… stay with the surname)
//   LUIGI SAN NICOLAS → L. NICOLAS (initial and the last word only)
//   C. BLACKETT-TAYLOR → C. TAYLOR (a double-barrelled surname that still doesn't fit keeps its last part)
//   R. GHOOCHANNEJHAD → R. GHOOCHANN (a single word still too long is cut where a syllable ends: after a consonant, before a
//   vowel, never inside CH/SH/TH/GH/JH/KH/PH)
const SHIRT_MAX=16,NAME_MAX=60,NAME_ARTICLE=/^(AL|EL|AD|AS|AN|AR|AT|AZ|ABU|ABD|ABDUL|BEN|BIN|IBN|BEL|BOU|OULD)$/i;
const nameBytes=s=>new TextEncoder().encode(String(s||'')).length;
const nameTooLong=p=>nameBytes(p.name)>NAME_MAX||String(p.shirtName||'').length>SHIRT_MAX;
const esc0=s=>String(s).replace(/[<>&]/g,'');
const isVowel=c=>!!c&&/[aeiouy]/i.test(c.normalize('NFD')[0]);
const isLetterC=c=>!!c&&/\p{L}/u.test(c);
function cutWord(w,max){if(w.length<=max)return w;
  for(let i=max;i>=3;i--){const last=w[i-1],prev=w[i-2],next=w[i];
    if(isLetterC(last)&&!isVowel(last)&&isVowel(next)&&!(/h/i.test(last)&&isLetterC(prev)&&!isVowel(prev)))return w.slice(0,i)}
  return w.slice(0,max)}
function shortShirt(s,max=SHIRT_MAX){s=String(s||'').trim().replace(/\s+/g,' ');if(s.length<=max)return s;
  const ws=s.split(' ');let last=ws[ws.length-1];const ini=ws.length>1?(ws[0].replace(/\.$/,'').charAt(0)+'.'):'';
  const fit=l=>(ini?ini+' ':'')+l;if(fit(last).length<=max)return fit(last);
  if(last.includes('-')){const parts=last.split('-');last=NAME_ARTICLE.test(parts[0])&&parts.length>1?parts.slice(1).join('-'):parts[parts.length-1];
    if(fit(last).length<=max)return fit(last);if(last.includes('-')){last=last.split('-').pop();if(fit(last).length<=max)return fit(last)}}
  return fit(cutWord(last,max-(ini?ini.length+1:0)))}
// a name over 60 bytes keeps its first and last words, then is cut by whole characters
function shortFull(n){n=String(n||'').trim().replace(/\s+/g,' ');if(nameBytes(n)<=NAME_MAX)return n;const ws=n.split(' ');
  let s=ws.length>2?ws[0]+' '+ws[ws.length-1]:n;while(nameBytes(s)>NAME_MAX)s=Array.from(s).slice(0,-1).join('').trimEnd();return s}
// {from, to, name, shirtName}: what the fix would set (only the parts that are too long change)
function shortenNames(p){const name=nameBytes(p.name)>NAME_MAX?shortFull(p.name):p.name;const sh=String(p.shirtName||'');const shirtName=sh.length>SHIRT_MAX?shortShirt(sh):sh;
  return{from:sh.length>SHIRT_MAX?sh:p.name,to:sh.length>SHIRT_MAX?shirtName:name,name,shirtName}}
function fixNamesTeam(t){const ch=[];(t.players||[]).filter(nameTooLong).forEach(p=>{const s=shortenNames(p);if(s.name!==p.name||s.shirtName!==(p.shirtName||'')){ch.push(s.from+' → '+s.to);p.name=s.name;if(p.shirtName)p.shirtName=s.shirtName}});if(ch.length)saveTeam(t);return ch}
ACT.fixNames=el=>{const t=S.teams[el.dataset.id];if(!t)return;let ch=[];histLabel('Shorten names: '+t.name,'Health',()=>{ch=fixNamesTeam(t)});
  toast(t.name+': '+(ch.length?ch.slice(0,4).join(', ')+(ch.length>4?' and '+(ch.length-4)+' more':''):'nothing to shorten'),'ok');rerender()};
ACT.fixShort=el=>{const t=S.teams[el.dataset.id];if(!t)return;const v=short3(t);histLabel('Short name '+t.name,'Health',()=>{t.short=v;saveTeam(t)});toast(t.name+': short name '+v,'ok');rerender()};
ACT.fixNumbers=el=>{const t=S.teams[el.dataset.id];if(!t){toast('That team is no longer in the project','err');return}histLabel('Renumber '+t.name,'Health',()=>{renumber(t);saveTeam(t)});toast('Numbers fixed for '+t.name,'ok');rerender()};
// the player is found by his key, not by his place in a list: the list is built anew on every draw, so a place in it
// pointed at nothing and the button did nothing
ACT.keepAt=el=>{const a=dpByKey(el.dataset.k);const keep=S.teams[el.dataset.t];if(!a||!keep||isNationalTeam(keep)){toast('That player is no longer listed in two teams','err');rerender();return}histLabel('Resolve duplicate '+a[0].p.name,'Health',()=>a.forEach(x=>{if(x.t.id!==el.dataset.t&&!isNationalTeam(x.t)){x.t.players=x.t.players.filter(p=>p.id!==x.p.id);saveTeam(x.t)}}));toast('Kept at '+S.teams[el.dataset.t].name,'ok');rerender()};
ACT.mgAll=()=>{const off=S.ui.mgOff||(S.ui.mgOff=new Set());if(off.size)off.clear();else findCupDuplicates().forEach(x=>off.add(x.cup.id));setTimeout(rerender,0)};
ACT.mgOne=el=>{const off=S.ui.mgOff||(S.ui.mgOff=new Set());if(off.has(el.dataset.id))off.delete(el.dataset.id);else off.add(el.dataset.id);setTimeout(rerender,0)};
/* ----- Pool leagues: AFC Champions League and the game's "other teams" pools (rule book "Pool leagues") -----
   Their teams are their own teams at their own slots, and having a team that also plays in a domestic league is the norm.
   Such a pair is not a cup copy: the pool team is updated from its league team (details, kits, crest and team), and each
   copied player gets a code of his own (in PES 2021 a player is in one team only), taken from the pool team's own players
   first. */
const POOL_LEAGUES=new Set(['afc-champions-league','other-teams-asia','other-european-teams','other-teams-latin-america']);
const isPoolComp=c=>!!c&&POOL_LEAGUES.has(c.gameLeague);
const CLUB_STOP=new Set(['al','el','saudi','dubai','fc','sc','cf','sfc','afc','fk','sk','ac','cd','club','sports','sport','football','calcio','the']);
const clubCore=n=>coreTokens(n).map(w=>w.replace(/^al(?=[a-z]{4,})/,'')).filter(w=>w.length>1&&!CLUB_STOP.has(w));
function clubTwin(a,b){const A=clubCore(a),B=clubCore(b);if(!A.length||!B.length)return false;const sa=new Set(A),sb=new Set(B);return sa.size===sb.size&&A.every(w=>sb.has(w))}
// pool clubs with a namesake in a domestic league the game does not have (one added to the option file, e.g. a Saudi league):
// the game's own leagues and pools are PES's own distinct clubs (Guaraní of Paraguay and Guarani of Brazil, PSG and Paris FC).
// The names must match word for word, "Al", "FC" and a country word aside: [{pool, league}]
function poolTwins(){const out=[];const clubs=teamsArr().filter(t=>!t.sameAs&&!isNationalTeam(t)&&!t.noCode);const leagueClubs=clubs.filter(t=>{const c=S.comps[t.compId];return c&&isLeagueComp(c)&&!isPoolComp(c)&&!c.gameLeague});
  clubs.filter(t=>isPoolComp(S.comps[t.compId])).forEach(t=>{const m=leagueClubs.filter(l=>clubTwin(t.name,l.name)&&(!t.country||!l.country||norm(t.country)===norm(l.country)));if(m.length===1&&!twinDone(t,m[0]))out.push({pool:t,league:m[0]})});return out}
function poolTwinsHTML(L){if(!L.length)return '';
  return `<p class="why"><b>Teams of a pool league that also play in a league.</b> AFC Champions League and the game's "other teams" pools hold teams that also play in their country's league; each is a team of its own at its own slot. <b>Update from …</b> copies the league team's details, kits, crest and team onto the pool team. In PES 2021 a player is in one team only, so each copied player takes a code of his own: the pool team's own players' codes first, then free ones. A snapshot is taken first.</p>
   <div class="hc-rows">
   ${L.map(x=>hcRow('note',esc(x.pool.name)+' <span class="small muted">'+esc(compName(x.pool.compId))+'</span>','Also plays as <b>'+esc(x.league.name)+'</b> ('+esc(compName(x.league.compId))+') · players '+(x.pool.players||[]).length+' → '+(x.league.players||[]).length,`<button class="sm primary" data-act="twinUpdate" data-id="${x.pool.id}">Update from ${esc(x.league.short||x.league.name)}</button>`,{tip:x.pool.name})).join('')}</div>`}
// a team updated from its league team is offered again only when the league team has changed since
const twinSig=L=>{try{return String(ofHash(L))}catch(e){return ''}};const twinDone=(P,L)=>P.twinOf===L.id&&!!P.twinSig&&P.twinSig===twinSig(L);
// a cup's team with a code of its own (not a copy that shares its league team's file)
const cupOwnCode=t=>!!t&&!t.sameAs&&!t.noCode&&!!+t.gameId;
const cupTwins=()=>findCupDuplicates().filter(x=>cupOwnCode(x.cup)&&!twinDone(x.cup,x.league)).map(x=>({pool:x.cup,league:x.league}));
const TWIN_FIELDS=['name','short','country','stadium','stadiumImg','emblem','managerPhoto','sponsorImgs','formation','playstyle','colors'];
function twinCopy(x){const P=x.pool,L=x.league;TWIN_FIELDS.forEach(k=>{if(L[k]!==undefined&&L[k]!==''&&!(Array.isArray(L[k])&&!L[k].length))P[k]=clone(L[k])});
  if(L.manager)P.manager=clone(L.manager);if((L.kits||[]).length)P.kits=clone(L.kits);
  // the squad: new records of the same players, without the league club's codes; never linked back by name to a code another club holds
  P.players=(L.players||[]).map(p=>{const q=clone(p);q.id=uid();q.ted=null;q.gameId='';delete q.codeSet;delete q.codeWas;q.codeOff=true;return q});
  P.twinOf=L.id;P.twinAt=Date.now();P.twinSig=twinSig(L);NOFILE.delete(P.id);PCV++;saveTeam(P)}
// each copied player gets a code: the pool club's own players' codes first (the planner looks at the code's own team first), then free ones
async function twinCodes(ts){return codesFor(o=>ts.some(t=>t.id===o.t.id))}
// give the players without a code that keep() picks each a free code (rule book "Player codes"): {n given, left without}
async function codesFor(keep){for(let i=0;i<3&&nfTeams().some(t=>!noFileOf(t));i++)await noFileScan(true);await pcLoadAll();_PCP.k='';
  const need=pcNeedy().filter(keep);const P=pcPlanMake(need,false);let n=0;need.forEach(o=>{const s=P.get(o.p.id);if(s){pcGive(o.t,o.p,s);n++}});pcFlush();return{n,left:need.length-n}}
ACT.twinUpdate=async el=>{const x=[...poolTwins(),...cupTwins()].find(x=>x.pool.id===el.dataset.id);if(!x)return;
  if(!await ask('Update '+x.pool.name+'?',`<b>${esc(x.pool.name)}</b> (${esc(compName(x.pool.compId))}) takes the details, kits, crest and team of <b>${esc(x.league.name)}</b> (${esc(compName(x.league.compId))}): ${(x.league.players||[]).length} players in place of its ${(x.pool.players||[]).length}. Each copied player takes a code of his own. A snapshot is taken first.`,'Update'))return;
  await takeSnapshot('Before updating '+x.pool.name+' from '+x.league.name,true);histLabel(x.pool.name+' updated from '+x.league.name,'Health',()=>twinCopy(x));const r=await histLabelAsync('Player codes for '+x.pool.name,'Health',()=>twinCodes([x.pool]));
  toast(`${x.pool.name} updated from ${x.league.name}: ${r.n} players have a code${r.left?', '+r.left+' still need one: no free code is left':''}`,r.left?'':'ok');rerender();if(r.left)ACT.pcRoomOpen()};
ACT.twinAll=async el=>{const L=el&&el.dataset.kind==='cup'?cupTwins():poolTwins();if(!L.length)return;if(!await ask('Update '+L.length+' teams?',`${L.length} pool team${L.length===1?'':'s'} take the details, kits, crest and team of ${L.length===1?'its':'their'} league team${L.length===1?'':'s'}, and every copied player takes a code of his own. A snapshot is taken first.`,'Update '+L.length))return;
  await takeSnapshot('Before updating '+L.length+' pool teams from their league teams',true);histLabel(L.length+' pool teams updated from their league teams','Health',()=>L.forEach(twinCopy));const r=await histLabelAsync('Player codes for '+L.length+' pool teams','Health',()=>twinCodes(L.map(x=>x.pool)));
  toast(`${L.length} teams updated: ${r.n} players have a code${r.left?', '+r.left+' still need one: no free code is left':''}`,r.left?'':'ok');rerender();if(r.left)ACT.pcRoomOpen()};
ACT.mergeDups=async()=>{const off=S.ui.mgOff||new Set();const list=findCupDuplicates().filter(x=>!off.has(x.cup.id));if(!list.length)return;
  if(!await ask('Merge cup copies',`Merge ${list.length} cup copies into their league clubs?`,'Merge'))return;await takeSnapshot('Before merging cup copies',true);
  let moved=0,full=0; // players only the copy has join the league team, up to the game's 40-player team limit
  histLabel('Merge cup copies','Health',()=>list.forEach(({cup,league,comp})=>{
    league.players=league.players||[];const have=new Set(league.players.map(p=>norm(p.name)));
    (cup.players||[]).forEach(p=>{const n=norm(p.name);if(have.has(n))return;if(league.players.length>=40){full++;return}league.players.push(p);have.add(n);moved++});
    ['emblem','managerPhoto','stadium','stadiumImg','gameSlot','notes'].forEach(k=>{if(!league[k]&&cup[k])league[k]=cup[k]});if(!spOf(league).some(Boolean)&&spOf(cup).some(Boolean))league.sponsorImgs=spOf(cup);if(!(league.manager&&league.manager.name)&&cup.manager&&cup.manager.name)league.manager=cup.manager;
    (league.kits||[]).forEach(k=>{const ck=(cup.kits||[]).find(x=>x.slot===k.slot);if(ck&&!k.img&&ck.img)k.img=ck.img});
    if(S.teds[cup.id]&&!S.teds[league.id]){const t=Object.assign({},S.teds[cup.id],{id:league.id});S.teds[league.id]=t;Store.put('teds',t);delete S.teds[cup.id];Store.del('teds',cup.id)}
    comp.type='Cup';comp.teams=[...new Set([...(comp.teams||[]),league.id])];saveComp(comp);
    dropTeam(cup);saveTeam(league)}));
  S.ui.mgOff=null;toast('Merged '+list.length+(list.length===1?' team':' teams')+(moved?', '+moved+' players moved over':'')+(full?'. '+full+' players did not fit (40-player limit); restore the snapshot to get them back':''),full?'err':'ok');rerender()};

/* ----- cup participants on the competition form ----- */
const _compFormOrig=compForm;
compForm=function(c){const html=_compFormOrig(c);if(c.type!=='Cup')return html+`<p class="small muted" style="margin-top:8px">Set the type to Cup to list participating teams.</p>`;
  const ids=c.teams||[];const part=`<h3 style="margin-top:14px">Participants (${ids.length})</h3><div>${ids.map(id=>S.teams[id]?`<span class="chip">${esc(S.teams[id].name)} <button class="sm xbtn" data-act="cpRemove" data-id="${id}" aria-label="Remove ${esc(S.teams[id].name)}">×</button></span>`:'').join('')||'<span class="muted small">None yet.</span>'}</div>
   <div class="row" style="margin-top:6px"><select id="cp-add" aria-label="Add team"><option value="">Add a team…</option>${opts(teamsArr().filter(t=>!ids.includes(t.id)&&!isCupComp(S.comps[t.compId])).map(t=>[t.id,t.name+' · '+compName(t.compId)]))}</select><button class="sm" data-act="cpAdd">Add</button></div>`;
  return html.replace('<div class="row end" style="margin-top:16px">',part+'<div class="row end" style="margin-top:16px">')};
ACT.cpAdd=()=>{const v=$('#cp-add').value;if(!v)return;readCompForm();const c=S.ui.draftComp;c.teams=[...new Set([...(c.teams||[]),v])];modal(compForm(c))};
ACT.cpRemove=el=>{readCompForm();const c=S.ui.draftComp;c.teams=(c.teams||[]).filter(x=>x!==el.dataset.id);modal(compForm(c))};
