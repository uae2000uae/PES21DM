// PES 2021 Option Studio, part 5 of 14: PES 2021 team files (.ted), history and undo, rating calibration, export with team files.
// The parts are one program in one global scope, loaded in order by index.html; a later part may wrap what an earlier one defined.
"use strict";
/* ================= PES 2021 .ted team files (read & write) =================
   Format and masking follow the open-source work of srafols (pes2021-utilities, MIT) and
   gabriel-valenga (gv-pes-ted-editor, MIT), both derived from TEditor. 14820-byte files only. */
const TED={SIZE:14820,PSTART:2328,PLEN:312,MAXP:40,TEAM:80,ASSIGN:756,TACT:1040,
 FIELDS:[["playerId","n",0,4,0,""],["callnameId","n",4,4,0,""],["playerName","s",54,61,0,""],["clubShirtName","s",115,61,0,""],["ntShirtName","s",176,61,0,""],["countryId1","n",8,2,0,""],["height","n",10,1,0,""],["weight","n",11,1,0,""],["age","b",32,7,6,""],["isFromLiveUpdate","b",44,28,1,"j"],["strongerFoot","b",44,29,1,"l4"],["strongerHand","b",44,30,1,"l4"],["isPlayerNameChanged","b",28,31,1,"j"],["unsafe_isDifferenceFromDefault","b",44,22,1,"j"],["registeredPosition","b",32,13,4,"eB"],["positionGk","b",40,13,2,"dt"],["positionCb","b",40,15,2,"dt"],["positionLb","b",40,17,2,"dt"],["positionRb","b",40,19,2,"dt"],["positionDmf","b",40,21,2,"dt"],["positionCmf","b",40,23,2,"dt"],["positionLmf","b",40,25,2,"dt"],["positionRmf","b",40,27,2,"dt"],["positionAmf","b",40,29,2,"dt"],["positionRwf","b",44,0,2,"dt"],["positionLwf","b",44,20,2,"dt"],["positionSs","b",44,2,2,"dt"],["positionCf","b",44,4,2,"dt"],["attackingProwess","b",12,16,7,""],["ballControl","b",12,23,7,""],["weakFootUsage","b",12,30,2,"P1"],["tightPossession","b",16,0,7,""],["lowPass","b",16,7,7,""],["loftedPass","b",16,14,7,""],["finishing","b",16,21,7,""],["placeKicking","b",20,0,7,""],["curl","b",20,7,7,""],["speed","b",20,14,7,""],["acceleration","b",20,21,7,""],["jump","b",24,0,7,""],["physicalContact","b",24,7,7,""],["balance","b",24,14,7,""],["stamina","b",24,21,7,""],["ballWinning","b",28,0,7,""],["aggression","b",28,7,7,""],["gkAwareness","b",28,14,7,""],["gkCatching","b",28,21,7,""],["form","b",28,28,3,"P1"],["gkReach","b",32,0,7,""],["defensiveProwess","b",36,0,7,""],["gkClearing","b",36,7,7,""],["headingAbility","b",36,14,7,""],["dribbling","b",40,0,7,""],["injuryResistance","b",40,7,2,"P1"],["attitude","b",40,9,2,"P1"],["gkReflexes","b",44,6,7,""],["kickingPower","b",44,13,7,""],["weakFootAccuracy","b",36,30,2,"P1"],["scissorsFeint","b",48,6,1,"j"],["doubleTouch","b",48,7,1,"j"],["flipFlap","b",48,8,1,"j"],["marseilleTurn","b",48,9,1,"j"],["sombrero","b",48,10,1,"j"],["crossOverTurn","b",48,11,1,"j"],["cutBehindAndTurn","b",48,12,1,"j"],["scotchMove","b",48,13,1,"j"],["stepOnSkillControl","b",48,14,1,"j"],["headingSkill","b",48,15,1,"j"],["longRangeDrive","b",48,16,1,"j"],["chipShotControl","b",48,17,1,"j"],["longRangeShooting","b",48,18,1,"j"],["knuckleShot","b",48,19,1,"j"],["dippingShot","b",48,20,1,"j"],["risingShot","b",48,21,1,"j"],["acrobaticFinishing","b",48,22,1,"j"],["heelTrick","b",48,23,1,"j"],["firstTimeShot","b",48,24,1,"j"],["oneTouchPass","b",48,25,1,"j"],["throughPassing","b",48,26,1,"j"],["weightedPass","b",48,27,1,"j"],["pinpointCrossing","b",48,28,1,"j"],["outsideCurler","b",48,29,1,"j"],["rabona","b",48,30,1,"j"],["noLookPass","b",48,31,1,"j"],["lowLoftedPass","b",52,0,1,"j"],["gkLowPunt","b",52,1,1,"j"],["gkHighPunt","b",52,2,1,"j"],["longThrow","b",52,3,1,"j"],["gkLongThrow","b",52,4,1,"j"],["penaltySpecialist","b",52,5,1,"j"],["gkPenaltySaver","b",52,6,1,"j"],["gamesmanship","b",52,7,1,"j"],["manMarking","b",52,8,1,"j"],["trackBack","b",52,9,1,"j"],["interception","b",52,10,1,"j"],["acrobaticClear","b",52,11,1,"j"],["captaincy","b",52,12,1,"j"],["superSub","b",52,13,1,"j"],["fightingSpirit","b",52,14,1,"j"],["playingStyle","b",32,18,5,"nB"],["trickster","b",44,31,1,"j"],["mazingRun","b",48,0,1,"j"],["speedingBullet","b",48,1,1,"j"],["incisiveRun","b",48,2,1,"j"],["longBallExpert","b",48,3,1,"j"],["earlyCross","b",48,4,1,"j"],["longRanger","b",48,5,1,"j"],["reputation","b",32,28,3,"P1"],["dribHunch","b",36,21,3,"P1"],["dribArmMove","b",16,28,4,"P1"],["runHunch","b",36,24,3,"P1"],["runArmMove","b",20,28,4,"P1"],["dribMotion","b",40,11,2,"P1"],["ckMotion","b",24,28,4,"P1"],["fkMotion","b",32,23,5,"P1"],["pkMotion","b",36,27,3,"P1"],["playerAppearance","r",240,72,0,""]],
 STYLE:[null,'Goal Poacher','Dummy Runner','Fox in the Box','Target Man','Creative Playmaker','Prolific Winger','Roaming Flank','Cross Specialist','Classic No. 10','Hole Player','Box-to-Box','The Destroyer','Orchestrator','Anchor Man','Offensive Full-back','Full-back Finisher','Defensive Full-back','Build Up','Extra Frontman','Offensive Goalkeeper','Defensive Goalkeeper'],
 POS:['GK','CB','LB','RB','DMF','CMF','LMF','RMF','AMF','LWF','RWF','SS','CF'],
 ATTR:{attackingProwess:'offAw',ballControl:'ballCtl',dribbling:'drib',tightPossession:'tight',lowPass:'lowPass',loftedPass:'loftPass',finishing:'finish',headingAbility:'heading',
  placeKicking:'placeKick',curl:'curl',speed:'speed',acceleration:'accel',kickingPower:'kickPow',jump:'jump',physicalContact:'contact',balance:'balance',stamina:'stamina',
  defensiveProwess:'defAw',ballWinning:'ballWin',aggression:'aggr',gkAwareness:'gkAw',gkCatching:'gkCatch',gkClearing:'gkClear',gkReflexes:'gkReflex',gkReach:'gkReach'},
 SKILL:{scissorsFeint:'Scissors Feint',doubleTouch:'Double Touch',flipFlap:'Flip Flap',marseilleTurn:'Marseille Turn',sombrero:'Sombrero',crossOverTurn:'Cross Over Turn',
  cutBehindAndTurn:'Cut Behind & Turn',scotchMove:'Scotch Move',stepOnSkillControl:'Step On Skill Control',headingSkill:'Heading',longRangeDrive:'Long Range Drive',
  chipShotControl:'Chip Shot Control',longRangeShooting:'Long Range Shooting',knuckleShot:'Knuckle Shot',dippingShot:'Dipping Shot',risingShot:'Rising Shot',
  acrobaticFinishing:'Acrobatic Finishing',heelTrick:'Heel Trick',firstTimeShot:'First-time Shot',oneTouchPass:'One-touch Pass',throughPassing:'Through Passing',
  weightedPass:'Weighted Pass',pinpointCrossing:'Pinpoint Crossing',outsideCurler:'Outside Curler',rabona:'Rabona',noLookPass:'No Look Pass',lowLoftedPass:'Low Lofted Pass',
  gkLowPunt:'GK Low Punt',gkHighPunt:'GK High Punt',longThrow:'Long Throw',gkLongThrow:'GK Long Throw',penaltySpecialist:'Penalty Specialist',gkPenaltySaver:'GK Penalty Saver',
  gamesmanship:'Gamesmanship',manMarking:'Man Marking',trackBack:'Track Back',interception:'Interception',acrobaticClear:'Acrobatic Clear',captaincy:'Captaincy',
  superSub:'Super-sub',fightingSpirit:'Fighting Spirit'},
 COM:{trickster:'Trickster',mazingRun:'Mazing Run',speedingBullet:'Speeding Bullet',incisiveRun:'Incisive Run',longBallExpert:'Long Ball Expert',earlyCross:'Early Cross',longRanger:'Long Ranger'},
 PPOS:{positionGk:'GK',positionCb:'CB',positionLb:'LB',positionRb:'RB',positionDmf:'DMF',positionCmf:'CMF',positionLmf:'LMF',positionRmf:'RMF',positionAmf:'AMF',positionRwf:'RWF',positionLwf:'LWF',positionSs:'SS',positionCf:'CF'}};
TED.F={};TED.FIELDS.forEach(f=>TED.F[f[0]]=f);
TED.readBits=(d,o,b,n)=>{let v=0;const fb=o+(b>>3),f0=b&7;for(let i=0;i<n;i++){const bi=fb+((f0+i)>>3),bt=(f0+i)&7;v|=((d[bi]>>bt)&1)<<i}return v>>>0};
TED.writeBits=(d,o,b,n,v)=>{v=Math.max(0,Math.min((1<<n)-1,Math.round(v)||0));const fb=o+(b>>3),f0=b&7;for(let i=0;i<n;i++){const bi=fb+((f0+i)>>3),bt=(f0+i)&7;if((v>>i)&1)d[bi]|=(1<<bt);else d[bi]&=~(1<<bt)}};
TED.readStr=(d,o,n)=>{let e=o;while(e<o+n&&d[e])e++;return new TextDecoder('utf-8',{fatal:false}).decode(d.subarray(o,e)).trim()};
TED.writeStr=(d,o,n,s)=>{let b=new TextEncoder().encode(String(s||''));while(b.length>n-1){s=String(s).slice(0,-1);b=new TextEncoder().encode(s)}d.fill(0,o,o+n);d.set(b,o)};
TED.readNum=(d,o,n)=>{let v=0;for(let i=n-1;i>=0;i--)v=v*256+d[o+i];return v};
TED.writeNum=(d,o,n,v)=>{v=Math.max(0,Math.round(v)||0);for(let i=0;i<n;i++){d[o+i]=v&255;v=Math.floor(v/256)}};
TED.isTed=u8=>u8&&u8.length===TED.SIZE;
TED.decrypt=raw=>{if(!TED.isTed(raw))throw new Error('not a PES 2021 team file (expected 14820 bytes, got '+(raw?raw.length:0)+')');
  const key=new Uint8Array(32);key.set(raw.subarray(69,80),0);key.set(raw.subarray(48,69),11);
  const dec=new Uint8Array(raw.length);dec.set(raw.subarray(0,48),0);for(let i=80;i<raw.length;i++)dec[i]=raw[i]^key[(i-80)%32];return dec};
TED.encrypt=async(dec,raw)=>{const dg=new Uint8Array(await crypto.subtle.digest('SHA-256',dec.slice(80)));
  const key=new Uint8Array(32);key.set(dg.subarray(21,32),0);key.set(dg.subarray(0,21),11);
  const out=new Uint8Array(raw);out.set(dg,48);for(let i=80;i<dec.length;i++)out[i]=dec[i]^key[(i-80)%32];return out};
TED.get=(rec,f)=>{const [k,t,o,a,n]=f;if(t==='b')return TED.readBits(rec,o,a,n);if(t==='s')return TED.readStr(rec,o,a);if(t==='n')return TED.readNum(rec,o,a);return null};
TED.set=(rec,f,v)=>{const [k,t,o,a,n]=f;if(t==='b')TED.writeBits(rec,o,a,n,v);else if(t==='s')TED.writeStr(rec,o,a,v);else if(t==='n')TED.writeNum(rec,o,a,v)};
TED.b64=u8=>{let s='';for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s)};
TED.unb64=s=>{const b=atob(s);const u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
// Supporter banners: four texts of 16 bytes (15 letters and a terminator) at 439, 455, 471, 487 of the team block, read from all
// 679 team files of the 2026-27 option file (2026-11-26): ANDERLECHT / MAUVES ARMY / PURPLE DYNAMITE / PAARS WIT. 118 files have
// none. About 50 files carry a second copy of the same four 60 bytes earlier (379 to 438), left over from an older format: not read.
TED.BANNER={at:439,len:16,n:4};
TED.banners=d=>Array.from({length:TED.BANNER.n},(_,i)=>TED.readStr(d,TED.BANNER.at+i*TED.BANNER.len,TED.BANNER.len));
/* ---- Detailed settings: what the game's Edit → Teams menu sets and where a team file holds it ----
   Read on 7 December 2026 from the user's own export of DEPORTIVO ALAVÉS (code 4145) beside a film of its Edit menu, and
   checked on the 650 team files of the option file. Colours are the game's: red, green, blue, each 0 to 63.
   - Team colour 1: red byte 102 bits 2-7, green byte 103 bits 0-5, blue byte 110 bits 0-5. Team colour 2: red byte 110 bit 6
     on (6 bits), green byte 104 bits 0-5, blue byte 104 bit 6 on. (Alavés: 4/16/41, the blue the game shows.)
   - A strip (kit record, 132 bytes at 1668 + 132 k): its first number is team code << 14 plus the strip's ID, and the ID says
     which strip it is, not the record's place: 0 outfield 1st, 1 outfield 2nd, 128 goalkeeper's 1st, 2 outfield 3rd, 3 outfield
     4th. A record at 0 is not set. Base colour: red byte +23 bits 0-5, green byte +89 bits 0-5, blue byte +89 bit 6 on
     (Alavés 1st strip: 4/16/41, its team colour 1; matches the kit picture's colour in 4 of 5 option-file strips).
   - The team's list of strips: ten numbers at 128 (the same form; 0xFFFFC000 = none). Rival teams: three team codes at 168
     (0x3FFFF = none; Alavés: Real Sociedad, Athletic Bilbao, CA Osasuna, as the game shows).
   - Banners: four texts at 439 (TED.BANNER), and four bytes at 180 that count them (00 01 02 03 for four, 00 01 02 00 for
     three, 00 01 00 00 for two, zeros for one or none; 621 of 650 files).
   - The team sheet is the squad order table (40 bytes at 1524): its first 11 entries are the starting eleven, in the order of
     the formation's positions (11 bytes at 1044; entry 0 is the goalkeeper), then the bench. Ten squad places at 1564: long
     free kick, short free kick, second free kick taker, left corner, right corner, penalty, three players who join the attack
     (0xFF = none), captain (Alavés: place 1, LAGUARDIA, who wears the armband in the film).
   - Byte 14816 is 0 in every file that carries its own 1st, 2nd and goalkeeper strip records (238) and 1 in every file that
     leaves them to the game (412): there the game keeps the team's colours, and they are not offered or written (the
     user, 7 December 2026). Its rival teams, banners, goalkeeper and captain the game takes (docs/GAME_TESTS.md 47, T13, T14).
   The linked colours (the user, 7 December 2026): team colour 1 is the base colour of the outfield 1st strip, team colour 2
   that of the outfield 3rd strip; setting one sets the other. */
/* The backdrop colour behind the sponsor boards (the user, 7 December 2026: "changes the sponsors board backdrop color to dark
   blue, to add this feature to the app"): three 6-bit values from byte 105 bit 4. Read from the user's own export of OLIMPIA
   after setting it to dark blue in the game (3 / 11 / 27; the file had 63 / 63 / 63), and in the option file every team
   without boards has 63 / 63 / 63 there while teams with boards carry other colours. */
TED.DET={BACK:[[105,4],[106,2],[107,0]],C1:[[102,2],[103,0],[110,0]],C2:[[110,6],[104,0],[104,6]],LIST:128,RIV:168,BANIDX:180,KIT:1668,KITLEN:132,KITNAME:98,SHEET:1524,FORM:1044,ROLES:1564,OWN:14816,NONE:0x3FFFF,
  ROLE:['lfk','sfk','fk2','lck','rck','pk','j1','j2','j3','cap'],
  ROLE_LBL:{cap:'Captain',pk:'Penalty taker',lfk:'Long free kick taker',sfk:'Short free kick taker',fk2:'Second free kick taker',lck:'Left corner taker',rck:'Right corner taker'},
  STRIP:{0:'Outfield 1st',1:'Outfield 2nd',128:'Goalkeeper’s 1st',2:'Outfield 3rd',3:'Outfield 4th'}};
TED.rgb=(d,L)=>L.map(([o,b])=>TED.readBits(d,o,b,6));
TED.setRgb=(d,L,c)=>L.forEach(([o,b],i)=>TED.writeBits(d,o,b,6,c[i]));
TED.stripBase=o=>[[o+23,0],[o+89,0],[o+89,6]];
/* The font colours of a strip's markings (the user, 9 December 2026: "the number color is important, we must have known where its
   located in the .ted file. don't remove it, find it and link it"; 10 December: "i showed you a full video of team editing pages
   in the game for that reason"). The game's Edit, Strip, Markings has four parts, each with a Font Colour: Name Print, Squad
   Number, Chest Number, Shorts Number (the user's film of DEPORTIVO ALAVÉS, 7 December 2026: white, white, gold, white). A strip
   record holds them in that order, one block of five bytes each from byte 57, three 6-bit values per colour:
     name print    byte 57 bit 4, byte 58 bit 2, byte 59 bit 0 (the low four bits of byte 57 are other settings, left alone)
     squad number  byte 62 bit 2, byte 63 bit 0, byte 64 bit 0
     chest number  byte 67 bit 0, byte 68 bit 0, byte 68 bit 6
     shorts number byte 72 bit 0, byte 72 bit 6, byte 73 bit 4
   The option file's ALAVÉS 1st strip has 63/63/63, 63/63/63, 47/37/19 (the gold of the film) and 63/63/63 there, and across its
   793 strips the places carry what the eye expects (FC BARCELONA gold, LAZIO navy on sky blue; ESPAÑA 54/43/6 in all four).
   Read, and seen to match the game; a file with one of them changed has not been imported yet (docs/GAME_TESTS.md 57).
   Shorts and socks (the user, 10 December 2026: "you can edit shorts and socks and shoes regardless if it shows or not. similar
   to the shirt"): the record's bytes 24 to 55 are eight numbers of four bytes, five 6-bit values each; the shorts colour is
   values 1 to 3 of the number at byte 32 (byte 32 bit 6, byte 33 bit 4, byte 34 bit 2) and the socks colour values 2 to 4 of
   the number at byte 40 (byte 41 bit 4, byte 42 bit 2, byte 43 bit 0). Read off the option file only: LIVERPOOL's 1st has red
   shorts 53/11/15 there, BORUSSIA DORTMUND's 1st black shorts 10/10/10 and yellow socks 54/43/6, KUWAIT's blue 1st blue shorts
   and white socks, FC BARCELONA's 4th navy for both. Not seen in the game (docs/GAME_TESTS.md 57). */
TED.stripShorts=o=>[[o+32,6],[o+33,4],[o+34,2]];TED.stripSocks=o=>[[o+41,4],[o+42,2],[o+43,0]];
TED.stripNameCol=o=>[[o+57,4],[o+58,2],[o+59,0]];TED.stripNum=o=>[[o+62,2],[o+63,0],[o+64,0]];TED.stripChest=o=>[[o+67,0],[o+68,0],[o+68,6]];TED.stripSNum=o=>[[o+72,0],[o+72,6],[o+73,4]];
/* Whether a strip's markings show (the user, 12 December 2026: "the number on the chest was "off" means hidden. i need to add this
   to the editor so that i can turn it on or off when i need based on the kit image", "short number can be left or right or off,
   and back name can be off"). Found by comparing the game's own exports of FULHAM FC, one switch changed in Edit, Strip,
   Markings between each (docs/GAME_TESTS.md 59, 12 December 2026): one byte changed per switch, in the 1st strip's record.
     name print    byte 39 bit 6: 1 shown, 0 off
     chest number  byte 39 bit 7: 1 shown, 0 off
     shorts number byte 88 bits 5 and 6: 0 off, 1 left, 2 right (the user, 12 December 2026: the export with value 2
                   showed "Right" in the game; "right means the player's right thigh")
   Of the option file's 834 strips: name print shown on 825, chest number on 156, shorts number 1 on 627, 2 on 203, off on 4. */
TED.MARK={name:[39,6,1],chest:[39,7,1],snum:[88,5,2]};
TED.stripMarks=(d,o)=>{const m={};for(const k in TED.MARK){const [a,b,n]=TED.MARK[k];m[k]=TED.readBits(d,o+a,b,n)}return m};
const markClean=(k,v)=>{v=+v;return Number.isInteger(v)&&v>=0&&v<=(k==='snum'?2:1)?v:null};
TED.stripName=id=>TED.DET.STRIP[id]||(id>=128?'Goalkeeper’s strip '+(id-127):'Outfield strip '+(id+1));
/* A kit is named by the strip its file says it is, never by its place among the five kit records (the user, 7 December 2026:
   "fix the kits tab naming"). Of the option file's 679 files, 28 have their 3rd or 4th strip in the first or second place, and
   the fifth place is an outfield strip in every file that uses it, never a second goalkeeper's. The studio still keeps kits by
   place (kit.slot: '1st', '2nd', 'GK 1st', '3rd', 'GK 2nd' = places 0 to 4); only what is shown changes. Without the file's
   answer a place is named as most files use it. */
const KIT_PLACE_ID=[0,1,128,2,3];
const kitPlaceLabel=slot=>{const k=OF_KIT_SLOT.indexOf(slot);return k<0?String(slot):TED.stripName(KIT_PLACE_ID[k])};
// the strips a team file carries: record place k, strip ID, base colour, picture name
TED.strips=d=>{const D=TED.DET,out=[];for(let k=0;k<5;k++){const o=D.KIT+D.KITLEN*k,v=TED.readNum(d,o,4);if(!v)continue;out.push({k,id:v%16384,base:TED.rgb(d,TED.stripBase(o)),shorts:TED.rgb(d,TED.stripShorts(o)),socks:TED.rgb(d,TED.stripSocks(o)),name:TED.rgb(d,TED.stripNameCol(o)),num:TED.rgb(d,TED.stripNum(o)),chest:TED.rgb(d,TED.stripChest(o)),snum:TED.rgb(d,TED.stripSNum(o)),marks:TED.stripMarks(d,o),file:TED.readStr(d,o+D.KITNAME,33)})}return out};
// everything Detailed Settings shows, as the file has it
TED.detail=d=>{const D=TED.DET,A=TED.ASSIGN,ids=Array.from({length:40},(_,i)=>TED.readNum(d,A+4+i*4,4)),at=v=>v<40?ids[v]||0:0;
  const roles={};D.ROLE.forEach((k,i)=>{roles[k]=at(d[D.ROLES+i])});
  return{code:TED.readNum(d,TED.TEAM,4),own:d[D.OWN]===0,c1:TED.rgb(d,D.C1),c2:TED.rgb(d,D.C2),back:TED.rgb(d,D.BACK),strips:TED.strips(d),
    rivals:[0,1,2].map(i=>{const v=TED.readNum(d,D.RIV+4*i,4);return v&&v<D.NONE?v:0}),banners:TED.banners(d),
    form:[...d.subarray(D.FORM,D.FORM+11)].map(v=>TED.POS[v]||''),sheet:[...d.subarray(D.SHEET,D.SHEET+40)].filter(v=>v<40).map(at),roles}};
/* A kit with no picture is the game's own kit, made of the strip's values: no picture is drawn for it (the user, 12 December
   2026: "instead of generating a kit image, make the app generate a kit using the game variables"). Where the team's file
   is not its own (a template, or the file of a code it took over: kitSeedable), the strip's values are another club's, so
   they start from the kit's colours: base colour = shirt, shorts, socks, and the four font colours = the number colour;
   team colour 1 and 2 go with the 1st and 3rd strip's base colour. What Detailed Settings holds wins (TED.detMerge), and the
   Kits tab shows the same values (tdSeed). The shirt's Base Design (collar) and Design 1 to 4 are not written: where the
   record holds them is not known (docs/GAME_TESTS.md 33), so they stay the starting file's. */
TED.hex63=h=>{const m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(h||''));return m?[1,2,3].map(i=>Math.round(parseInt(m[i],16)*63/255)):null};
/* A marking must show on what it is printed on (the user, 12 December 2026: "make sure the colors of the markings contrast
   with the kit color"): the kit's number colour when it stands out from the shirt (the shorts, for the shorts number), else
   near black on a light kit and white on a dark one. only: the strip IDs to fill (a strip TED.build has just made). */
TED.lum63=c=>(0.299*c[0]+0.587*c[1]+0.114*c[2])/63;
TED.contrast63=(want,on)=>want&&Math.abs(TED.lum63(want)-TED.lum63(on))>=0.4?want:TED.lum63(on)>0.55?[4,4,4]:[63,63,63];
TED.kitSeed=(team,strips,only)=>{const out={strips:{},shorts:{},socks:{},names:{},nums:{},chests:{},snums:{}};let any=false;
  (strips||[]).forEach(s=>{if(only&&!only.has(s.id))return;const k=(team.kits||[]).find(z=>z.slot===OF_KIT_SLOT[s.k]);if(!k||k.img)return;const b=TED.hex63(k.shirt),sh=TED.hex63(k.shorts),so=TED.hex63(k.socks||k.shorts),n=TED.hex63(k.numberColor);
    if(b){out.strips[s.id]=b;if(s.id===0)out.c1=b;if(s.id===2)out.c2=b;any=true}if(sh){out.shorts[s.id]=sh;any=true}if(so){out.socks[s.id]=so;any=true}
    {const on=b||s.base,m=TED.contrast63(n,on);out.names[s.id]=m;out.nums[s.id]=m;out.chests[s.id]=m;out.snums[s.id]=TED.contrast63(n,sh||s.shorts);any=true}});
  return any?out:null};
TED.detMerge=(seed,det)=>{if(!seed)return det;const o=Object.assign({},seed,det||{});['strips','shorts','socks','names','nums','chests','snums'].forEach(k=>{o[k]=Object.assign({},seed[k],(det||{})[k])});
  // a team colour set in Detailed Settings is also its strip's base colour
  if(det&&det.c1&&!(det.strips||{})[0]&&o.strips[0])o.strips[0]=det.c1;if(det&&det.c2&&!(det.strips||{})[2]&&o.strips[2])o.strips[2]=det.c2;return o};
const detClean=c=>Array.isArray(c)&&c.length===3?c.map(v=>Math.max(0,Math.min(63,Math.round(+v)||0))):null;
// a banner as the game writes one: capitals, 15 letters
const banClean=s=>String(s||'').normalize('NFD').replace(/[^\x20-\x7e]/g,'').toUpperCase().trim().slice(0,15);
// the team part of a team's Detailed Settings (team.det), written over the starting file; only what det holds is touched
TED.detWrite=(d,det)=>{if(!det)return;const D=TED.DET,own=d[D.OWN]===0;{const b=detClean(det.back);if(b)TED.setRgb(d,D.BACK,b)}
  // Health check's repair of sponsor boards the game does not show: the missing numbers and the two marks (app-images.js)
  if(det.spFix){let any=false;[569,602,635].forEach((o,i)=>{const n=TED.readStr(d,o,33);if(!n)return;any=true;if(TED.readNum(d,SP_NUM[i],4)===SP_NONE)TED.writeNum(d,SP_NUM[i],4,spNumFor(n))});if(any)d[113]|=0x60}
  // a team the game keeps the strips of: colours stay the game's; its rivals and banners are written (GAME_TESTS 47, T13, 7 December 2026)
  if(own){const c1=detClean(det.c1),c2=detClean(det.c2);if(c1)TED.setRgb(d,D.C1,c1);if(c2)TED.setRgb(d,D.C2,c2);
    for(let k=0;k<5;k++){const o=D.KIT+D.KITLEN*k,v=TED.readNum(d,o,4);if(!v)continue;const c=detClean((det.strips||{})[v%16384]);if(c)TED.setRgb(d,TED.stripBase(o),c);
      [['shorts',TED.stripShorts],['socks',TED.stripSocks],['names',TED.stripNameCol],['nums',TED.stripNum],['chests',TED.stripChest],['snums',TED.stripSNum]].forEach(([key,at])=>{const n=detClean((det[key]||{})[v%16384]);if(n)TED.setRgb(d,at(o),n)});
      {const mk=(det.marks||{})[v%16384];if(mk)for(const key in TED.MARK){const n=markClean(key,mk[key]);if(n!=null){const [a,b,w]=TED.MARK[key];TED.writeBits(d,o+a,b,w,n)}}}}}
  if(Array.isArray(det.rivals)){const me=TED.readNum(d,TED.TEAM,4),L=[...new Set(det.rivals.map(v=>+v||0).filter(v=>v>0&&v<D.NONE&&v!==me))].slice(0,3);for(let i=0;i<3;i++)TED.writeNum(d,D.RIV+4*i,4,L[i]||D.NONE)}
  if(Array.isArray(det.banners)){const L=det.banners.map(banClean).filter(Boolean).slice(0,4);const B=TED.BANNER;
    for(let i=0;i<B.n;i++)TED.writeStr(d,B.at+i*B.len,B.len,L[i]||'');for(let i=0;i<4;i++)d[D.BANIDX+i]=L.length>1&&i<L.length?i:0}};
/* A team that is the option file's own, untouched but for its Detailed Settings, is not built again: its own file's bytes are
   taken and only the settings are written over them (7 December 2026). Building it again would close up its squad places,
   write its players again and judge its squad anew, and the game has refused rebuilt files whose copies it took (AL AHLI
   SAUDI, docs/GAME_TESTS.md 46). A chosen starter takes his turn by swapping with whoever has it; a chosen role is set to
   its player's place. Nothing else of the team sheet moves. */
TED.detPatch=async(b64,team)=>{const raw=TED.unb64(b64),d=TED.decrypt(raw),det=team.det||{},D=TED.DET,A=TED.ASSIGN;TED.detWrite(d,det);
  const placeOf=id=>{const p=id&&(team.players||[]).find(x=>x.id===id),pid=p&&p.ted&&+p.ted.pid;if(!pid)return -1;for(let i=0;i<40;i++)if(TED.readNum(d,A+4+i*4,4)===pid)return i;return -1};
  (det.xi||[]).slice(0,11).forEach((id,k)=>{const i=placeOf(id),j=i<0?-1:d.subarray(D.SHEET,D.SHEET+40).indexOf(i);if(j<0||j===k||d[D.SHEET+k]>=40)return;d[D.SHEET+j]=d[D.SHEET+k];d[D.SHEET+k]=i});
  D.ROLE.forEach((name,r)=>{const i=placeOf((det.roles||{})[name]);if(i>=0)d[D.ROLES+r]=i});
  return{bytes:await TED.encrypt(d,raw),warn:[]}};
const teamDetKey=t=>t&&t.det&&Object.keys(t.det).length?JSON.stringify(t.det):'';
// A player's appearance: the 72 bytes at 240 of his record, the game's appearance entry. EXPERIMENTAL, read only.
// Layout from the reverse-engineering notes of GodotFootball (github.com/zocram4cc/GodotFootball, docs/re: pes-kit-assembly,
// pes-re-physique, pes-re-face), which follow the Rigged Wiki's "PES 2021/Edit file". Checked 2026-11-26 on the 16,775 players
// of the 2026-27 option file: the entry's player ID equals the record's for every one; skin colour spans 1 to 6; Haaland's hair
// reads blond, De Bruyne's ginger, Messi has a beard; 407 of 1,914 goalkeepers and 21 outfield players have a glove ID.
// What each value does in the game, and whether an edited one is taken, is docs/GAME_TESTS.md 31.
TED.LOOK=240;
TED.LOOK_BODY=[['neckLen','Neck length',0x0C,0],['neckSize','Neck size',0x0C,4],['shoulderHi','Shoulder height',0x0D,0],['shoulderWid','Shoulder width',0x0D,4],
  ['chest','Chest',0x0E,0],['waist','Waist',0x0E,4],['armSize','Arm size',0x0F,0],['armLen','Arm length',0x0F,4],['thigh','Thigh',0x10,0],['calf','Calf',0x10,4],
  ['legLen','Leg length',0x11,0],['headLen','Head length',0x11,4],['headWid','Head width',0x12,0],['headDep','Head depth',0x12,4]];
TED.look=rec=>{const A=TED.LOOK,n=(o,l)=>TED.readNum(rec,A+o,l),b=(o,bit,len)=>TED.readBits(rec,A+o,bit,len);const X=n(4,4),W=n(0x14,4);
  const rgb=(o1,b1,o2,b2,o3,b3)=>[b(o1,b1,6),b(o2,b2,6),b(o3,b3,6)];
  const body={};TED.LOOK_BODY.forEach(([k,,o,bit])=>{const v=b(o,bit,4);body[k]=v===15?0:v-7});// stored 0..14, 7 = as the game builds him; 15 reads as 7
  return{pid:n(0,4),copyOf:n(8,4),edited:{face:!!(X&1),hair:!!(X&2),body:!!(X&4),kit:!!(X&8)},boots:(X>>>4)&0x3FFF,gloves:X>>>18,
    sleeves:(W>>>6)&3,socks:(W>>>10)&3,tailOut:!!((W>>>14)&1),body,
    skin:b(0x2D,0,3),hair:rgb(0x35,6,0x36,4,0x37,2),beard:rgb(0x3D,4,0x3E,2,0x3F,0),beardType:b(0x2E,3,5),hairLen:b(0x3C,0,3),eyes:b(0x40,0,4)}};
// Position proficiency: one community spec stores 0=none,1=C,2=B,3=A, TEditor shows 0=C,1=B,2=A.
// Each file is checked: the registered position's own slot holds the highest value, so it tells us which one applies.
TED.posScheme=players=>{let three=0,two=0;players.forEach(p=>{const v=p._posRaw[p.pos];if(v===3)three++;else if(v===2)two++});return three>=two?'srafols':'teditor'};
TED.lvl=(v,sch)=>sch==='srafols'?['','C','B','A'][v]||'':['C','B','A','A'][v]||'';
TED.raw=(l,sch)=>sch==='srafols'?({'':0,C:1,B:2,A:3}[l]||0):({'':0,C:0,B:1,A:2}[l]||0);
TED.parse=raw=>{
  const d=TED.decrypt(raw);const T=TED.TEAM;
  const team={teamId:TED.readNum(d,T,4),coachId:TED.readNum(d,T+4,4),name:TED.readStr(d,T+104,70),short:TED.readStr(d,T+174,4),stadium:TED.readStr(d,T+178,120),
    emblemFile:TED.readStr(d,T+423,32),stadiumFile:TED.readStr(d,T+456,32)};
  const A=TED.ASSIGN;const ids=[],nums={};for(let i=0;i<40;i++){const id=TED.readNum(d,A+4+i*4,4);ids.push(id);if(id)nums[id]=TED.readNum(d,A+164+i*2,2)}
  team.formation=[...d.subarray(TED.TACT+4,TED.TACT+15)].map(v=>TED.POS[v]||'');
  const players=[];
  for(let i=0;i<TED.MAXP;i++){const o=TED.PSTART+i*TED.PLEN;const rec=d.subarray(o,o+TED.PLEN);const pid=TED.readNum(rec,0,4);if(!pid)continue;
    const g=k=>TED.get(rec,TED.F[k]);const p={slot:i,pid,name:g('playerName'),shirtName:g('clubShirtName'),height:g('height'),weight:g('weight'),age:g('age'),
      foot:g('strongerFoot')?'L':'R',pos:TED.POS[g('registeredPosition')]||'CMF',country:g('countryId1'),attrs:{},skills:[],comStyles:[],
      wfUsage:g('weakFootUsage')+1,wfAcc:g('weakFootAccuracy')+1,form:g('form')+1,injury:g('injuryResistance')+1,style:TED.STYLE[g('playingStyle')]||'None',number:nums[pid]||'',_posRaw:{},rec:TED.b64(rec)};
    Object.entries(TED.ATTR).forEach(([k,a])=>p.attrs[a]=g(k));
    Object.entries(TED.SKILL).forEach(([k,s])=>{if(g(k))p.skills.push(s)});Object.entries(TED.COM).forEach(([k,s])=>{if(g(k))p.comStyles.push(s)});
    Object.entries(TED.PPOS).forEach(([k,pos])=>p._posRaw[pos]=g(k));players.push(p)}
  const sch=TED.posScheme(players);
  players.forEach(p=>{p.playables={};Object.entries(p._posRaw).forEach(([pos,v])=>{const l=TED.lvl(v,sch);if(pos!==p.pos&&l&&(sch==='srafols'||v>0))p.playables[pos]=l});delete p._posRaw});
  // the squad order table (40 bytes at ASSIGN+768, see TED.build): the places the game's squad list shows, in its order
  const order=[...d.subarray(A+768,A+808)].filter(v=>v<40);
  return{team,players,scheme:sch,assignIds:ids,order};
};
// Write a studio team into its template file. Players keep their game IDs; a player moved from another imported team brings his record along.
TED.build=async(team,tpl,opts={})=>{
  const raw=TED.unb64(tpl.b64);const d=TED.decrypt(raw);const T=TED.TEAM,A=TED.ASSIGN;const warn=[];const sch=tpl.scheme||'srafols';
  if(opts.teamInfo!==false){TED.writeStr(d,T+104,70,team.name);if(team.short)TED.writeStr(d,T+174,4,String(team.short).toUpperCase().slice(0,3));if(team.stadium)TED.writeStr(d,T+178,120,team.stadium)}
  if(opts.emblemFile)TED.writeStr(d,T+423,32,opts.emblemFile);
  const keep=[],incoming=[];(team.players||[]).forEach(p=>{if(!p.ted||!p.ted.pid||!p.ted.rec){warn.push(p.name+': not in any imported team file, add him in-game');return}(p.ted.team===tpl.teamId?keep:incoming).push(p)});
  const slots=new Array(40).fill(null);const used=new Set();
  keep.forEach(p=>{const s=p.ted.slot;if(s>=0&&s<40&&!slots[s]){slots[s]=p;used.add(s)}else incoming.push(p)});
  incoming.forEach(p=>{const s=slots.findIndex(x=>!x);if(s<0){warn.push(p.name+': team is full (40)');return}slots[s]=p});
  // no gaps: the squad fills places 1, 2, 3 … in order (records, squad list and numbers together). The first 18 places are the
  // matchday squad (11 starters, 7 substitutes); a gap there makes the game refuse the file ("This data includes players who
  // cannot be imported"): 2026-11-19 PS5 test, the 3 of 8 clubs whose dropped players left gaps failed, the 5 without gaps imported
  {const on=slots.filter(Boolean);slots.fill(null);on.forEach((p,i)=>{slots[i]=p})}
  for(let i=0;i<40;i++){const o=TED.PSTART+i*TED.PLEN;const p=slots[i];
    if(!p){d.fill(0,o,o+TED.PLEN);TED.writeNum(d,A+4+i*4,4,0);TED.writeNum(d,A+164+i*2,2,0);continue}
    const rec=TED.unb64(p.ted.rec);const s=(k,v)=>TED.set(rec,TED.F[k],v);
    if(opts.players!==false){const nameChanged=TED.get(rec,TED.F.playerName)!==p.name;
      s('playerName',p.name);s('clubShirtName',p.shirtName||String(p.name).split(' ').pop().toUpperCase());if(nameChanged)s('isPlayerNameChanged',1);
      if(p.height)s('height',p.height);if(p.weight)s('weight',p.weight);if(p.age)s('age',p.age);s('strongerFoot',p.foot==='L'?1:0);
      s('registeredPosition',Math.max(0,TED.POS.indexOf(p.pos)));
      Object.entries(TED.ATTR).forEach(([k,a])=>s(k,p.attrs[a]));
      s('weakFootUsage',p.wfUsage-1);s('weakFootAccuracy',p.wfAcc-1);s('form',p.form-1);s('injuryResistance',p.injury-1);
      s('playingStyle',Math.max(0,TED.STYLE.indexOf(p.style==='None'?null:p.style)));
      Object.entries(TED.SKILL).forEach(([k,n])=>s(k,p.skills.includes(n)?1:0));Object.entries(TED.COM).forEach(([k,n])=>s(k,p.comStyles.includes(n)?1:0));
      Object.entries(TED.PPOS).forEach(([k,pos])=>s(k,TED.raw(pos===p.pos?'A':(p.playables[pos]||''),sch)))}
    d.set(rec,o);TED.writeNum(d,A+4+i*4,4,p.ted.pid);if(p.number)TED.writeNum(d,A+164+i*2,2,p.number)}
  return{bytes:await TED.encrypt(d,raw),warn};
};

/* ================= v2: history & undo ================= */
// Every saved change to a team is compared with the last saved copy, so edits from any page are recorded and can be undone.
S.teds=S.teds||{};S.jobs=S.jobs||{};S.history=S.history||{};S._saved={};
const HIST={ctx:null,buf:[],timer:null};
function histLabel(label,src,fn){const prev=HIST.ctx;HIST.ctx={label,src};try{return fn()}finally{HIST.ctx=prev}}
async function histLabelAsync(label,src,fn){const prev=HIST.ctx;HIST.ctx={label,src};try{return await fn()}finally{HIST.ctx=prev}}
function histDiffTeam(a,b){const out=[];if(!a){out.push({k:'tadd',tid:b.id,name:b.name});return out}
  // 'det' (Detailed Settings) is recorded here only: it is not in TEAM_PATHS, so no update batch compares or replaces it
  diffObj(a,b,TEAM_PATHS.concat('det','aka')).forEach(f=>out.push({k:'tf',tid:b.id,name:b.name,f:f.k,from:f.from,to:f.to}));
  const ma=new Map((a.players||[]).map(p=>[p.id,p])),mb=new Map((b.players||[]).map(p=>[p.id,p]));
  mb.forEach((p,id)=>{const q=ma.get(id);if(!q){out.push({k:'padd',tid:b.id,pid:id,name:p.name,team:b.name});return}
    const fs=diffObj(q,p,PLAYER_PATHS);fs.forEach(f=>out.push({k:'pf',tid:b.id,pid:id,name:p.name,f:f.k,from:f.from,to:f.to}));
    if(fs.some(f=>f.k.startsWith('attrs.')||f.k==='pos'||f.k==='ovrOverride')){const o1=ovr(q),o2=ovr(p);if(o1!==o2)out.push({k:'ovr',tid:b.id,pid:id,name:p.name,from:o1,to:o2})}});
  ma.forEach((q,id)=>{if(!mb.has(id))out.push({k:'prem',tid:b.id,pid:id,name:q.name,team:b.name,obj:clone(q)})});
  return out}
function histRecord(t){const before=S._saved[t.id];const es=histDiffTeam(before,t);S._saved[t.id]=clone(t);if(!es.length)return;
  const ctx=HIST.ctx||{label:'Edit',src:'Edit'};HIST.buf.push(...es.map(e=>Object.assign(e,{_l:ctx.label,_s:ctx.src})));
  clearTimeout(HIST.timer);HIST.timer=setTimeout(histFlush,900)}
function histFlush(){if(!HIST.buf.length)return;const groups={};HIST.buf.forEach(e=>{const k=e._l;(groups[k]=groups[k]||[]).push(e)});HIST.buf=[];
  Object.entries(groups).forEach(([label,es])=>{for(let i=0;i<es.length;i+=400){const part=es.slice(i,i+400).map(e=>{const x=Object.assign({},e);delete x._l;delete x._s;return x});
    const a={id:uid(),label:label+(i?' (cont.)':''),src:es[0]._s,at:Date.now(),entries:part};if(JSON.stringify(a).length>240000)a.entries=a.entries.filter(e=>e.k!=='prem').concat(a.entries.filter(e=>e.k==='prem').map(e=>Object.assign({},e,{obj:null})));
    S.history[a.id]=a;Store.put('history',a)}});
  const all=Object.values(S.history).sort((a,b)=>b.at-a.at);all.slice(300).forEach(a=>{delete S.history[a.id];Store.del('history',a.id)})}
window.__onSaveTeam=t=>{try{histRecord(t)}catch(e){console.warn('history',e)}};
function histDeleteTeam(t,links){S._saved[t.id]=null;const ctx=HIST.ctx||{label:'Delete team',src:'Edit'};HIST.buf.push(Object.assign({k:'tdel',tid:t.id,name:t.name,obj:clone(t),_l:ctx.label,_s:ctx.src},links||{}));clearTimeout(HIST.timer);HIST.timer=setTimeout(histFlush,900)}
function undoEntries(entries,label){
  return histLabel('Undo: '+label,'Undo',()=>{const touched=new Set();let n=0,miss=0;
    // A TRANSFER IS UNDONE WHOLE (2026-12-11): a player moved between two teams is one entry "added" at the new team and one
    // "removed" at the old. He is put back only when he is nowhere in the project, so the added one is undone first, whatever
    // order the two teams were saved in. Taken in saving order, he was still at the new team when the old one wanted him back
    // (left alone), and then the new team let him go: undoing a transfer lost the player.
    const rev=entries.slice().reverse();[...rev.filter(e=>e.k!=='prem'),...rev.filter(e=>e.k==='prem')].forEach(e=>{const t=S.teams[e.tid];
      if(e.k==='tf'&&t){if(canon(getP(t,e.f))===canon(e.to)){setP(t,e.f,clone(e.from));touched.add(t.id);n++}else miss++}
      else if(e.k==='pf'&&t){const p=t.players.find(x=>x.id===e.pid);if(p&&canon(getP(p,e.f))===canon(e.to)){setP(p,e.f,clone(e.from));normPlayer(p);touched.add(t.id);n++}else miss++}
      else if(e.k==='padd'&&t){const before=t.players.length;t.players=t.players.filter(x=>x.id!==e.pid);if(t.players.length<before){touched.add(t.id);n++}else miss++}
      else if(e.k==='prem'&&t&&e.obj){if(!findPlayer(e.pid)){t.players.push(clone(e.obj));touched.add(t.id);n++}else miss++}
      else if(e.k==='tdel'&&e.obj&&!S.teams[e.tid]){// the team comes back with its team file and its cups
        if(e.ted&&!S.teds[e.tid]){S.teds[e.tid]=clone(e.ted);Store.put('teds',S.teds[e.tid])}saveTeam(clone(e.obj));
        (e.cups||[]).forEach(cid=>{const c=S.comps[cid];if(c&&!(c.teams||[]).includes(e.tid)){c.teams=[...(c.teams||[]),e.tid];saveComp(c)}});n++}
      else if(e.k==='tadd'&&t&&!(t.players||[]).length){delete S.teams[t.id];Store.del('teams',t.id);n++}});
    touched.forEach(id=>saveTeam(S.teams[id]));return{n,miss}})}
ACT.undoAction=async el=>{const a=S.history[el.dataset.id];if(!a)return;if(!await ask('Undo change',`Undo <b>${esc(a.label)}</b> (${a.entries.length} changes)? Values edited since then are left alone.`,'Undo'))return;
  const r=undoEntries(a.entries,a.label);toast('Undid '+r.n+' change'+(r.n===1?'':'s')+(r.miss?' · '+r.miss+' skipped (changed again since)':''),'ok');rerender()};
ACT.undoEntry=el=>{const a=S.history[el.dataset.id];const e=a&&a.entries[+el.dataset.i];if(!e)return;const r=undoEntries([e],a.label);toast(r.n?'Undone':'That value has changed since, so it was left alone',r.n?'ok':'');closeModal();rerender()};
/* Ctrl+Z anywhere (Cmd+Z on a Mac) undoes the last action, with a note (the user, 12 December 2026: "add a general
   anywhere-command Ctl+Z to undo the last action in the app", "with a note"): the newest entry of the change history that is
   not itself an undo and has not been undone, put back at once as its Undo button does, and a note says what was undone.
   Pressed again it undoes the one before. Not while typing in a field (there Ctrl+Z is the field's own undo) and not while a
   popup is open. Only what the change history records can be undone: changes to teams and their players. */
ACT.undoLast=()=>{clearTimeout(HIST.timer);histFlush();const a=Object.values(S.history).filter(x=>x.src!=='Undo'&&!x.undone).sort((x,y)=>y.at-x.at)[0];
  if(!a){toast('Nothing to undo: the change history has no change left to undo. It records changes to teams and players.','');return}
  const r=undoEntries(a.entries,a.label);a.undone=Date.now();Store.put('history',a);clearTimeout(HIST.timer);histFlush();
  toast(r.n?'Undone: '+a.label+' ('+r.n+' change'+(r.n===1?'':'s')+(r.miss?', '+r.miss+' left alone: changed again since':'')+'). Ctrl+Z again undoes the change before it; all of them are in Compare & versions.'
    :'Not undone: '+a.label+'. Its values have changed again since, so they were left alone.',r.n?'ok':'');rerender()};
document.addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey)||e.altKey||e.shiftKey||e.key.toLowerCase()!=='z')return;const el=e.target||{};
  if(/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName||'')||el.isContentEditable)return;const m=document.getElementById('modal');if(m&&!m.hidden)return;
  e.preventDefault();ACT.undoLast()});
function historyHTML(limit=25){const all=Object.values(S.history).sort((a,b)=>b.at-a.at).slice(0,limit);
  if(!all.length)return'<p class="muted small">Changes appear here as you edit, import or apply batches.</p>';
  return `<div class="tw" style="max-height:360px"><table><thead><tr><th>When</th><th>Change</th><th>Source</th><th class="num">Items</th><th></th></tr></thead><tbody>${all.map(a=>{const kinds={};a.entries.forEach(e=>kinds[e.k]=(kinds[e.k]||0)+1);
    const summ=[kinds.padd&&kinds.padd+' added',kinds.prem&&kinds.prem+' removed',kinds.pf&&kinds.pf+' player fields',kinds.tf&&kinds.tf+' team fields',kinds.tadd&&kinds.tadd+' new teams',kinds.tdel&&kinds.tdel+' deleted teams'].filter(Boolean).join(' · ');
    return `<tr><td class="small">${fmtDate(a.at)}</td><td><b>${esc(a.label)}</b>${a.undone?' <span class="tag t-mov">undone</span>':''}<div class="small muted">${esc(summ)}</div></td><td class="small">${esc(a.src||'')}</td><td class="num">${a.entries.length}</td><td><button class="sm" data-act="undoAction" data-id="${a.id}">Undo</button></td></tr>`}).join('')}</tbody></table></div>`}
function playerHistory(pid){const out=[];Object.values(S.history).forEach(a=>a.entries.forEach((e,i)=>{if(e.pid===pid)out.push({a,e,i})}));return out.sort((x,y)=>x.a.at-y.a.at)}
function sparkline(vals){if(vals.length<2)return'';const w=180,h=36,mn=Math.min(...vals)-1,mx=Math.max(...vals)+1;const pts=vals.map((v,i)=>[(i/(vals.length-1))*w,h-((v-mn)/(mx-mn))*h]);
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-label="Overall over time"><polyline fill="none" stroke="var(--accent)" stroke-width="2" points="${pts.map(p=>p.map(x=>x.toFixed(1)).join(',')).join(' ')}"/><circle cx="${pts[pts.length-1][0]}" cy="${pts[pts.length-1][1]}" r="3" fill="var(--gold)"/></svg>`}
const _openPlayerModalOrig=openPlayerModal;
openPlayerModal=function(){_openPlayerModalOrig();const p=S.ui.edit&&S.ui.edit.p;if(!p||S.ui.edit.isNew)return;const h=playerHistory(p.id);
  const ov=h.filter(x=>x.e.k==='ovr');const vals=ov.length?[ov[0].e.from,...ov.map(x=>x.e.to)]:[];const box=$('#pe');if(!box)return;
  const div=document.createElement('div');div.innerHTML=`<h3 style="margin-top:16px">History</h3>${p.ted?`<p class="small muted">Linked to game player ID ${esc(p.ted.pid)}${p.src==='ted'?' · ratings from a PES team file':''}</p>`:''}
   ${h.length?`<div class="row" style="align-items:center">${sparkline(vals)}<span class="small muted">${vals.length>1?'Overall '+vals[0]+' → '+vals[vals.length-1]:''}</span></div>
   <div class="tw" style="max-height:200px"><table><tbody>${h.slice(-40).reverse().filter(x=>x.e.k!=='ovr').map(x=>`<tr><td class="small">${fmtDate(x.a.at)}</td><td class="small">${esc(x.a.label)}</td><td class="small">${x.e.k==='pf'?esc(LABEL[x.e.f]||x.e.f)+': '+esc(sheetVal(x.e.f,x.e.from))+' → <b>'+esc(sheetVal(x.e.f,x.e.to))+'</b>':x.e.k==='padd'?'Joined '+esc(x.e.team):x.e.k==='prem'?'Left '+esc(x.e.team):''}</td><td>${x.e.k==='pf'?`<button class="sm ghost" data-act="undoEntry" data-id="${x.a.id}" data-i="${x.i}">Undo</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="small muted">No recorded changes yet.</p>'}`;
  box.appendChild(div)};

/* ================= v2: PES team files (.ted) in the project ================= */
// A template per team keeps the original game file so edits can be written back into it.
async function tedSaveTemplate(teamId,parsed,b64,file){const ref=await Store.putBlob(new Blob([b64],{type:'text/plain'}),'text/plain');
  const old=S.teds[teamId];const t={id:teamId,tedTeamId:parsed.team.teamId,file,ref,scheme:parsed.scheme,origName:parsed.team.name,emblemFile:parsed.team.emblemFile,at:Date.now(),
    pids:parsed.players.map(p=>p.pid)};S.teds[teamId]=t;Store.put('teds',t);if(old&&old.ref&&old.ref!==ref)Store.delBlob(old.ref);return t}
const TED_CACHE=new Map();
async function tedTemplateBytes(t){if(TED_CACHE.has(t.ref))return TED_CACHE.get(t.ref);const b=await Store.getBlob(t.ref);if(!b)throw new Error('template missing');const s=(await b.text()).trim();TED_CACHE.set(t.ref,s);return s}
function tedTemplateFor(tedTeamId){return Object.values(S.teds).find(t=>t.tedTeamId===tedTeamId)}
async function tedRecordFor(pid,tedTeamId){const t=tedTemplateFor(tedTeamId);if(!t)return null;const raw=TED.unb64(await tedTemplateBytes(t));const d=TED.decrypt(raw);
  for(let i=0;i<TED.MAXP;i++){const o=TED.PSTART+i*TED.PLEN;if(TED.readNum(d,o,4)===pid)return{rec:TED.b64(d.subarray(o,o+TED.PLEN)),slot:i}}return null}
function tedPlayerToStudio(tp,teamTedId){const p=newPlayer({name:tp.name,pos:tp.pos});Object.assign(p,{shirtName:tp.shirtName,height:tp.height||'',weight:tp.weight||'',age:tp.age||'',foot:tp.foot,
  number:tp.number||'',wfUsage:tp.wfUsage,wfAcc:tp.wfAcc,form:tp.form,injury:tp.injury,style:tp.style,skills:tp.skills.slice(),comStyles:tp.comStyles.slice(),playables:Object.assign({},tp.playables),
  attrs:Object.assign({},tp.attrs),src:'ted',ted:{pid:tp.pid,team:teamTedId,slot:tp.slot}});return normPlayer(p)}
// called from the import page while building a review batch
async function impTedStep(ctx){const {st,o,replace,inc,getInc,stats}=ctx;const teds=(st.teds||[]).filter(x=>x.on);if(!teds.length)return;
  const pidIndex=new Map();Object.values(S.teams).forEach(t=>{if(isNationalTeam(t))return;(t.players||[]).forEach(p=>{if(p.ted&&p.ted.pid)pidIndex.set(p.ted.pid,{p,t})})});
  for(const x of teds){const P=x.parsed;let tm=x.target&&x.target!=='new'?S.teams[x.target]:null;let incT;const natImp=tm?isNationalTeam(tm):(isCountryTeamName(P.team.name)||isNationalComp(S.comps[x.compId]));
    // a new team's code is chosen when it is installed (league, then one of its free codes: teamPlaceAsk); the file's own ID is only the first suggestion
    if(!tm){incT=newTeam({name:P.team.name,short:(P.team.short||shortName(P.team.name)).toUpperCase().slice(0,3),stadium:P.team.stadium,compId:x.compId||'',gameSlot:P.team.name,gameId:'',fileTeamId:P.team.teamId,players:[]});if(o.mode==='new')incT._asNew=true;inc[incT.id]=incT;stats.newTeams=(stats.newTeams||0)+1}
    else{incT=inc[tm.id]||getInc(tm);const f=(k,v)=>{if(v==null||v==='')return;const cur=getP(incT,k);if(replace||cur==null||cur==='')setP(incT,k,v)};
      f('stadium',P.team.stadium);f('short',(P.team.short||'').toUpperCase().slice(0,3));const genFile=!!(S.teds[tm.id]&&S.teds[tm.id].generated);if(!incT.gameSlot||genFile)incT.gameSlot=P.team.name;if(!+incT.gameId||genFile)incT.gameId=P.team.teamId;if(replace)incT.name=P.team.name||incT.name}
    if(P.team.coach&&(replace||!(incT.manager&&incT.manager.name)))setP(incT,'manager.name',P.team.coach);
    {const id=incT.id,nm=incT.name;await impDo(()=>tedSaveTemplate(id,P,x.b64,x.name),x.name+' becomes the game file of '+nm+(tm?' (team ID '+P.team.teamId+')':' (a new club: its league and code are chosen after you install; the file says '+P.team.teamId+')'),{team:id})}stats.tedTeams=(stats.tedTeams||0)+1;
    const src=tm||null;
    for(const tp of P.players){let p=incT.players.find(q=>q.ted&&q.ted.pid===tp.pid)||incT.players.find(q=>samePlayer(q.name,tp.name));let isNew=false;
      if(!p){const ex=src&&((src.players||[]).find(q=>q.ted&&q.ted.pid===tp.pid)||(src.players||[]).find(q=>samePlayer(q.name,tp.name)));
        const elsewhere=!ex&&!natImp&&!incT._asNew&&pidIndex.get(tp.pid);
        if(ex)p=clone(ex);else if(elsewhere){if(!o.tedFull){stats.tedElsewhere=(stats.tedElsewhere||0)+1;continue}p=clone(elsewhere.p)}
        else{if(!o.addPlayers&&src)continue;p=tedPlayerToStudio(tp,P.team.teamId);isNew=true}
        incT.players.push(p)}
      if(!isNew){const force=replace;const fv=(k,v)=>{if(v==null||v===''||v===0)return;if(force||p[k]===''||p[k]==null)p[k]=v};
        fv('shirtName',tp.shirtName);fv('number',tp.number);fv('age',tp.age);fv('height',tp.height);fv('weight',tp.weight);
        if(force||unrated(p)){Object.assign(p.attrs,tp.attrs);Object.assign(p,{pos:tp.pos,foot:tp.foot,wfUsage:tp.wfUsage,wfAcc:tp.wfAcc,form:tp.form,injury:tp.injury,style:tp.style,skills:tp.skills.slice(),comStyles:tp.comStyles.slice(),playables:Object.assign({},tp.playables),src:'ted'})}
        p.ted={pid:tp.pid,team:P.team.teamId,slot:tp.slot};if(!+p.gameId||isEditId(p.gameId))p.gameId=tp.pid;normPlayer(p);stats.players++}
      else stats.newPlayers++}
    if(o.tedFull&&src){const keep=new Set(P.players.map(q=>q.pid));(src.players||[]).forEach(q=>{if(q.ted&&q.ted.team===P.team.teamId&&!keep.has(q.ted.pid))stats.tedLeft=(stats.tedLeft||0)+1})}
    // the emblem named inside the file, when that PNG came with the pack
    const em=P.team.emblemFile&&impNamed(P.team.emblemFile,x.path);
    if(em&&(replace||!incT.emblem)){try{const rec=await addImageFromBlob(em.blob,'emblem',em.name);incT.emblem=rec.id;em.on=false;stats.images++}catch(e){}}
    const mp=P.team.managerFile&&impNamed(P.team.managerFile,x.path);
    if(mp&&mp.on!==false&&(replace||!incT.managerPhoto)){try{const rec=await addImageFromBlob(mp.blob,'manager',mp.name);incT.managerPhoto=rec.id;mp.on=false;stats.images++}catch(e){}}
    // a new team's kits named in its file come with it (an existing team's are matched to its kit slots on the list)
    if(!tm)for(let k=0;k<(P.team.kitFiles||[]).length;k++){const kf=P.team.kitFiles[k];const im=kf&&impNamed(kf,x.path);const slot=OF_KIT_SLOT[k];if(!im||!slot)continue;
      try{const rec=await addImageFromBlob(im.blob,'kit',im.name);let kt=(incT.kits||[]).find(z=>z.slot===slot);if(!kt){kt=teamKit(incT,slot);(incT.kits=incT.kits||[]).push(kt)}kt.img=rec.id;im.on=false;stats.images++}catch(e){}}
    await null}
}
// images named inside the imported game files go to that team or competition
function tedLinkImages(){const st=impState();
  const link=(file,kind,owner,slot,label,from)=>{const im=impNamed(file,from);if(!im)return;im.kind=kind;im.byFile=true;
    if(owner){im.target=kind+':'+owner.id;im.on=!hasRealImg(owner[slot])}else{im.target='';im.note='used by '+label}};
  (st.teds||[]).forEach(x=>{const t=x.target&&x.target!=='new'?S.teams[x.target]:null;link(x.parsed.team.emblemFile,'emblem',t,'emblem',x.parsed.team.name,x.path);link(x.parsed.team.managerFile,'manager',t,'managerPhoto',x.parsed.team.name+' (manager)',x.path)});
  (st.ceds||[]).forEach(x=>{const c=x.target&&x.target!=='new'?S.comps[x.target]:null;link(x.parsed.emblemFile,'comp',c,'emblem',x.parsed.name,x.path)})}

/* ================= v2: rating calibration ================= */
// Least-squares line per ability, fitted on players found both in an EA FC sheet and in real PES 2021 team files.
function fitLine(xs,ys){const n=xs.length;if(n<8)return null;const mx=xs.reduce((a,b)=>a+b,0)/n,my=ys.reduce((a,b)=>a+b,0)/n;let sxy=0,sxx=0;
  for(let i=0;i<n;i++){sxy+=(xs[i]-mx)*(ys[i]-my);sxx+=(xs[i]-mx)**2}if(!sxx)return null;const a=sxy/sxx;const b=my-a*mx;
  let se=0;for(let i=0;i<n;i++)se+=(ys[i]-(a*xs[i]+b))**2;return{a:+a.toFixed(4),b:+b.toFixed(3),n,rmse:+Math.sqrt(se/n).toFixed(2)}}
function calibrateFrom(tbl){
  const truth=[];Object.values(S.teams).forEach(t=>(t.players||[]).forEach(p=>{if(p.src==='ted')truth.push({p,t})}));
  if(!truth.length)return{error:'Import some PES team files (.ted) first: their ratings are the reference.'};
  const byName=new Map();truth.forEach(x=>{const k=norm(x.p.name);byName.set(k,byName.has(k)?null:x)});
  const pairs=[];const ea=tbl.fmt==='EA FC';
  tbl.rows.forEach(r=>{const g=k=>tbl.map[k]>=0?String(r[tbl.map[k]]??'').trim():'';const nm=g('name');if(!nm)return;let hit=byName.get(norm(nm));
    if(!hit){hit=truth.find(x=>samePlayer(x.p.name,nm))||null}if(!hit)return;pairs.push({r,p:hit.p})});
  if(pairs.length<8)return{error:'Only '+pairs.length+' players matched your PES data; at least 8 are needed.'};
  const out={attrs:{},n:pairs.length,at:Date.now(),source:tbl.name};
  Object.entries(tbl.map.attrs||{}).forEach(([k,a])=>{const xs=[],ys=[];pairs.forEach(({r,p})=>{const vals=a.cols.map(i=>cellNum(r[i])).filter(v=>v!=null);if(!vals.length)return;
    xs.push(vals.reduce((x,y)=>x+y,0)/vals.length);ys.push(p.attrs[k])});const f=fitLine(xs,ys);if(f&&f.a>0.2&&f.a<2)out.attrs[k]=f});
  if(tbl.map.ovr>=0){const xs=[],ys=[];pairs.forEach(({r,p})=>{const v=cellNum(r[tbl.map.ovr]);if(v){xs.push(v);ys.push(ovr(p))}});const f=fitLine(xs,ys);if(f)out.ovr=f}
  if(tbl.map.value>=0){const xs=[],ys=[];pairs.forEach(({r,p})=>{const v=cellNum(r[tbl.map.value]);if(v>1000){xs.push(Math.log10(v));ys.push(ovr(p))}});const f=fitLine(xs,ys);if(f)out.value=f}
  out.fmt=tbl.fmt;return out}
const _ovrFromEAOrig=ovrFromEA,_valueToOvrOrig=valueToOvr;
function calibAttr(k,v){const c=S.settings.calib&&S.settings.calib.attrs&&S.settings.calib.attrs[k];return c?clamp(Math.round(c.a*v+c.b),40,99):eaToPes(v)}
ovrFromEA=v=>{const c=S.settings.calib&&S.settings.calib.ovr;return c?clamp(Math.round(c.a*v+c.b),40,99):_ovrFromEAOrig(v)};
valueToOvr=(v,age)=>{const c=S.settings.calib&&S.settings.calib.value;if(c&&+v>1000){let o=c.a*Math.log10(+v)+c.b;if(age>28)o+=(age-28)*0.6;return clamp(Math.round(o),48,92)}return _valueToOvrOrig(v,age)};
ACT.impCalib=async el=>{const t=impState().tables.find(x=>x.id===el.dataset.t);const r=calibrateFrom(t);if(r.error){toast(r.error,'err');return}
  const ks=Object.keys(r.attrs).length;const avg=ks?(Object.values(r.attrs).reduce((a,b)=>a+b.rmse,0)/ks).toFixed(1):'–';
  if(!await ask('Use this calibration?',`Matched <b>${r.n}</b> players between <b>${esc(t.name)}</b> and your PES team files. Fitted ${ks} abilities (average error ±${avg})${r.ovr?', overall':''}${r.value?', market value':''}. New imports will convert with these lines.`,'Use it'))return;
  S.settings.calib=r;saveSettings();impRefreshStats();toast('Calibration saved','ok');rerender()};
ACT.calibReset=()=>{S.settings.calib=null;saveSettings();toast('Back to the default conversion','ok');rerender()};

/* ================= v2: saved import presets ================= */
const tblSig=headers=>headers.map(h=>norm(h)).join('|');
function presetApply(t){const p=(S.settings.importPresets||{})[tblSig(t.headers)];if(!p)return;
  Object.assign(t.map,p.map,{attrs:p.map.attrs||t.map.attrs});t.kind=p.kind||t.kind;t.on=t.kind!=='unknown';t.preset=p.savedAt}
function presetSave(t){const all=S.settings.importPresets||(S.settings.importPresets={});all[tblSig(t.headers)]={map:clone(t.map),kind:t.kind,name:t.name,savedAt:Date.now()};
  const ks=Object.keys(all);if(ks.length>40)ks.sort((a,b)=>all[a].savedAt-all[b].savedAt).slice(0,ks.length-40).forEach(k=>delete all[k])}
ACT.presetForget=el=>{const t=impState().tables.find(x=>x.id===el.dataset.t);delete (S.settings.importPresets||{})[tblSig(t.headers)];saveSettings();const d=detectMap(t.headers);Object.assign(t,{map:d.map,kind:d.kind,preset:null});t.stats=null;rerender()};

/* ================= v2: .ted files on the Import page ================= */
function tedGuessTarget(P){// a generated file's ID is the studio's choice: it only identifies a team when the names agree too
  const byId=Object.values(S.teds).find(t=>t.tedTeamId===P.team.teamId&&(!t.generated||(S.teams[t.id]&&strictName(S.teams[t.id].name,P.team.name)>=0.85)));if(byId&&S.teams[byId.id])return byId.id;const m=matchTeam(P.team.name);return m?m.id:'new'}
async function impAddTed(blob,path){const st=impState();st.teds=st.teds||[];const u8=new Uint8Array(await blob.arrayBuffer());
  if(u8.length===14760)throw new Error('this is a PES 2020 team file; only PES 2021 files (14,820 bytes) are supported');
  if(GF.type(u8)!=='ted'||!(await GF.verify(u8)).hashOK)throw new Error('the file is damaged or not a team file (checksum does not match)');
  const P=TED.parse(u8);if(!P.team.name&&!P.players.length)throw new Error('empty team file');
  st.teds.push({id:uid(),name:path.split('/').pop(),path,parsed:P,b64:TED.b64(u8),target:tedGuessTarget(P),on:true})}
CH.impTedComp=el=>{impState().tedComp=el.value;impState().teds.forEach(x=>x.compId=el.value)};

/* ================= Partial Export: its settings and the Update Sheet (the files are planned by ofPlan: pxPlan in app-option-file.js) ================= */
const SLOTCODE={'1st':'H','2nd':'A','3rd':'T','GK 1st':'GKH','GK 2nd':'GKA'};
function compCode(id){const c=S.comps[id];if(!c)return'XX';const s=(c.short||c.name.split(/\s+/).map(w=>w[0]).join('')).toUpperCase().replace(/[^A-Z0-9]/g,'');return (s||'XX').slice(0,4)}
function ensureExp(){const E=S.ui.exp;if(!E.sheetMode)E.sheetMode='auto';if(E.parts.ted==null)E.parts.ted=true;if(E.parts.ced==null)E.parts.ced=true;return E}
CH.expSheet=el=>{ensureExp().sheetMode=el.value;setTimeout(rerender,0)};
function buildSheet(teams,comps,where,d,x={}){
  const css=`body{font:15px/1.45 system-ui,sans-serif;margin:0;background:#f4f6fa;color:#111}main{max-width:1000px;margin:auto;padding:20px}h1{font-size:26px;margin:0 0 4px}h2{margin:28px 0 8px;font-size:21px;border-bottom:3px solid #2e9bff;padding-bottom:4px}h3{margin:16px 0 6px;font-size:14px;text-transform:uppercase;letter-spacing:.05em;color:#445}
  table{border-collapse:collapse;width:100%;background:#fff;font-variant-numeric:tabular-nums;font-size:14px}td,th{border:1px solid #d9dee8;padding:4px 6px;text-align:left}th{background:#eef2f8;font-size:12px;text-transform:uppercase}
  .sw{display:inline-block;width:14px;height:14px;border:1px solid #888;border-radius:3px;vertical-align:-2px}.box{background:#fff;border:1px solid #d9dee8;border-radius:8px;padding:12px;margin:8px 0}.chg{color:#0a7d4f}.neg{color:#c0293b}.tag{font-size:11px;font-weight:700;background:#e5f0ff;color:#1356a8;border-radius:4px;padding:1px 6px}
  label{display:flex;gap:8px;align-items:flex-start;padding:3px 0}input[type=checkbox]{width:20px;height:20px;flex:none;margin-top:1px}.muted{color:#667}.toc a{margin-right:10px}
  .bar{position:sticky;top:0;background:#111c2b;color:#fff;padding:10px 20px;display:flex;gap:12px;align-items:center;z-index:2}.bar button{font:inherit;padding:6px 12px;border-radius:6px;border:0;cursor:pointer}
  body.hide-done label.done{display:none}@media print{.bar{display:none}h2{break-before:page}label.done{display:flex!important}}`;
  const ti=x.tedInfo||[];const tedTeams=new Set(ti.map(t=>t.team));const menu=s=>`<span class="muted">${s}</span>`;
  const chk=(txt)=>`<label><input type="checkbox"> <span>${txt}</span></label>`;
  const tdiff=t=>{if(!d)return null;const pl=d.players.filter(z=>(z.tA&&z.tA.id===t.id)||(z.tB&&z.tB.id===t.id));const tf=d.teams.find(z=>z.id===t.id);return{pl,tf}};
  const teamBlock=t=>{const m=t.manager||{};const viaTed=tedTeams.has(t.name);const ch=tdiff(t);const ps=(t.players||[]).slice().sort((a,b)=>POS.indexOf(a.pos)-POS.indexOf(b.pos)||ovr(b)-ovr(a));
    if(ch&&!ch.pl.length&&!ch.tf&&!where.some(w=>w.what.includes(t.name)))return '';
    const imgs=where.filter(w=>w.what.includes(t.name));
    let body=`<h3>1 · Team info ${menu('Edit → Teams → '+esc(inGameTeam(t)||t.name))}</h3>`;
    if(viaTed)body+=`<p class="muted">Name, players, numbers and ratings come from the team file. Check them, then continue with strips and images.</p>`;
    else if(ch&&ch.tf&&ch.tf.fields)body+=ch.tf.fields.filter(f=>!['kits','emblem','managerPhoto','notes'].includes(f.k)).map(f=>chk(`${esc(LABEL[f.k]||f.k)}: ${esc(sheetVal(f.k,f.from))} → <b>${esc(sheetVal(f.k,f.to))}</b>`)).join('')||'<p class="muted">No changes.</p>';
    else body+=`<table><tr><th>Name</th><td><b>${esc(t.name)}</b> (${esc(t.short)})</td><th>Stadium</th><td>${esc(t.stadium)}</td></tr><tr><th>Manager</th><td>${esc(m.name)} ${m.nat?'('+esc(m.nat)+')':''}</td><th>Formation</th><td>${esc(t.formation)} · ${esc(t.playstyle)}</td></tr></table>`;
    body+=`<h3>2 · Emblem &amp; strips ${menu('Edit → Teams → Emblem / Strip')}</h3>`+(imgs.map(w=>chk(`<code>${esc(w.file.split('/').pop())}</code> → ${esc(w.what)}`)).join('')||'<p class="muted">No images for this team.</p>');
    body+=`<table><tr><th>Kit</th><th>Shirt</th><th>2nd</th><th>Shorts</th><th>Socks</th><th>Numbers</th><th>Collar</th><th>Sponsor</th></tr>${(t.kits||[]).map(k=>`<tr><td>${esc(k.slot)}</td>${['shirt','second','shorts','socks','numberColor'].map(c=>`<td><span class="sw" style="background:${esc(hexOr(k[c],'#fff'))}"></span> ${esc(k[c])}</td>`).join('')}<td>${esc(k.collar)}</td><td>${esc(k.sponsor)}</td></tr>`).join('')}</table>`;
    if(!viaTed){body+=`<h3>3 · Players ${menu('Edit → Players / Teams → Team')}</h3>`;
      if(ch){body+=ch.pl.map(z=>z.type==='added'&&z.tB.id===t.id?chk(`<span class="chg">Add</span> <b>${esc(z.p.name)}</b> (${esc(z.p.pos)}, OVR ${ovr(z.p)}, no. ${esc(z.p.number)})`):z.type==='removed'?chk(`<span class="neg">Remove</span> <b>${esc(z.p.name)}</b>`):z.type==='moved'?chk(`${z.tB.id===t.id?'<span class="chg">Sign</span>':'<span class="neg">Transfer out</span>'} <b>${esc(z.p.name)}</b> ${esc(z.tA.name)} → ${esc(z.tB.name)}`):z.tB&&z.tB.id===t.id?chk(`<b>${esc(z.p.name)}</b>: ${z.fields.filter(f=>!['ted','src'].includes(f.k)).map(f=>`${esc(LABEL[f.k]||f.k)} ${esc(sheetVal(f.k,f.from))}→<b>${esc(sheetVal(f.k,f.to))}</b>`).join(', ')}`):'').join('')||'<p class="muted">No player changes.</p>'}
      else body+=`<table><tr><th>✓</th><th>#</th><th>Name</th><th>Pos</th><th>Age</th><th>OVR</th><th>Key ratings</th></tr>${ps.map(p=>`<tr><td><input type="checkbox"></td><td>${esc(p.number)}</td><td><b>${esc(p.name)}</b><br><span class="muted">${esc(p.shirtName)}</span></td><td>${esc(p.pos)}</td><td>${esc(p.age)}</td><td><b>${ovr(p)}</b></td><td style="font-size:12px">${ATTRS.filter(a=>p.pos==='GK'?a[2]==='gk':a[2]!=='gk').map(a=>`${a[1].replace('Awareness','Aw.').replace('Physical ','')} ${p.attrs[a[0]]}`).join(' · ')} · WF ${p.wfUsage}/${p.wfAcc} · Form ${p.form} · Inj ${p.injury}${p.skills.length?' · '+esc(p.skills.join(', ')):''}</td></tr>`).join('')}</table>`}
    return `<section id="t-${t.id}"><h2>${esc(t.name)} <span class="muted" style="font-size:14px">${esc(compName(t.compId))}${viaTed?' · <span class="tag">team file</span>':''}</span></h2>${body}</section>`};
  const byComp={};teams.forEach(t=>{const k=compName(t.compId);(byComp[k]=byComp[k]||[]).push(t)});
  const teamHTML=Object.keys(byComp).sort().map(k=>{const inner=byComp[k].sort((a,b)=>a.name.localeCompare(b.name)).map(teamBlock).join('');return inner?`<h2 style="background:#111c2b;color:#fff;padding:8px 12px;border:0">${esc(k)}</h2>${inner}`:''}).join('');
  const typeOrder=[['emblem','Team Emblem'],['comp','Competition Emblem'],['kit','Strip'],['manager','Manager']];
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PES 2021 Update Sheet ${esc(S.settings.season)}</title><style>${css}</style></head><body>
  <div class="bar"><b>PES 2021 Update Sheet</b><span id="cnt"></span><span style="flex:1"></span><button onclick="document.body.classList.toggle('hide-done')">Hide done</button><button onclick="window.print()">Print / PDF</button></div><main>
  <p class="muted">Season ${esc(S.settings.season)} · ${teams.length} teams · ${comps.length} competitions · ${x.mode==='changes'?'changes since your baseline':'full data'} · made ${esc(new Date().toLocaleString())}. Ticks are kept on this device.</p>
  <h2>0 · Before you start</h2>${chk('Save your current edit data as a backup')}${chk('Replacing an older option file? Edit → Data Management → Delete Images')}${chk('All official Data Packs are installed')}
  ${ti.length?`<h2>1 · Import Team ${menu('Edit → Import/Export → Import Team')}</h2><p>Select files with Square, then <b>Detailed Settings</b>: tick <b>Overwrite image files of the same name</b> and <b>Apply player and squad data</b>. Team files are experimental: do one team first and check it.</p>
    ${(x.batches||[]).filter(b=>b.teds.length).map(b=>chk(`Batch ${b.n}${x.stages?' (STAGE'+b.n+')':''}: ${b.teds.map(f=>'<code>'+esc(f)+'</code>').join(' ')}`)).join('')}`:''}
  <h2>${ti.length?2:1} · Import Images ${menu('Edit → Import/Export → Import Images')}</h2>${typeOrder.map(([k,l])=>{const ws=where.filter(w=>w.kind===k);if(!ws.length)return'';const files=[...new Set(ws.map(w=>w.file.split('/').pop()))];return chk(`<b>${l}</b>: ${files.length} file${files.length>1?'s':''} (${esc(files[0])}${files.length>1?' … '+esc(files[files.length-1]):''})`)}).join('')||'<p class="muted">No images.</p>'}
  ${comps.length?`<h2>${ti.length?3:2} · Competitions ${menu('Edit → Competitions')}</h2><table><tr><th>✓</th><th>In-game slot</th><th>New name</th><th>Emblem</th><th>Teams</th></tr>${comps.map(c=>`<tr><td><input type="checkbox"></td><td>${esc(inGameComp(c)||'—')}</td><td><b>${esc(c.name)}</b> (${esc(c.short)})</td><td>${esc(((where.find(w=>w.kind==='comp'&&w.what.includes(inGameComp(c)||c.name))||{}).file||'').split('/').pop())}</td><td class="muted" style="font-size:12px">${esc((c.type==='Cup'&&(c.teams||[]).length?(c.teams||[]).map(id=>S.teams[id]&&S.teams[id].name).filter(Boolean):teamsArr().filter(t=>t.compId===c.id).map(t=>t.name)).join(', '))}</td></tr>`).join('')}</table>`:''}
  <h2>${ti.length?4:3} · Teams</h2><p class="toc">${teams.map(t=>`<a href="#t-${t.id}">${esc(t.short||t.name)}</a>`).join('')}</p>${teamHTML||'<p class="muted">No team changes.</p>'}
  </main><script>try{const K='pes21sheet:'+document.title;const st=JSON.parse(localStorage.getItem(K)||'{}');const cs=[...document.querySelectorAll('input[type=checkbox]')];const upd=()=>{document.getElementById('cnt').textContent=cs.filter(c=>c.checked).length+' of '+cs.length+' done'};
   cs.forEach((c,i)=>{c.checked=!!st[i];const l=c.closest('label');if(l)l.classList.toggle('done',c.checked);c.addEventListener('change',()=>{st[i]=c.checked;if(l)l.classList.toggle('done',c.checked);localStorage.setItem(K,JSON.stringify(st));upd()})});upd()}catch(e){}<\/script></body></html>`;
}
