// PES 2021 Option Studio: the settings a kit maker writes on a kit sheet, read on their own after every install.
// The parts are one program in one global scope, loaded in order by index.html.
"use strict";
/* ================= Kit sheets: the game's colour setup and collar, read from every kit image =================
   The user, 2026-11-28: "automatically use and update the color code code in each image when available into the kit color
   setup in the settings for each kit during installation."

   A kit sheet carries the kit's settings for the game's Edit mode as printed text: the collar type, and colours on the
   game's 0 to 63 scale. Kit Man Cal's lettering ("JERSEY: (R) n, (G) n, (B) n") is read by kitCodes (app-images.js). Other
   makers write "COLLAR 6 (PC)" and "41/02/09" beside a swatch, or "56/56/56 - shirt": those are read here with the free
   text reader Tesseract (vendor/tesseract, loaded only when a sheet needs it; nothing leaves the browser).

   Never guessed: the strip is read three times, each prepared differently, and a number is kept only when two readings
   agree. Colours with a label (shirt, jersey, shorts) go to that part. Colours without one are kept in the order written,
   and the first two are taken as shirt and shorts (codes.order says so, and the kit card says so too), but only when no
   reading saw a colour the others did not: otherwise they are listed and not placed (codes.unsure).

   When: on its own, as ONE job (kitCodes) for the whole set, which says how far it is (jobProg: "120 of 1,400 kit sheets"
   on its tab of Process and Review; the user, 8 December 2026: "make it show the progress of the whole set at once"), for
   every kit whose image has not been read yet (k.codesFor is the image the
   codes were read from). So a kit is read after any install that gives it an image (Add to Option file, Import Option
   File, Live update, the kit store, an upload), and again when its image changes. Numbers typed by hand on the kit card
   (k.codesBy 'hand') are never replaced. Reading saves the kit only: no history entry, nothing in a game file
   (docs/GAME_TESTS.md 33: where a team file holds the shorts colour and the collar is not known; the shirt colour is the
   strip's base colour and is offered beside it on the kit card, never taken by itself). */
const KC_SAVE=20;/* sheets read between saves: a reload loses at most these, and the job carries on with what is left */let KC_W=null,KC_OFF='',KC_T=0,KC_OFF_AT=0,KC_FAILS=0;
async function kcWorker(){if(KC_W)return KC_W;
  if(!window.Tesseract)await new Promise((res,rej)=>{const s=document.createElement('script');s.src='vendor/tesseract/tesseract.min.js';s.onload=res;s.onerror=()=>rej(new Error('the text reader could not be loaded'));document.head.appendChild(s)});
  const u=p=>new URL('vendor/tesseract/'+p,location.href).href;
  const w=await window.Tesseract.createWorker('eng',1,{workerPath:u('worker.min.js'),corePath:u('tesseract-core-simd-lstm.wasm.js'),langPath:u('').replace(/\/$/,''),workerBlobURL:false,gzip:true});
  await w.setParameters({tessedit_pageseg_mode:'6'});return KC_W=w}
async function kcWorkerEnd(){const w=KC_W;KC_W=null;if(w)try{await w.terminate()}catch(e){}}
// the part of the sheet the makers write on (bottom, left and middle), enlarged; grey = stretched to full contrast
function kcStrip(cv,scale,grey){const sw=1300,sh=208,c=document.createElement('canvas');c.width=Math.round(sw*scale);c.height=Math.round(sh*scale);const x=c.getContext('2d',{willReadFrequently:true});
  x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(cv,0,1840,sw,sh,0,0,c.width,c.height);
  if(grey){const d=x.getImageData(0,0,c.width,c.height),a=d.data,n=a.length/4,H=new Uint32Array(256),L=new Uint8Array(n);for(let i=0;i<n;i++){const v=(a[i*4]*299+a[i*4+1]*587+a[i*4+2]*114)/1000|0;L[i]=v;H[v]++}
    let lo=0,hi=255,s=0;for(let v=0;v<256;v++){s+=H[v];if(s>=n*.01){lo=v;break}}s=0;for(let v=255;v>=0;v--){s+=H[v];if(s>=n*.01){hi=v;break}}const k=255/Math.max(1,hi-lo);
    for(let i=0;i<n;i++){const v=Math.max(0,Math.min(255,(L[i]-lo)*k));a[i*4]=a[i*4+1]=a[i*4+2]=v;a[i*4+3]=255}x.putImageData(d,0,0)}
  return c}
// what one reading says: the collar number and where the word stands, and every "n/n/n" with its label and its place
function kcParse(data,scale){const txt=String(data&&data.text||''),W=(data&&data.words)||[],o={collar:null,cx:null,tri:[]};
  const c=txt.match(/C[O0]LLAR[^\dA-Za-z\n]{0,4}(\d{1,3})\b/i);if(c&&+c[1]>=1){o.collar=+c[1];const w=W.find(w=>/^C[O0]LLAR/i.test(w.text||''));if(w&&w.bbox)o.cx=w.bbox.x0/scale}
  const re=/(?<!\d)(\d{1,2})\/(\d{1,2})\/(\d{1,2})(?!\d)(?:[ \t]*-[ \t]*(shirt|jersey|shorts?))?/gi;let m;const used=new Set();
  while((m=re.exec(txt))){const v=[+m[1],+m[2],+m[3]];if(!v.every(n=>n<=63))continue;const raw=m[1]+'/'+m[2]+'/'+m[3],w=W.find(w=>!used.has(w)&&String(w.text||'').includes(raw));if(w)used.add(w);
    o.tri.push({v,x:w&&w.bbox?(w.bbox.x0+Math.max(0,String(w.text).indexOf(raw))*(w.bbox.x1-w.bbox.x0)/Math.max(1,String(w.text).length))/scale:null,lab:m[4]?(/^short/i.test(m[4])?'shorts':'jersey'):''})}return o}
// three readings of the strip; kept: what two of them agree on. Returns {jersey, shorts, collar, colours, order|unsure} or null
async function kcText(cv){const w=await kcWorker();const read=async(scale,grey)=>kcParse((await w.recognize(kcStrip(cv,scale,grey))).data,scale);
  const A=await read(2,true);if(A.collar==null&&!A.tri.length)return null;const R=[A,await read(2,false),await read(3,true)];
  const cc={};R.forEach(r=>{if(r.collar!=null)cc[r.collar]=(cc[r.collar]||0)+1});const collar=+(Object.keys(cc).find(k=>cc[k]>=2)||0)||null;
  const key=t=>t.v.join('/'),n={},lab={};R.forEach(r=>new Set(r.tri.map(key)).forEach(k=>n[k]=(n[k]||0)+1));R.forEach(r=>r.tri.forEach(t=>{if(t.lab&&!lab[key(t)])lab[key(t)]=t.lab}));
  const from=R.map(r=>({r,T:r.tri.filter(t=>n[key(t)]>=2)})).sort((a,b)=>b.T.length-a.T.length)[0],best=from.T;const o={jersey:null,shorts:null,collar,colours:best.map(t=>t.v)};
  best.forEach(t=>{const l=t.lab||lab[key(t)];if(l&&!o[l])o[l]=t.v});
  /* colours without a label are placed by their order (first the shirt, then the shorts) only when the list is surely whole:
     no reading saw a colour the others did not, and the first one stands where the makers start their list, just right of
     the start of the word COLLAR (a first colour that was missed would shift every place). Otherwise they are only listed. */
  if(!o.jersey&&!o.shorts&&o.colours.length){const cx=from.r.cx,x=best[0].x;
    if(R.every(r=>r.tri.length<=best.length)&&cx!=null&&x!=null&&x>=cx-10&&x<=cx+110){o.jersey=o.colours[0];if(o.colours[1])o.shorts=o.colours[1];o.order=true}else o.unsure=true}
  if(!o.colours.length)delete o.colours;return o.jersey||o.shorts||o.collar||o.colours?o:null}
// a sheet's codes: Kit Man Cal's lettering first; the text reader for what that leaves open
// When the text reader fails (its files did not load, its worker stopped) it is tried again without a reload: after 30 seconds, then
// 1, 2, 4, 8 and 10 minutes (KC_TRIES tries on a timer; after those, whenever a kit sheet next asks and 10 minutes have passed).
// The stopped worker is dropped, so a try starts a new one. A sheet that needed the reader while it was off is not marked as read.
const KC_TRIES=6,kcWait=()=>Math.min(600000,30000*Math.pow(2,Math.max(0,KC_FAILS-1))),kcRetryIn=()=>KC_OFF?Math.max(0,KC_OFF_AT+kcWait()-Date.now()):0;
const kcWaitText=()=>{const s=Math.ceil(kcRetryIn()/1000);return s<=0?'now':s<90?s+' seconds':Math.round(s/60)+' minutes'};
// {cd, full}: full is false when the sheet needed the text reader and the reader was not available
async function kcCodesX(cv){const a=kitCodes(cv);if(a&&a.jersey&&a.shorts&&a.collar)return{cd:a,full:true};
  if(KC_OFF){if(kcRetryIn()>0)return{cd:a,full:false};KC_OFF=''}
  let b=null;try{b=await kcText(cv);KC_FAILS=0}catch(e){KC_OFF=(e&&e.message)||'the text reader failed';KC_OFF_AT=Date.now();KC_FAILS++;console.warn('kit codes',e);kcWorkerEnd();return{cd:a,full:false}}
  return{cd:kcJoin(a,b),full:true}}
async function kcCodes(cv){return(await kcCodesX(cv)).cd}
function kcJoin(a,b){
  if(!a)return b;if(!b)return a;const o={jersey:a.jersey||b.jersey,shorts:a.shorts||b.shorts,collar:a.collar||b.collar};if(b.colours)o.colours=b.colours;if(b.order&&!a.jersey&&!a.shorts)o.order=true;if(b.unsure&&!o.jersey&&!o.shorts)o.unsure=true;return o}
// the codes of a stored image (null: none written on it; undefined: the image could not be opened)
async function kcRead(imgId){const r=await kcReadX(imgId);return r&&r.cd}
// the same with whether the reading is complete: {cd, full}, or undefined when the image could not be opened
async function kcReadX(imgId){const rec=S.images[imgId];if(!rec)return undefined;const b=await Store.getBlob(rec.ref);if(!b)return undefined;let bm;try{bm=await createImageBitmap(b)}catch(e){return undefined}
  const c=document.createElement('canvas');c.width=c.height=2048;c.getContext('2d',{willReadFrequently:true}).drawImage(bm,0,0,2048,2048);if(bm.close)bm.close();return kcCodesX(c)}
/* The sheet's shorts colour goes into the team's file by itself (the user, 10 December 2026: "make the app look for shorts color in
   the images and record it when it updates the team kits", and, asked whether it should be written by itself, "Yes, write it
   itself"). Once per kit picture (k.shortsFor), in the same job: kgShortsAuto (app-team-detail.js) sets team.det.shorts for the
   kit's strip, unless the game keeps the team's strips or you set the shorts colour yourself. A kit already read is not read
   again for this: only its recorded colour is used. */
const kcDue=k=>!!(k&&k.img&&S.images[k.img]&&(k.codesFor!==k.img||(k.shortsFor!==k.img&&k.codes&&k.codes.shorts&&!k.codes.unsure)||(k.baseFor!==k.img&&k.codes&&k.codes.jersey&&!k.codes.unsure)));
const kcPending=()=>{const out=[];Object.values(S.teams).forEach(t=>(t.kits||[]).forEach((k,i)=>{if(kcDue(k))out.push([t.id,i])}));return out};
const kcJob=()=>jobsArr().find(j=>j.type==='kitCodes'&&(j.status==='queued'||j.status==='running'));
// saved without a history entry: what is read is the image's own text, not an edit
const kcSave=t=>{S.teams[t.id]=t;Store.put('teams',t)};
function kcSoon(ms){clearTimeout(KC_T);KC_T=setTimeout(()=>{try{if(kcJob())return;const n=kcPending().length;if(!n)return;
  // the reader is off: wait for its next try (the timer is set again here, so a save in between never loses it)
  if(KC_OFF&&kcRetryIn()>0){if(KC_FAILS<=KC_TRIES)kcSoon(kcRetryIn()+500);return}
  queueAdd([{type:'kitCodes',label:'Kit settings written on the kit sheets ('+n+' kit'+(n===1?'':'s')+')'}])}catch(e){console.warn('kit codes',e)}},ms==null?4000:ms)}
JOB_RUN.kitCodes=async(j,signal)=>{const P=kcPending();if(!P.length){aiLog('  No kit sheet left to read');return}const part=P;progSetTotal(part.length);let step=0;jobProg(j,0,part.length,'kit sheets');
  const seen=new Map(),touched=new Map();let got=0,bad=0,off=false,shortsN=0,baseN=0;aiLog('Reading the settings written on '+part.length+' kit sheet'+(part.length===1?'':'s')+'…');
  // the check is background work: when another task is waiting in its queue it stops here, lets it run, and is queued again for what is left
  const waiting=()=>jobsArr().some(o=>o.id!==j.id&&o.status==='queued'&&o.type!=='kitCodes'&&laneOf(o)===laneOf(j));let gave=false;
  try{for(const [tid,i] of part){if(signal&&signal.aborted)break;if(step&&waiting()){gave=true;break}const t=S.teams[tid],k=t&&t.kits&&t.kits[i];if(!k||!k.img){progStep();jobProg(j,++step,part.length,'kit sheets');continue}const img=k.img;
      if(k.codesFor!==img){if(!seen.has(img)){let r;try{r=await kcReadX(img)}catch(e){r=undefined}
        // the text reader stopped on this sheet: the sheet stays waiting, and so does the rest, until the reader is tried again
        if(r&&!r.full){off=true;break}seen.set(img,r?r.cd:undefined)}const cd=seen.get(img);
      if(S.teams[tid]===t&&k.img===img){if(cd===undefined)bad++;else if(cd)got++;
        if(k.codesBy!=='hand'){if(cd)k.codes=cd;else if(!(k.codes&&k.codes.pic===img))delete k.codes}k.codesFor=img;touched.set(tid,t)}}
      if(S.teams[tid]===t&&k.img===img&&k.shortsFor!==img){try{if(await kgShortsAuto(t,k))shortsN++}catch(e){console.warn('shorts colour',e)}k.shortsFor=img;touched.set(tid,t)}
      if(S.teams[tid]===t&&k.img===img&&k.baseFor!==img){try{if(await kgBaseAuto(t,k))baseN++}catch(e){console.warn('base colour',e)}k.baseFor=img;touched.set(tid,t)}
      progStep();jobProg(j,++step,part.length,'kit sheets');if(step%KC_SAVE===0){touched.forEach(kcSave);touched.clear()}}}
  finally{touched.forEach(kcSave)}
  if(gave)aiLog('  '+step+' of '+part.length+' read; the rest waits for the task that was queued and is read after it');
  aiLog('  '+got+' of '+(gave||off?step:part.length)+' carry settings'+(bad?'; '+bad+' image'+(bad===1?'':'s')+' could not be opened':'')+(off?'. The text reader stopped ('+KC_OFF+'): '+(part.length-step)+' kit sheet'+(part.length-step===1?' is':'s are')+' left waiting; '+(KC_FAILS<=KC_TRIES?'it is tried again in '+kcWaitText()+', without a reload':'it is tried again when a kit sheet next asks for it'):''));
  if(shortsN)aiLog('  The shorts colour written on the sheet was set for '+shortsN+' kit'+(shortsN===1?'':'s')+': it is written into the team\'s file by the next export');
  if(baseN)aiLog('  The shirt colour written on the sheet was set as the base colour of '+baseN+' kit'+(baseN===1?'':'s')+': it is written into the team\'s file by the next export');
  if(signal&&signal.aborted)return;if(off){if(KC_FAILS<=KC_TRIES)kcSoon(kcRetryIn()+500);return}if(kcPending().length)kcSoon(gave?1500:300);else{kcWorkerEnd();if(S.ui.view==='teams'||S.ui.view==='studio')rerender()}};
{const _on=window.__onSaveTeam;window.__onSaveTeam=t=>{if(_on)_on(t);if(t&&(t.kits||[]).some(kcDue))kcSoon()}}
setTimeout(()=>{try{kcSoon(6000)}catch(e){}},4000);

/* ---- Health check: kits whose sheet carries no settings (the user, 8 December 2026: "kits that do not carry settings should
   show as suggestion in health check to update using Live update") ----
   A kit is listed when its sheet was read and nothing is written on it: it has a picture of its own, the picture is the one
   read (codesFor), no setting was kept and none was typed by hand. A sheet still waiting to be read is not listed, nor a
   kit the game shows as its own. Teams in the game only (a code, not a cup copy). The fix is Live update with the need
   kitsCodes: the kit store's sheet for that slot replaces the kit only when it carries the settings, and the change waits
   in Process and Review like every Live update result. */
const kcBare=k=>!!(k&&k.img&&hasRealImg(k.img)&&k.codesFor===k.img&&k.codesBy!=='hand'&&!(k.codes&&(k.codes.jersey||k.codes.shorts||k.codes.collar||k.codes.colours)));
const kcBareList=keepList(()=>teamsArr().filter(t=>!t.sameAs&&!t.noCode).map(t=>({t,kits:(t.kits||[]).filter(kcBare)})).filter(x=>x.kits.length));
const kcBareJob=id=>jobsArr().some(j=>(j.status==='queued'||j.status==='running')&&j.type==='freeArt'&&(j.opts||[]).includes('kitsCodes')&&(j.teamIds||[]).includes(id));
function kcBareHTML(L){if(!L.length)return kcPending().length?'<p class="why">The kit sheets are still being read.</p>':'<p class="why">Every kit sheet that was read carries its settings.</p>';
  return `<p class="why">A kit sheet can carry the kit's setup for the game's Edit mode, written at the bottom: shirt and shorts colours (0 to 63) and the collar number. Nothing is written on these sheets, so the setup has to be typed by hand. <b>Live update</b> looks in ${esc(KIT_ORDER_TEXT)} for a sheet of the same kit that carries the settings; a kit is replaced only by one that does, and the change waits in Process and Review. <b>Take colours from the picture</b> measures the shirt and shorts colours on the picture you have instead (not the collar). You can also type the numbers on the kit's card (Teams → the team → Kits).</p>
   <div class="hc-rows">${L.slice(0,300).map(x=>{const busy=kcBareJob(x.t.id);return hcRow('info',esc(x.t.name),`<span class="small">${hcPl(x.kits.length,'kit')} with no settings on the sheet: ${x.kits.map(k=>esc(kitLabel(x.t,k.slot))).join(', ')}</span>`,(busy?'<span class="tag t-upd">Live update queued</span>':`<button class="sm" data-act="kcLive" data-id="${esc(x.t.id)}">Live update</button>`)+` <button class="sm" data-act="kcPicTeam" data-id="${esc(x.t.id)}">Take colours from the picture</button>`,{subject:x.t.id})}).join('')}${L.length>300?hcMoreRow(L.length-300,''):''}</div>`}
function kcLiveQueue(L){if(!efAvailable()){toast('The kit store is reached through the site\'s server: open the studio from start.bat or the website.','err');return 0}
  const ts=L.map(x=>x.t).filter(t=>!kcBareJob(t.id));if(!ts.length){toast(L.length?'A Live update for these kits is already queued':'No kit sheet without settings','ok');return 0}
  const g=chunk(ts,10);queueAdd(g.map((x,i)=>({type:'freeArt',teamIds:x.map(t=>t.id),compIds:[],opts:['kitsCodes'],which:'missing',title:'Live update: kits with settings',label:ts.length===1?ts[0].name:hcPl(ts.length,'team')+(g.length>1?' '+(i+1)+'/'+g.length:'')})));
  toast('Queued the kits of '+(ts.length===1?ts[0].name:hcPl(ts.length,'team'))+'. A kit the kit store has with its settings waits in Process and Review.','ok');rerender();return ts.length}
ACT.kcLive=el=>{kcLiveQueue(kcBareList().filter(x=>x.t.id===el.dataset.id))};
ACT.kcLiveAll=async()=>{const L=kcBareList(),n=L.reduce((s,x)=>s+x.kits.length,0);if(!L.length){toast('No kit sheet without settings','ok');return}
  if(!await ask('Live update the kits with no settings?',hcPl(n,'kit')+' of '+hcPl(L.length,'team')+' '+(n===1?'has a sheet':'have sheets')+' with no settings written on '+(n===1?'it':'them')+'. The kit store is searched for each; a kit is replaced only by a sheet that carries the settings. A replaced kit is a new picture, which takes space in the game. Nothing changes until you accept the results in <b>Process and Review</b>.','Queue the Live update'))return;
  kcLiveQueue(L)};

/* ---- Colours measured from the picture, for a kit sheet with nothing written on it (the user, 12 December 2026: "add a feature
   for kits that do not have a written color code to collect the color codes from the image") ----
   The shirt colour is the commonest colour of the front and back of the shirt on the sheet, the shorts colour the commonest
   of the two shorts pieces (KIT_UV), each on the game's 0 to 63 scale. They are kept as the kit's settings with codes.pic =
   the picture they were measured on, so the kit card says they were measured and not written, and reading the sheet again
   keeps them while the picture is the same. The collar number cannot be measured. Only on a command (the kit card, the
   health check row, the header): never by itself, and never over numbers written on the sheet or typed by hand. From there
   they are used as written ones are: the strip's base colour and shorts follow (kgBaseAuto, kgShortsAuto). */
function kcPicCol(cv,regs){const N=48,c=document.createElement('canvas');c.width=N*regs.length;c.height=N;const x=c.getContext('2d',{willReadFrequently:true});
  regs.forEach((r,i)=>{const [X,Y,W,H]=KIT_UV[r];x.drawImage(cv,X+W*.15,Y+H*.15,W*.7,H*.7,i*N,0,N,N)});
  const d=x.getImageData(0,0,c.width,N).data,h=new Map();
  for(let i=0;i<d.length;i+=4){if(d[i+3]<200)continue;const k=(d[i]>>5)<<6|(d[i+1]>>5)<<3|(d[i+2]>>5);const e=h.get(k)||{n:0,r:0,g:0,b:0};e.n++;e.r+=d[i];e.g+=d[i+1];e.b+=d[i+2];h.set(k,e)}
  const top=[...h.values()].sort((a,b)=>b.n-a.n)[0];return top&&top.n>=N*N*regs.length*.1?[top.r,top.g,top.b].map(v=>Math.round(v/top.n*63/255)):null}
// {jersey, shorts, pic} of a stored kit picture; null when it has no clear colour; undefined when it could not be opened
async function kcPicRead(imgId){const rec=S.images[imgId];if(!rec)return undefined;const b=await Store.getBlob(rec.ref);if(!b)return undefined;let bm;try{bm=await createImageBitmap(b)}catch(e){return undefined}
  const c=document.createElement('canvas');c.width=c.height=2048;c.getContext('2d',{willReadFrequently:true}).drawImage(bm,0,0,2048,2048);if(bm.close)bm.close();
  const jersey=kcPicCol(c,['front','back']),shorts=kcPicCol(c,['shortsL','shortsR']);return jersey||shorts?{jersey,shorts,collar:null,pic:imgId}:null}
// Which kits a command may measure: 'bare' = nothing written on the sheet and nothing typed (the health check: only what is left);
// 'all' = every kit with a picture of its own, numbers typed by hand left alone (Tools for every team); 'one' = the kit whose button
// was pressed, whatever it holds. A collar number the kit already has stays: it cannot be measured.
const kcPicOk=(k,mode)=>mode==='bare'?kcBare(k):!!(k&&k.img&&hasRealImg(k.img)&&(mode==='one'||k.codesBy!=='hand'));
const kcPicList=mode=>Object.values(S.teams).filter(t=>!t.sameAs).map(t=>({t,kits:(t.kits||[]).filter(k=>kcPicOk(k,mode))})).filter(x=>x.kits.length);
// L: [{t, kits}]. Measures each, keeps the result in one undo step, then lets the kit job set the strips
async function kcPicTake(L,mode='bare'){const out=[];let bad=0,none=0;for(const x of L)for(const k of x.kits){if(!kcPicOk(k,mode))continue;let r;try{r=await kcPicRead(k.img)}catch(e){r=undefined}if(r===undefined)bad++;else if(!r)none++;else out.push([x.t,k,r])}
  if(out.length)histLabel('Kit colours measured from the picture ('+hcPl(out.length,'kit')+')','Edit',()=>{const T=new Set();out.forEach(([t,k,r])=>{if(!kcPicOk(k,mode)||k.img!==r.pic)return;r.collar=(k.codes&&k.codes.collar)||null;k.codes=r;delete k.codesBy;delete k.shortsFor;delete k.baseFor;T.add(t)});T.forEach(t=>saveTeam(t))});
  toast((out.length?'Measured the shirt and shorts colours of '+hcPl(out.length,'kit')+': they show under each kit, and the strip\'s base colour and shorts follow':'No colour was measured')+(none?'; '+hcPl(none,'picture')+' had no clear colour':'')+(bad?'; '+hcPl(bad,'picture')+' could not be opened':''),out.length?'ok':'err');
  if(out.length)kcSoon(0);rerender();return out.length}
ACT.kcPic=el=>{const t=S.teams[S.ui.teamId],k=t&&t.kits&&t.kits[+el.dataset.i];if(!k||!kcPicOk(k,'one'))return;S.ui.keepScroll=true;return kcPicTake([{t,kits:[k]}],'one')};
// Tools for every team: the kits with no colours, or all the kits (the user, 12 December 2026: "for all teams, make it read 124 (all
// that don't have) or All the kits")
ACT.kcPicTools=()=>{const B=kcPicList('bare'),A=kcPicList('all'),n=L=>L.reduce((s,x)=>s+x.kits.length,0);if(!n(A)){toast('No team has a kit picture to measure','');return}
  modal(`<div class="mhead"><h2>Take kit colours from the pictures</h2></div><p>The shirt colour is measured from the shirt on each kit picture and the shorts colour from the shorts: the commonest colour of each, on the game's 0 to 63 scale. They are kept as the kit's settings, marked as measured, and the strip's base colour and shorts follow them where the team's file carries its own strips, so those teams' files are written again by the next export. The collar number cannot be measured and stays as it is. Numbers typed by hand stay. One undo step.</p>
   <div class="grid" style="gap:8px"><button class="primary" data-act="kcPicGo" data-m="bare" ${n(B)?'':'disabled'}>Only the kits with no colours (${hcPl(n(B),'kit')})</button><button data-act="kcPicGo" data-m="all">All the kits (${hcPl(n(A),'kit')}): colours written on a sheet are replaced by measured ones</button></div><div class="row end" style="margin-top:12px"><button data-act="closeModal">Cancel</button></div>`)};
ACT.kcPicGo=el=>{const m=el.dataset.m==='all'?'all':'bare';closeModal();return kcPicTake(kcPicList(m),m)};
ACT.kcPicTeam=el=>kcPicTake(kcBareList().filter(x=>x.t.id===el.dataset.id));
ACT.kcPicAll=async()=>{const L=kcBareList(),n=L.reduce((s,x)=>s+x.kits.length,0);if(!L.length){toast('No kit sheet without settings','ok');return}
  if(!await ask('Take the colours from the pictures?',hcPl(n,'kit')+' of '+hcPl(L.length,'team')+' '+(n===1?'has':'have')+' nothing written on the sheet. The shirt colour is measured from the shirt on each picture and the shorts colour from the shorts: the commonest colour of each, on the game\'s 0 to 63 scale. They are kept as the kit\'s settings, marked as measured, and the strip\'s base colour and shorts follow them where the team\'s file carries its own strips, so those teams\' files are written again by the next export. The collar number cannot be measured. A colour you set yourself stays. One undo step.','Take the colours'))return;
  return kcPicTake(L)};

// ---- the kit card (Teams → a team → Kits): the colour setup in the game, filled from the sheet, open to typing
function kitSetupHTML(t,k,i){const c=k.codes||{},has=!!(c.jersey||c.shorts||c.collar||c.colours);const rest=c.colours?(c.order?c.colours.slice(2):c.unsure?c.colours:[]):[];
  const n=(f,j,v)=>`<input type="number" min="0" max="${f==='collar'?999:63}" step="1" data-ch="kcEdit" data-i="${i}" data-f="${f}" data-j="${j}" value="${v==null?'':v}" style="width:58px" aria-label="${f==='collar'?'Collar number':(f==='jersey'?'Shirt ':'Shorts ')+'RGB'[j]}">`;
  const sw=a=>`<span style="display:inline-block;width:14px;height:14px;border-radius:3px;border:1px solid var(--line);vertical-align:-3px;background:${a?kitCodeHex(a):'transparent'}"></span>`;
  const rgb=(f,lbl)=>{const a=c[f];return `<div class="row kc63" style="gap:6px;align-items:center;flex-wrap:nowrap">${pick63(a,(f==='jersey'?'Shirt':'Shorts')+' colour','',22,`data-ch="kcEdit" data-i="${i}" data-f="${f}"`)}<span style="width:52px">${lbl}</span>${[0,1,2].map(j=>n(f,j,a?a[j]:null)).join('')}</div>`};
  const src=k.codesBy==='hand'?'Typed by you; the sheet is not read over them.':c.pic?'Measured from the picture: the commonest colour of the shirt and of the shorts. Nothing is written on this kit sheet, and the collar number cannot be measured.':has?(c.unsure?'Read from the kit sheet. Its colours carry no label and not all of them could be read for sure, so they are listed here and not placed.':c.order?'Read from the kit sheet: it does not say which colour is which, so the first is taken as the shirt and the second as the shorts.':'Read from the kit sheet.')
    :!k.img?'A kit with a sheet is read on its own.':k.codesFor===k.img?'Nothing is written on this kit sheet.':'The sheet is waiting to be read.';
  return `<div class="small" style="margin-top:10px;border-top:1px solid var(--line);padding-top:8px"><b>Written on the kit sheet</b> <span class="muted">(its maker's setup for the game's Edit mode: shirt and shorts colour, 0 to 63, and the collar number; read again whenever the kit's picture changes)</span>
    <div class="grid" style="gap:6px;margin:6px 0">${rgb('jersey','Shirt')}${rgb('shorts','Shorts')}<div class="row" style="gap:6px;align-items:center;flex-wrap:nowrap"><span style="width:14px"></span><span style="width:52px">Collar</span>${n('collar',0,c.collar)}</div></div>
    <span class="muted">${src}</span>${rest.length?` <span class="muted">${c.unsure?'Written':'Also written'}: ${rest.map(a=>sw(a)+' '+a.join('/')).join(', ')}.</span>`:''}
    ${k.img&&(k.codesBy==='hand'||k.codesFor===k.img)?` <button class="sm ghost" data-act="kcAgain" data-i="${i}">Read the sheet again</button>`:''}${kcPicOk(k,'one')?` <button class="sm" data-act="kcPic" data-i="${i}" title="Measures the commonest colour of the shirt and of the shorts on this kit's picture and keeps them as its shirt and shorts numbers. This kit only.">Take the colours from the picture</button>`:''}</div>`}
CH.kcEdit=el=>{const t=S.teams[S.ui.teamId],k=t&&t.kits&&t.kits[+el.dataset.i];if(!k)return;const f=el.dataset.f,c=k.codes=Object.assign({jersey:null,shorts:null,collar:null},k.codes||{});
  /* the colour picker gives all three at once */if(el.classList.contains('pick63'))c[f]=hexTo63(el.value);else{
  const raw=String(el.value).trim(),v=raw===''?null:Math.max(0,Math.min(f==='collar'?999:63,Math.round(+raw)||0));
  if(f==='collar')c.collar=v||null;else{const a=(c[f]||[0,0,0]).slice();a[+el.dataset.j]=v==null?0:v;c[f]=v==null&&a.every(x=>!x)?null:a}}
  delete c.order;delete c.unsure;delete c.pic;if(!c.jersey&&!c.shorts&&!c.collar&&!c.colours){delete k.codes;delete k.codesBy}else k.codesBy='hand';if(f==='shorts')delete k.shortsFor;if(f==='jersey')delete k.baseFor;saveTeam(t);S.ui.keepScroll=true;rerender()};
/* Health check → More checks → Tools for every team → Read kit data from the images (the user, 12 December 2026: "in 'Tools for
   every team' add a command to read kits data from the images"): every kit picture of every team is read again, as one
   kitCodes job: the settings written on the sheet (shirt and shorts colour, collar number) and the shorts colour for the
   kit's strip. Numbers you typed by hand stay, and so does a shorts colour you set yourself (kgShortsAuto). */
ACT.kcAll=async()=>{const L=[];Object.values(S.teams).forEach(t=>(t.kits||[]).forEach(k=>{if(k&&k.img&&S.images[k.img])L.push([t,k])}));
  if(!L.length){toast('No team has a kit picture to read','');return}const nT=new Set(L.map(x=>x[0].id)).size,hand=L.filter(x=>x[1].codesBy==='hand').length;
  if(!await ask('Read kit data from the images?',`Every kit picture is read again: <b>${L.length}</b> kit${L.length===1?'':'s'} of <b>${nT}</b> team${nT===1?'':'s'}. The settings written on each sheet (shirt and shorts colour, collar number) are kept with the kit, and the shirt and shorts colours are set for the kit's strip (base colour and shorts) where the team's file carries its own strips. ${hand?hand+' kit'+(hand===1?' has':'s have')+' numbers typed by hand: those stay. ':''}A colour you set yourself stays. It runs as one task in the progress bar and can take a while; other tasks go first.`,'Read them'))return;
  const T=new Set();L.forEach(([t,k])=>{delete k.codesFor;delete k.shortsFor;delete k.baseFor;T.add(t)});T.forEach(kcSave);KC_OFF='';KC_FAILS=0;kcSoon(0);
  toast('Reading '+L.length+' kit picture'+(L.length===1?'':'s')+': follow it in the progress bar','ok');rerender()};
/* Tools for every team → Generate missing kits (the user, 12 December 2026: "also add generate missing kits"): every team
   that lacks an Outfield 1st, Outfield 2nd, Goalkeeper's 1st or Outfield 3rd kit gets it, with no picture, so it goes out
   as the game's own kit from the strip's values (TED.kitSeed; a 3rd is made from the 1st strip). Colours: the 1st in team
   colour 1 with colour 2 as trim and shorts, the 2nd the other way round, the 3rd in team colour 2 (teamKit), the
   goalkeeper's dark; team colours are the file's when it can be read. The number colour stands out from the shirt.
   Cup copies are left out: their kits are their league club's. Nothing a team already has is changed. */
const KM_SLOTS=['1st','2nd','GK 1st','3rd'];
const kmLum=h=>{const m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h||'');return m?(0.299*parseInt(m[1],16)+0.587*parseInt(m[2],16)+0.114*parseInt(m[3],16))/255:1};
const kmMissing=t=>t.sameAs?[]:KM_SLOTS.filter(s=>!(t.kits||[]).some(k=>k.slot===s));
function kmKit(t,slot){const c1=teamCol2(t,1)||'#1f4fd1',c2=teamCol2(t,2)||'#ffffff';let k;
  if(slot==='3rd')k=teamKit(t,slot);else if(slot==='GK 1st')k=newKit(slot,'#1c1c1c','#1c1c1c');else if(slot==='1st'){k=newKit(slot,c1,c2);k.second=c2}else{k=newKit(slot,c2,c1);k.second=c1}
  k.numberColor=kmLum(k.shirt)>0.55?'#111111':'#ffffff';return k}
ACT.kmAll=async()=>{const L=teamsArr().map(t=>[t,kmMissing(t)]).filter(x=>x[1].length);if(!L.length){toast('Every team has its Outfield 1st, 2nd, 3rd and Goalkeeper\'s 1st kit','ok');return}
  const n=L.reduce((a,x)=>a+x[1].length,0),by={};L.forEach(x=>x[1].forEach(s=>by[s]=(by[s]||0)+1));
  if(!await ask('Generate missing kits?',`<b>${n}</b> kit${n===1?'':'s'} for <b>${L.length}</b> team${L.length===1?'':'s'}: ${KM_SLOTS.filter(s=>by[s]).map(s=>by[s]+' '+esc(typeof kitPlaceLabel==='function'?kitPlaceLabel(s):s)).join(', ')}. Each is a kit with no picture, in the team's colours (the 3rd in the second team colour), so the game shows its own kit in those colours: no picture is drawn. Each team's file is read first: <b>a team whose file leaves its strips to the game is skipped</b>, since the game keeps its kits, so fewer may be made than counted here. Kits a team already has are not changed. A snapshot is taken first.`,'Generate'))return;
  await takeSnapshot('Before generating missing kits',true);
  let made=0,nT=0,skip=0;
  await miniBusy('Generating missing kits…',async()=>{let i=0;const G=[];for(const [t,M] of L){busyCount(i++,L.length,'Reading team files: '+t.name);let F=null;try{if(typeof tdFile==='function')F=await tdFile(t)}catch(e){}
      if(F&&!F.own){skip++;continue}G.push([t,M])}
    histLabel('Generate missing kits','Health',()=>{G.forEach(([t,M])=>{t.kits=t.kits||[];let k=0;M.forEach(s=>{if(!t.kits.some(z=>z.slot===s)){t.kits.push(kmKit(t,s));k++}});if(k){made+=k;nT++;saveTeam(t)}})})});
  toast(made+' kit'+(made===1?'':'s')+' generated for '+nT+' team'+(nT===1?'':'s')+(skip?'; '+skip+' team'+(skip===1?'':'s')+' skipped: the game keeps their strips':'')+(made?'. Ctrl+Z undoes it.':''),'ok');rerender()};
ACT.kcAgain=el=>{const t=S.teams[S.ui.teamId],k=t&&t.kits&&t.kits[+el.dataset.i];if(!k||!k.img)return;delete k.codesBy;delete k.codesFor;delete k.shortsFor;delete k.baseFor;KC_OFF='';KC_FAILS=0;kcSave(t);kcSoon(0);toast('Reading the kit\'s picture: the numbers appear under the kit when it is done, and the strip\'s base colour and shorts follow them','ok');rerender()};
