"use strict";
/* ============================================================================================================================
   THE LEDGER OF GAME RULES (the user, 7 December 2026: "the tag 'fixed by PES' must come from a shared ledger that collects all
   game rules and apply the rules when needed. that ledger is also the driver for 'what can change' page"; "yes, build the
   ledger").

   Every rule about what PES 2021 lets a file change is ONE ROW here, and nowhere else:
     who   whom it covers: {kind} a kind of competition, {league} one league of the game (its key in the game's team list),
           {team} one team code, {sign} a mark read from the option file's own team files
     what  the thing that can or cannot change (LG_WHAT)
     a     the answer: y can change · n cannot · w not tested yet · l kept by the studio · na does not apply
     why   the game test, or the user's words, with the date

   The most specific row wins: a team's row, then its league's, then a sign, then its kind's. The "Fixed by PES" tag, every
   lock on a page, what the export leaves to the game and the What can change page all ask the ledger (ledgerKind,
   ledgerLeagueRow, ledgerTeamRow; nameFixedMap in app-game-files.js and gameRule in app-boot.js are its readers). To add a
   rule, add a row with its why; never put a game rule in a list of its own again.

   Rules that are not "can X change for Y" keep their own code, and are listed in LEDGER_ELSEWHERE so this file names every
   game rule the studio follows.
   ============================================================================================================================ */

// the things a rule can be about; the first eight are the columns of the What can change page, in its order
const LG_WHAT={logo:'Logo',name:'Name',teams:'Which teams',nteams:'Number of teams',tnames:'Team names',temblems:'Team emblems',
  players:'Players',nplayers:'Number of players',tshort:'Short name',tstadium:'Stadium name',tmanager:'Manager name',
  tcolours:'Team and strip colours',trivals:'Rival teams',tbanners:'Banners',tsheet:'Starting eleven, captain and kick takers',
  tboards:'Sponsor boards and their backdrop',tkits:'Kit pictures'};
const LG_KEYS=['logo','name','teams','nteams','tnames','temblems','players','nplayers'];
// the kinds of competition, in the order of the page
const LG_KINDS=[['file','Leagues with a competition file'],['mls','MLS'],['own','The game\'s own leagues (no competition file)'],
  ['pool','Pools (not shown as leagues in the game)'],['wc','FIFA World Cup'],['afc','AFC Champions League'],
  ['classic','Classic Teams (a pool of the game; no competition in the studio)'],['cup','Other cups']];

const LEDGER=[];
const lgRow=(who,what,a,why)=>{LEDGER.push({who,what,a,why})};

/* ---- by kind of competition: THE USER'S OWN TABLE of 2 December 2026 (edited cell by cell and sent: "Use this table for the
   What can change page"), one fixed mark per kind and column. Change a mark only when the user says so. AFC Champions League:
   the user, 3 December 2026 (32 teams; teams can be swapped in the game; logo and name not editable; no export). ---- */
{const WHY='The user\'s table of 2 December 2026';
  [['file',['y','y','y','w','y','y','y','y']],
   ['mls',['y','y','y','w','y','y','y','y']],
   ['own',['n','n','n','n','n','n','y','y']],
   ['pool',['n','n','y','y','y','y','y','y']],
   ['wc',['y','y','n','n','n','n','y','y']],
   ['afc',['n','n','y','n','n','y','y','y']],
   ['classic',['n','n','n','n','y','y','y','y']],
   ['cup',['y','y','na','na','na','na','na','na']]].forEach(([k,m])=>LG_KEYS.forEach((w,i)=>lgRow({kind:k},w,m[i],k==='afc'?(w==='tnames'?'The user, 7 December 2026: asked whether a file can change their names, "No, game keeps them" (the table of 3 December had a tick)':'The user, 3 December 2026'):WHY)))}

/* ---- by a sign in the option file's own team files: a file that keeps the game's own crest (crest number 0xFFFF, no crest
   name) is a licensed team's. A league is fixed when at least half of its codes that have a file carry the sign; then every
   code of the league is fixed, with or without a file (the user, 2026-11-24: "if one team changes name in a competition,
   every other team will"). Read by nameFixedMap. ---- */
lgRow({sign:'ownCrest'},'tnames','n','Tests 58 to 60, 22 November 2026: licensed teams kept the game\'s name; 36 teams tested, all agreeing with the sign');

/* ---- by league of the game: a test on one team decides its league, before the sign (the user, 2026-11-25: "If one team can
   change, the whole league's teams will") ---- */
lgRow({league:'colombian-league'},'tnames','y','22 November 2026: Cúcuta Deportivo\'s place showed the option file\'s ATLÉTICO HUILA');
lgRow({league:'thai-league'},'tnames','n','Test 61: Buriram United kept its name with another squad; the league has no team file');

/* ---- by team: what the user saw in the game for single teams (7 December 2026: "in Premier League, only Arsenal, Manchester
   United cannot edit the team name and emblem and home ground, while all other teams are editable ... the same in Laliga EA,
   for FC Barchalona only ... in Serie A TIM, Inter Milan and AC Milan are fully editable") ---- */
{const WHY='The user, 7 December 2026';
  [100,101,108].forEach(c=>{lgRow({team:c},'tnames','n',WHY);lgRow({team:c},'temblems','n',WHY)});
  [100,101,108].forEach(c=>lgRow({team:c},'tstadium','n',WHY));
  [119,121].forEach(c=>{lgRow({team:c},'tnames','y',WHY);lgRow({team:c},'temblems','y',WHY)})}

/* ---- by a team the game keeps the name of (a "fixed" team: its Team names answer is ✕), whatever its league ---- */
lgRow({fixed:true},'tshort','n','Game test 17, 7 December 2026: SARMIENTO kept its short name');
lgRow({fixed:true},'tmanager','n','Game test 17, 7 December 2026: ARGENTINOS JUNIORS kept its manager\'s name');
lgRow({fixed:true},'tstadium','y','Game test 17, 7 December 2026: UNIÓN took the stadium name of its file');
lgRow({fixed:true},'trivals','y','Game test 47, 7 December 2026: CENTRAL CÓRDOBA SDE took three rival teams');
lgRow({fixed:true},'tbanners','y','Game test 47, 7 December 2026: CENTRAL CÓRDOBA SDE took its banners');
lgRow({fixed:true},'tsheet','y','Game test 47, 7 December 2026: PATRONATO took a goalkeeper and a captain');

/* ---- by a sign: a team file that leaves its main strips to the game (byte 14816 = 1) ---- */
lgRow({sign:'gameStrips'},'tcolours','n','The user, 7 December 2026: "they cannot change in the game. the locked teams (fixed by PES) have some things that can change not the colors or the names"');

/* ---- for every team with its own strips and no row above ---- */
lgRow({any:true},'tcolours','y','Game test 47, 7 December 2026: team and strip colours as set on nine teams of five leagues');
lgRow({any:true},'trivals','y','Game test 47, 7 December 2026');
lgRow({any:true},'tbanners','y','Game test 47, 7 December 2026');
lgRow({any:true},'tsheet','y','Game tests 47 and 51, 7 December 2026: goalkeeper, outfield places, captain, penalty, free kick and corner takers');
lgRow({any:true},'tboards','y','Game test 50, 7 December 2026: boards with a number and two marks, and the backdrop colour');
lgRow({any:true},'tkits','y','Game tests 48 and 49, 7 December 2026: a new 3rd strip and kit pictures, when the pictures are in the import');
lgRow({any:true},'tshort','y','Not tested on a team that is not fixed; offered as before');
lgRow({any:true},'tstadium','y','Offered as before; a fixed team took one in game test 17');

/* ---- YOUR EDITS (the user, 7 December 2026: "make the ledger editable from the studio in game codes page") ----
   The rows above are the ledger as it ships (LEDGER_BASE). What you change on Game codes → What can change is kept in the
   project, settings.ledgerEdits, by the row's key (who|what): {a, why} changes a row or adds one, {del:true} takes a
   built-in row out, and removing the entry puts the original back. LEDGER is always the two together, rebuilt whenever
   the edits change (ledgerSync), so every reader sees your edits at once. A row is its key: one answer per who and what. */
const LEDGER_BASE=LEDGER.map(r=>Object.assign({},r));
const lgWhoKey=w=>w.kind?'kind:'+w.kind:w.league?'league:'+w.league:w.team?'team:'+w.team:w.fixed?'fixed':w.any?'any':'sign:'+w.sign;
const ledgerKey=r=>lgWhoKey(r.who)+'|'+r.what;
const lgWhoOf=k=>{const s=k.split('|')[0],i=s.indexOf(':'),a=i<0?s:s.slice(0,i),b=i<0?'':s.slice(i+1);return a==='kind'?{kind:b}:a==='league'?{league:b}:a==='team'?{team:+b}:a==='fixed'?{fixed:true}:a==='any'?{any:true}:{sign:b}};
const LEDGER_HOOKS=[];let _LGS={ref:undefined,at:undefined};
function ledgerSync(){const st=typeof S!=='undefined'&&S&&S.settings?S.settings:null,E=st?st.ledgerEdits||null:null,at=st?st.ledgerAt||0:0;if(_LGS.ref===E&&_LGS.at===at)return;_LGS={ref:E,at};
  LEDGER.length=0;const seen=new Set();
  LEDGER_BASE.forEach(r=>{const k=ledgerKey(r),e=E&&E[k];seen.add(k);if(e&&e.del)return;LEDGER.push(e&&e.a?Object.assign({},r,{a:e.a,why:e.why||r.why,edited:true}):Object.assign({},r))});
  if(E)Object.keys(E).forEach(k=>{const e=E[k];if(seen.has(k)||!e||e.del||!e.a)return;LEDGER.push({who:lgWhoOf(k),what:k.split('|')[1],a:e.a,why:e.why||'',added:true})});
  LEDGER_HOOKS.forEach(f=>{try{f()}catch(err){console.warn('ledger hook',err)}})}
// one edit: patch {a, why} or {del:true}; null puts the original back (or removes a row you added)
function ledgerEdit(key,patch){const E=S.settings.ledgerEdits||(S.settings.ledgerEdits={});if(patch===null)delete E[key];else E[key]=Object.assign({},patch.del?{}:E[key],patch,{at:Date.now()});
  S.settings.ledgerAt=Date.now();saveSettings();ledgerSync()}

// ---- reading the ledger ----
const ledgerKind=(kind,what)=>{ledgerSync();const r=LEDGER.find(x=>x.who.kind===kind&&x.what===what);return r?r.a:'w'};
const ledgerLeagueRow=(key,what)=>{ledgerSync();return LEDGER.find(x=>x.who.league===key&&x.what===what)||null};
const ledgerTeamRow=(code,what)=>{ledgerSync();return LEDGER.find(x=>x.who.team===+code&&x.what===what)||null};
const ledgerTeamRows=what=>{ledgerSync();return LEDGER.filter(x=>x.who.team&&x.what===what)};
const ledgerFixedRow=what=>{ledgerSync();return LEDGER.find(x=>x.who.fixed&&x.what===what)||null};
const ledgerAnyRow=what=>{ledgerSync();return LEDGER.find(x=>x.who.any&&x.what===what)||null};
const ledgerSignRow=(sign,what)=>{ledgerSync();return LEDGER.find(x=>x.who.sign===sign&&x.what===what)||null};
/* THE ONE QUESTION for a team: can this change, and which row says so. code: its team code; key: its league in the game;
   kind: its kind of competition; fixed: whether the game keeps its name (nameFixed, which reads the ledger's team, league
   and sign rows for Team names). The most specific row wins: the team's, its league's, the fixed-team row, its kind's,
   then the row for every team. */
function ledgerTeam(code,key,kind,what,fixed){ledgerSync();if(what==='tnames'&&fixed)return{a:'n',row:ledgerTeamRow(code,what)||ledgerLeagueRow(key,what)||LEDGER.find(x=>x.who.sign==='ownCrest')};
  const row=ledgerTeamRow(code,what)||ledgerLeagueRow(key,what)||(fixed?ledgerFixedRow(what):null)||LEDGER.find(x=>x.who.kind===kind&&x.what===what)||ledgerAnyRow(what)||null;
  return{a:row?row.a:'w',row}}

/* ---- game rules that are not "can X change for Y": each keeps its own code; listed here so the ledger names them all ---- */
const LEDGER_ELSEWHERE=[
  ['A team or competition is in the game only with a confirmed game ID; an unconfirmed ID is taken off','The user, 7 December 2026','codeSweep, codePlaced (app-boot.js)'],
  ['A team plays in the league of its code, whatever competition it is filed under','Tests 17 to 57','teamMoveWhy, leagueFreeCodes (app-boot.js)'],
  ['No player is written on an ID no game file holds','The lock of 25 November 2026; game test 25 open','NEW_IDS_TESTED (app-game-files.js)'],
  ['An 8-digit player ID only an imported package holds is refused','Game test 36, 30 November 2026','notGamePid (app-game-files.js)'],
  ['A player on a package\'s empty placeholder ID is refused','Game test 46, 7 December 2026','placeholderPidSet (app-game-files.js)'],
  ['A team file imported without the pictures it names loses them','Game test 48, 7 December 2026','ofPlan, hold (app-option-file.js)'],
  ['A sponsor board needs its name, a number and two marks','Game test 50, 7 December 2026','spNumFor (app-images.js)'],
  ['A strip record needs its ID and a line in the team\'s list of strips','Game tests 47 and 48, 7 December 2026','the TED.build wrapper (app-boot.js)'],
  ['A team file name over 30 characters is not listed by the game','Game test 37, 30 November 2026','the game-test skill']];
